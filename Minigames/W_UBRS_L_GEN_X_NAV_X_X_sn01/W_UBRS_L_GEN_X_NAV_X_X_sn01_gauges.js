/**
 * W_UBRS_L_GEN_X_NAV_X_X_sn01 - MŰSZEREK ÉS ABAKUSZ (gauges.js)
 * Tiszta analóg vintage számlap az első (Szonár) műszerhez,
 * benzintank-stílusú skálával (10..3 fekete, 2..1 piros zóna).
 * Csak a számlapot jeleníti meg, semmi mást.
 */

window.SonarGauges = (function() {
  let sonarCanvas = null;
  let sonarCtx = null;
  let hullCanvas = null;
  let hullCtx = null;

  let sonarFaceImg = null; let needleImg = null;

  let currentSonar = 6;
  let maxSonar = 6;
  let currentHp = 3;
  let maxHp = 3;
  let isCriticalHp = false;

  let abacusState = [0, 0, 0, 0]; // 4 rúd áthúzott értékei
  function flashGaugeLamp(c, color) { if (!c || !c.parentElement) return; [11, 89].forEach((lx, i) => { let l = c.parentElement.querySelector('.gauge-top-lamp-' + i); if (!l) { l = document.createElement('div'); l.className = 'gauge-top-lamp-' + i; l.style.cssText = `position:absolute;left:${lx}%;top:6%;width:11%;height:11%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;opacity:0;transition:opacity 0.14s ease-out;`; c.parentElement.appendChild(l); } l.style.background = `radial-gradient(circle, #fff 15%, ${color} 65%, transparent 100%)`; l.style.boxShadow = `0 0 10px 3px ${color}, 0 0 18px 5px ${color}`; l.style.opacity = '1'; clearTimeout(l._t1); clearTimeout(l._t2); l._t1 = setTimeout(() => { l.style.opacity = '0.25'; }, 180); l._t2 = setTimeout(() => { l.style.opacity = '1'; setTimeout(() => { l.style.opacity = '0'; }, 240); }, 320); }); }

  function init() {
    sonarCanvas = document.getElementById('gauge-sonar-canvas');
    if (sonarCanvas) sonarCtx = sonarCanvas.getContext('2d');

    hullCanvas = document.getElementById('gauge-hull-canvas');
    if (hullCanvas) hullCtx = hullCanvas.getContext('2d');

    // Szonár vintage benzintank skála számlap betöltése
    sonarFaceImg = new Image();
    sonarFaceImg.src = 'https://storage.googleapis.com/kalozsziget-assets/Minigames/W_UBRS_L_GEN_X_NAV_X_X_sn01/assets/images/dial_sonar_face.png';
    sonarFaceImg.onload = () => renderSonarNeedle(currentSonar, maxSonar); needleImg = new Image(); needleImg.src = 'https://storage.googleapis.com/kalozsziget-assets/Minigames/W_UBRS_L_GEN_X_NAV_X_X_sn01/assets/images/needle_sonar.png'; needleImg.onload = () => { renderSonarNeedle(currentSonar, maxSonar); renderHullNeedle(currentHp, maxHp, isCriticalHp); };

    if (window.SonarEngine && window.SonarEngine.state) {
      currentSonar = window.SonarEngine.state.pingsCur;
      maxSonar = window.SonarEngine.state.pingsMax;
      currentHp = window.SonarEngine.state.hp;
      maxHp = window.SonarEngine.state.maxHp;
      isCriticalHp = currentHp < 2;
    }

    resize();
    window.addEventListener('resize', resize);

    renderSonarNeedle(currentSonar, maxSonar);
    renderHullNeedle(currentHp, maxHp, isCriticalHp);
    initAbacusInteraction();
  }

  function resize() {
    [sonarCanvas, hullCanvas].forEach(c => {
      if (!c) return;
      const rect = c.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        c.width = rect.width * (window.devicePixelRatio || 1);
        c.height = rect.height * (window.devicePixelRatio || 1);
      }
    });
    renderSonarNeedle(currentSonar, maxSonar);
    renderHullNeedle(currentHp, maxHp, isCriticalHp);
  }

  function drawSteampunkNeedle(ctx, w, h, rad) {
    const r = Math.min(w, h) / 2;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(rad);
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = Math.max(3, r * 0.06);
    ctx.shadowOffsetY = Math.max(1, r * 0.025);
    // Hosszú hegyes sötét fém mutató + nagyon rövid ellensúly-farok
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(r * 0.062, -r * 0.14);
    ctx.lineTo(r * 0.048, r * 0.27);
    ctx.lineTo(0, r * 0.34);
    ctx.lineTo(-r * 0.048, r * 0.27);
    ctx.lineTo(-r * 0.062, -r * 0.14);
    ctx.closePath();
    const grad = ctx.createLinearGradient(-r * 0.06, 0, r * 0.06, 0);
    grad.addColorStop(0, '#1a1410');
    grad.addColorStop(0.5, '#3b2e22');
    grad.addColorStop(1, '#120d0a');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 168, 79, 0.55)';
    ctx.lineWidth = Math.max(1, r * 0.015);
    ctx.stroke();
    // Középső domború réz tengelycsavar
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.115, 0, Math.PI * 2);
    const hub = ctx.createRadialGradient(-r * 0.03, -r * 0.03, r * 0.01, 0, 0, r * 0.115);
    hub.addColorStop(0, '#ffe8a8');
    hub.addColorStop(0.55, '#b6832f');
    hub.addColorStop(1, '#3b2408');
    ctx.fillStyle = hub;
    ctx.fill();
    ctx.strokeStyle = '#1b1105';
    ctx.lineWidth = Math.max(1, r * 0.02);
    ctx.stroke();
    ctx.restore();
  }

  // Szonár műszer: KIZÁRÓLAG a szerkesztett vintage benzintank skálájú számlapot jeleníti meg
  function renderSonarNeedle(current, max) {
    if (current < currentSonar) flashGaugeLamp(sonarCanvas, '#ff2222'); currentSonar = current;
    maxSonar = max;
    if (!sonarCtx || !sonarCanvas) return;

    sonarCtx.clearRect(0, 0, sonarCanvas.width, sonarCanvas.height);

    if (sonarFaceImg && sonarFaceImg.complete && sonarFaceImg.naturalWidth > 0) {
      sonarCtx.drawImage(sonarFaceImg, 0, 0, sonarCanvas.width, sonarCanvas.height);
    }
    const rad = (-130 + (max > 0 ? (current / max) : 0) * 267) * Math.PI / 180;
    drawSteampunkNeedle(sonarCtx, sonarCanvas.width, sonarCanvas.height, rad);
  }

  // Második műszer (Szerkezet)
  function renderHullNeedle(hp, max, isCritical) {
    if (hp < currentHp) flashGaugeLamp(hullCanvas, '#ff2222'); currentHp = hp;
    maxHp = max;
    isCriticalHp = isCritical;
    if (!hullCtx || !hullCanvas) return;
    hullCtx.clearRect(0, 0, hullCanvas.width, hullCanvas.height);
    if (sonarFaceImg && sonarFaceImg.complete && sonarFaceImg.naturalWidth > 0) hullCtx.drawImage(sonarFaceImg, 0, 0, hullCanvas.width, hullCanvas.height);
    else if (sonarFaceImg) sonarFaceImg.addEventListener('load', () => renderHullNeedle(currentHp, maxHp, isCriticalHp), { once: true });
    const rad = (-130 + (max > 0 ? (hp / max) : 0) * 267) * Math.PI / 180;
    drawSteampunkNeedle(hullCtx, hullCanvas.width, hullCanvas.height, rad);
  }

  // Abakusz interakció a felső 4 rúd felett
  function initAbacusInteraction() {
    const rows = document.querySelectorAll('.abacus-hit-row');
    rows.forEach((row, rIdx) => {
      row.addEventListener('click', (e) => {
        const rect = row.getBoundingClientRect();
        const clickRatio = (e.clientX - rect.left) / rect.width;
        if (clickRatio > 0.5) {
          abacusState[rIdx] = Math.min(10, abacusState[rIdx] + 1);
        } else {
          abacusState[rIdx] = Math.max(0, abacusState[rIdx] - 1);
        }
        updateAbacusMarkers();
      });
    });
    updateAbacusMarkers();
  }

  function updateAbacusMarkers() {
    for (let r = 0; r < 4; r++) {
      const badge = document.getElementById(`abacus-count-${r}`);
      if (badge) {
        badge.textContent = abacusState[r];
        badge.style.display = abacusState[r] > 0 ? 'inline-block' : 'none';
      }
    }
  }

  return {
    init,
    resize,
    renderSonarNeedle,
    renderHullNeedle
  };
})();
