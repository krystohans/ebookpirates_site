/**
 * ============================================================================
 * 🧭 SZONÁR INTERAKTÍV OKTATÓJÁTÉK (INTERACTIVE WALKTHROUGH)
 * ============================================================================
 * Valós, előre megírt pályán (hajó: J5, zátonyok: E5 és D5, kincs: A8)
 * a játékos maga kattint minden gombra és mezőre, miközben egy pulzáló nyíl
 * és célkeret pontosan mutatja a következő lépést, a magyarázó buborék pedig
 * érthetően elmagyarázza a számítási logikát és az útvonaltervezést.
 * Bármikor kiléphető a jobb felső ✕ gombbal!
 * ============================================================================
 */

window.SonarWalkthrough = (function() {
  let isRunning = false;
  let isPaused = false;
  let savedNavSkill = null;
  let activeCleanup = null;
  let activeCancelResolve = null;

  let cursorEl = null;
  let arrowEl = null;
  let targetRingEl = null;
  let bubbleEl = null;
  let completeModalEl = null;
  let styleInjected = false;

  const TOTAL_STEPS = 7;

  function t(k, fallback) {
    if (window.SonarI18n && typeof window.SonarI18n.t === 'function') {
      const val = window.SonarI18n.t(k);
      if (val && val !== k) return val;
    }
    return fallback;
  }

  function getOpWindow() {
    return document.getElementById('operating-window');
  }

  function injectStyles() {
    if (styleInjected) return;
    styleInjected = true;
    const style = document.createElement('style');
    style.id = 'wt-interactive-styles';
    style.textContent = `
      @keyframes wtArrowBounce {
        0%, 100% { transform: translate(-50%, -100%) translateY(0px) scale(1); filter: drop-shadow(0 0 8px rgba(57,255,20,0.95)); }
        50% { transform: translate(-50%, -100%) translateY(-10px) scale(1.12); filter: drop-shadow(0 0 16px rgba(255,215,0,0.95)); }
      }
      @keyframes wtRingPulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 10px rgba(57,255,20,0.85), inset 0 0 8px rgba(57,255,20,0.45); opacity: 0.95; }
        50% { transform: scale(1.08); box-shadow: 0 0 20px rgba(255,215,0,0.95), inset 0 0 14px rgba(255,215,0,0.55); opacity: 1; }
      }
      #walkthrough-arrow {
        position: absolute;
        width: 40px;
        height: 46px;
        pointer-events: none;
        z-index: 9999;
        animation: wtArrowBounce 0.85s ease-in-out infinite;
        transition: left 0.28s cubic-bezier(0.25,1,0.5,1), top 0.28s cubic-bezier(0.25,1,0.5,1);
      }
      #walkthrough-target-ring {
        position: absolute;
        pointer-events: none;
        z-index: 9997;
        border: 2.5px solid #ffd700;
        border-radius: 6px;
        animation: wtRingPulse 0.85s ease-in-out infinite;
        transition: left 0.22s ease, top 0.22s ease, width 0.22s ease, height 0.22s ease;
      }
    `;
    document.head.appendChild(style);
  }

  function closeInfoOverlayIfOpen() {
    const infoBox = document.getElementById('crt-info-overlay');
    const imgInfoDown = document.getElementById('img-switch-info-down');
    if (infoBox && !infoBox.classList.contains('hidden')) {
      infoBox.classList.add('hidden');
      if (imgInfoDown) imgInfoDown.classList.remove('hidden');
      const crtEl = document.getElementById('let-crt-canvas');
      if (crtEl) crtEl.classList.remove('invisible');
    }
  }

  function createUI() {
    const opWin = getOpWindow();
    if (!opWin) return;
    injectStyles();

    if (!cursorEl) {
      cursorEl = document.createElement('div');
      cursorEl.id = 'walkthrough-cursor';
      cursorEl.className = 'absolute pointer-events-none z-50 hidden';
      cursorEl.style.cssText = 'position:absolute;width:32px;height:48px;transition:left 0.65s cubic-bezier(0.25,1,0.5,1), top 0.65s cubic-bezier(0.25,1,0.5,1), transform 0.18s ease;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.9));pointer-events:none;z-index:9999;';
      cursorEl.innerHTML = '<img src="https://storage.googleapis.com/kalozsziget-assets/Minigames/W_UBRS_L_GEN_X_NAV_X_X_sn01/assets/images/pointer.png" alt="" class="w-full h-full block" />';
      opWin.appendChild(cursorEl);
    }

    if (!arrowEl) {
      arrowEl = document.createElement('div');
      arrowEl.id = 'walkthrough-arrow';
      arrowEl.style.display = 'none';
      arrowEl.innerHTML = `
        <svg viewBox="0 0 40 46" width="40" height="46" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 44 L4 22 L13 22 L13 3 L27 3 L27 22 L36 22 Z"
                fill="#ffd700" stroke="#06200d" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M20 39 L9 24 L15.5 24 L15.5 6 L24.5 6 L24.5 24 L31 24 Z"
                fill="#39ff14" opacity="0.88"/>
        </svg>
      `;
      opWin.appendChild(arrowEl);
    }

    if (!targetRingEl) {
      targetRingEl = document.createElement('div');
      targetRingEl.id = 'walkthrough-target-ring';
      targetRingEl.style.display = 'none';
      opWin.appendChild(targetRingEl);
    }

    if (!bubbleEl) {
      bubbleEl = document.createElement('div');
      bubbleEl.id = 'walkthrough-bubble';
      bubbleEl.className = 'absolute z-50 hidden font-mono';
      bubbleEl.style.cssText = 'position:absolute;left:53.0%;top:31%;width:30.5%;max-width:375px;min-width:265px;background:rgba(4,14,8,0.97);border:2px solid #39ff14;border-radius:12px;padding:14px 16px;color:#8aff70;box-shadow:0 0 28px rgba(57,255,20,0.48);backdrop-filter:blur(5px);pointer-events:auto;z-index:9998;transition:opacity 0.25s ease, left 0.35s ease, top 0.35s ease;';
      bubbleEl.innerHTML = `
        <div style="border-bottom:1px solid rgba(57,255,20,0.35);padding-bottom:6px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;">
          <span id="wt-counter" style="font-size:11.5px;letter-spacing:1.4px;font-weight:bold;color:#bfffab;">INTERAKTÍV BEMUTATÓ</span>
          <button id="wt-close-x" title="Kilépés a bemutatóból" style="width:24px;height:24px;line-height:20px;text-align:center;font-size:13px;font-weight:bold;color:#ff9933;border:1px solid rgba(255,153,51,0.6);border-radius:4px;background:rgba(255,153,51,0.14);cursor:pointer;padding:0;">✕</button>
        </div>
        <div id="wt-text" style="font-size:13.2px;color:#e8ffe5;line-height:1.52;min-height:74px;"></div>
        <div id="wt-action-hint" style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(57,255,20,0.28);font-size:12px;color:#ffd700;font-weight:bold;letter-spacing:0.4px;"></div>
      `;
      opWin.appendChild(bubbleEl);
      document.getElementById('wt-close-x').addEventListener('click', () => {
        showCompleteModal();
      });
    }

    if (!completeModalEl) {
      completeModalEl = document.createElement('div');
      completeModalEl.id = 'walkthrough-complete-modal';
      completeModalEl.className = 'absolute inset-0 z-50 flex items-center justify-center hidden';
      completeModalEl.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,0.82);display:none;align-items:center;justify-content:center;z-index:10000;';
      completeModalEl.innerHTML = `
        <div style="background:#07140b;border:2px solid #39ff14;border-radius:14px;padding:26px 32px;max-width:480px;width:90%;text-align:center;box-shadow:0 0 35px rgba(57,255,20,0.5);font-family:monospace;">
          <div style="color:#8aff70;font-size:20px;font-weight:bold;letter-spacing:2px;margin-bottom:12px;">${t('wt_complete', 'Készen állsz a tengeri küldetésre!')}</div>
          <div id="wt-complete-sub" style="color:#bfffab;font-size:14.5px;line-height:1.55;margin-bottom:22px;">${t('wt_complete_sub', 'Most már magad is kipróbáltad a szonár használatát, a Mini CRT importálását, a zátonyok kiszámítását és az útvonaltervezést. Kezdődjék a valódi küldetés!')}</div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <button id="wt-replay-btn" style="background:rgba(57,255,20,0.14);color:#8aff70;font-weight:bold;font-size:14px;letter-spacing:1.2px;padding:10px 20px;border-radius:8px;border:1.5px solid #39ff14;cursor:pointer;">${t('wt_replay_btn', '▶ BEMUTATÓ')}</button>
            <button id="wt-start-real-btn" style="background:#2eb85c;color:#000;font-weight:bold;font-size:15px;letter-spacing:1.5px;padding:10px 24px;border-radius:8px;border:none;cursor:pointer;box-shadow:0 4px 15px rgba(46,184,92,0.6);">${t('wt_start_game_btn', 'JÁTÉK INDÍTÁSA')}</button>
          </div>
        </div>
      `;
      opWin.appendChild(completeModalEl);
      document.getElementById('wt-start-real-btn').addEventListener('click', () => {
        completeModalEl.style.display = 'none';
        stopWalkthrough(true);
      });
      document.getElementById('wt-replay-btn').addEventListener('click', () => {
        completeModalEl.style.display = 'none';
        completeModalEl.classList.add('hidden');
        startWalkthrough();
      });
    }
  }

  function clearActiveWait() {
    if (activeCleanup) {
      const fn = activeCleanup;
      activeCleanup = null;
      fn();
    }
    if (activeCancelResolve) {
      const res = activeCancelResolve;
      activeCancelResolve = null;
      res('cancel');
    }
  }

  function hidePointerGuides() {
    if (arrowEl) arrowEl.style.display = 'none';
    if (targetRingEl) targetRingEl.style.display = 'none';
  }

  function pointArrowAtElement(el) {
    const opWin = getOpWindow();
    if (!opWin || !el || !arrowEl || !targetRingEl) return;
    const opRect = opWin.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const cx = (r.left - opRect.left) + r.width / 2;
    const topY = (r.top - opRect.top);

    targetRingEl.style.display = 'block';
    targetRingEl.style.left = `${(r.left - opRect.left) - 3}px`;
    targetRingEl.style.top = `${topY - 3}px`;
    targetRingEl.style.width = `${r.width + 6}px`;
    targetRingEl.style.height = `${r.height + 6}px`;

    arrowEl.style.display = 'block';
    arrowEl.style.left = `${cx}px`;
    arrowEl.style.top = `${Math.max(48, topY - 4)}px`;
  }

  function getRadarGridMetrics() {
    const canvas = document.getElementById('let-crt-canvas');
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const padL = rect.width * 0.1150;
    const padR = rect.width * 0.1150;
    const padT = rect.height * 0.0400;
    const padB = rect.height * 0.0400;
    const gridW = rect.width - padL - padR;
    const gridH = rect.height - padT - padB;
    return {
      canvas, rect, padL, padT,
      cellW: gridW / 10,
      cellH: gridH / 10
    };
  }

  function pointArrowAtCell(r, c) {
    const opWin = getOpWindow();
    const m = getRadarGridMetrics();
    if (!opWin || !m || !arrowEl || !targetRingEl) return;
    const opRect = opWin.getBoundingClientRect();
    const cellLeft = (m.rect.left - opRect.left) + m.padL + c * m.cellW;
    const cellTop = (m.rect.top - opRect.top) + m.padT + r * m.cellH;

    targetRingEl.style.display = 'block';
    targetRingEl.style.left = `${cellLeft - 2}px`;
    targetRingEl.style.top = `${cellTop - 2}px`;
    targetRingEl.style.width = `${m.cellW + 4}px`;
    targetRingEl.style.height = `${m.cellH + 4}px`;

    arrowEl.style.display = 'block';
    arrowEl.style.left = `${cellLeft + m.cellW / 2}px`;
    arrowEl.style.top = `${Math.max(48, cellTop - 2)}px`;
  }

  function showBubble(stepNum, textHtml, actionHint = '', posOverride = null) {
    createUI();
    if (!bubbleEl) return;
    document.getElementById('wt-counter').textContent = `${stepNum} / ${TOTAL_STEPS} ${t('wt_step_word', 'LÉPÉS')}`;
    document.getElementById('wt-text').innerHTML = textHtml;
    const hintEl = document.getElementById('wt-action-hint');
    if (hintEl) hintEl.innerHTML = actionHint;
    if (posOverride) {
      bubbleEl.style.left = posOverride.left;
      bubbleEl.style.top = posOverride.top;
    } else {
      bubbleEl.style.left = '53.0%';
      bubbleEl.style.top = '35.5%';
    }
    bubbleEl.classList.remove('hidden');
    bubbleEl.style.display = 'block';
  }

  function hideBubble() {
    if (bubbleEl) {
      bubbleEl.classList.add('hidden');
      bubbleEl.style.display = 'none';
    }
  }

  function wait(ms) {
    return new Promise(resolve => {
      const id = setTimeout(() => resolve('ok'), ms);
      activeCleanup = () => clearTimeout(id);
      activeCancelResolve = resolve;
    });
  }

  function waitForElementClick(el) {
    return new Promise(resolve => {
      if (!isRunning || !el) return resolve('cancel');
      pointArrowAtElement(el);
      const onResize = () => pointArrowAtElement(el);
      const onClick = () => {
        cleanup();
        resolve('clicked');
      };
      const cleanup = () => {
        el.removeEventListener('click', onClick);
        window.removeEventListener('resize', onResize);
      };
      activeCleanup = cleanup;
      activeCancelResolve = resolve;
      el.addEventListener('click', onClick);
      window.addEventListener('resize', onResize);
    });
  }

  function waitForRadarCellClick(targetR, targetC) {
    return new Promise(resolve => {
      const m0 = getRadarGridMetrics();
      if (!isRunning || !m0) return resolve('cancel');
      pointArrowAtCell(targetR, targetC);
      const canvas = m0.canvas;
      const onResize = () => pointArrowAtCell(targetR, targetC);
      const onCaptureClick = (e) => {
        const m = getRadarGridMetrics();
        if (!m) return;
        const x = e.clientX - m.rect.left;
        const y = e.clientY - m.rect.top;
        const c = Math.floor((x - m.padL) / m.cellW);
        const r = Math.floor((y - m.padT) / m.cellH);
        if (r === targetR && c === targetC) {
          // Helyes cella! Engedjük tovább a valódi játékmotorhoz.
          cleanup();
          setTimeout(() => resolve('clicked'), 30);
        } else {
          // Téves cella: megóvjuk a bemutató pályát a félrekattintástól.
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      };
      const cleanup = () => {
        canvas.removeEventListener('click', onCaptureClick, true);
        window.removeEventListener('resize', onResize);
      };
      activeCleanup = cleanup;
      activeCancelResolve = resolve;
      canvas.addEventListener('click', onCaptureClick, true);
      window.addEventListener('resize', onResize);
    });
  }

  // Determinisztikus, 100%-ban valós bemutató pálya:
  // Hajó: J5 (r=5, c=9), Kincs: A8 (r=2, c=0), Zátonyok: E5 (r=5, c=4) és D5 (r=5, c=3)
  function setupDemoCourse() {
    const engine = window.SonarEngine;
    if (!engine || !engine.state) return;

    const st = engine.state;
    if (savedNavSkill === null) savedNavSkill = st.navSkill;
    st.navSkill = 0; // Alap 0% NAV szint a tiszta bemutatóhoz
    st.cols = 10;
    st.rows = 10;
    st.pingsMax = 8;
    st.pingsCur = 8;
    st.hp = 10;
    st.maxHp = 10;
    st.crashesThisCourse = 0;
    st.isAutoNav = false;
    st.phase = 'EXPLORING';
    st.playerPath = [];
    st.extraReward = { type: 'CHEST', row: 2, amount: 3, label: '+3 Kredit' };

    st.secretPath = [
      { r: 5, c: 9 }, { r: 5, c: 8 }, { r: 5, c: 7 }, { r: 5, c: 6 },
      { r: 4, c: 5 }, { r: 3, c: 4 }, { r: 2, c: 3 },
      { r: 2, c: 2 }, { r: 2, c: 1 }, { r: 2, c: 0 }
    ];

    st.grid = [];
    for (let r = 0; r < 10; r++) {
      st.grid[r] = [];
      for (let c = 0; c < 10; c++) {
        st.grid[r][c] = {
          r, c,
          isRock: false,
          rockId: 0,
          rockSize: 0,
          adjacentCount: 0,
          isScanned: false,
          isFogged: true,
          isPath: false,
          isStart: (r === 5 && c === 9),
          isGoal: (r === 2 && c === 0)
        };
      }
    }

    st.grid[5][9].isFogged = false;
    st.grid[2][0].isFogged = false;
    st.ship = { x: 9, y: 5, angle: 0, pathIndex: 0, progress: 0, isSailing: false };

    // 2 szomszédos zátony: E5 (5,4) és D5 (5,3)
    st.grid[5][4].isRock = true; st.grid[5][4].rockId = 1; st.grid[5][4].rockSize = 2;
    st.grid[5][3].isRock = true; st.grid[5][3].rockId = 1; st.grid[5][3].rockSize = 2;

    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        let cnt = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 10 && nc >= 0 && nc < 10 && st.grid[nr][nc].isRock) cnt++;
          }
        }
        st.grid[r][c].adjacentCount = cnt;
      }
    }

    if (window.SonarOscilloscope && window.SonarOscilloscope.setPower) {
      window.SonarOscilloscope.setPower(1);
    }
    if (window.SonarGauges) {
      window.SonarGauges.renderSonarNeedle(st.pingsCur, st.pingsMax);
      window.SonarGauges.renderHullNeedle(st.hp, st.maxHp, false);
    }
    if (window.SonarLetParticles && window.SonarLetParticles.clearUserMarks) {
      window.SonarLetParticles.clearUserMarks();
      window.SonarLetParticles.capturePrintScreen?.();
    }
  }

  function showCompleteModal() {
    isRunning = false;
    isPaused = false;
    clearActiveWait();
    closeInfoOverlayIfOpen();
    hideBubble();
    hidePointerGuides();
    if (cursorEl) { cursorEl.classList.add('hidden'); cursorEl.style.display = 'none'; }
    if (completeModalEl) {
      const startBtn = document.getElementById('wt-start-real-btn');
      if (startBtn) startBtn.textContent = t('wt_start_game_btn', 'JÁTÉK INDÍTÁSA');
      const replayBtn = document.getElementById('wt-replay-btn');
      if (replayBtn) replayBtn.textContent = t('wt_replay_btn', '▶ BEMUTATÓ');
      completeModalEl.style.display = 'flex';
      completeModalEl.classList.remove('hidden');
    }
  }

  // Teljes interaktív oktatójáték: a játékos kattint, a pulzáló nyíl mutatja hova!
  async function runInteractiveSequence() {
    if (!isRunning) return;
    const st = window.SonarEngine && window.SonarEngine.state;
    const btnSonar = document.getElementById('btn-mode-sonar');
    const btnMarkX = document.getElementById('btn-mark-x');
    const btnRoute = document.getElementById('btn-mode-route');
    const btnStart = document.getElementById('btn-mode-start');
    const btnPs = document.getElementById('btn-num-ps');
    const miniCrt = document.getElementById('mini-crt-canvas');

    // === 1. LÉPÉS: SZONÁR MÓD + ELSŐ PÁSZTÁZÁS (F5 -> kék víz + zátonyszám) ===
    showBubble(
      1,
      '<b>Célod:</b> juttasd el a jobb oldali hajót a ködön át a bal szélre (a villogó <b>kincsesláda</b> extra jutalmat ad!).<br><br>Először kapcsold be a <b>SZONÁR</b> módot, hogy feltérképezd a víz alatti zátonyokat!',
      'Kattints a nyíllal jelölt <b>SZONÁR</b> gombra!'
    );
    if ((await waitForElementClick(btnSonar)) !== 'clicked' || !isRunning) return;

    showBubble(
      1,
      'Nagyszerű! Most küldj egy szonárhullámot az <b>F5</b> mezőre.<br><br>A becsapódási ponton <b>kék cella</b> jelzi a szabad vizet (rajta a 8 szomszédos mező zátonyainak számával), piros <b>X</b> pedig a zátonyt!',
      'Kattints a nyíllal jelölt <b>F5</b> cellára!'
    );
    if ((await waitForRadarCellClick(5, 5)) !== 'clicked' || !isRunning) return;
    hidePointerGuides();
    await wait(1600);
    if (!isRunning) return;

    // === 2. LÉPÉS: PILLANATKÉP KÉSZÍTÉSE (F6 + PILLANATKÉP gomb) ===
    let captured = false;
    while (!captured && isRunning) {
      if (st && st.grid && st.grid[4] && st.grid[4][5]) {
        st.grid[4][5].isScanned = false;
        st.pingsCur = Math.max(st.pingsCur, 6);
        if (window.SonarGauges) window.SonarGauges.renderSonarNeedle(st.pingsCur, st.pingsMax);
      }
      showBubble(
        2,
        'Látod, a környező számok hamar eltűnnek — de a <b>PILLANATKÉP</b> gombbal lefényképezheted a hullámot!<br><br>Kattints az <b>F6</b> mezőre, majd <b>amint szétterjed a hullám</b>, gyorsan nyomd meg jobb felül a gyöngyház <b>PILLANATKÉP</b> gombot!',
        'Először kattints az <b>F6</b> cellára!'
      );
      if ((await waitForRadarCellClick(4, 5)) !== 'clicked' || !isRunning) return;

      showBubble(
        2,
        'Most terjed a hullám! Gyorsan rögzítsd a pillanatképet, mielőtt eltűnnek a számok!',
        'Kattints jobb felül a <b>PILLANATKÉP</b> gombra!'
      );
      if ((await waitForElementClick(btnPs)) !== 'clicked' || !isRunning) return;
      hidePointerGuides();
      await wait(150);
      if (!isRunning) return;

      if (window.SonarLetParticles && window.SonarLetParticles.hasUnimportedSnapshot && window.SonarLetParticles.hasUnimportedSnapshot()) {
        captured = true;
      } else {
        showBubble(
          2,
          'A hullám épp eltűnt a kattintás előtt — semmi gond, próbáljuk újra, most már ismered a tempót!',
          'Újrapróbálkozás...'
        );
        await wait(1400);
      }
    }
    if (!isRunning) return;

    // === 3. LÉPÉS: MINI CRT -> IMPORTÁLÁS SZELLEMKÉPKÉNT ===
    showBubble(
      3,
      'A pillanatkép megjelent a jobb felső <b>Mini CRT</b> képernyőn!<br><br>Nem kell kézzel átírogatnod a számokat: <b>kattints közvetlenül a Mini CRT-re</b>, és a számok halvány szellemképként átkerülnek a nagy táblára!',
      'Kattints a villogó <b>Mini CRT</b> képernyőre!'
    );
    if ((await waitForElementClick(miniCrt)) !== 'clicked' || !isRunning) return;
    hidePointerGuides();
    await wait(500);
    if (!isRunning) return;

    // === 4. LÉPÉS: SZÁMÍTÁSI LOGIKA + ZÁTONY BEMÉRÉSE (E5) ===
    showBubble(
      4,
      '<b>Így számold ki a zátonyokat:</b><br>Minden szám azt mutatja, hány zátony van a <b>8 szomszédos mezőjében</b>.<br>• A jobb oldali oszlopban (<b>G</b>) minden <b>0</b> → arra tiszta a víz.<br>• Az <b>F6</b> mezőn <b>1</b>, az <b>E6</b> mezőn <b>2</b> látszik → tehát pont alattuk, az <b>E5</b> mezőn zátony rejtőzik!<br><br>Ellenőrizd szonárral az <b>E5</b> mezőt!',
      'Kattints a szonárral az <b>E5</b> mezőre!'
    );
    if ((await waitForRadarCellClick(5, 4)) !== 'clicked' || !isRunning) return;
    hidePointerGuides();
    await wait(1300);
    if (!isRunning) return;

    // === 5. LÉPÉS: PIROS X ZÁTONY-JELÖLŐ + KIKÖVETKEZTETETT ZÁTONY (D5) ===
    showBubble(
      5,
      'Telitalálat — az <b>E5</b> mezőn <b>X</b> jelzi a zátonyt!<br><br>És figyeld az <b>E6</b> mező <b>2</b>-es számát: az egyik szomszédos zátony az <b>E5</b>, a másik pedig közvetlenül mellette, a <b>D5</b> mezőn van!<br><br>Kattints jobb felül a piros <b>X</b> zátony-jelölő gombra (a mellette lévő <b>kék négyzet</b> gombbal pedig a biztosan tiszta vizet jelölheted)!',
      'Kattints a jobb felső piros <b>X</b> gombra!'
    );
    if ((await waitForElementClick(btnMarkX)) !== 'clicked' || !isRunning) return;

    showBubble(
      5,
      'Most már bejelölheted a feltételezett zátonyt a rácson (újrakattintással bármikor törölhető).<br><br>Jelöld meg a <b>D5</b> zátonyt, hogy ne ütközz neki!',
      'Kattints a <b>D5</b> mezőre!'
    );
    if ((await waitForRadarCellClick(5, 3)) !== 'clicked' || !isRunning) return;
    hidePointerGuides();
    await wait(500);
    if (!isRunning) return;

    // === 6. LÉPÉS: TELJES ÚTVONAL MEGTERVEZÉSE A KINCSIG (A8) ===
    showBubble(
      6,
      'Most már pontosan tudod, hol vannak a zátonyok (<b>E5, D5</b>)!<br><br>Válts <b>ÚTVONAL</b> módra, és rajzold meg a biztonságos utat a hajódtól (<b>J5</b>) a bal szélen lévő <b>kincsesládáig (A8)</b>!',
      'Kattints az <b>ÚTVONAL</b> gombra!'
    );
    if ((await waitForElementClick(btnRoute)) !== 'clicked' || !isRunning) return;

    const routeCells = [
      { r: 5, c: 9, lbl: 'J5' },
      { r: 5, c: 8, lbl: 'I5' },
      { r: 5, c: 7, lbl: 'H5' },
      { r: 5, c: 6, lbl: 'G5' },
      { r: 4, c: 5, lbl: 'F6' },
      { r: 3, c: 4, lbl: 'E7' },
      { r: 2, c: 3, lbl: 'D8' },
      { r: 2, c: 2, lbl: 'C8' },
      { r: 2, c: 1, lbl: 'B8' },
      { r: 2, c: 0, lbl: 'A8' }
    ];

    for (let i = 0; i < routeCells.length; i++) {
      const stepCell = routeCells[i];
      const extraTip = i < 4
        ? 'A hajó <b>mind a 8 irányba</b> (átlósan is) tud haladni. Először haladj egyenesen balra a tiszta vízen!'
        : (i < 7
          ? 'Most <b>átlósan felfelé</b> kikerüljük az E5 és D5 zátonyokat — egy korábbi pontra kattintva bármikor vissza is léphetsz!'
          : 'Már csak egyenesen balra a célvonalon lévő <b>kincsesládáig (A8)</b>!');
      showBubble(
        6,
        `<b>Útvonaltervezés (${i + 1} / ${routeCells.length} mező):</b><br><br>${extraTip}`,
        `Kattints a nyíllal jelölt <b>${stepCell.lbl}</b> mezőre!`
      );
      if ((await waitForRadarCellClick(stepCell.r, stepCell.c)) !== 'clicked' || !isRunning) return;
    }
    hidePointerGuides();
    await wait(350);
    if (!isRunning) return;

    // === 7. LÉPÉS: START & GYŐZELEM ===
    showBubble(
      7,
      'Tökéletes, zátonymentes útvonal egyenesen a kincsesládához!<br><br>Indítsd el a hajót a <b>START</b> gombbal, és nézd meg, ahogy végighajózik a pályán!',
      'Kattints a zöld <b>START</b> gombra!'
    );
    if ((await waitForElementClick(btnStart)) !== 'clicked' || !isRunning) return;

    hidePointerGuides();
    showBubble(
      7,
      '<b>A hajó úton van!</b><br><br>Sikeresen kikerülöd a zátonyokat és felveszed a kincsesládát...',
      'Megérkezés a célba...'
    );
    // 10 szakasz × 380ms ≈ 3800ms + kis ráhagyás
    await wait(4400);
    if (!isRunning) return;
    showCompleteModal();
  }

  function startWalkthrough() {
    clearActiveWait();
    isRunning = true;
    isPaused = false;
    createUI();

    if (window.SonarLetParticles && window.SonarLetParticles.finishMorphNow) {
      window.SonarLetParticles.finishMorphNow();
    }

    closeInfoOverlayIfOpen();
    setupDemoCourse();
    runInteractiveSequence();
  }

  function triggerScanWipeThenBriefing() {
    if (window.SonarEngine && window.SonarEngine.state && savedNavSkill !== null) {
      window.SonarEngine.state.navSkill = savedNavSkill;
      savedNavSkill = null;
    }
    if (window.SonarEngine && window.SonarEngine.initCourse) {
      window.SonarEngine.markSonarPlayed();
      window.SonarEngine.initCourse('EASY');
    }
    if (window.SonarLetParticles && window.SonarLetParticles.clearUserMarks) {
      window.SonarLetParticles.clearUserMarks();
    }
    const btnSonar = document.getElementById('btn-mode-sonar');
    if (btnSonar) btnSonar.click();
    window.SonarLetParticles?.capturePrintScreen?.();

    const canvas = document.getElementById('let-crt-canvas');
    if (!canvas) {
      startBriefingLogbook();
      return;
    }

    const wipeStart = performance.now();
    const wipeDuration = 480;

    function renderWipeFrame(now) {
      const elapsed = now - wipeStart;
      const progress = Math.min(1.0, elapsed / wipeDuration);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const w = canvas.width;
        const h = canvas.height;
        const scanY = h * progress;

        ctx.save();
        ctx.fillStyle = 'rgba(2, 8, 4, 0.45)';
        ctx.fillRect(0, 0, w, scanY);

        const grad = ctx.createLinearGradient(0, scanY - 14, 0, scanY + 14);
        grad.addColorStop(0, 'rgba(57, 255, 20, 0)');
        grad.addColorStop(0.5, 'rgba(110, 255, 175, 0.95)');
        grad.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 14, w, 28);
        ctx.restore();
      }

      if (progress < 1.0) {
        requestAnimationFrame(renderWipeFrame);
      } else {
        startBriefingLogbook();
      }
    }

    requestAnimationFrame(renderWipeFrame);
  }

  function startBriefingLogbook() {
    const d = window.SonarI18n ? window.SonarI18n.dict() : null;
    const tr = (k, v) => (window.SonarI18n ? window.SonarI18n.t(k, v) : k);
    const reasons = (d && d.weather_reasons) || (window.SonarConfig && window.SonarConfig.WEATHER_REASONS) || [];
    const reason = reasons[Math.floor(Math.random() * reasons.length)] || '';

    const rc = (window.SonarEngine && window.SonarEngine.state && window.SonarEngine.state.rockCounts) || { small: 4, medium: 2, large: 1, wreck: 0 };
    const obsLines = [
      tr('briefing_obs_1', { n: rc.small }),
      tr('briefing_obs_2', { n: rc.medium }),
      tr('briefing_obs_3', { n: rc.large })
    ];
    if (rc.wreck > 0) obsLines.push(tr('briefing_obs_4', { n: rc.wreck }));

    const briefingLines = [
      tr('briefing_header', 'HAJÓNAPLÓ JELENTÉS:'),
      reason,
      '',
      tr('briefing_obs_header', 'A szonár által azonosított akadályok:'),
      ...obsLines,
      tr('briefing_goal_note', 'Cél: tiszta útvonal tervezése a biztonságos átkeléshez.'),
      '',
      tr('briefing_click_hint', '[Kattints a képernyőre a szonárháló bekapcsolásához]')
    ];

    if (window.SonarLetParticles && window.SonarLetParticles.setText) {
      window.SonarLetParticles.setText(briefingLines, 30, () => {
        document.getElementById('screen-nav-bar')?.classList.remove('hidden');
        document.getElementById('screen-nav-bar')?.classList.add('flex');
      });
    }
  }

  function stopWalkthrough(startNewGame = true) {
    isRunning = false;
    isPaused = false;
    clearActiveWait();
    if (window.SonarEngine && window.SonarEngine.state && savedNavSkill !== null) {
      window.SonarEngine.state.navSkill = savedNavSkill;
      savedNavSkill = null;
    }
    closeInfoOverlayIfOpen();
    hideBubble();
    hidePointerGuides();
    if (cursorEl) {
      cursorEl.classList.add('hidden');
      cursorEl.style.display = 'none';
    }
    if (completeModalEl) {
      completeModalEl.classList.add('hidden');
      completeModalEl.style.display = 'none';
    }

    if (startNewGame) {
      triggerScanWipeThenBriefing();
    }
  }

  function moveCursorToElement(el, offsetX = 0.5, offsetY = 0.5) {
    return new Promise(resolve => {
      const opWin = getOpWindow();
      if (!opWin || !el || !cursorEl) return resolve();
      const opRect = opWin.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      cursorEl.classList.remove('hidden');
      cursorEl.style.display = 'block';
      cursorEl.style.left = `${(elRect.left - opRect.left) + elRect.width * offsetX}px`;
      cursorEl.style.top = `${(elRect.top - opRect.top) + elRect.height * offsetY}px`;
      setTimeout(resolve, 650);
    });
  }

  function clickAnimation() {
    return new Promise(resolve => {
      if (!cursorEl) return resolve();
      cursorEl.style.transform = 'scale(0.82)';
      setTimeout(() => { cursorEl.style.transform = 'scale(1)'; resolve(); }, 150);
    });
  }

  async function demoSelectLanguage(lang) {
    createUI();
    if (cursorEl) {
      cursorEl.classList.remove('hidden');
      cursorEl.style.display = 'block';
    }
    const tbWrap = document.getElementById('portal-topbar-wrapper');
    if (tbWrap && tbWrap.classList.contains('collapsed')) {
      const tgl = document.getElementById('btn-toggle-topbar');
      if (tgl) tgl.click();
      await new Promise(r => setTimeout(r, 350));
    }
    const globeBtn = document.getElementById('header-lang-globe-btn');
    if (globeBtn) {
      await moveCursorToElement(globeBtn);
      await clickAnimation();
      const dd = document.getElementById('header-lang-dropdown');
      if (dd) dd.style.display = 'flex';
      await new Promise(r => setTimeout(r, 400));
      const langBtn = document.querySelector(`#header-lang-dropdown button[data-lang="${lang}"]`);
      if (langBtn) {
        await moveCursorToElement(langBtn);
        await clickAnimation();
      }
      if (typeof window.switchLanguage === 'function') window.switchLanguage(lang);
      if (dd) dd.style.display = 'none';
      await new Promise(r => setTimeout(r, 350));
    } else if (typeof window.switchLanguage === 'function') {
      window.switchLanguage(lang);
    }
    if (cursorEl) {
      cursorEl.classList.add('hidden');
      cursorEl.style.display = 'none';
    }
    showStandaloneIntroPrompt();
  }

  function showStandaloneIntroPrompt() {
    const crtEl = document.getElementById('let-crt-canvas');
    const parentEl = crtEl ? crtEl.parentElement : null;
    if (!parentEl) return;
    let box = document.getElementById('crt-result-overlay');
    if (!box) {
      box = document.createElement('div');
      box.id = 'crt-result-overlay';
      box.className = 'absolute bg-[#040b07]/[0.96] text-[#39ff14] font-mono text-[14px] px-6 py-5 flex flex-col justify-between z-40 pointer-events-auto leading-relaxed';
      box.style.cssText = 'inset:0;border-radius:12px;text-shadow:0 0 6px rgba(57,255,20,0.45);';
      parentEl.appendChild(box);
    }
    const tr = (k, fb) => (window.SonarI18n ? window.SonarI18n.t(k) : fb);
    const langs = ['hu', 'en', 'de', 'fr', 'es', 'pl', 'ru'];
    const flagsHtml = langs.map(l =>
      `<button type="button" data-prompt-lang="${l}" class="p-1 border border-[#39ff14]/45 hover:border-[#ffd700] rounded bg-[#07160d] hover:bg-[#11331d] cursor-pointer transition-all"><img src="https://storage.googleapis.com/kalozsziget-assets/tutorial/assets/images/flags/lang_${l}-removebg-preview.png" alt="${l.toUpperCase()}" style="width:28px;height:18px;display:block;object-fit:cover;"></button>`
    ).join('');
    box.innerHTML =
      `<div class="border-b border-[#39ff14]/40 pb-2 text-base font-bold tracking-widest text-[#8aff70]">${tr('log_title', 'HAJÓNAPLÓ BEJEGYZÉS')}</div>` +
      `<div class="my-auto flex flex-col items-center gap-5 text-center">` +
        `<div class="text-xl font-bold text-[#bfffab] tracking-wide">${tr('info_play_intro', 'Bemutató indítása')}</div>` +
        `<div class="flex justify-center gap-4">` +
          `<button id="btn-intro-prompt-yes" class="px-6 py-2 bg-[#39ff14]/20 hover:bg-[#39ff14]/35 border border-[#39ff14] hover:border-[#ffd700] text-[#bfffab] font-bold text-sm tracking-wider cursor-pointer rounded">${tr('an_yes', 'Igen').split('(')[0].trim()}</button>` +
          `<button id="btn-intro-prompt-no" class="px-6 py-2 bg-[#0a1d11] hover:bg-[#163822] border border-[#39ff14]/60 hover:border-[#ffd700] text-[#8aff70] font-bold text-sm tracking-wider cursor-pointer rounded">${tr('an_no', 'Nem').split('(')[0].trim()}</button>` +
        `</div>` +
        `<div class="flex flex-wrap justify-center gap-2 pt-2">${flagsHtml}</div>` +
      `</div>` +
      `<div class="border-t border-[#39ff14]/25 pt-1 text-[11px] text-center opacity-60">W_UBRS_L_GEN_X_NAV_X_X_sn01</div>`;
    box.onclick = null;
    box.classList.remove('hidden');
    crtEl.classList.add('invisible');

    const btnYes = document.getElementById('btn-intro-prompt-yes');
    if (btnYes) btnYes.onclick = (e) => {
      e.stopPropagation();
      box.classList.add('hidden');
      crtEl.classList.remove('invisible');
      startWalkthrough();
    };
    const btnNo = document.getElementById('btn-intro-prompt-no');
    if (btnNo) btnNo.onclick = (e) => {
      e.stopPropagation();
      box.classList.add('hidden');
      crtEl.classList.remove('invisible');
      if (window.SonarEngine && window.SonarEngine.markSonarPlayed) window.SonarEngine.markSonarPlayed();
      if (window.SonarLetParticles && window.SonarLetParticles.finishMorphNow) window.SonarLetParticles.finishMorphNow();
    };
    box.querySelectorAll('button[data-prompt-lang]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const chosen = btn.getAttribute('data-prompt-lang');
        box.classList.add('hidden');
        crtEl.classList.remove('invisible');
        demoSelectLanguage(chosen);
      };
    });
  }

  return {
    start: startWalkthrough,
    stop: stopWalkthrough,
    togglePause: () => { isPaused = !isPaused; },
    showStandaloneIntroPrompt: showStandaloneIntroPrompt,
    demoSelectLanguage: demoSelectLanguage,
    isRunning: () => isRunning,
    isPaused: () => isPaused
  };
})();
