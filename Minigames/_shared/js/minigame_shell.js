/* ==========================================================================
   eBookPirates / Kalózsziget – Egységes Minijáték Keret JS (Minigame Shell)
   ========================================================================== */
(function () {
  "use strict";

  const STAGE_W = 1920;
  const STAGE_H = 900;

  function fitStage() {
    const vp = document.getElementById("mg-viewport");
    const stage = document.getElementById("mg-stage");
    if (!vp || !stage) return;
    const cs = window.getComputedStyle(vp);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const availW = Math.max(100, vp.clientWidth - padX);
    const availH = Math.max(100, vp.clientHeight - padY);
    const scale = Math.min(availW / STAGE_W, availH / STAGE_H);
    stage.style.transform = `scale(${scale})`;
  }

  function initHeader(opts) {
    const wrap = document.getElementById("mg-header-wrap");
    const toggle = document.getElementById("mg-header-toggle");
    if (!wrap || !toggle) return;

    if (opts && opts.startCollapsed === true) {
      wrap.classList.add("collapsed");
    } else {
      wrap.classList.remove("collapsed");
    }

    toggle.addEventListener("click", () => {
      wrap.classList.toggle("collapsed");
    });

    const titleEl = document.getElementById("mg-header-title");
    if (titleEl && opts && opts.gameTitle) {
      titleEl.textContent = opts.gameTitle;
    }

    const backBtn = document.getElementById("mg-btn-launcher");
    if (backBtn && opts && opts.launcherUrl) {
      backBtn.addEventListener("click", () => {
        window.location.href = opts.launcherUrl;
      });
    }
  }

  function initAudioFaders(containerId, initialValues, onChange, opts) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const isHorizontal = !!(opts && opts.horizontal);
    const useIcons = !!(opts && opts.useIcons);
    const iconBase = (opts && opts.iconBase) || "../_shared/assets/images/";
    const state = {
      music: initialValues && typeof initialValues.music === "number" ? initialValues.music : 0.4,
      sfx: initialValues && typeof initialValues.sfx === "number" ? initialValues.sfx : 0.7
    };

    const defs = [
      { key: "music", label: "Zene", icon: "icon_music.png", iconMute: "icon_music_mute.png", title: "Zene némítása / visszakapcsolása" },
      { key: "sfx", label: "Hang", icon: "icon_sound.png", iconMute: "icon_sound_mute.png", title: "Hangok némítása / visszakapcsolása" }
    ];

    container.classList.add("mg-fader-group");
    if (isHorizontal) container.classList.add("horizontal");
    container.innerHTML = "";

    defs.forEach((d) => {
      const col = document.createElement("div");
      col.className = "mg-fader-col";

      let iconImg = null;
      let lastNonZero = state[d.key] > 0.01 ? state[d.key] : 0.5;
      let headerEl;

      if (useIcons) {
        const iconBtn = document.createElement("button");
        iconBtn.type = "button";
        iconBtn.className = "mg-fader-icon-btn";
        iconBtn.title = d.title;
        iconImg = document.createElement("img");
        iconImg.src = iconBase + (state[d.key] <= 0.01 ? d.iconMute : d.icon);
        iconImg.alt = d.label;
        iconBtn.appendChild(iconImg);
        headerEl = iconBtn;
      } else {
        const lbl = document.createElement("div");
        lbl.className = "mg-fader-label";
        lbl.textContent = d.label;
        headerEl = lbl;
      }

      const track = document.createElement("div");
      track.className = "mg-fader-track";

      const slot = document.createElement("div");
      slot.className = "mg-fader-slot";

      const knob = document.createElement("div");
      knob.className = "mg-fader-knob";

      const valEl = document.createElement("div");
      valEl.className = "mg-fader-val";

      track.appendChild(slot);
      track.appendChild(knob);
      col.appendChild(headerEl);
      col.appendChild(track);
      col.appendChild(valEl);
      container.appendChild(col);

      const applyVal = (v) => {
        const cl = Math.max(0, Math.min(1, v));
        state[d.key] = cl;
        if (cl > 0.01) lastNonZero = cl;
        if (iconImg) {
          iconImg.src = iconBase + (cl <= 0.01 ? d.iconMute : d.icon);
        }
        if (isHorizontal) {
          const pct = 8 + cl * 84;
          knob.style.left = `${pct}%`;
          knob.style.top = "50%";
        } else {
          const pct = 8 + (1 - cl) * 84;
          knob.style.top = `${pct}%`;
          knob.style.left = "50%";
        }
        valEl.textContent = `${Math.round(cl * 100)}%`;
        if (typeof onChange === "function") {
          onChange(d.key, cl, { ...state });
        }
      };

      if (useIcons) {
        headerEl.addEventListener("click", () => {
          applyVal(state[d.key] <= 0.01 ? lastNonZero : 0);
        });
      }

      const updateFromPointer = (e) => {
        const r = track.getBoundingClientRect();
        const raw = isHorizontal
          ? (e.clientX - r.left) / r.width
          : 1 - (e.clientY - r.top) / r.height;
        applyVal(raw);
      };

      knob.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        knob.setPointerCapture(e.pointerId);
        knob.classList.add("dragging");
        updateFromPointer(e);
      });

      knob.addEventListener("pointermove", (e) => {
        if (knob.hasPointerCapture(e.pointerId)) {
          updateFromPointer(e);
        }
      });

      knob.addEventListener("pointerup", (e) => {
        if (knob.hasPointerCapture(e.pointerId)) {
          knob.releasePointerCapture(e.pointerId);
          knob.classList.remove("dragging");
        }
      });

      track.addEventListener("pointerdown", (e) => {
        if (e.target === track || e.target === slot) {
          updateFromPointer(e);
        }
      });

      applyVal(state[d.key]);
    });

    return state;
  }

  window.MinigameShell = {
    init(opts) {
      initHeader(opts || {});
      fitStage();
      window.addEventListener("resize", fitStage);
      const vp = document.getElementById("mg-viewport");
      if (vp && typeof ResizeObserver !== "undefined") {
        new ResizeObserver(fitStage).observe(vp);
      }
    },
    initAudioFaders
  };
})();
