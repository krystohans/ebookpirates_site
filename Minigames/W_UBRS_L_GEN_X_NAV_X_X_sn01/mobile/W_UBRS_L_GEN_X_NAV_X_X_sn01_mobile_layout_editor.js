/**
 * W_UBRS_L_GEN_X_NAV_X_X_sn01 — Mobil Pozicionáló & Szabad Méretező Szerkesztő (?layoutEdit=1)
 * Szabadon mozgatható (drag) és külön X/Y méretezhető (sarok-húzás / Sz & M csúszka / Shift = aránytartó),
 * 1-kattintásos JSON exporttal!
 */
(function () {
  "use strict";
  if (new URLSearchParams(window.location.search).get("layoutEdit") !== "1") return;

  const STORAGE_KEY = "sonar_mobile_layout_v3";
  const TARGETS = [
    { id: "btn-mode-sonar",   label: "Szonár gomb" },
    { id: "lbl-mode-sonar",   label: "Szonár felirat" },
    { id: "btn-mode-map",     label: "Térkép gomb" },
    { id: "lbl-mode-map",     label: "Térkép felirat" },
    { id: "btn-mode-route",   label: "Útvonal gomb" },
    { id: "lbl-mode-route",   label: "Útvonal felirat" },
    { id: "btn-mode-start",   label: "Start gomb" },
    { id: "lbl-mode-start",   label: "Start felirat" },
    { id: "mini-hp",          label: "Szerkezet (HP)" },
    { id: "crt-stage",        label: "Nagy CRT" },
    { id: "mini-crt-wrap",    label: "Kicsi CRT" },
    { id: "btn-an-mobile",    label: "AN kapcsoló" },
    { id: "lbl-an",           label: "AN felirat" },
    { id: "btn-num-ps",       label: "Pillanatkép gomb" },
    { id: "lbl-ps",           label: "Pillanatkép felirat" },
    { id: "osc-touch-wrap",   label: "Oszcilloszkóp" },
    { id: "numpad-grid",      label: "1–6 Számgombok" },
    { id: "mini-sonar",       label: "Szonár számláló" },
    { id: "btn-topbar-arrow", label: "Topbar nyíl" }
  ];

  window.addEventListener("load", () => {
    setTimeout(initEditor, 220);
  });

  function initEditor() {
    const getStageRect = () => {
      const st = document.getElementById("mobile-stage");
      return st ? st.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    };
    const W = () => getStageRect().width;
    const H = () => getStageRect().height;

    const style = document.createElement("style");
    style.textContent = `
      .le-item {
        outline: 1.5px dashed rgba(255, 215, 0, 0.75) !important;
        cursor: move !important;
        touch-action: none !important;
      }
      .le-item.le-selected {
        outline: 2.5px solid #39ff14 !important;
        box-shadow: 0 0 14px rgba(57, 255, 20, 0.65) !important;
        z-index: 80 !important;
      }
      .le-handle {
        position: absolute;
        right: -7px;
        bottom: -7px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #ffd700;
        border: 2px solid #140c05;
        cursor: nwse-resize;
        z-index: 95;
        display: none;
        box-shadow: 0 0 6px rgba(0,0,0,0.9);
      }
      .le-item.le-selected > .le-handle { display: block; }
      #le-bar {
        position: fixed;
        left: 50%;
        bottom: 6px;
        transform: translateX(-50%);
        z-index: 9999;
        background: rgba(12, 10, 8, 0.95);
        border: 1.5px solid #ffd700;
        border-radius: 9px;
        padding: 5px 9px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        color: #f3e0b5;
        box-shadow: 0 6px 20px rgba(0,0,0,0.92);
        white-space: nowrap;
      }
      .le-row {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      #le-bar button {
        background: #2b2114;
        border: 1px solid #c99a4b;
        color: #f3e0b5;
        border-radius: 5px;
        padding: 2px 6px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }
      #le-bar button.le-ok {
        background: #174c25;
        border-color: #39ff14;
        color: #c8ffba;
      }
    `;
    document.head.appendChild(style);

    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) {}

    const state = {};
    let selectedId = null;

    const initialRects = {};
    const mapPanel = document.getElementById("right-map-panel");
    const wasMapHidden = mapPanel && mapPanel.classList.contains("hidden");
    if (wasMapHidden) mapPanel.classList.remove("hidden");

    TARGETS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (!el) return;
      const cs = window.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      // Kiolvassuk az aktuális CSS scale-t, ha van
      let sx = 1, sy = 1;
      if (cs.transform && cs.transform !== "none") {
        const m = cs.transform.match(/matrix\(([^)]+)\)/);
        if (m) {
          const parts = m[1].split(",").map(Number);
          if (parts.length >= 4) { sx = +(parts[0] || 1).toFixed(2); sy = +(parts[3] || 1).toFixed(2); }
        }
      }
      const sr = getStageRect();
      initialRects[t.id] = {
        leftPct: +(((r.left - sr.left) / sr.width) * 100).toFixed(2),
        topPct: +(((r.top - sr.top) / sr.height) * 100).toFixed(2),
        wPx: Math.max(20, Math.round(r.width / (sx || 1))),
        hPx: Math.max(16, Math.round(r.height / (sy || 1))),
        scaleX: sx,
        scaleY: sy
      };
    });

    if (wasMapHidden) mapPanel.classList.add("hidden");

    TARGETS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (!el || !initialRects[t.id]) return;

      const cur = saved[t.id]
        ? { ...initialRects[t.id], ...saved[t.id] }
        : { ...initialRects[t.id] };
      state[t.id] = cur;

      el.classList.add("le-item");
      el.style.position = "fixed";
      el.style.margin = "0";
      el.style.right = "auto";
      el.style.bottom = "auto";
      el.style.transformOrigin = "top left";
      applyElem(el, cur);

      const handle = document.createElement("div");
      handle.className = "le-handle";
      handle.title = "Húzd szabad X/Y méretezéshez (Shift = aránytartó)";
      el.appendChild(handle);

      el.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
      }, true);

      el.addEventListener("pointerdown", (e) => {
        if (e.target === handle) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        selectElem(t.id);
        el.setPointerCapture(e.pointerId);
        const startX = e.clientX;
        const startY = e.clientY;
        const origL = cur.leftPct;
        const origT = cur.topPct;

        const onMove = (ev) => {
          cur.leftPct = +(origL + ((ev.clientX - startX) / W()) * 100).toFixed(2);
          cur.topPct  = +(origT + ((ev.clientY - startY) / H()) * 100).toFixed(2);
          applyElem(el, cur);
          updateReadout();
        };
        const onUp = () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
          persist();
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
      }, true);

      // Szabad X/Y sarok-méretezés (Shift = aránytartó!)
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        selectElem(t.id);
        handle.setPointerCapture(e.pointerId);
        const startX = e.clientX;
        const startY = e.clientY;
        const origSX = cur.scaleX || 1;
        const origSY = cur.scaleY || 1;
        const baseW = Math.max(30, cur.wPx || 80);
        const baseH = Math.max(20, cur.hPx || 40);

        const onMove = (ev) => {
          const dx = (ev.clientX - startX) / baseW;
          const dy = (ev.clientY - startY) / baseH;
          if (ev.shiftKey) {
            const d = (dx + dy) / 2;
            cur.scaleX = +Math.max(0.35, Math.min(2.5, origSX + d)).toFixed(2);
            cur.scaleY = +Math.max(0.35, Math.min(2.5, origSY + d)).toFixed(2);
          } else {
            cur.scaleX = +Math.max(0.35, Math.min(2.5, origSX + dx)).toFixed(2);
            cur.scaleY = +Math.max(0.35, Math.min(2.5, origSY + dy)).toFixed(2);
          }
          applyElem(el, cur);
          updateReadout();
        };
        const onUp = () => {
          handle.removeEventListener("pointermove", onMove);
          handle.removeEventListener("pointerup", onUp);
          persist();
        };
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
      }, true);
    });

    function applyElem(el, cur) {
      el.style.left = `${cur.leftPct}%`;
      el.style.top = `${cur.topPct}%`;
      el.style.transform = `scale(${cur.scaleX || 1}, ${cur.scaleY || 1})`;
    }

    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }

    // Húzható lebegő szerkesztősáv finom X/Y pozíció + Sz/M méret csúszkákkal!
    const bar = document.createElement("div");
    bar.id = "le-bar";
    bar.innerHTML = `
      <div class="le-row">
        <span id="le-drag" title="Húzd el bárhová!" style="cursor:grab;padding:0 3px;color:#ffd700;font-size:14px;font-weight:bold;">⠿</span>
        <span id="le-info" style="color:#ffd700;font-weight:bold;">✎ Kattints egy elemre!</span>
        <span style="display:inline-flex;gap:2px;margin-left:auto;">
          <button id="le-nudge-l" type="button" title="Balra -0.05% (←)">◀</button>
          <button id="le-nudge-u" type="button" title="Fel -0.05% (↑)">▲</button>
          <button id="le-nudge-d" type="button" title="Le +0.05% (↓)">▼</button>
          <button id="le-nudge-r" type="button" title="Jobbra +0.05% (→)">▶</button>
        </span>
        <button id="le-toggle-map" type="button" title="Térkép 1–6 gombok mutatása/rejtése">🗺 1–6</button>
        <button id="le-reset" type="button" title="Visszaállítás alaphelyzetbe">↺</button>
        <button id="le-copy" type="button" class="le-ok">📋 Másolás</button>
      </div>
      <div class="le-row">
        <label style="display:inline-flex;align-items:center;gap:3px;">
          X:
          <input id="le-x" type="range" min="0" max="100" step="0.05" value="0" style="width:92px;accent-color:#39ff14;" />
          <span id="le-x-val" style="min-width:42px;">0.00%</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:3px;">
          Y:
          <input id="le-y" type="range" min="0" max="100" step="0.05" value="0" style="width:92px;accent-color:#f97316;" />
          <span id="le-y-val" style="min-width:42px;">0.00%</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:3px;">
          Sz:
          <input id="le-sx" type="range" min="35" max="240" value="100" style="width:52px;accent-color:#ffd700;" />
          <span id="le-sx-val">100%</span>
        </label>
        <label style="display:inline-flex;align-items:center;gap:3px;">
          M:
          <input id="le-sy" type="range" min="35" max="240" value="100" style="width:52px;accent-color:#38bdf8;" />
          <span id="le-sy-val">100%</span>
        </label>
      </div>
    `;
    document.body.appendChild(bar);

    const dragGrip = bar.querySelector("#le-drag");
    bar.style.cursor = "grab";
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, input")) return;
      e.preventDefault();
      e.stopPropagation();
      bar.style.cursor = "grabbing";
      bar.setPointerCapture(e.pointerId);
      const r = bar.getBoundingClientRect();
      bar.style.transform = "none";
      bar.style.bottom = "auto";
      bar.style.left = `${r.left}px`;
      bar.style.top = `${r.top}px`;
      const ox = e.clientX - r.left;
      const oy = e.clientY - r.top;
      const onMove = (ev) => {
        bar.style.left = `${Math.max(4, Math.min(W() - r.width - 4, ev.clientX - ox))}px`;
        bar.style.top  = `${Math.max(4, Math.min(H() - r.height - 4, ev.clientY - oy))}px`;
      };
      const onUp = () => {
        bar.style.cursor = "grab";
        try { bar.releasePointerCapture(e.pointerId); } catch (_) {}
        bar.removeEventListener("pointermove", onMove);
        bar.removeEventListener("pointerup", onUp);
      };
      bar.addEventListener("pointermove", onMove);
      bar.addEventListener("pointerup", onUp);
    });

    const infoEl = bar.querySelector("#le-info");
    const xInp = bar.querySelector("#le-x");
    const xVal = bar.querySelector("#le-x-val");
    const yInp = bar.querySelector("#le-y");
    const yVal = bar.querySelector("#le-y-val");
    const sxInp = bar.querySelector("#le-sx");
    const sxVal = bar.querySelector("#le-sx-val");
    const syInp = bar.querySelector("#le-sy");
    const syVal = bar.querySelector("#le-sy-val");

    function selectElem(id) {
      selectedId = id;
      TARGETS.forEach((t) => {
        document.getElementById(t.id)?.classList.toggle("le-selected", t.id === id);
      });
      if (document.activeElement && document.activeElement.tagName === "INPUT") {
        document.activeElement.blur();
      }
      window.focus();
      updateReadout();
    }

    function updateReadout() {
      if (!selectedId || !state[selectedId]) return;
      const meta = TARGETS.find((t) => t.id === selectedId);
      const c = state[selectedId];
      infoEl.textContent = `${meta ? meta.label : selectedId} (${c.leftPct}%, ${c.topPct}%)`;
      xInp.value = c.leftPct; xVal.textContent = `${Number(c.leftPct).toFixed(2)}%`;
      yInp.value = c.topPct;  yVal.textContent = `${Number(c.topPct).toFixed(2)}%`;
      const px = Math.round((c.scaleX || 1) * 100);
      const py = Math.round((c.scaleY || 1) * 100);
      sxInp.value = px; sxVal.textContent = `${px}%`;
      syInp.value = py; syVal.textContent = `${py}%`;
    }

    xInp.addEventListener("input", () => {
      if (!selectedId || !state[selectedId]) return;
      state[selectedId].leftPct = +Number(xInp.value).toFixed(2);
      applyElem(document.getElementById(selectedId), state[selectedId]);
      updateReadout();
      persist();
    });
    yInp.addEventListener("input", () => {
      if (!selectedId || !state[selectedId]) return;
      state[selectedId].topPct = +Number(yInp.value).toFixed(2);
      applyElem(document.getElementById(selectedId), state[selectedId]);
      updateReadout();
      persist();
    });
    sxInp.addEventListener("input", () => {
      if (!selectedId || !state[selectedId]) return;
      state[selectedId].scaleX = +(Number(sxInp.value) / 100).toFixed(2);
      applyElem(document.getElementById(selectedId), state[selectedId]);
      updateReadout();
      persist();
    });
    syInp.addEventListener("input", () => {
      if (!selectedId || !state[selectedId]) return;
      state[selectedId].scaleY = +(Number(syInp.value) / 100).toFixed(2);
      applyElem(document.getElementById(selectedId), state[selectedId]);
      updateReadout();
      persist();
    });

    function nudgeSelected(dx, dy) {
      if (!selectedId || !state[selectedId]) return;
      const c = state[selectedId];
      c.leftPct = +(c.leftPct + dx).toFixed(2);
      c.topPct = +(c.topPct + dy).toFixed(2);
      applyElem(document.getElementById(selectedId), c);
      updateReadout();
      persist();
    }

    bar.querySelector("#le-nudge-l").addEventListener("click", () => nudgeSelected(-0.05, 0));
    bar.querySelector("#le-nudge-r").addEventListener("click", () => nudgeSelected(0.05, 0));
    bar.querySelector("#le-nudge-u").addEventListener("click", () => nudgeSelected(0, -0.05));
    bar.querySelector("#le-nudge-d").addEventListener("click", () => nudgeSelected(0, 0.05));

    [xInp, yInp, sxInp, syInp].forEach((inp) => inp.addEventListener("change", () => { inp.blur(); window.focus(); }));

    window.addEventListener("keydown", (e) => {
      if (!selectedId || !state[selectedId]) return;
      const step = e.shiftKey ? 0.5 : 0.05;
      if (e.key === "ArrowLeft")       { e.preventDefault(); e.stopPropagation(); nudgeSelected(-step, 0); }
      else if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); nudgeSelected(step, 0); }
      else if (e.key === "ArrowUp")    { e.preventDefault(); e.stopPropagation(); nudgeSelected(0, -step); }
      else if (e.key === "ArrowDown")  { e.preventDefault(); e.stopPropagation(); nudgeSelected(0, step); }
    }, true);

    let showingMap = false;
    bar.querySelector("#le-toggle-map").addEventListener("click", () => {
      showingMap = !showingMap;
      document.getElementById("right-sonar-panel")?.classList.toggle("hidden", showingMap);
      document.getElementById("right-map-panel")?.classList.toggle("hidden", !showingMap);
      bar.querySelector("#le-toggle-map").textContent = showingMap ? "📡 Szonár" : "🗺 1–6";
    });

    bar.querySelector("#le-reset").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    });

    bar.querySelector("#le-copy").addEventListener("click", () => {
      const out = {};
      Object.keys(state).forEach((k) => {
        out[k] = {
          left: state[k].leftPct + "%",
          top: state[k].topPct + "%",
          scaleX: state[k].scaleX,
          scaleY: state[k].scaleY
        };
      });
      const txt = JSON.stringify(out, null, 2);
      navigator.clipboard?.writeText(txt).catch(() => {});
      const btn = bar.querySelector("#le-copy");
      btn.textContent = "✓ Másolva!";
      setTimeout(() => { btn.textContent = "📋 Másolás"; }, 1800);
      console.log("SONAR_MOBILE_LAYOUT:", txt);
    });
  }
})();
