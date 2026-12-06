/* ============================================================================
   eBookPirates – Trilógia (L_T_C_GEN_X_LCK_X_X_cd01)
   RÉSZLETES, TOVÁBBLÉPTETŐS INTERAKTÍV BEMUTATÓ (Szonár-stílusú Walkthrough)
   ============================================================================ */
window.TrilogiaWalkthrough = (function () {
  "use strict";

  let isRunning = false;
  let stepIdx = 0;
  let overlayEl = null;
  let spotlightEl = null;
  let bubbleEl = null;
  let handEl = null;
  let completeEl = null;
  let savedBackupState = null;

  function ensureStyles() {
    if (document.getElementById("trilogia-wt-styles")) return;
    const st = document.createElement("style");
    st.id = "trilogia-wt-styles";
    st.textContent = `
      #twt-overlay {
        position: absolute;
        inset: 0;
        z-index: 95;
        pointer-events: none;
      }
      #twt-spotlight {
        position: absolute;
        border: 3px solid #ffe484;
        border-radius: 14px;
        box-shadow: 0 0 0 9999px rgba(6, 3, 2, 0.62), 0 0 28px rgba(255, 224, 110, 0.95), inset 0 0 18px rgba(255, 224, 110, 0.32);
        transition: all 0.45s cubic-bezier(0.22, 0.85, 0.28, 1);
        pointer-events: none;
      }
      #twt-hand {
        position: absolute;
        width: 44px;
        height: 44px;
        background: url("../_shared/assets/images/pointer.png") center / contain no-repeat;
        filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 10px rgba(255, 224, 120, 0.85));
        transition: left 0.65s cubic-bezier(0.22, 0.85, 0.28, 1), top 0.65s cubic-bezier(0.22, 0.85, 0.28, 1), transform 0.2s;
        z-index: 98;
        pointer-events: none;
        display: none;
      }
      #twt-hand.clicking {
        transform: scale(0.84) translate(2px, 3px);
      }
      #twt-bubble {
        position: absolute;
        width: 780px;
        max-width: 92%;
        padding: 22px 28px 18px 28px;
        border-radius: 14px;
        background: radial-gradient(circle at 50% 0%, #3d2515 0%, #1d1109 65%, #120905 100%);
        border: 2px solid #d4a74a;
        outline: 1px solid rgba(255, 228, 148, 0.35);
        outline-offset: -6px;
        box-shadow: 0 20px 56px rgba(0, 0, 0, 0.94), 0 0 26px rgba(212, 167, 74, 0.32);
        color: #f6e7bd;
        font-family: Georgia, "Times New Roman", serif;
        z-index: 99;
        pointer-events: auto;
        transition: left 0.4s ease, top 0.4s ease;
      }
      .twt-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(197, 155, 78, 0.36);
        padding-bottom: 7px;
        margin-bottom: 10px;
      }
      .twt-step-badge {
        font-size: 15px;
        font-weight: bold;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #ffe399;
      }
      .twt-close-x {
        background: transparent;
        border: 1px solid rgba(197, 155, 78, 0.45);
        color: #f0dfa8;
        border-radius: 6px;
        padding: 4px 12px;
        font-size: 15px;
        font-family: inherit;
        cursor: url("../_shared/assets/images/pointer.png") 4 2, pointer;
      }
      .twt-close-x:hover {
        background: rgba(197, 155, 78, 0.22);
        color: #fff6d1;
      }
      .twt-title {
        font-family: "Great Vibes", Georgia, serif;
        font-size: 46px;
        line-height: 1.05;
        color: #ffe7a8;
        margin: 0 0 8px 0;
      }
      .twt-body {
        font-style: italic;
        font-size: 23px;
        line-height: 1.44;
        color: #f3e4be;
        margin-bottom: 18px;
      }
      .twt-body strong {
        color: #ffe899;
      }
      .twt-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .twt-btn {
        min-width: 156px;
        height: 44px;
        padding: 0 20px;
        border: none;
        background: url("../_shared/assets/images/brass_plaque.png") center / 100% 100% no-repeat;
        color: #1e1005;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 18px;
        font-weight: bold;
        text-shadow: 0 1px 0 rgba(255, 238, 196, 0.7);
        filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.8));
        cursor: url("../_shared/assets/images/pointer.png") 4 2, pointer;
        transition: filter 0.15s, transform 0.1s;
      }
      .twt-btn:hover:not(:disabled) {
        filter: brightness(1.14) drop-shadow(0 4px 10px rgba(255, 224, 120, 0.45));
        transform: translateY(-1px);
      }
      .twt-btn:disabled {
        opacity: 0.42;
        cursor: not-allowed;
      }
      #twt-complete {
        position: absolute;
        inset: 0;
        background: rgba(6, 3, 2, 0.82);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 100;
        pointer-events: auto;
      }
      #twt-complete.open {
        display: flex;
      }
      .twt-complete-card {
        width: 720px;
        max-width: 92%;
        padding: 30px 36px;
        border-radius: 14px;
        background: radial-gradient(circle at 50% 0%, #3d2515 0%, #1d1109 65%, #120905 100%);
        border: 2px solid #d4a74a;
        outline: 1px solid rgba(255, 228, 148, 0.35);
        outline-offset: -7px;
        text-align: center;
        color: #f6e7bd;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.95);
      }
      .twt-complete-card h3 {
        font-family: "Great Vibes", Georgia, serif;
        font-size: 58px;
        font-weight: normal;
        color: #ffe7a8;
        margin: 0 0 10px 0;
      }
      .twt-complete-card p {
        font-style: italic;
        font-size: 22px;
        line-height: 1.46;
        color: #e6d4a8;
        margin: 0 0 24px 0;
      }
    `;
    document.head.appendChild(st);
  }

  function getContentEl() {
    return document.getElementById("mg-content");
  }

  function toLogicalRect(el) {
    const content = getContentEl();
    if (!content || !el) return null;
    const cRect = content.getBoundingClientRect();
    const scale = cRect.width / content.offsetWidth || 1;
    const r = el.getBoundingClientRect();
    return {
      left: (r.left - cRect.left) / scale,
      top: (r.top - cRect.top) / scale,
      width: r.width / scale,
      height: r.height / scale
    };
  }

  function highlightElement(selector, pad = 12) {
    const el = selector ? document.querySelector(selector) : null;
    const r = toLogicalRect(el);
    if (!r) {
      spotlightEl.style.left = "50%";
      spotlightEl.style.top = "50%";
      spotlightEl.style.width = "0px";
      spotlightEl.style.height = "0px";
      return null;
    }
    spotlightEl.style.left = `${Math.max(4, r.left - pad)}px`;
    spotlightEl.style.top = `${Math.max(4, r.top - pad)}px`;
    spotlightEl.style.width = `${r.width + pad * 2}px`;
    spotlightEl.style.height = `${r.height + pad * 2}px`;
    return r;
  }

  function placeBubble(pos) {
    bubbleEl.style.left = `${pos.left}px`;
    bubbleEl.style.top = `${pos.top}px`;
  }

  function moveHandTo(selector, doClick) {
    const el = selector ? document.querySelector(selector) : null;
    const r = toLogicalRect(el);
    if (!r) {
      handEl.style.display = "none";
      return;
    }
    handEl.style.display = "block";
    handEl.style.left = `${r.left + r.width * 0.52}px`;
    handEl.style.top = `${r.top + r.height * 0.55}px`;
    if (doClick) {
      setTimeout(() => {
        if (!isRunning) return;
        handEl.classList.add("clicking");
        setTimeout(() => handEl.classList.remove("clicking"), 240);
      }, 650);
    }
  }

  function createDemoWinningHand() {
    // 1 tiszta tripla (Fantasy Íjásznő ×3 = 25), 1 tiszta vegyes (Horror 3 figura = 20), 1 tiszta vegyes (Romantikus 3 figura = 20) -> 65 + 10 = 75 pont!
    return [
      { uid: "demo_1", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 1 },
      { uid: "demo_2", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 2 },
      { uid: "demo_3", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 3 },
      { uid: "demo_4", isJoker: false, genre: "horror", charIdx: 0, charName: "Vérfarkas", copy: 1 },
      { uid: "demo_5", isJoker: false, genre: "horror", charIdx: 1, charName: "Vámpírnő", copy: 1 },
      { uid: "demo_6", isJoker: false, genre: "horror", charIdx: 2, charName: "Szellem", copy: 1 },
      { uid: "demo_7", isJoker: false, genre: "romance", charIdx: 0, charName: "Úriember", copy: 1 },
      { uid: "demo_8", isJoker: false, genre: "romance", charIdx: 1, charName: "Hölgy", copy: 1 },
      { uid: "demo_9", isJoker: false, genre: "romance", charIdx: 2, charName: "Cselszövő", copy: 1 }
    ];
  }

  const STEPS = [
    {
      title: "1. Az asztal és az ellenfelek",
      body: "Üdv a <strong>Trilógia</strong> asztalánál. Három ravasz ellenféllel játszol — <strong>Kalóz Pepi</strong> (balra), <strong>Árnyék</strong> (fent) és <strong>Vasgyúró</strong> (jobbra). A kör mindig az <strong>óramutató járásával megegyezően</strong> halad, a kezdő játékost pedig minden partiban sorsoljuk. <em>Tipp: az ellenfelek portréjára kattintva nagyban is megnézheted őket.</em>",
      target: "#seat-top",
      pad: 18,
      bubble: { left: 560, top: 270 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng) eng.reset();
        handEl.style.display = "none";
      }
    },
    {
      title: "2. A 8 induló lap és a Kártyanagyító",
      body: "A 100 lapos pakli <strong>8 könyvzsánerből</strong> (egyenként 3 figura × 4 példány) és <strong>4 átlós Crossover Jokerből</strong> áll. Mindenki 8 lapot kap, és 1 felfordított kezdőlap kerül a Dobópaklira. Bármelyik kártya jobb felső <strong>🔍 nagyító gombjára</strong> kattintva (2 fokozatban) jobban is megnézheted a képet — a <strong>Jokert</strong> pedig kattintással <strong>180°-kal meg is fordíthatod</strong>.",
      target: "#player-hand",
      pad: 14,
      bubble: { left: 560, top: 155 },
      onEnter() {
        moveHandTo("#player-hand .card:nth-child(2) .card-zoom-btn", false);
      }
    },
    {
      title: "3. Tétválasztás és görgetett Kassza",
      body: "Miután megnézted a 8 lapodat, válassz tétet (<strong>max. 30 kredit</strong>). A tét a <strong>nehézséget</strong> is meghatározza: <em>1–10 Könnyű</em>, <em>11–20 Normál</em>, <em>21–30 Ravasz</em>. Győzelemkor visszakapod a tétedet + max. a játék során összegyűjtött pontszámmal egyező kreditet a Kasszából — a maradék bent marad a következő körre. Nézd, most <strong>20 kreditet</strong> teszünk fel:",
      target: "#bet-bar",
      pad: 14,
      bubble: { left: 560, top: 55 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng && eng.phase !== "bet") eng.reset();
        moveHandTo('#bet-bar .bet-chip-btn[data-bet="20"]', true);
        setTimeout(() => {
          if (!isRunning || stepIdx !== 2) return;
          if (eng && eng.phase === "bet") {
            eng.balance -= 20;
            eng.currentBet = 20;
            eng.activeDifficulty = "normal";
            eng.pot = eng.carryoverPot + 80;
            eng.carryoverPot = 0;
            eng.turnPos = 0;
            eng.currentPlayer = 0;
            eng.phase = "draw";
            eng.lastActionText = "Bemutató: 20 kredit tét rögzítve (Kassza: 80 kredit).";
            Card01.Sfx.bet();
            eng.emit();
          }
        }, 900);
      }
    },
    {
      title: "4. Rendezés és kézi áthúzás",
      body: "Jobb oldalon a színes gombokkal egy kattintásra rendezheted a lapjaidat <strong>Zsáner</strong> vagy kész <strong>Szettek</strong> szerint — de az egérrel kézzel is bármikor áthúzhatod őket. Amint összejön egy 3 lapos szett, a kártyák fölött színes jelvény mutatja az értékét (<strong>★25 / •20 / ★15 / •10</strong>).",
      target: ".player-right-btns",
      pad: 14,
      bubble: { left: 820, top: 180 },
      onEnter() {
        moveHandTo("#btn-sort-sets", true);
        setTimeout(() => {
          if (!isRunning || stepIdx !== 3) return;
          if (window.TrilogiaEngine) window.TrilogiaEngine.sortPlayerHand("sets");
        }, 900);
      }
    },
    {
      title: "5. Húzás a pakliból vagy a dobópakliról",
      body: "A köröd elején <strong>1 lapot kell húznod</strong>: választhatsz a zárt <strong>Húzópakliból</strong> vagy a nyitott <strong>Dobópakli</strong> tetejéről. Ekkor <strong>9 lap</strong> lesz nálad. Most húzzunk egy lapot a Húzópakliból.",
      target: ".piles-row",
      pad: 16,
      bubble: { left: 560, top: 530 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng && eng.phase === "bet") {
          eng.balance -= 20; eng.currentBet = 20; eng.pot = 80; eng.currentPlayer = 0; eng.phase = "draw"; eng.emit();
        }
        moveHandTo("#deck-pile", true);
        setTimeout(() => {
          if (!isRunning || stepIdx !== 4) return;
          if (eng && eng.phase === "draw" && eng.currentPlayer === 0) {
            eng.humanDraw("deck");
          }
        }, 900);
      }
    },
    {
      title: "6. Dobás és az ellenfelek köre",
      body: "Ha még nincs meg a 3 teljes szett, válassz ki 1 lapot és kattints az <strong>Eldobás</strong> gombra (vagy <strong>kattints duplán</strong> a lapra). Ezután az ellenfelek sorban húznak és dobnak — a repülő lapok és az arany fény pontosan mutatja a lépéseiket. A jobb felső <strong>Beállítások</strong> ikon alatt a tempót (<em>1s / 0,85s / 0,6s</em>) és a hangot bármikor állíthatod.",
      target: "#discard-slot",
      pad: 18,
      bubble: { left: 110, top: 195 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng && eng.phase === "discard" && eng.currentPlayer === 0 && eng.players[0].hand.length === 9) {
          moveHandTo("#player-hand .card:last-child", true);
          setTimeout(() => {
            if (!isRunning || stepIdx !== 5) return;
            const lastCard = eng.players[0].hand[eng.players[0].hand.length - 1];
            if (lastCard && eng.phase === "discard") {
              eng.humanDiscard(lastCard.uid);
            }
          }, 950);
        } else {
          handEl.style.display = "none";
        }
      }
    },
    {
      title: "7. Pontozás, bónusz és a KÉSZ! gomb",
      body: "<strong>4 pontozási kategória</strong> van: Tiszta tripla (<strong>25</strong>), Tiszta vegyes (<strong>20</strong>), Tripla Jokerrel (<strong>15</strong>), Vegyes Jokerrel (<strong>10</strong>). Ha egyetlen szettben sincs Joker, <strong>+10 bónuszpont</strong> jár. Ha a 9 lapodból kijön a 3 szett, felvillan az arany <strong>KÉSZ!</strong> gomb — nézd meg most egy <strong>75 pontos</strong> összeállítással.",
      target: "#btn-declare-win",
      pad: 16,
      bubble: { left: 790, top: 175 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng) {
          if (eng.aiTimer) clearTimeout(eng.aiTimer);
          eng.currentPlayer = 0;
          eng.phase = "discard";
          eng.currentBet = 20;
          eng.pot = 80;
          eng.players[0].hand = createDemoWinningHand();
          Card01.Sfx.setReady();
          eng.emit();
          setTimeout(() => {
            if (!isRunning || stepIdx !== 6) return;
            highlightElement("#btn-declare-win", 16);
            moveHandTo("#btn-declare-win", false);
          }, 120);
        }
      }
    },
    {
      title: "8. Győzelem, Kassza és Szerencse (LCK)",
      body: "A <strong>KÉSZ!</strong> gombra kattintva megnyered a játszmát. A játék során összegyűjtött pontjaid a <strong>Szerencse (LCK)</strong> képzettségedbe is beleszámítanak (<strong>1000 pont = +0,1% LCK</strong>), ami a jövőben növeli a húzási szerencsédet. Készen állsz az első éles partira?",
      target: "#modal-win .modal-card",
      pad: 10,
      bubble: { left: 565, top: 20 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng) {
          if (eng.aiTimer) clearTimeout(eng.aiTimer);
          eng.currentPlayer = 0;
          eng.phase = "discard";
          eng.currentBet = 20;
          eng.pot = 80;
          eng.players[0].hand = createDemoWinningHand();
          const origNotify = eng.notifyPortalResult;
          eng.notifyPortalResult = function () {};
          eng.humanDeclareWin();
          eng.notifyPortalResult = origNotify;
          setTimeout(() => {
            if (!isRunning || stepIdx !== 7) return;
            highlightElement("#modal-win .modal-card", 8);
            handEl.style.display = "none";
          }, 120);
        }
      }
    }
  ];

  function buildUI() {
    ensureStyles();
    const content = getContentEl();
    if (!content) return;
    if (overlayEl) overlayEl.remove();

    overlayEl = document.createElement("div");
    overlayEl.id = "twt-overlay";

    spotlightEl = document.createElement("div");
    spotlightEl.id = "twt-spotlight";

    handEl = document.createElement("div");
    handEl.id = "twt-hand";

    bubbleEl = document.createElement("div");
    bubbleEl.id = "twt-bubble";
    bubbleEl.innerHTML = `
      <div class="twt-head">
        <span class="twt-step-badge" id="twt-counter">1 / 8 LÉPÉS</span>
        <button type="button" class="twt-close-x" id="twt-exit-btn">✕ Kilépés</button>
      </div>
      <div class="twt-title" id="twt-title"></div>
      <div class="twt-body" id="twt-body"></div>
      <div class="twt-nav">
        <button type="button" class="twt-btn" id="twt-prev-btn">◀ Vissza</button>
        <button type="button" class="twt-btn" id="twt-next-btn">Tovább ▶</button>
      </div>
    `;

    completeEl = document.createElement("div");
    completeEl.id = "twt-complete";
    completeEl.innerHTML = `
      <div class="twt-complete-card">
        <h3>Bemutató vége</h3>
        <p>Most már ismered a Trilógia szabályait — a 4 pontozási kategóriát, a görgetett Kasszát és a Szerencse (LCK) képzettséget is. Jó lapjárást, Kapitány.</p>
        <div style="display:flex; justify-content:center; gap:16px;">
          <button type="button" class="twt-btn" id="twt-start-real" style="min-width:190px; height:42px; font-size:16px;">▶ Játék indítása</button>
          <button type="button" class="twt-btn" id="twt-replay" style="min-width:185px; height:42px; font-size:16px;">↻ Újranézés</button>
        </div>
      </div>
    `;

    overlayEl.appendChild(spotlightEl);
    overlayEl.appendChild(handEl);
    overlayEl.appendChild(bubbleEl);
    overlayEl.appendChild(completeEl);
    content.appendChild(overlayEl);

    document.getElementById("twt-exit-btn").addEventListener("click", stop);
    document.getElementById("twt-prev-btn").addEventListener("click", () => {
      if (stepIdx > 0) showStep(stepIdx - 1);
    });
    document.getElementById("twt-next-btn").addEventListener("click", () => {
      if (stepIdx < STEPS.length - 1) {
        showStep(stepIdx + 1);
      } else {
        bubbleEl.style.display = "none";
        handEl.style.display = "none";
        spotlightEl.style.display = "none";
        completeEl.classList.add("open");
      }
    });
    document.getElementById("twt-start-real").addEventListener("click", stop);
    document.getElementById("twt-replay").addEventListener("click", () => {
      completeEl.classList.remove("open");
      bubbleEl.style.display = "block";
      spotlightEl.style.display = "block";
      showStep(0);
    });
  }

  function showStep(idx) {
    stepIdx = idx;
    const s = STEPS[idx];
    document.getElementById("twt-counter").textContent = `${idx + 1} / ${STEPS.length} LÉPÉS`;
    document.getElementById("twt-title").textContent = s.title;
    document.getElementById("twt-body").innerHTML = s.body;
    document.getElementById("twt-prev-btn").disabled = idx === 0;
    document.getElementById("twt-next-btn").textContent = idx === STEPS.length - 1 ? "Befejezés ✓" : "Tovább ▶";

    placeBubble(s.bubble);
    if (typeof s.onEnter === "function") s.onEnter();
    setTimeout(() => {
      if (isRunning && stepIdx === idx) highlightElement(s.target, s.pad || 12);
    }, 60);
  }

  function start() {
    if (isRunning) return;
    isRunning = true;

    // Zárjuk be az esetleges nyitott modalokat (Indító, Infó, Beállítások)
    ["modal-start", "modal-avatar", "modal-info", "modal-zoom", "modal-portrait", "modal-win"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.remove("open");
    });
    const dd = document.getElementById("settings-dropdown");
    if (dd) dd.classList.remove("open");

    const eng = window.TrilogiaEngine;
    if (eng) {
      savedBackupState = {
        balance: eng.balance,
        carryoverPot: eng.carryoverPot,
        lckPercent: eng.lckPercent,
        lckPointsAcc: eng.lckPointsAcc
      };
    }

    buildUI();
    showStep(0);
  }

  function stop() {
    isRunning = false;
    if (overlayEl) {
      overlayEl.remove();
      overlayEl = null;
    }
    const eng = window.TrilogiaEngine;
    if (eng) {
      if (eng.aiTimer) clearTimeout(eng.aiTimer);
      if (savedBackupState) {
        eng.balance = savedBackupState.balance;
        eng.carryoverPot = savedBackupState.carryoverPot;
        eng.lckPercent = savedBackupState.lckPercent;
        eng.lckPointsAcc = savedBackupState.lckPointsAcc;
        savedBackupState = null;
      }
      eng.reset();
    }
  }

  return { start, stop, isRunning: () => isRunning };
})();
