/* ============================================================================
   eBookPirates – Trilógia (L_T_C_GEN_X_LCK_X_X_cd01)
   KÜLÖN TESZTELŐI OKTATÓ ANIMÁCIÓ (CSAK a Tesztindítóhoz! Élesben nem jelenik meg!)
   ============================================================================ */
window.TrilogiaTestWalkthrough = (function () {
  "use strict";

  let isRunning = false;
  let idx = 0;
  let overlay = null;
  let spot = null;
  let bubble = null;
  let hand = null;

  function ensureStyles() {
    if (document.getElementById("test-wt-styles")) return;
    const st = document.createElement("style");
    st.id = "test-wt-styles";
    st.textContent = `
      #test-wt-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        pointer-events: none;
      }
      #test-wt-spot {
        position: fixed;
        border: 3px solid #ffe484;
        border-radius: 12px;
        box-shadow: 0 0 0 9999px rgba(5, 3, 2, 0.72), 0 0 26px rgba(255, 224, 110, 0.95);
        transition: all 0.4s cubic-bezier(0.22, 0.85, 0.28, 1);
        pointer-events: none;
      }
      #test-wt-hand {
        position: fixed;
        width: 40px;
        height: 40px;
        background: url("../_shared/assets/images/pointer.png") center / contain no-repeat;
        filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 8px rgba(255, 224, 120, 0.85));
        transition: left 0.55s ease, top 0.55s ease;
        z-index: 10002;
        pointer-events: none;
      }
      #test-wt-bubble {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%);
        width: 700px;
        max-width: 94vw;
        padding: 20px 26px 18px 26px;
        border-radius: 14px;
        background: linear-gradient(180deg, #332012 0%, #170e07 100%);
        border: 2px solid #d4a74a;
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.94);
        color: #f6e7bd;
        font-family: Georgia, "Times New Roman", serif;
        z-index: 10003;
        pointer-events: auto;
        transition: top 0.3s ease, bottom 0.3s ease;
      }
      .tw-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid rgba(197, 155, 78, 0.35);
        padding-bottom: 6px;
        margin-bottom: 10px;
        font-size: 14px;
        font-weight: bold;
        letter-spacing: 0.08em;
        color: #ffe399;
      }
      .tw-close {
        background: transparent;
        border: 1px solid rgba(197, 155, 78, 0.45);
        color: #f0dfa8;
        border-radius: 6px;
        padding: 3px 10px;
        cursor: pointer;
        font-family: inherit;
        font-size: 14px;
      }
      .tw-title {
        font-size: 25px;
        font-weight: bold;
        color: #ffe7a8;
        margin: 0 0 8px 0;
      }
      .tw-body {
        font-style: italic;
        font-size: 21px;
        line-height: 1.45;
        color: #ead8ae;
        margin-bottom: 16px;
      }
      .tw-nav {
        display: flex;
        justify-content: space-between;
        gap: 10px;
      }
      .tw-btn {
        padding: 9px 22px;
        border-radius: 7px;
        border: 1.5px solid #e0b65c;
        background: linear-gradient(180deg, #8c6320 0%, #52360c 100%);
        color: #fff8de;
        font-family: inherit;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
      }
      .tw-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    `;
    document.head.appendChild(st);
  }

  const STEPS = [
    {
      title: "1. AI Ellenfelek nehézsége (Teszt-beállítás)",
      body: "Alapértelmezésben <strong>Automatikus (tét szerint)</strong> módban fut a játék — pontosan úgy, ahogy az éles portálon is (<em>1–10 Könnyű, 11–20 Normál, 21–30 Ravasz</em>). Ha célzottan egy adott AI szintet szeretnél tesztelni tét-függetlenül, itt fixen rögzítheted.",
      selector: "#opt-diff",
      bubblePos: "bottom"
    },
    {
      title: "2. Szerencse (LCK) képzettség szimulálása",
      body: "Élesben a rendszer a karakterlapról húzza be az <strong>LCK – Szerencse – %</strong> értéket (<em>1000 győzelmi pont = +0,1%</em>). Teszteld bátran a lépcsőket:<br>• <strong>0–50%:</strong> növekvő esély a szükséges színre (25%-tól a pontos figurára is).<br>• <strong>50%:</strong> szellemképes felső lap a Húzópaklin.<br>• <strong>51–59% / 60–69%:</strong> <em>jobb klikk</em> a Dobópaklira / Húzópaklira → legyezőben mutatja a felső lapokat (max. 10 lap).<br>• <strong>70 / 80 / 90%:</strong> ellenfelek lapjainak színei • <strong>95%:</strong> szellemképes figurák • <strong>99%:</strong> nyílt lapok (<em>95%-tól és Debug módban jobb klikkel nagyítva is megnézhetők</em>).",
      selector: "#opt-lck",
      bubblePos: "top",
      onEnter() {
        const inp = document.getElementById("opt-lck");
        const val = document.getElementById("opt-lck-val");
        if (inp && val) {
          inp.value = "55";
          val.textContent = "55,0%";
        }
      }
    },
    {
      title: "3. Debug mód: nyílt ellenfél-lapok",
      body: "Ha bepipálod ezt a négyzetet, az asztalnál <strong>láthatóvá válnak Vöröskarom, Árnyék és Vasgyúró lapjai</strong>. Így ellenőrizheted, hogy az AI-k valóban ésszerűen gyűjtenek és egymás ellen is blokkolnak.",
      selector: ".check-row",
      bubblePos: "top"
    },
    {
      title: "4. Indítás és játékbeli beállítások",
      body: "A <strong>▶ Játék indítása</strong> gombbal indul a teszt. Az ellenfelek sebessége (<em>Lassú 1s / Normál 0,85s / Gyors 0,6s</em>), a Zene/Hang és a karakter-arc már magában a játékban — az <strong>Indító Panelen</strong> és a jobb felső <strong>Beállítások</strong> ikon alatt — érhető el.",
      selector: "#btn-start",
      bubblePos: "top"
    }
  ];

  function focusEl(sel) {
    let el = document.querySelector(sel);
    if (!el) return;
    if (sel === "#opt-lck" || sel === "#opt-diff") {
      const fld = el.closest(".field");
      if (fld) el = fld;
    }
    const r = el.getBoundingClientRect();
    const pad = 10;
    spot.style.left = `${r.left - pad}px`;
    spot.style.top = `${r.top - pad}px`;
    spot.style.width = `${r.width + pad * 2}px`;
    spot.style.height = `${r.height + pad * 2}px`;
    hand.style.left = `${r.right - 22}px`;
    hand.style.top = `${r.top + r.height / 2}px`;
  }

  function show(i) {
    idx = i;
    const s = STEPS[i];
    document.getElementById("tw-step-lbl").textContent = `TESZTELŐI ÚTMUTATÓ • ${i + 1} / ${STEPS.length}`;
    document.getElementById("tw-title").textContent = s.title;
    document.getElementById("tw-body").innerHTML = s.body;
    document.getElementById("tw-prev").disabled = i === 0;
    document.getElementById("tw-next").textContent = i === STEPS.length - 1 ? "Kész ✓" : "Tovább ▶";
    const cardEl = document.querySelector(".launcher-card");
    const cardRect = cardEl ? cardEl.getBoundingClientRect() : null;
    const availRight = cardRect ? Math.floor(window.innerWidth - cardRect.right - 36) : 0;

    if (cardRect && availRight >= 280) {
      const boxW = Math.min(420, availRight);
      bubble.style.width = `${boxW}px`;
      bubble.style.left = `${Math.round(cardRect.right + 18)}px`;
      bubble.style.top = "50%";
      bubble.style.bottom = "auto";
      bubble.style.transform = "translateY(-50%)";
      bubble.style.minHeight = "340px";
      bubble.style.display = "flex";
      bubble.style.flexDirection = "column";
      bubble.style.justifyContent = "space-between";
    } else if (s.bubblePos === "top") {
      bubble.style.width = "640px";
      bubble.style.left = "50%";
      bubble.style.top = "12px";
      bubble.style.bottom = "auto";
      bubble.style.transform = "translateX(-50%)";
      bubble.style.minHeight = "auto";
      bubble.style.display = "block";
    } else {
      bubble.style.width = "640px";
      bubble.style.left = "50%";
      bubble.style.top = "auto";
      bubble.style.bottom = "20px";
      bubble.style.transform = "translateX(-50%)";
      bubble.style.minHeight = "auto";
      bubble.style.display = "block";
    }
    if (typeof s.onEnter === "function") s.onEnter();
    focusEl(s.selector);
  }

  function start() {
    if (isRunning) return;
    isRunning = true;
    ensureStyles();

    overlay = document.createElement("div");
    overlay.id = "test-wt-overlay";
    spot = document.createElement("div");
    spot.id = "test-wt-spot";
    hand = document.createElement("div");
    hand.id = "test-wt-hand";
    bubble = document.createElement("div");
    bubble.id = "test-wt-bubble";
    bubble.innerHTML = `
      <div class="tw-top">
        <span id="tw-step-lbl"></span>
        <button type="button" class="tw-close" id="tw-close">✕ Bezárás</button>
      </div>
      <div class="tw-title" id="tw-title"></div>
      <div class="tw-body" id="tw-body"></div>
      <div class="tw-nav">
        <button type="button" class="tw-btn" id="tw-prev">◀ Vissza</button>
        <button type="button" class="tw-btn" id="tw-next">Tovább ▶</button>
      </div>
    `;

    overlay.appendChild(spot);
    overlay.appendChild(hand);
    overlay.appendChild(bubble);
    document.body.appendChild(overlay);

    document.getElementById("tw-close").addEventListener("click", stop);
    document.getElementById("tw-prev").addEventListener("click", () => { if (idx > 0) show(idx - 1); });
    document.getElementById("tw-next").addEventListener("click", () => {
      if (idx < STEPS.length - 1) show(idx + 1);
      else stop();
    });
    show(0);
  }

  function stop() {
    isRunning = false;
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
  }

  return { start, stop };
})();
