/* ============================================================================
   eBookPirates – Egységes RPG Képzettség-görbe (SkillCurve)
   ============================================================================
   Minden minijáték (LCK, NAV, WHL, SAL, DCK, GUN, DOC, COK, MAP, SCR, EXP,
   ENG, CRP, LET, MNK, WAR) közös pont -> százalék összefüggése.

   Képlet (klasszikus RPG hatvány-görbe):
     Pont(p) = MAX_POINTS * (p / 100) ^ K
     p(Pont) = 100 * (Pont / MAX_POINTS) ^ (1 / K)
   ahol MAX_POINTS = 100 000, K = 2.5
   ============================================================================ */
window.SkillCurve = (function () {
  "use strict";

  const MAX_POINTS = 100000;
  const EXPONENT = 2.0;

  function clampPercent(p) {
    const n = Number(p);
    if (!isFinite(n) || n <= 0) return 0;
    if (n >= 100) return 100;
    return n;
  }

  function pointsForPercent(p) {
    const cp = clampPercent(p);
    if (cp <= 0) return 0;
    if (cp >= 100) return MAX_POINTS;
    return Math.round(MAX_POINTS * Math.pow(cp / 100, EXPONENT));
  }

  function percentForPoints(totalPts) {
    const pts = Math.max(0, Number(totalPts) || 0);
    if (pts <= 0) return 0;
    if (pts >= MAX_POINTS) return 100;
    return Math.min(100, +(100 * Math.pow(pts / MAX_POINTS, 1 / EXPONENT)).toFixed(1));
  }

  function getProgress(totalPts) {
    const pts = Math.max(0, Math.round(Number(totalPts) || 0));
    const percent = percentForPoints(pts);
    const currentWhole = Math.min(100, Math.floor(percent));
    const nextWhole = Math.min(100, currentWhole + 1);
    if (currentWhole >= 100) {
      return {
        percent: 100,
        currentWhole: 100,
        nextWhole: 100,
        stepCurrent: 0,
        stepTarget: 0,
        totalPoints: MAX_POINTS,
        maxPoints: MAX_POINTS
      };
    }
    const basePts = pointsForPercent(currentWhole);
    const nextPts = Math.max(basePts + 1, pointsForPercent(nextWhole));
    const stepTarget = nextPts - basePts;
    const stepCurrent = Math.max(0, Math.min(stepTarget, pts - basePts));
    return {
      percent,
      currentWhole,
      nextWhole,
      stepCurrent,
      stepTarget,
      totalPoints: pts,
      maxPoints: MAX_POINTS
    };
  }

  return {
    MAX_POINTS,
    EXPONENT,
    pointsForPercent,
    percentForPoints,
    getProgress
  };
})();
