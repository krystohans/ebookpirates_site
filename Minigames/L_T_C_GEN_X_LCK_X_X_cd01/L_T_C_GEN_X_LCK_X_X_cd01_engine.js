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
    { name: "Vöröskarom", seat: "left", style: "balanced", baseLck: 15, lckCap: 45 },
    { name: "Árnyék", seat: "top", style: "greedy", baseLck: 10, lckCap: 35 },
    { name: "Vasgyúró", seat: "right", style: "fast", baseLck: 5, lckCap: 25 }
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

  // Pontos 9-lapos (vagy 10 lapból a legjobb 9+1) 3×3 szett győzelem-kereső
  function findBestWinningDecomposition(hand) {
    if (!hand || (hand.length !== 9 && hand.length !== 10)) return null;
    if (hand.length === 10) {
      let best10 = null;
      for (let dropIdx = 0; dropIdx < 10; dropIdx++) {
        const sub = hand.filter((_, idx) => idx !== dropIdx);
        const res = findBestWinningDecomposition(sub);
        if (res && (!best10 || res.score > best10.score)) {
          best10 = { ...res, extraDiscard: hand[dropIdx] };
        }
      }
      return best10;
    }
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
          difficulty: "auto", // auto (tét szerint) | easy | normal | hard
          aiSpeedMs: 850,
          revealAi: false,
          lckPercent: 0,
          lckPointsAcc: 0
        },
        options || {}
      );
      this.onUpdate = onUpdate || function () {};
      this.aiTimer = null;
      this.balance = 500;
      this.maxBet = 30;
      this.carryoverPot = 0;
      this.lckPercent = Math.max(0, Math.min(100, Number(this.options.lckPercent) || 0));
      this.lckTotalPoints = window.SkillCurve
        ? window.SkillCurve.pointsForPercent(this.lckPercent)
        : Math.max(0, Math.floor(Number(this.options.lckPointsAcc) || 0));
      this.lckPointsAcc = window.SkillCurve
        ? window.SkillCurve.getProgress(this.lckTotalPoints).stepCurrent
        : Math.max(0, Math.floor(Number(this.options.lckPointsAcc) || 0));
      this.aiLckState = this.loadAiLckState();
      this.activeDifficulty = this.options.difficulty === "auto" ? "normal" : this.options.difficulty;
      this.reset();
    }

    loadAiLckState() {
      let saved = {};
      try {
        const raw = localStorage.getItem("trilogia_ai_lck_state");
        if (raw) saved = JSON.parse(raw) || {};
      } catch (e) {}
      const state = {};
      AI_PROFILES.forEach((p) => {
        const prev = saved[p.name] || {};
        const pct = typeof prev.lckPercent === "number"
          ? Math.max(p.baseLck, Math.min(p.lckCap, +prev.lckPercent.toFixed(1)))
          : p.baseLck;
        const acc = typeof prev.lckPointsAcc === "number" ? Math.max(0, Math.floor(prev.lckPointsAcc)) : 0;
        state[p.name] = { lckPercent: pct, lckPointsAcc: acc, lckCap: p.lckCap };
      });
      return state;
    }

    saveAiLckState() {
      try {
        localStorage.setItem("trilogia_ai_lck_state", JSON.stringify(this.aiLckState));
      } catch (e) {}
    }

    getEffectiveDifficulty() {
      return this.options.difficulty === "auto" ? this.activeDifficulty : this.options.difficulty;
    }

    notifyPortalResult(won, points) {
      try {
        localStorage.setItem("trilogia_lck_state", JSON.stringify({
          lckPercent: this.lckPercent,
          lckPointsAcc: this.lckPointsAcc
        }));
      } catch (e) {}
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: "MINIGAME_RESULT",
            gameCode: "L_T_C_GEN_X_LCK_X_X_cd01",
            skill: "LCK",
            won: !!won,
            points: points || 0,
            lckPointsDelta: won ? (points || 0) : 0,
            lckPointsAcc: this.lckPointsAcc,
            lckPercent: this.lckPercent,
            lckPercentDelta: this.lastLckPercentGained || 0,
            bet: this.currentBet,
            payout: this.lastPayout,
            creditDelta: won ? (this.lastPayout - this.currentBet) : -this.currentBet
          }, "*");
        }
      } catch (e) {}
    }

    setAiSpeed(ms) {
      const v = Math.max(250, Math.min(2000, Math.floor(Number(ms) || 850)));
      this.options.aiSpeedMs = v;
      this.emit();
    }

    reset() {
      if (this.aiTimer) clearTimeout(this.aiTimer);
      this.deck = shuffle(createDeck());
      this.discardPile = [];
      this.turnCount = 1;
      this.turnOrder = [0, 1, 2, 3]; // Szigorúan óramutató járásával megegyezően: Te -> Pepi -> Árnyék -> Vasgyúró
      this.turnPos = 0;
      this.currentPlayer = 0; // 0 = ember, 1..3 = AI
      this.phase = "bet"; // bet | draw | discard | gameover
      this.currentBet = 0;
      this.pot = this.carryoverPot;
      this.lastPayout = 0;
      this.lastPotRemainder = 0;
      this.lastLckPointsGained = 0;
      this.lastLckPercentGained = 0;
      this.activeDifficulty = this.options.difficulty === "auto" ? "normal" : this.options.difficulty;
      this.firstDrawDone = false;
      this.winner = null;
      this.winningDecomp = null;
      this.lastActionText = this.carryoverPot > 0
        ? `Az előző körből ${this.carryoverPot} kredit maradt a Kasszában! Nézd meg a 8 lapodat, majd válassz tétet (max. ${this.maxBet} kredit).`
        : `Nézd meg a 9 induló lapodat, majd válassz tétet (max. ${this.maxBet} kredit) a játszma elindításához!`;
      this.lastDrawnUid = null;
      this.aiDrawnUid = null;
      this.lastDiscardedBy = null;
      this.lastDiscardPulse = 0;
      this.moveSeq = 0;
      this.lastMove = null;
      this.playerPickedGenres = [new Set(), new Set(), new Set(), new Set()];

      const randomStyles = shuffle(["balanced", "fast", "greedy"]);
      this.players = [
        { id: 0, name: "Te (Kapitány)", isHuman: true, seat: "bottom", hand: [] },
        ...AI_PROFILES.map((p, idx) => {
          const aiLck = this.aiLckState[p.name] || { lckPercent: p.baseLck, lckPointsAcc: 0, lckCap: p.lckCap };
          return {
            id: idx + 1,
            name: p.name,
            isHuman: false,
            seat: p.seat,
            style: randomStyles[idx],
            lckPercent: aiLck.lckPercent,
            lckCap: p.lckCap,
            hand: []
          };
        })
      ];

      // 9-9 lap osztása (az osztott lapok wasDealt=true jelölést kapnak, ezeket LCK nem fedi fel!)
      for (let r = 0; r < 9; r++) {
        for (let p = 0; p < 4; p++) {
          const dealtCard = this.deck.pop();
          dealtCard.wasDealt = true;
          this.players[p].hand.push(dealtCard);
        }
      }
      // 1 nyitó lap a dobópakliba
      this.discardPile.push(this.deck.pop());
      this.actionLog = [];
      this.sleeveCard = null;
      this.sleeveInitialized = false;
      this.sleeveNeedsRefill = false;
      this.sortPlayerHand("genre");
      Sfx.shuffle();
      this.emit();
    }

    emit() {
      if (this.lastActionText && this.actionLog[this.actionLog.length - 1] !== this.lastActionText) {
        this.actionLog.push(this.lastActionText);
      }
      this.onUpdate(this.getState());
    }

    getState() {
      const human = this.players[0];
      const humanWin = (human.hand.length === 9 || human.hand.length === 10) ? findBestWinningDecomposition(human.hand) : null;
      const humanPartial = findPartialBestSets(human.hand);
      return {
        deckCount: this.deck.length,
        actionLog: [...(this.actionLog || [])],
        sleeveCard: this.sleeveCard,
        sleeveInitialized: !!this.sleeveInitialized,
        sleeveNeedsRefill: !!this.sleeveNeedsRefill,
        deckTop: this.deck.length ? this.deck[this.deck.length - 1] : null,
        deckTopSlice: this.deck.slice(-10).reverse(),
        discardTop: this.discardPile.length ? this.discardPile[this.discardPile.length - 1] : null,
        discardTopSlice: this.discardPile.slice(-10).reverse(),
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
        lckPercent: this.lckPercent,
        lckPointsAcc: this.lckPointsAcc,
        lckProgress: window.SkillCurve ? window.SkillCurve.getProgress(this.lckTotalPoints) : null,
        lastLckPointsGained: this.lastLckPointsGained,
        lastLckPercentGained: this.lastLckPercentGained,
        activeDifficulty: this.getEffectiveDifficulty(),
        showIntroBanner: !this.firstDrawDone && this.phase !== "gameover",
        players: this.players,
        humanWin,
        humanPartial,
        winner: this.winner,
        winningDecomp: this.winningDecomp,
        lastActionText: this.lastActionText,
        lastDrawnUid: this.lastDrawnUid,
        aiDrawnUid: this.aiDrawnUid,
        lastDiscardedBy: this.lastDiscardedBy,
        lastDiscardPulse: this.lastDiscardPulse,
        lastMove: this.lastMove,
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
      if (this.options.difficulty === "auto") {
        this.activeDifficulty = bet <= 10 ? "easy" : bet <= 20 ? "normal" : "hard";
      }
      this.pot = this.carryoverPot + bet * 4;
      this.carryoverPot = 0;
      this.phase = "draw";
      // Véletlen kezdő játékos (0..3), onnan szigorúan óramutató járásával megegyezően!
      const starter = Math.floor(Math.random() * 4);
      this.turnPos = starter;
      this.currentPlayer = this.turnOrder[this.turnPos];
      Sfx.bet();
      if (this.currentPlayer === 0) {
        this.lastActionText = `Tét rögzítve (${bet} kredit, Kassza: ${this.pot} kredit)! Te kezded a kört — húzz egy lapot!`;
        this.emit();
      } else {
        this.lastActionText = `Tét rögzítve (${bet} kredit, Kassza: ${this.pot} kredit)! ${this.players[this.currentPlayer].name} kezdi a kört...`;
        this.emit();
        this.aiTimer = setTimeout(() => this.runAiTurn(), this.options.aiSpeedMs);
      }
    }

    drawFromDeckWithLck(hand, lckPercent, style = "balanced") {
      // LCK (Szerencse) 2-lépcsős húzás-esély (embernek és AI-nak közös függvény):
      // - 0..50% LCK -> 0..50% esély a gyűjtéshez szükséges SZÍNŰ (zsánerű) lapra
      // - 25..50% LCK -> 0..25% esély pontosan a legerősebb hiányzó FIGURÁRA
      const lck = Math.max(0, Number(lckPercent) || 0);
      const exactFigChance = lck > 25 ? Math.min(0.25, (lck - 25) / 100) : 0;
      const genreColorChance = Math.min(0.50, lck / 100);

      if (exactFigChance > 0 && Math.random() < exactFigChance) {
        let bestIdx = this.deck.length - 1;
        let bestSc = -Infinity;
        for (let i = 0; i < this.deck.length; i++) {
          const sc = scoreHandPotential([...hand, this.deck[i]], style);
          if (sc > bestSc) { bestSc = sc; bestIdx = i; }
        }
        return this.deck.splice(bestIdx, 1)[0];
      }
      if (genreColorChance > 0 && Math.random() < genreColorChance) {
        const wantedGenres = new Set();
        const counts = {};
        hand.forEach((c) => {
          if (!c.isJoker) counts[c.genre] = (counts[c.genre] || 0) + 1;
        });
        Object.entries(counts).forEach(([g, cnt]) => { if (cnt >= 1) wantedGenres.add(g); });
        const matchIndices = [];
        for (let i = 0; i < this.deck.length; i++) {
          const dc = this.deck[i];
          if (dc.isJoker ? dc.genres.some((g) => wantedGenres.has(g)) : wantedGenres.has(dc.genre)) {
            matchIndices.push(i);
          }
        }
        if (matchIndices.length > 0) {
          const pickIdx = matchIndices[Math.floor(Math.random() * matchIndices.length)];
          return this.deck.splice(pickIdx, 1)[0];
        }
      }
      return this.deck.pop();
    }

    sleeveActivate(selectedUid = null) {
      if ((this.lckPercent || 0) < 50) return;
      if (this.phase === "bet" || this.phase === "gameover") return;
      if (this.sleeveInitialized || this.sleeveCard || this.sleeveNeedsRefill) return;
      this.ensureDeckNotEmpty();
      if (!this.deck.length) return;
      const hand = this.players[0].hand;
      if (selectedUid) {
        const idx = hand.findIndex((c) => c.uid === selectedUid);
        if (idx !== -1) {
          const [hidden] = hand.splice(idx, 1);
          this.sleeveCard = hidden;
          const bonus = this.deck.pop();
          bonus.wasDealt = false;
          hand.push(bonus);
          this.lastDrawnUid = bonus.uid;
          this.sleeveInitialized = true;
          this.lastActionText = `Elrejtettél 1 lapot az ingujjba, és húztál helyette egy plusz lapot: ${this.describeCard(bonus)}.`;
          Sfx.draw();
          this.emit();
          return;
        }
      }
      const hidden = this.deck.pop();
      hidden.wasDealt = false;
      this.sleeveCard = hidden;
      this.sleeveInitialized = true;
      this.lastActionText = `Húztál 1 titkos lapot az ingujjba (${this.describeCard(hidden)}).`;
      Sfx.draw();
      this.emit();
    }

    sleeveTakeToHand() {
      if ((this.lckPercent || 0) < 50) return;
      if (this.phase === "bet" || this.phase === "gameover") return;
      if (!this.sleeveCard || this.sleeveNeedsRefill) return;
      const c = this.sleeveCard;
      this.sleeveCard = null;
      this.sleeveNeedsRefill = true;
      this.players[0].hand.push(c);
      this.lastDrawnUid = c.uid;
      this.lastActionText = `Áthúztad a titkos lapot a kezedbe (${this.describeCard(c)}). Húzz vissza 1 lapot a helyére a továbblépéshez!`;
      Sfx.draw();
      this.emit();
    }

    sleevePutFromHand(cardUid) {
      if ((this.lckPercent || 0) < 50) return;
      if (this.phase === "bet" || this.phase === "gameover") return;
      if (!cardUid) return;
      if (!this.sleeveInitialized && !this.sleeveCard) {
        this.sleeveActivate(cardUid);
        return;
      }
      if (!this.sleeveNeedsRefill) return;
      const hand = this.players[0].hand;
      const idx = hand.findIndex((c) => c.uid === cardUid);
      if (idx === -1) return;
      const [c] = hand.splice(idx, 1);
      this.sleeveCard = c;
      this.sleeveNeedsRefill = false;
      this.lastActionText = `Elrejtetted az ingujjba: ${this.describeCard(c)}. Folytathatod a játékot!`;
      Sfx.discard();
      this.emit();
    }

    humanDraw(source, pickIdx = 0) {
      if (this.sleeveNeedsRefill) {
        this.lastActionText = "Előbb húzz vissza 1 lapot a kezedből a Titkos lap helyére!";
        this.emit();
        return;
      }
      if (this.phase !== "draw" || this.currentPlayer !== 0) return;
      this.firstDrawDone = true;
      const allowSecond = (this.lckPercent || 0) >= 90 && pickIdx === 1;
      let card = null;
      if (source === "discard") {
        if (!this.discardPile.length) return;
        if (allowSecond && this.discardPile.length >= 2) {
          card = this.discardPile.splice(this.discardPile.length - 2, 1)[0];
        } else {
          card = this.discardPile.pop();
        }
        if (!card.isJoker) this.playerPickedGenres[0].add(card.genre);
        this.lastActionText = `Felhúztad a dobópakliból${allowSecond ? " (2. lap)" : ""}: ${this.describeCard(card)}. Dobj el 1 lapot (vagy fejezd be, ha megvan a 3 szett!).`;
      } else {
        this.ensureDeckNotEmpty();
        if (!this.deck.length) return;
        if (allowSecond && this.deck.length >= 2) {
          card = this.deck.splice(this.deck.length - 2, 1)[0];
        } else {
          card = (this.lckPercent >= 50 ? this.deck.pop() : this.drawFromDeckWithLck(this.players[0].hand, this.lckPercent, "balanced"));
        }
        this.lastActionText = `Húztál a pakliból${allowSecond ? " (2. lap)" : ""}: ${this.describeCard(card)}. Dobj el 1 lapot (vagy fejezd be, ha megvan a 3 szett!).`;
      }
      card.wasDealt = false;
      this.players[0].hand.push(card);
      this.lastDrawnUid = card.uid;
      this.phase = "discard";
      this.lastMove = { seq: ++this.moveSeq, type: "draw", playerId: 0, source, card };
      Sfx.draw();

      const win = findBestWinningDecomposition(this.players[0].hand);
      if (win) {
        Sfx.setReady();
        this.lastActionText = `MEGVAN A 3 SZETT (${win.score} pont)! Kattints a „Kész! (Győzelem)” gombra — vagy dobj el, ha még erősebb kézre hajtasz!`;
      }
      this.emit();
    }

    humanDiscard(cardUid) {
      if (this.sleeveNeedsRefill) {
        this.lastActionText = "Előbb húzz vissza 1 lapot a kezedből a Titkos lap helyére!";
        this.emit();
        return;
      }
      if (this.phase !== "discard" || this.currentPlayer !== 0) return;
      const hand = this.players[0].hand;
      const idx = hand.findIndex((c) => c.uid === cardUid);
      if (idx === -1) return;
      const [removed] = hand.splice(idx, 1);
      this.discardPile.push(removed);
      this.lastDrawnUid = null;
      this.lastDiscardedBy = 0;
      this.lastDiscardPulse = Date.now();
      this.lastMove = { seq: ++this.moveSeq, type: "discard", playerId: 0, source: "hand", card: removed };
      this.lastActionText = `Eldobtad: ${this.describeCard(removed)}.`;
      Sfx.discard();
      this.advanceTurn();
    }

    humanDeclareWin() {
      if (this.sleeveNeedsRefill) {
        this.lastActionText = "Előbb húzz vissza 1 lapot a kezedből a Titkos lap helyére!";
        this.emit();
        return;
      }
      if ((this.phase !== "discard" && this.phase !== "draw") || this.currentPlayer !== 0) return;
      const win = findBestWinningDecomposition(this.players[0].hand);
      if (!win) return;
      if (win.extraDiscard) {
        const dropIdx = this.players[0].hand.findIndex((c) => c.uid === win.extraDiscard.uid);
        if (dropIdx !== -1) {
          const [dropped] = this.players[0].hand.splice(dropIdx, 1);
          this.discardPile.push(dropped);
        }
      }
      this.phase = "gameover";
      this.winner = this.players[0];
      this.winningDecomp = win;
      const maxWin = this.currentBet + win.score;
      this.lastPayout = Math.min(this.pot, maxWin);
      this.lastPotRemainder = Math.max(0, this.pot - this.lastPayout);
      this.carryoverPot = this.lastPotRemainder;
      this.balance += this.lastPayout;
      // Közös RPG LCK képzettség-görbe (SkillCurve: k=2.5, max=100 000 pont)
      this.lastLckPointsGained = win.score;
      const prevPct = this.lckPercent;
      if (window.SkillCurve) {
        this.lckTotalPoints = Math.min(window.SkillCurve.MAX_POINTS, (this.lckTotalPoints || 0) + win.score);
        const prog = window.SkillCurve.getProgress(this.lckTotalPoints);
        this.lckPercent = prog.percent;
        this.lckPointsAcc = prog.stepCurrent;
        this.lastLckPercentGained = +(Math.max(0, this.lckPercent - prevPct)).toFixed(1);
      } else {
        this.lastLckPercentGained = 0;
        this.lckPointsAcc += win.score;
        while (this.lckPointsAcc >= 1000) {
          this.lckPointsAcc -= 1000;
          this.lckPercent = Math.min(100, +(this.lckPercent + 0.1).toFixed(1));
          this.lastLckPercentGained = +(this.lastLckPercentGained + 0.1).toFixed(1);
        }
      }
      const remTxt = this.lastPotRemainder > 0 ? ` • Kasszában maradt: ${this.lastPotRemainder} kredit` : "";
      this.lastActionText = `GYŐZELEM! ${win.score} pont — Nyeremény: +${this.lastPayout} kredit${remTxt}`;
      Sfx.win();
      this.notifyPortalResult(true, win.score);
      this.emit();
    }

    advanceTurn() {
      this.turnPos = (this.turnPos + 1) % 4;
      this.currentPlayer = this.turnOrder[this.turnPos];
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
      const diff = this.getEffectiveDifficulty();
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
        const threshold = diff === "easy" ? 45 : diff === "hard" ? 16 : 24;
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
        drawn = this.drawFromDeckWithLck(p.hand, p.lckPercent || 0, p.style);
        sourceLabel = "a pakliból";
      }
      drawn.wasDealt = false;
      p.hand.push(drawn);
      this.aiDrawnUid = drawn.uid;
      this.lastMove = { seq: ++this.moveSeq, type: "draw", playerId: p.id, source: takeDiscard ? "discard" : "deck", card: drawn };
      this.lastActionText = `${p.name} húzott ${sourceLabel}, gondolkodik...`;
      Sfx.draw();
      this.emit();

      // 2. fázis: vár aiSpeedMs-t, hogy látható legyen az új 9. lap az AI kezében, majd dob vagy nyer
      this.aiTimer = setTimeout(() => this.finishAiTurn(p, sourceLabel), this.options.aiSpeedMs);
    }

    finishAiTurn(p, sourceLabel) {
      if (this.phase === "gameover" || this.currentPlayer !== p.id) return;
      const diff = this.getEffectiveDifficulty();
      this.aiDrawnUid = null;

      // 2. Nyert-e az AI a 10 (vagy 9) lappal?
      const aiWin = findBestWinningDecomposition(p.hand);
      if (aiWin) {
        if (aiWin.extraDiscard) {
          const dropIdx = p.hand.findIndex((c) => c.uid === aiWin.extraDiscard.uid);
          if (dropIdx !== -1) {
            const [dropped] = p.hand.splice(dropIdx, 1);
            this.discardPile.push(dropped);
          }
        }
        this.phase = "gameover";
        this.winner = p;
        this.winningDecomp = aiWin;
        const aiTake = Math.min(this.pot, this.currentBet + aiWin.score);
        this.lastPotRemainder = Math.max(0, this.pot - aiTake);
        this.carryoverPot = this.lastPotRemainder;
        this.lastPayout = 0;
        // AI LCK képzettség növelés (lassabban, karakter-plafonig: 2000 pont = +0,1% LCK)
        const aiLck = this.aiLckState[p.name];
        if (aiLck) {
          aiLck.lckPointsAcc += aiWin.score;
          while (aiLck.lckPointsAcc >= 2000) {
            aiLck.lckPointsAcc -= 2000;
            aiLck.lckPercent = Math.min(aiLck.lckCap, +(aiLck.lckPercent + 0.1).toFixed(1));
          }
          p.lckPercent = aiLck.lckPercent;
          this.saveAiLckState();
        }
        const remTxt = this.lastPotRemainder > 0 ? ` (Kasszában maradt: ${this.lastPotRemainder} kredit)` : "";
        this.lastActionText = `${p.name} húzott ${sourceLabel}, és ${aiWin.score} ponttal megnyerte a játszmát!${remTxt}`;
        Sfx.lose();
        this.notifyPortalResult(false, 0);
        this.emit();
        return;
      }

      // 3. Eldobandó lap kiválasztása – az AI-k egymás ellen és a játékos ellen is taktikáznak
      let bestDiscardIdx = 0;
      let bestScore = -Infinity;
      const nextPlayerId = this.turnOrder[(this.turnPos + 1) % 4];
      const nextWanted = this.playerPickedGenres[nextPlayerId];

      for (let i = 0; i < p.hand.length; i++) {
        const cand = p.hand.filter((_, idx) => idx !== i);
        let sc = scoreHandPotential(cand, p.style);
        const dropped = p.hand[i];
        if (!dropped.isJoker) {
          // Következő ellenfél (ember VAGY másik AI) blokkolása
          if (nextWanted.has(dropped.genre)) {
            sc -= diff === "hard" ? 28 : diff === "normal" ? 16 : 6;
          }
          // Többi AI gyűjtött zsánereinek enyhe kerülése (egymás elleni játék)
          for (let other = 0; other < 4; other++) {
            if (other !== p.id && other !== nextPlayerId && this.playerPickedGenres[other].has(dropped.genre)) {
              sc -= diff === "hard" ? 10 : 5;
            }
          }
        }
        // Pici véletlen döntetlen-bontás, hogy ne legyen mereven kiszámítható
        sc += (Math.random() - 0.5) * (diff === "easy" ? 35 : 6);
        if (sc > bestScore) {
          bestScore = sc;
          bestDiscardIdx = i;
        }
      }

      const [discarded] = p.hand.splice(bestDiscardIdx, 1);
      this.discardPile.push(discarded);
      this.lastDiscardedBy = p.id;
      this.lastDiscardPulse = Date.now();
      this.lastMove = { seq: ++this.moveSeq, type: "discard", playerId: p.id, source: "hand", card: discarded };
      this.lastActionText = `${p.name} eldobta: ${this.describeCard(discarded)}.`;
      Sfx.discard();

      const nextIsHuman = this.turnOrder[(this.turnPos + 1) % 4] === 0;
      if (nextIsHuman) {
        this.emit();
        this.aiTimer = setTimeout(() => this.advanceTurn(), Math.round(this.options.aiSpeedMs * 0.55));
      } else {
        this.advanceTurn();
      }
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
