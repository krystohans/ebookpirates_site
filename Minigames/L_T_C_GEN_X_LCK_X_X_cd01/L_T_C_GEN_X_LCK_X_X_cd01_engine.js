/* ==========================================================================
   eBookPirates – Trilógia (L_T_C_GEN_X_LCK_X_X_cd01) – Játékmotor (Greybox v1)
   100 lapos pakli: 8 zsáner × 3 figura × 4 példány (96) + 4 átlós Crossover Joker
   4 játékos (1 ember + 3 AI), 8 induló lap, 9 lappal 3×3 szett = győzelem
   ========================================================================== */
(function () {
  "use strict";

  const GENRES = [
    {
      id: "fantasy",
      name: "Fantasy",
      color: "#2d8a4e",
      dark: "#184d2b",
      icon: "✦",
      chars: ["Barbár harcos", "Íjásznő", "Bárd"]
    },
    {
      id: "historical",
      name: "Történelmi",
      color: "#a86b2d",
      dark: "#5c3915",
      icon: "⚔",
      chars: ["Lovag", "Udvarhölgy", "Pestisdoktor"]
    },
    {
      id: "crime",
      name: "Krimi",
      color: "#5d7182",
      dark: "#313d47",
      icon: "◈",
      chars: ["Mestertolvaj", "Femme Fatale", "Fantom"]
    },
    {
      id: "scifi",
      name: "Sci-Fi",
      color: "#1896ad",
      dark: "#0d515e",
      icon: "⚙",
      chars: ["Navigátor", "Szerelőnő", "Kiborg"]
    },
    {
      id: "horror",
      name: "Horror",
      color: "#7342a8",
      dark: "#3e225c",
      icon: "☾",
      chars: ["Vérfarkas", "Vámpírnő", "Szellem"]
    },
    {
      id: "romance",
      name: "Romantikus",
      color: "#ba364d",
      dark: "#661b28",
      icon: "♥",
      chars: ["Úriember", "Hölgy", "Cselszövő"]
    },
    {
      id: "adventure",
      name: "Kaland",
      color: "#2762a6",
      dark: "#14355c",
      icon: "⚓",
      chars: ["Kincsvadász", "Felfedezőnő", "Kormányos"]
    },
    {
      id: "thriller",
      name: "Thriller",
      color: "#c9961c",
      dark: "#6e510b",
      icon: "★",
      chars: ["Tengerészgyalogos", "Az Ártatlanság", "Bérgyilkos"]
    }
  ];

  const GENRE_MAP = Object.fromEntries(GENRES.map((g) => [g.id, g]));

  const JOKERS = [
    {
      id: "joker_fh",
      genres: ["fantasy", "historical"],
      topName: "Boszorkány",
      bottomName: "Alkimista",
      label: "Boszorkány / Alkimista"
    },
    {
      id: "joker_rh",
      genres: ["romance", "horror"],
      topName: "Királynő",
      bottomName: "Őrült tudós",
      label: "Királynő / Őrült tudós"
    },
    {
      id: "joker_ct",
      genres: ["crime", "thriller"],
      topName: "Nyomozó",
      bottomName: "Sorozatgyilkos",
      label: "Nyomozó / Sorozatgyilkos"
    },
    {
      id: "joker_sa",
      genres: ["scifi", "adventure"],
      topName: "Űrhajó-kapitány",
      bottomName: "Kalóznő",
      label: "Űrhajó-kapitány / Kalóznő"
    }
  ];

  const AI_PROFILES = [
    { name: "Kalóz Pepi", seat: "left", style: "balanced" },
    { name: "Árnyék", seat: "top", style: "greedy" },
    { name: "Vasgyúró", seat: "right", style: "fast" }
  ];

  // Valódi MP3 SFX hangmotor (HANG faderhez kötve)
  const Sfx = {
    volume: 0.7,
    files: {
      draw: "assets/audio/sfx_draw.mp3",
      discard: "assets/audio/sfx_discard.mp3",
      shuffle: "assets/audio/fx_shuffle.mp3",
      bet: "assets/audio/sfx_bet.mp3",
      setReady: "assets/audio/sfx_set_ready.mp3",
      win: "assets/audio/sfx_win.mp3",
      lose: "assets/audio/sfx_lose.mp3"
    },
    pool: {},
    play(key) {
      if (this.volume <= 0.01) return;
      const src = this.files[key];
      if (!src) return;
      try {
        if (!this.pool[key]) {
          this.pool[key] = new Audio(src);
        }
        const snd = this.pool[key].cloneNode(true);
        snd.volume = Math.max(0, Math.min(1, this.volume));
        if ((key === "win" || key === "lose") && typeof this.onStinger === "function") {
          this.onStinger(snd);
        }
        snd.play().catch(() => {});
      } catch (e) {}
    },
    draw() { this.play("draw"); },
    discard() { this.play("discard"); },
    shuffle() { this.play("shuffle"); },
    bet() { this.play("bet"); },
    setReady() { this.play("setReady"); },
    win() { this.play("win"); },
    lose() { this.play("lose"); }
  };

  function createDeck() {
    const deck = [];
    let uid = 1;
    GENRES.forEach((g) => {
      g.chars.forEach((charName, charIdx) => {
        for (let copy = 1; copy <= 4; copy++) {
          deck.push({
            uid: `c_${uid++}`,
            isJoker: false,
            genre: g.id,
            charIdx,
            charName,
            copy
          });
        }
      });
    });
    JOKERS.forEach((j) => {
      deck.push({
        uid: `c_${uid++}`,
        isJoker: true,
        jokerId: j.id,
        genres: [...j.genres],
        topName: j.topName,
        bottomName: j.bottomName,
        label: j.label
      });
    });
    return deck;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 3 lapos csoport ellenőrzése: visszaad { type: 'triple'|'mixed', genre, points, hasJoker } vagy null
  function evaluateTriplet(c1, c2, c3) {
    const cards = [c1, c2, c3];
    const normals = cards.filter((c) => !c.isJoker);
    const jokers = cards.filter((c) => c.isJoker);

    if (normals.length === 0) return null; // 3 joker nem osztozhat közös zsáneren (diszjunkt párok)

    // Minden normál lapnak azonos zsánerűnek kell lennie
    const targetGenre = normals[0].genre;
    if (!normals.every((c) => c.genre === targetGenre)) return null;

    // Minden jokernek támogatnia kell ezt a zsánert
    if (!jokers.every((j) => j.genres.includes(targetGenre))) return null;

    const hasJoker = jokers.length > 0;

    // 1. eset: Azonos kártyák (Tripla) -> Joker nélkül 25 pont, Jokerrel 15 pont
    const firstChar = normals[0].charIdx;
    if (normals.every((c) => c.charIdx === firstChar)) {
      return {
        type: "triple",
        genre: targetGenre,
        points: hasJoker ? 15 : 25,
        hasJoker,
        cards
      };
    }

    // 2. eset: Azonos zsánerű, 3 eltérő figura (Vegyes szett) -> Joker nélkül 20 pont, Jokerrel 10 pont
    const uniqueChars = new Set(normals.map((c) => c.charIdx));
    if (uniqueChars.size === normals.length) {
      return {
        type: "mixed",
        genre: targetGenre,
        points: hasJoker ? 10 : 20,
        hasJoker,
        cards
      };
    }

    return null;
  }

  // Pontos 9-lapos (3×3 szett) győzelem-kereső – a legmagasabb pontszámú felbontást adja vissza
  function findBestWinningDecomposition(hand) {
    if (!hand || hand.length !== 9) return null;
    let best = null;

    function backtrack(remainingIndices, chosenSets) {
      if (remainingIndices.length === 0) {
        const baseScore = chosenSets.reduce((s, x) => s + x.points, 0);
        const isPure = chosenSets.every((x) => !x.hasJoker);
        const pureBonus = isPure ? 10 : 0;
        const total = baseScore + pureBonus;
        if (!best || total > best.score) {
          best = {
            sets: chosenSets.map((x) => ({ ...x })),
            baseScore,
            pureBonus,
            isPure,
            score: total
          };
        }
        return;
      }

      const first = remainingIndices[0];
      for (let i = 1; i < remainingIndices.length; i++) {
        for (let j = i + 1; j < remainingIndices.length; j++) {
          const idxA = first;
          const idxB = remainingIndices[i];
          const idxC = remainingIndices[j];
          const res = evaluateTriplet(hand[idxA], hand[idxB], hand[idxC]);
          if (res) {
            const nextRem = remainingIndices.filter(
              (idx) => idx !== idxA && idx !== idxB && idx !== idxC
            );
            chosenSets.push(res);
            backtrack(nextRem, chosenSets);
            chosenSets.pop();
          }
        }
      }
    }

    backtrack([0, 1, 2, 3, 4, 5, 6, 7, 8], []);
    return best;
  }

  // Részleges szett-kereső (8 vagy 9 lapra): megkeresi a legtöbb / legerősebb diszjunkt kész szettet a kézben
  function findPartialBestSets(hand) {
    if (!hand || hand.length < 3) return [];
    let bestSets = [];
    let bestWeight = 0;

    function search(startIdx, usedMask, currentSets, currentWeight) {
      if (currentWeight > bestWeight) {
        bestWeight = currentWeight;
        bestSets = currentSets.map((s) => ({ ...s }));
      }
      if (currentSets.length >= 3) return;

      for (let i = startIdx; i < hand.length; i++) {
        if (usedMask & (1 << i)) continue;
        for (let j = i + 1; j < hand.length; j++) {
          if (usedMask & (1 << j)) continue;
          for (let k = j + 1; k < hand.length; k++) {
            if (usedMask & (1 << k)) continue;
            const res = evaluateTriplet(hand[i], hand[j], hand[k]);
            if (res) {
              const w = 100 + res.points;
              currentSets.push(res);
              search(i + 1, usedMask | (1 << i) | (1 << j) | (1 << k), currentSets, currentWeight + w);
              currentSets.pop();
            }
          }
        }
      }
    }

    search(0, 0, [], 0);
    return bestSets;
  }

  // Heurisztika AI-nak: milyen erős egy 8 vagy 9 lapos kéz
  function scoreHandPotential(hand, style = "balanced") {
    if (hand.length === 9) {
      const win = findBestWinningDecomposition(hand);
      if (win) return 10000 + win.score;
    }

    const partial = findPartialBestSets(hand);
    const usedUids = new Set();
    let score = 0;

    partial.forEach((s) => {
      score += style === "greedy" ? 160 + s.points * 3 : 180 + s.points;
      s.cards.forEach((c) => usedUids.add(c.uid));
    });

    const leftovers = hand.filter((c) => !usedUids.has(c.uid));
    // Jokerek magas értéke
    leftovers.forEach((c) => {
      if (c.isJoker) score += 48;
    });

    // Párok és azonos zsánerű párosok a maradékban
    for (let i = 0; i < leftovers.length; i++) {
      for (let j = i + 1; j < leftovers.length; j++) {
        const a = leftovers[i];
        const b = leftovers[j];
        if (!a.isJoker && !b.isJoker && a.genre === b.genre) {
          if (a.charIdx === b.charIdx) {
            score += style === "greedy" ? 42 : 34; // Tripla esély
          } else {
            score += style === "fast" ? 32 : 24; // Vegyes szett esély
          }
        } else if (a.isJoker !== b.isJoker) {
          const jok = a.isJoker ? a : b;
          const nor = a.isJoker ? b : a;
          if (jok.genres.includes(nor.genre)) {
            score += 26;
          }
        }
      }
    }

    return score;
  }

  class CardGameEngine {
    constructor(options, onUpdate) {
      this.options = Object.assign(
        {
          difficulty: "normal", // easy | normal | hard
          aiSpeedMs: 750,
          revealAi: false
        },
        options || {}
      );
      this.onUpdate = onUpdate || function () {};
      this.aiTimer = null;
      this.balance = 500;
      this.maxBet = 30;
      this.carryoverPot = 0;
      this.reset();
    }

    reset() {
      if (this.aiTimer) clearTimeout(this.aiTimer);
      this.deck = shuffle(createDeck());
      this.discardPile = [];
      this.turnCount = 1;
      this.currentPlayer = 0; // 0 = ember, 1..3 = AI
      this.phase = "bet"; // bet | draw | discard | gameover
      this.currentBet = 0;
      this.pot = this.carryoverPot;
      this.lastPayout = 0;
      this.lastPotRemainder = 0;
      this.firstDrawDone = false;
      this.winner = null;
      this.winningDecomp = null;
      this.lastActionText = this.carryoverPot > 0
        ? `Az előző körből ${this.carryoverPot} kredit maradt a Kasszában! Nézd meg a 8 lapodat, majd válassz tétet (max. ${this.maxBet} kredit).`
        : `Nézd meg a 8 induló lapodat, majd válassz tétet (max. ${this.maxBet} kredit) a játszma elindításához!`;
      this.lastDrawnUid = null;
      this.playerPickedGenres = [new Set(), new Set(), new Set(), new Set()];

      this.players = [
        { id: 0, name: "Te (Kapitány)", isHuman: true, seat: "bottom", hand: [] },
        ...AI_PROFILES.map((p, idx) => ({
          id: idx + 1,
          name: p.name,
          isHuman: false,
          seat: p.seat,
          style: p.style,
          hand: []
        }))
      ];

      // 8-8 lap osztása
      for (let r = 0; r < 8; r++) {
        for (let p = 0; p < 4; p++) {
          this.players[p].hand.push(this.deck.pop());
        }
      }
      // 1 nyitó lap a dobópakliba
      this.discardPile.push(this.deck.pop());
      this.sortPlayerHand("genre");
      Sfx.shuffle();
      this.emit();
    }

    emit() {
      this.onUpdate(this.getState());
    }

    getState() {
      const human = this.players[0];
      const humanWin = human.hand.length === 9 ? findBestWinningDecomposition(human.hand) : null;
      const humanPartial = findPartialBestSets(human.hand);
      return {
        deckCount: this.deck.length,
        discardTop: this.discardPile.length ? this.discardPile[this.discardPile.length - 1] : null,
        discardCount: this.discardPile.length,
        turnCount: this.turnCount,
        currentPlayer: this.currentPlayer,
        phase: this.phase,
        balance: this.balance,
        maxBet: this.maxBet,
        currentBet: this.currentBet,
        pot: this.pot,
        carryoverPot: this.carryoverPot,
        lastPayout: this.lastPayout,
        lastPotRemainder: this.lastPotRemainder,
        showIntroBanner: !this.firstDrawDone && this.phase !== "gameover",
        players: this.players,
        humanWin,
        humanPartial,
        winner: this.winner,
        winningDecomp: this.winningDecomp,
        lastActionText: this.lastActionText,
        lastDrawnUid: this.lastDrawnUid,
        options: this.options
      };
    }

    ensureDeckNotEmpty() {
      if (this.deck.length > 0) return;
      if (this.discardPile.length <= 1) return;
      const top = this.discardPile.pop();
      this.deck = shuffle(this.discardPile);
      this.discardPile = [top];
      this.lastActionText = "A húzópakli elfogyott — a dobópakli újrakeverve!";
      Sfx.shuffle();
    }

    sortPlayerHand(mode = "genre") {
      const hand = this.players[0].hand;
      const genreOrder = Object.fromEntries(GENRES.map((g, idx) => [g.id, idx]));
      if (mode === "genre") {
        hand.sort((a, b) => {
          if (a.isJoker !== b.isJoker) return a.isJoker ? 1 : -1;
          if (a.isJoker && b.isJoker) return a.jokerId.localeCompare(b.jokerId);
          if (genreOrder[a.genre] !== genreOrder[b.genre]) {
            return genreOrder[a.genre] - genreOrder[b.genre];
          }
          return a.charIdx - b.charIdx;
        });
      } else if (mode === "sets") {
        const partial = findPartialBestSets(hand);
        const setOrder = new Map();
        partial.forEach((s, sIdx) => {
          s.cards.forEach((c) => setOrder.set(c.uid, sIdx));
        });
        hand.sort((a, b) => {
          const sa = setOrder.has(a.uid) ? setOrder.get(a.uid) : 99;
          const sb = setOrder.has(b.uid) ? setOrder.get(b.uid) : 99;
          if (sa !== sb) return sa - sb;
          if (a.isJoker !== b.isJoker) return a.isJoker ? 1 : -1;
          if (!a.isJoker && !b.isJoker && a.genre !== b.genre) {
            return genreOrder[a.genre] - genreOrder[b.genre];
          }
          return (a.charIdx || 0) - (b.charIdx || 0);
        });
      }
      this.emit();
    }

    moveHumanCard(fromIdx, toIdx) {
      const hand = this.players[0].hand;
      if (fromIdx < 0 || toIdx < 0 || fromIdx >= hand.length || toIdx >= hand.length || fromIdx === toIdx) return;
      const [item] = hand.splice(fromIdx, 1);
      hand.splice(toIdx, 0, item);
      this.emit();
    }

    placeBet(amount) {
      if (this.phase !== "bet") return;
      const maxAllowed = Math.min(this.maxBet, this.balance);
      const bet = Math.max(1, Math.min(maxAllowed, Math.floor(Number(amount) || 10)));
      if (bet <= 0) return;
      this.balance -= bet;
      this.currentBet = bet;
      this.pot = this.carryoverPot + bet * 4;
      this.carryoverPot = 0;
      this.phase = "draw";
      this.lastActionText = `Tét rögzítve (${bet} kredit, Kassza: ${this.pot} kredit)! Húzz egy lapot a pakliból vagy a dobópakliból.`;
      Sfx.bet();
      this.emit();
    }

    humanDraw(source) {
      if (this.phase !== "draw" || this.currentPlayer !== 0) return;
      this.firstDrawDone = true;
      let card = null;
      if (source === "discard") {
        if (!this.discardPile.length) return;
        card = this.discardPile.pop();
        if (!card.isJoker) this.playerPickedGenres[0].add(card.genre);
        this.lastActionText = `Felhúztad a dobópakliból: ${this.describeCard(card)}. Dobj el 1 lapot (vagy fejezd be, ha megvan a 3 szett!).`;
      } else {
        this.ensureDeckNotEmpty();
        if (!this.deck.length) return;
        card = this.deck.pop();
        this.lastActionText = `Húztál a pakliból: ${this.describeCard(card)}. Dobj el 1 lapot (vagy fejezd be, ha megvan a 3 szett!).`;
      }
      this.players[0].hand.push(card);
      this.lastDrawnUid = card.uid;
      this.phase = "discard";
      Sfx.draw();

      const win = findBestWinningDecomposition(this.players[0].hand);
      if (win) {
        Sfx.setReady();
        this.lastActionText = `MEGVAN A 3 SZETT (${win.score} pont)! Kattints a „Kész! (Győzelem)” gombra — vagy dobj el, ha még erősebb kézre hajtasz!`;
      }
      this.emit();
    }

    humanDiscard(cardUid) {
      if (this.phase !== "discard" || this.currentPlayer !== 0) return;
      const hand = this.players[0].hand;
      const idx = hand.findIndex((c) => c.uid === cardUid);
      if (idx === -1) return;
      const [removed] = hand.splice(idx, 1);
      this.discardPile.push(removed);
      this.lastDrawnUid = null;
      this.lastActionText = `Eldobtad: ${this.describeCard(removed)}.`;
      Sfx.discard();
      this.advanceTurn();
    }

    humanDeclareWin() {
      if (this.phase !== "discard" || this.currentPlayer !== 0) return;
      const win = findBestWinningDecomposition(this.players[0].hand);
      if (!win) return;
      this.phase = "gameover";
      this.winner = this.players[0];
      this.winningDecomp = win;
      const maxWin = this.currentBet + win.score;
      this.lastPayout = Math.min(this.pot, maxWin);
      this.lastPotRemainder = Math.max(0, this.pot - this.lastPayout);
      this.carryoverPot = this.lastPotRemainder;
      this.balance += this.lastPayout;
      const remTxt = this.lastPotRemainder > 0 ? ` • Kasszában maradt: ${this.lastPotRemainder} kredit` : "";
      this.lastActionText = `GYŐZELEM! ${win.score} pont — Nyeremény: +${this.lastPayout} kredit${remTxt}`;
      Sfx.win();
      this.emit();
    }

    advanceTurn() {
      this.currentPlayer = (this.currentPlayer + 1) % 4;
      if (this.currentPlayer === 0) {
        this.turnCount++;
      }
      this.phase = "draw";
      this.emit();

      if (this.currentPlayer !== 0) {
        this.aiTimer = setTimeout(() => this.runAiTurn(), this.options.aiSpeedMs);
      }
    }

    runAiTurn() {
      if (this.phase === "gameover" || this.currentPlayer === 0) return;
      const p = this.players[this.currentPlayer];
      const diff = this.options.difficulty;
      const topDiscard = this.discardPile.length ? this.discardPile[this.discardPile.length - 1] : null;

      // 1. Döntés: dobópakli vagy zárt pakli?
      let takeDiscard = false;
      if (topDiscard) {
        const baseVal = scoreHandPotential(p.hand, p.style);
        const withDiscard = [...p.hand, topDiscard];
        let bestAfterDiscard = -Infinity;
        for (let i = 0; i < withDiscard.length; i++) {
          const cand = withDiscard.filter((_, idx) => idx !== i);
          const sc = scoreHandPotential(cand, p.style);
          if (sc > bestAfterDiscard) bestAfterDiscard = sc;
        }
        const instantWin = findBestWinningDecomposition(withDiscard);
        const threshold = diff === "easy" ? 45 : diff === "hard" ? 16 : 26;
        if (instantWin || bestAfterDiscard > baseVal + threshold) {
          takeDiscard = true;
        }
      }

      let drawn;
      let sourceLabel;
      if (takeDiscard) {
        drawn = this.discardPile.pop();
        sourceLabel = "a dobópakliból";
        if (!drawn.isJoker) this.playerPickedGenres[p.id].add(drawn.genre);
      } else {
        this.ensureDeckNotEmpty();
        drawn = this.deck.pop();
        sourceLabel = "a pakliból";
      }
      p.hand.push(drawn);
      Sfx.draw();

      // 2. Nyert-e az AI a 9 lappal?
      const aiWin = findBestWinningDecomposition(p.hand);
      if (aiWin) {
        this.phase = "gameover";
        this.winner = p;
        this.winningDecomp = aiWin;
        const aiTake = Math.min(this.pot, this.currentBet + aiWin.score);
        this.lastPotRemainder = Math.max(0, this.pot - aiTake);
        this.carryoverPot = this.lastPotRemainder;
        this.lastPayout = 0;
        const remTxt = this.lastPotRemainder > 0 ? ` (Kasszában maradt: ${this.lastPotRemainder} kredit)` : "";
        this.lastActionText = `${p.name} húzott ${sourceLabel}, és ${aiWin.score} ponttal megnyerte a játszmát!${remTxt}`;
        Sfx.lose();
        this.emit();
        return;
      }

      // 3. Eldobandó lap kiválasztása
      let bestDiscardIdx = 0;
      let bestScore = -Infinity;
      const nextPlayerId = (p.id + 1) % 4;
      const nextWanted = this.playerPickedGenres[nextPlayerId];

      for (let i = 0; i < p.hand.length; i++) {
        const cand = p.hand.filter((_, idx) => idx !== i);
        let sc = scoreHandPotential(cand, p.style);
        const dropped = p.hand[i];
        // Nehéz szinten kerüli, hogy olyat dobjon, amit a következő játékos gyűjt
        if (diff === "hard" && !dropped.isJoker && nextWanted.has(dropped.genre)) {
          sc -= 22;
        }
        if (diff === "easy") {
          sc += (Math.random() - 0.5) * 35;
        }
        if (sc > bestScore) {
          bestScore = sc;
          bestDiscardIdx = i;
        }
      }

      const [discarded] = p.hand.splice(bestDiscardIdx, 1);
      this.discardPile.push(discarded);
      this.lastActionText = `${p.name} húzott ${sourceLabel}, majd eldobta: ${this.describeCard(discarded)}.`;
      Sfx.discard();

      this.advanceTurn();
    }

    describeCard(c) {
      if (!c) return "";
      if (c.isJoker) return `JOKER (${c.label})`;
      const g = GENRE_MAP[c.genre];
      return `${g.name} – ${c.charName}`;
    }
  }

  window.Card01 = {
    GENRES,
    GENRE_MAP,
    JOKERS,
    Sfx,
    evaluateTriplet,
    findBestWinningDecomposition,
    findPartialBestSets,
    CardGameEngine
  };
})();
