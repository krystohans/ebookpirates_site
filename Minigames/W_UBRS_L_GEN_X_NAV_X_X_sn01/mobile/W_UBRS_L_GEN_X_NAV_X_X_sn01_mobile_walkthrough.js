/**
 * W_UBRS_L_GEN_X_NAV_X_X_sn01 — Mobil Valódi Játékmenet-alapú Interaktív Bemutató
 * Kompakt, intelligensen félreugró steampunk kártyával (soha nem takarja ki a CRT-t vagy a kiemelt gombot!).
 */
window.SonarMobileWalkthrough = (function () {
  "use strict";

  let running = false;
  let stepIdx = 0;
  let wrap = null;
  let ring = null;
  let arrow = null;
  let card = null;
  let activeCleanup = null;

  const STEPS = [
    {
      target: "#crt-stage",
      dock: "left",
      title: "1. A küldetés célja",
      body: "Juttasd át a jobb oldali <strong>zöld hajót</strong> a ködös zátonyokon a bal oldali <strong>célvonalra</strong>! Ha a világító <strong>bónusz ikon</strong> (láda/hordó/palack) sorában érsz át, extra jutalmat kapsz.",
      waitClick: false
    },
    {
      target: "#let-crt-canvas",
      dock: "left",
      title: "2. Lőj egy Szonár-jelet!",
      body: "<strong>Koppints a CRT rács egyik mezőjére!</strong> A felbukkanó szám megmutatja, hány <strong>szikla</strong> rejtőzik a szomszédos mezőkön (<strong>0</strong> = teljesen tiszta környék).",
      waitClick: true,
      clickDelay: 650
    },
    {
      target: "#osc-touch-wrap",
      dock: "left",
      title: "3. Szonár hatósugár (1 → 2 → 3)",
      body: "Koppints a kék <strong>Oszcilloszkópra</strong>! Magasabb fokozaton nagyobb területet látsz be egy pinggel, de több csíkot fogyaszt a kék <strong>Szonár-sávból</strong>.",
      waitClick: true,
      clickDelay: 350
    },
    {
      target: "#btn-num-ps",
      dock: "left",
      title: "4. Pillanatkép & Kicsi CRT",
      body: "A szonár-számok idővel elhalványulnak. Koppints a <strong>gyöngyház gombra</strong>: rögzíti a képet a jobb felső <strong>Kicsi CRT</strong>-re (amire bökve bármikor visszahozhatod halványan!).",
      waitClick: true,
      clickDelay: 350
    },
    {
      target: "#btn-mode-map",
      dock: "right",
      title: "5. Térkép: Sziklák jelölése",
      body: "Koppints a <strong>Térkép</strong> gombra! Ebben a módban <strong>X</strong>-szel megjelölheted a gyanús sziklákat a CRT-n, jobb oldalon pedig az <strong>1–6</strong> gombokkal számokat is felírhatsz.",
      waitClick: true,
      clickDelay: 320
    },
    {
      target: "#btn-mode-route",
      dock: "right",
      title: "6. Útvonal rajzolása (Drag & Draw)",
      body: "Koppints az <strong>Útvonal</strong> gombra! Utána a hajótól indulva egyszerű <strong>ujjhúzással</strong> (vagy böködéssel) berajzolhatod a biztonságos utat a célvonalig.",
      waitClick: true,
      clickDelay: 320
    },
    {
      target: "#btn-mode-start",
      dock: "right",
      title: "7. Start, Szerkezet & AN",
      body: "Ha kész az útvonal, a zöld <strong>Start</strong> elindítja a hajót! Ütközésnél pirosan villan a <strong>Szerkezet</strong> sávod. Ha elakadsz, a bal felső <strong>AN</strong> kapcsoló átvisz (0 pontért). Jó szelet!",
      waitClick: false
    }
  ];

  function ensureDom() {
    if (wrap) return;
    const style = document.createElement("style");
    style.textContent = `
      @keyframes smwBounce {
        0%, 100% { transform: translate(-50%, 0); }
        50% { transform: translate(-50%, -6px); }
      }
      #smw-wrap { position: fixed; inset: 0; z-index: 120; pointer-events: none; }
      #smw-ring {
        position: fixed; border: 2.5px solid #ffd700; border-radius: 12px;
        box-shadow: 0 0 16px rgba(255, 215, 0, 0.85), inset 0 0 8px rgba(255, 215, 0, 0.3);
        pointer-events: none; transition: all 0.22s ease;
      }
      #smw-arrow {
        position: fixed; width: 28px; height: 28px; pointer-events: none;
        animation: smwBounce 0.9s ease-in-out infinite;
        filter: drop-shadow(0 3px 6px rgba(0,0,0,0.9));
      }
      #smw-card {
        position: fixed;
        width: min(260px, 34vw);
        background: #120d08 url('https://storage.googleapis.com/kalozsziget-assets/Minigames/W_UBRS_L_GEN_X_NAV_X_X_sn01/mobile/assets/images/mobile_panel_bg.jpg') center center / cover no-repeat;
        border-style: solid;
        border-width: 10px;
        border-image-source: url('https://storage.googleapis.com/kalozsziget-assets/Minigames/W_UBRS_L_GEN_X_NAV_X_X_sn01/mobile/assets/images/mobile_frame_thin.png');
        border-image-slice: 96;
        border-image-repeat: stretch;
        padding: 8px 10px;
        color: #f3e0b5;
        box-shadow: 0 12px 32px rgba(0,0,0,0.94);
        pointer-events: auto;
        font-family: 'Segoe UI', Tahoma, sans-serif;
        font-size: 11.5px;
        line-height: 1.38;
        transition: left 0.2s ease, right 0.2s ease, top 0.2s ease;
      }
    `;
    document.head.appendChild(style);

    wrap = document.createElement("div");
    wrap.id = "smw-wrap";
    wrap.style.display = "none";

    ring = document.createElement("div");
    ring.id = "smw-ring";

    arrow = document.createElement("div");
    arrow.id = "smw-arrow";
    arrow.innerHTML = `<svg viewBox="0 0 32 32" width="28" height="28"><path d="M16 4 L16 24 M8 17 L16 26 L24 17" stroke="#ffd700" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    card = document.createElement("div");
    card.id = "smw-card";

    wrap.appendChild(ring);
    wrap.appendChild(arrow);
    wrap.appendChild(card);
    document.body.appendChild(wrap);
  }

  function clearStepListener() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function positionHighlight(el, dock) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    ring.style.left = `${r.left - 3}px`;
    ring.style.top = `${r.top - 3}px`;
    ring.style.width = `${r.width + 6}px`;
    ring.style.height = `${r.height + 6}px`;

    arrow.style.left = `${r.left + r.width / 2}px`;
    arrow.style.top = `${Math.max(4, r.top - 30)}px`;

    // Intelligens, nem-kitakaró dokkolás: mindig az ELLENKEZŐ szabad oldalra ül!
    card.style.top = "50%";
    card.style.transform = "translateY(-50%)";
    if (dock === "left") {
      card.style.left = "max(14px, env(safe-area-inset-left))";
      card.style.right = "auto";
    } else {
      card.style.left = "auto";
      card.style.right = "max(14px, env(safe-area-inset-right))";
    }
  }

  function renderStep() {
    clearStepListener();
    if (!running || stepIdx >= STEPS.length) {
      stop();
      return;
    }
    const s = STEPS[stepIdx];
    const el = document.querySelector(s.target);
    positionHighlight(el, s.dock);

    const isLast = stepIdx === STEPS.length - 1;
    const t = (k, fb) => {
      const v = window.SonarI18n?.t?.(k);
      return (v && v !== k) ? v : fb;
    };
    const n = stepIdx + 1;
    const title = t(`mob_wt_${n}_t`, s.title);
    const body = t(`mob_wt_${n}_b`, s.body);
    const btnLbl = isLast ? t("mob_wt_done", "Kész ✓") : t("mob_wt_next", "Tovább →");
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;border-bottom:1px solid rgba(201,154,75,0.35);padding-bottom:4px;">
        <strong style="font-family:'BriskB',Georgia,serif;color:#d4a84f;font-size:13px;">${title}</strong>
        <button id="smw-exit" type="button" style="background:#3a1d0d;border:1px solid #c99a4b;color:#f3e0b5;border-radius:5px;padding:1px 6px;font-size:10px;font-weight:bold;cursor:pointer;flex-shrink:0;">✕</button>
      </div>
      <div style="color:#ebd8b2;margin-bottom:8px;">${body}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <span style="font-size:10.5px;color:#b89f72;">${n} / ${STEPS.length}</span>
        <button id="smw-next" type="button" style="background:#174a24;border:1.5px solid #39ff14;color:#c8ffba;border-radius:6px;padding:3px 10px;font-size:11px;font-weight:bold;cursor:pointer;">${btnLbl}</button>
      </div>
    `;

    card.querySelector("#smw-exit").addEventListener("click", stop);
    card.querySelector("#smw-next").addEventListener("click", next);

    if (s.waitClick && el) {
      const onTargetClick = () => {
        setTimeout(() => { if (running) next(); }, s.clickDelay || 320);
      };
      el.addEventListener("click", onTargetClick, { once: true });
      activeCleanup = () => el.removeEventListener("click", onTargetClick);
    }
  }

  function next() {
    stepIdx++;
    renderStep();
  }

  function start() {
    ensureDom();
    window.SonarLetParticles?.finishMorphNow?.();
    running = true;
    stepIdx = 0;
    wrap.style.display = "block";
    renderStep();
  }

  function stop() {
    clearStepListener();
    running = false;
    if (wrap) wrap.style.display = "none";
  }

  window.addEventListener("resize", () => {
    if (running && STEPS[stepIdx]) {
      positionHighlight(document.querySelector(STEPS[stepIdx].target), STEPS[stepIdx].dock);
    }
  });

  return { start, stop, refresh: renderStep, isRunning: () => running };
})();
