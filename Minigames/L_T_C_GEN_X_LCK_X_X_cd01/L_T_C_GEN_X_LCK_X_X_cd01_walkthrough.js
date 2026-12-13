/* ============================================================================
   eBookPirates – Trilógia (L_T_C_GEN_X_LCK_X_X_cd01)
   SZONÁR-STÍLUSÚ, 7 LÉPÉSES VALÓDI INTERAKTÍV OKTATÓJÁTÉK (WALKTHROUGH)
   ============================================================================
   A játékos maga kattint minden célpontra (tét, nagyító, húzás, eldobás,
   KÉSZ!), miközben egy pulzáló arany SVG nyíl és célkeret pontosan mutatja
   a következő lépést. Bármikor kiléphető a jobb felső ✕ gombbal!
   ============================================================================ */
window.TrilogiaWalkthrough = (function () {
  "use strict";

  let isRunning = false;
  let stepIdx = 0;
  let overlayEl = null;
  let arrowEl = null;
  let targetRingEl = null;
  let bubbleEl = null;
  let completeEl = null;
  let savedBackupState = null;
  let activeCleanup = null;

  const TOTAL_STEPS = 7;

  function getContentEl() {
    return document.getElementById("mg-content");
  }

  function clearStepWatcher() {
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (_) {}
      activeCleanup = null;
    }
  }

  function ensureStyles() {
    if (document.getElementById("trilogia-wt-styles")) return;
    const st = document.createElement("style");
    st.id = "trilogia-wt-styles";
    st.textContent = `
      @keyframes twtArrowBounce {
        0%, 100% { transform: translate(-50%, -100%) translateY(0px) scale(1); filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.95)); }
        50% { transform: translate(-50%, -100%) translateY(-11px) scale(1.12); filter: drop-shadow(0 0 18px rgba(255, 240, 140, 1)); }
      }
      @keyframes twtRingPulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 14px rgba(255, 215, 0, 0.9), inset 0 0 10px rgba(255, 215, 0, 0.35); opacity: 0.95; }
        50% { transform: scale(1.05); box-shadow: 0 0 28px rgba(255, 236, 130, 1), inset 0 0 16px rgba(255, 236, 130, 0.5); opacity: 1; }
      }
      #twt-overlay {
        position: absolute;
        inset: 0;
        z-index: 95;
        pointer-events: none;
      }
      #twt-arrow {
        position: absolute;
        width: 46px;
        height: 52px;
        pointer-events: none;
        z-index: 120;
        animation: twtArrowBounce 0.85s ease-in-out infinite;
        transition: left 0.28s cubic-bezier(0.25, 1, 0.5, 1), top 0.28s cubic-bezier(0.25, 1, 0.5, 1);
        display: none;
      }
      #twt-target-ring {
        position: absolute;
        pointer-events: none;
        z-index: 115;
        border: 3px solid #ffe484;
        border-radius: 12px;
        animation: twtRingPulse 0.85s ease-in-out infinite;
        transition: left 0.22s ease, top 0.22s ease, width 0.22s ease, height 0.22s ease;
        display: none;
      }
      #twt-bubble {
        position: absolute;
        width: 660px;
        max-width: 90%;
        padding: 18px 24px 16px 24px;
        border-radius: 14px;
        background: radial-gradient(circle at 50% 0%, rgba(61, 37, 21, 0.97) 0%, rgba(26, 14, 8, 0.98) 70%, rgba(16, 8, 4, 0.99) 100%);
        border: 2px solid #e0b65c;
        outline: 1px solid rgba(255, 228, 148, 0.35);
        outline-offset: -6px;
        box-shadow: 0 18px 48px rgba(0, 0, 0, 0.94), 0 0 24px rgba(212, 167, 74, 0.35);
        color: #f6e7bd;
        font-family: Georgia, "Times New Roman", serif;
        z-index: 125;
        pointer-events: auto;
        transition: left 0.35s ease, top 0.35s ease;
      }
      .twt-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(197, 155, 78, 0.36);
        padding-bottom: 6px;
        margin-bottom: 8px;
      }
      .twt-step-badge {
        font-size: 14px;
        font-weight: bold;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #ffe399;
      }
      .twt-close-x {
        background: rgba(34, 18, 9, 0.85);
        border: 1.5px solid rgba(224, 182, 92, 0.6);
        color: #ffe7a8;
        border-radius: 7px;
        padding: 4px 12px;
        font-size: 14px;
        font-weight: bold;
        font-family: inherit;
        cursor: url("../_shared/assets/images/pointer.png") 4 2, pointer;
      }
      .twt-close-x:hover {
        background: rgba(212, 167, 74, 0.25);
        color: #fff8dc;
      }
      .twt-title {
        font-family: "Great Vibes", Georgia, serif;
        font-size: 40px;
        line-height: 1.04;
        color: #ffe7a8;
        margin: 0 0 6px 0;
      }
      .twt-body {
        font-style: italic;
        font-size: 19px;
        line-height: 1.42;
        color: #f3e4be;
        margin-bottom: 14px;
      }
      .twt-body strong {
        color: #ffe899;
      }
      .twt-action-hint {
        display: none;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        font-weight: bold;
        color: #9be8b8;
        padding: 6px 12px;
        border-radius: 8px;
        background: rgba(20, 62, 36, 0.55);
        border: 1px solid rgba(110, 225, 155, 0.45);
      }
      .twt-action-hint.show {
        display: inline-flex;
      }
      .twt-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .twt-btn {
        min-width: 146px;
        height: 38px;
        padding: 0 18px;
        border: none;
        background: url("../_shared/assets/images/brass_plaque.png") center / 100% 100% no-repeat;
        color: #1e1005;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 16px;
        font-weight: bold;
        text-shadow: 0 1px 0 rgba(255, 238, 196, 0.7);
        filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.85));
        cursor: url("../_shared/assets/images/pointer.png") 4 2, pointer;
        transition: filter 0.14s, transform 0.12s;
      }
      .twt-btn:hover:not(:disabled) {
        filter: brightness(1.14) drop-shadow(0 4px 10px rgba(255, 224, 120, 0.5));
        transform: translateY(-1px);
      }
      .twt-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      #twt-complete {
        position: absolute;
        inset: 0;
        background: rgba(6, 3, 2, 0.78);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 130;
        pointer-events: auto;
      }
      #twt-complete.open {
        display: flex;
      }
      .twt-complete-card {
        width: 680px;
        max-width: 92%;
        padding: 28px 34px;
        border-radius: 16px;
        background: radial-gradient(circle at 50% 0%, #3d2515 0%, #1d1109 65%, #120905 100%);
        border: 2px solid #e0b65c;
        outline: 1px solid rgba(255, 228, 148, 0.35);
        outline-offset: -8px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.96);
        text-align: center;
        color: #f6e7bd;
        font-family: Georgia, "Times New Roman", serif;
      }
      .twt-complete-card h3 {
        font-family: "Great Vibes", Georgia, serif;
        font-size: 54px;
        font-weight: normal;
        color: #ffe7a8;
        margin: 0 0 10px 0;
      }
      .twt-complete-card p {
        font-style: italic;
        font-size: 20px;
        line-height: 1.45;
        color: #f0dfa8;
        margin: 0 0 22px 0;
      }
    `;
    document.head.appendChild(st);
  }

  function pointAt(selector, pad) {
    const content = getContentEl();
    if (!content || !arrowEl || !targetRingEl) return;
    if (!selector) {
      arrowEl.style.display = "none";
      targetRingEl.style.display = "none";
      return;
    }
    const target = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!target) {
      arrowEl.style.display = "none";
      targetRingEl.style.display = "none";
      return;
    }
    const cRect = content.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const scale = cRect.width / (content.offsetWidth || 1);
    const p = typeof pad === "number" ? pad : 8;
    const x = (tRect.left - cRect.left) / scale;
    const y = (tRect.top - cRect.top) / scale;
    const w = tRect.width / scale;
    const h = tRect.height / scale;

    targetRingEl.style.display = "none";

    arrowEl.style.display = "block";
    arrowEl.style.left = `${(x + w / 2).toFixed(1)}px`;
    arrowEl.style.top = `${Math.max(56, y - p - 4).toFixed(1)}px`;
  }

  function placeBubble(pos) {
    if (!bubbleEl || !pos) return;
    bubbleEl.style.left = `${pos.left}px`;
    bubbleEl.style.top = `${pos.top}px`;
  }

  // 10 lapos demo kéz: 3 tiszta szett (75+10=85p) + 1 felesleges 10. lap (Sci-Fi Kiborg)
  function createDemoWinningHand10() {
    return [
      { uid: "wt_1", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 1, wasDealt: true },
      { uid: "wt_2", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 2, wasDealt: true },
      { uid: "wt_3", isJoker: false, genre: "fantasy", charIdx: 1, charName: "Íjásznő", copy: 3, wasDealt: true },
      { uid: "wt_4", isJoker: false, genre: "horror", charIdx: 0, charName: "Vérfarkas", copy: 1, wasDealt: true },
      { uid: "wt_5", isJoker: false, genre: "horror", charIdx: 1, charName: "Vámpírnő", copy: 1, wasDealt: true },
      { uid: "wt_6", isJoker: false, genre: "horror", charIdx: 2, charName: "Szellem", copy: 1, wasDealt: true },
      { uid: "wt_7", isJoker: false, genre: "romance", charIdx: 0, charName: "Úriember", copy: 1, wasDealt: true },
      { uid: "wt_8", isJoker: false, genre: "romance", charIdx: 1, charName: "Hölgy", copy: 1, wasDealt: true },
      { uid: "wt_9", isJoker: false, genre: "romance", charIdx: 2, charName: "Cselszövő", copy: 1, wasDealt: true },
      { uid: "wt_10", isJoker: false, genre: "scifi", charIdx: 2, charName: "Kiborg", copy: 1, wasDealt: false }
    ];
  }

  const STEPS = [
    {
      title: "1. Az asztal és a 9 induló lap",
      body: "Üdv a <strong>Trilógia</strong> asztalánál! Három ellenféllel játszol — <strong>Vöröskarom</strong> (balra), <strong>Árnyék</strong> (fent) és <strong>Vasgyúró</strong> (jobbra). Mindenki <strong>9 lapot</strong> kap, a cél <strong>3 db 3 lapos szett</strong> összegyűjtése. Jobb felül látod a <strong>Logot</strong> (25% LCK-tól visszaolvasható), bal alul pedig a <strong>Titkos lap (ingujj)</strong> helyét (50% LCK-tól nyílik meg).",
      interactive: false,
      target: "#player-hand",
      pad: 12,
      bubble: { left: 630, top: 200 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng) eng.reset();
        const betBar = document.getElementById("bet-bar");
        if (betBar) betBar.style.visibility = "hidden";
      }
    },
    {
      title: "2. Tétválasztás (Próbáld ki!)",
      body: "Miután átnézted a 9 induló lapodat, válassz tétet a <strong>mozgatható és átméretezhető Tétrakás ablakban</strong> (max. 30 kredit). A tét a nehézséget is beállítja (1–10 Könnyű, 11–20 Normál, 21–30 Ravasz). Most <strong>kattints a 20-as gombra</strong> a parti indításához!",
      interactive: true,
      actionHint: "👆 Kattints a nyíllal jelölt 20-as tét gombra!",
      target: '#bet-bar .bet-chip-btn[data-bet="20"]',
      pad: 8,
      bubble: { left: 630, top: 525 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng && eng.phase !== "bet") eng.reset();
        const betBar = document.getElementById("bet-bar");
        if (betBar) betBar.style.visibility = "";
        const btn20 = document.querySelector('#bet-bar .bet-chip-btn[data-bet="20"]');
        if (!btn20) return;
        const onBetClick = () => {
          setTimeout(() => {
            if (!isRunning || stepIdx !== 1) return;
            // Biztosítsuk, hogy a játékos jöjjön húzással a bemutatóban
            if (eng) {
              if (eng.aiTimer) clearTimeout(eng.aiTimer);
              eng.turnPos = 0;
              eng.currentPlayer = 0;
              eng.phase = "draw";
              eng.emit();
            }
            showStep(2);
          }, 180);
        };
        btn20.addEventListener("click", onBetClick, { once: true });
        activeCleanup = () => btn20.removeEventListener("click", onBetClick);
      }
    },
    {
      title: "3. Kártyanagyító kipróbálása",
      body: "Bármelyik kártya jobb felső <strong>🔍 nagyító gombjára</strong> kattintva (vagy jobb klikkel) nagyban is megnézheted a lapot — a <strong>Crossover Jokert</strong> pedig kattintással 180°-kal meg is fordíthatod. <strong>Nyisd meg most a 2. lap nagyítóját!</strong>",
      interactive: true,
      actionHint: "👆 Kattints a nyíllal jelölt 🔍 nagyítóra (vagy jobb klikk a lapra)!",
      target: "#player-hand .card:nth-child(2) .card-zoom-btn",
      pad: 6,
      bubble: { left: 48, top: 190 },
      onEnter() {
        const zoomModal = document.getElementById("modal-zoom");
        if (!zoomModal) return;
        let sawOpen = zoomModal.classList.contains("open");
        const checkZoomState = () => {
          if (!isRunning || stepIdx !== 2) return;
          const isOpen = zoomModal.classList.contains("open");
          if (isOpen && !sawOpen) {
            sawOpen = true;
            const hintEl = document.getElementById("twt-hint");
            if (hintEl) hintEl.textContent = "👆 Szép! Most zárd be a nagyítót (Bezárás vagy Esc)!";
            setTimeout(() => {
              if (isRunning && stepIdx === 2) pointAt("#btn-close-zoom", 8);
            }, 60);
          } else if (!isOpen && sawOpen) {
            setTimeout(() => {
              if (isRunning && stepIdx === 2) showStep(3);
            }, 140);
          }
        };
        const obs = new MutationObserver(checkZoomState);
        obs.observe(zoomModal, { attributes: true, attributeFilter: ["class"] });
        if (sawOpen) checkZoomState();
        activeCleanup = () => obs.disconnect();
      }
    },
    {
      title: "4. Húzás a Húzópakliból",
      body: "A köröd elején <strong>1 lapot kell húznod</strong> a zárt <strong>Húzópakliból</strong> vagy a nyitott <strong>Dobópakliról</strong> — ekkor <strong>10 lap</strong> lesz a kezedben (a húzott lap mindig a kéz jobb szélére érkezik). <strong>Kattints most a Húzópaklira!</strong>",
      interactive: true,
      actionHint: "👆 Kattints a Húzópaklira!",
      target: "#deck-pile",
      pad: 12,
      bubble: { left: 630, top: 530 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (eng) {
          if (eng.aiTimer) clearTimeout(eng.aiTimer);
          eng.currentPlayer = 0;
          eng.phase = "draw";
          eng.emit();
        }
        const deckEl = document.getElementById("deck-pile");
        if (!deckEl) return;
        const onDraw = () => {
          setTimeout(() => {
            if (isRunning && stepIdx === 3) showStep(4);
          }, 520);
        };
        deckEl.addEventListener("click", onDraw, { once: true });
        activeCleanup = () => deckEl.removeEventListener("click", onDraw);
      }
    },
    {
      title: "5. Eldobás (Dupla kattintás vagy áthúzás)",
      body: "A kezedben lévő lapokat bármikor szabadon átrendezheted kézzel. Ha még nincs meg a 3 szett, <strong>dobj el 1 lapot</strong>: kattints rá <strong>duplán</strong>, vagy <strong>húzd rá a Dobópaklira</strong>! Most <strong>dobd el a jobb szélső lapodat</strong> (dupla kattintással vagy ráhúzással)!",
      interactive: true,
      actionHint: "👆 Kattints duplán a jobb szélső lapra, vagy húzd a Dobópaklira!",
      target: "#player-hand .card:last-child",
      pad: 10,
      bubble: { left: 630, top: 195 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (!eng) return;
        const origDiscard = eng.humanDiscard.bind(eng);
        eng.humanDiscard = function (uid) {
          origDiscard(uid);
          if (eng.aiTimer) clearTimeout(eng.aiTimer);
          eng.humanDiscard = origDiscard;
          setTimeout(() => {
            if (isRunning && stepIdx === 4) showStep(5);
          }, 560);
        };
        activeCleanup = () => {
          eng.humanDiscard = origDiscard;
        };
      }
    },
    {
      title: "6. Kész 3 szett & a KÉSZ! gomb",
      body: "<strong>4 pontozási kategória</strong> van: Tiszta tripla (<strong>25</strong>), Tiszta vegyes (<strong>20</strong>), Tripla Jokerrel (<strong>15</strong>), Vegyes Jokerrel (<strong>10</strong>), plusz <strong>+10 tiszta bónusz</strong> Joker nélkül. Most betettünk a kezedbe 3 tiszta szettet + 1 felesleges 10. lapot — <strong>kattints az arany KÉSZ! gombra</strong> (a 10. lap automatikusan a Dobópaklira kerül)!",
      interactive: true,
      actionHint: "👆 Kattints a jobb oldali arany KÉSZ! gombra!",
      target: "#btn-declare-win",
      pad: 12,
      bubble: { left: 630, top: 185 },
      onEnter() {
        const eng = window.TrilogiaEngine;
        if (!eng) return;
        if (eng.aiTimer) clearTimeout(eng.aiTimer);
        eng.currentPlayer = 0;
        eng.phase = "discard";
        eng.currentBet = 20;
        eng.pot = 80;
        eng.players[0].hand = createDemoWinningHand10();
        Card01.Sfx.setReady();
        eng.emit();

        setTimeout(() => {
          if (!isRunning || stepIdx !== 5) return;
          pointAt("#btn-declare-win", 12);
          const btnWin = document.getElementById("btn-declare-win");
          if (!btnWin) return;
          const origNotify = eng.notifyPortalResult;
          eng.notifyPortalResult = function () {};
          const onWinClick = () => {
            eng.notifyPortalResult = origNotify;
            setTimeout(() => {
              if (isRunning && stepIdx === 5) showStep(6);
            }, 300);
          };
          btnWin.addEventListener("click", onWinClick, { once: true });
          activeCleanup = () => {
            eng.notifyPortalResult = origNotify;
            btnWin.removeEventListener("click", onWinClick);
          };
        }, 100);
      }
    },
    {
      title: "7. Győzelem, Kassza és Szerencse (LCK)",
      body: "Szép volt, Kapitány! A győzelmi pontjaid növelik a <strong>Szerencse (LCK)</strong> képzettségedet (1000 pont = +0,1% LCK), ami sorra nyitja meg a kártyaszámolási és kézügyességi előnyöket: <strong>25%</strong> visszaolvasható log, <strong>50%</strong> Húzópakli-látomás + <strong>Titkos lap (ingujj)</strong>, <strong>70–99%</strong> ellenfelek felhúzott lapjainak felismerése, <strong>90%</strong> dupla-választós legyező a paklikon!",
      interactive: false,
      target: "#modal-win .modal-card",
      pad: 8,
      bubble: { left: 630, top: 24 },
      onEnter() {}
    }
  ];

  function buildUI() {
    ensureStyles();
    const content = getContentEl();
    if (!content) return;
    if (overlayEl) overlayEl.remove();

    overlayEl = document.createElement("div");
    overlayEl.id = "twt-overlay";

    targetRingEl = document.createElement("div");
    targetRingEl.id = "twt-target-ring";

    arrowEl = document.createElement("div");
    arrowEl.id = "twt-arrow";
    arrowEl.innerHTML = `
      <svg viewBox="0 0 46 52" width="46" height="52" xmlns="http://www.w3.org/2000/svg">
        <path d="M23 50 L4 24 L15 24 L15 3 L31 3 L31 24 L42 24 Z"
              fill="#ffd700" stroke="#2a1404" stroke-width="3" stroke-linejoin="round"/>
        <path d="M23 44 L10 26 L18 26 L18 7 L28 7 L28 26 L36 26 Z"
              fill="#fff3a8" opacity="0.9"/>
      </svg>
    `;

    bubbleEl = document.createElement("div");
    bubbleEl.id = "twt-bubble";
    bubbleEl.innerHTML = `
      <div class="twt-head">
        <span class="twt-step-badge" id="twt-counter">1 / ${TOTAL_STEPS} LÉPÉS</span>
        <button type="button" class="twt-close-x" id="twt-exit-btn">✕ Kilépés</button>
      </div>
      <div class="twt-title" id="twt-title"></div>
      <div class="twt-body" id="twt-body"></div>
      <div class="twt-nav">
        <span class="twt-action-hint" id="twt-hint"></span>
        <div style="display:flex; gap:10px; margin-left:auto;">
          <button type="button" class="twt-btn" id="twt-next-btn">Tovább ▶</button>
        </div>
      </div>
    `;

    completeEl = document.createElement("div");
    completeEl.id = "twt-complete";
    completeEl.innerHTML = `
      <div class="twt-complete-card">
        <h3>Bemutató teljesítve!</h3>
        <p>Minden alapmozdulatot kipróbáltál — a 9 lapos osztást, a tétválasztást, a húzást, az eldobást és a KÉSZ! befejezést is. Jó lapjárást, Kapitány!</p>
        <div style="display:flex; justify-content:center; gap:16px;">
          <button type="button" class="twt-btn" id="twt-start-real" style="min-width:190px; height:42px; font-size:17px;">▶ Játék indítása</button>
          <button type="button" class="twt-btn" id="twt-replay" style="min-width:185px; height:42px; font-size:17px;">↻ Újrajátszás</button>
        </div>
      </div>
    `;

    overlayEl.appendChild(targetRingEl);
    overlayEl.appendChild(arrowEl);
    overlayEl.appendChild(bubbleEl);
    overlayEl.appendChild(completeEl);
    content.appendChild(overlayEl);

    document.getElementById("twt-exit-btn").addEventListener("click", stop);
    document.getElementById("twt-next-btn").addEventListener("click", () => {
      if (stepIdx < STEPS.length - 1) {
        showStep(stepIdx + 1);
      } else {
        clearStepWatcher();
        bubbleEl.style.display = "none";
        arrowEl.style.display = "none";
        targetRingEl.style.display = "none";
        completeEl.classList.add("open");
      }
    });
    document.getElementById("twt-start-real").addEventListener("click", stop);
    document.getElementById("twt-replay").addEventListener("click", () => {
      completeEl.classList.remove("open");
      bubbleEl.style.display = "block";
      showStep(0);
    });
  }

  function showStep(idx) {
    clearStepWatcher();
    stepIdx = idx;
    const s = STEPS[idx];
    document.getElementById("twt-counter").textContent = `${idx + 1} / ${TOTAL_STEPS} LÉPÉS`;
    document.getElementById("twt-title").textContent = s.title;
    document.getElementById("twt-body").innerHTML = s.body;

    const hintEl = document.getElementById("twt-hint");
    const nextBtn = document.getElementById("twt-next-btn");
    if (s.interactive) {
      hintEl.textContent = s.actionHint || "👆 Kattints a nyíllal jelölt elemre!";
      hintEl.classList.add("show");
      nextBtn.style.display = "none";
    } else {
      hintEl.classList.remove("show");
      nextBtn.style.display = "inline-block";
      nextBtn.textContent = idx === STEPS.length - 1 ? "Befejezés ✓" : "Tovább ▶";
    }

    placeBubble(s.bubble);
    if (typeof s.onEnter === "function") s.onEnter();
    setTimeout(() => {
      if (isRunning && stepIdx === idx) pointAt(s.target, s.pad);
    }, 80);
  }

  function start() {
    if (isRunning) return;
    isRunning = true;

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
    clearStepWatcher();
    isRunning = false;
    const betBar = document.getElementById("bet-bar");
    if (betBar) betBar.style.visibility = "";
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
