(function (root) {
  'use strict';

  const STORAGE_KEY = 'mok_save_v1';
  const STAT_META = Object.freeze([
    { key: 'patronage', label: 'Patronage' },
    { key: 'vassals', label: 'Vassals' },
    { key: 'treasure', label: 'Treasure' },
    { key: 'renown', label: 'Renown' }
  ]);
  const sceneMap = Object.create(null);
  const clamp = (n) => Math.max(0, Math.min(100, Number.isFinite(Number(n)) ? Number(n) : 0));

  const BOOKS = Object.freeze([
    { id: 1, title: 'The Thornmark Inheritance', chapters: 'I–II' },
    { id: 2, title: 'The Oath and the Ashes', chapters: 'III–IV' },
    { id: 3, title: 'Winter Muster', chapters: 'V–VI' },
    { id: 4, title: 'The March of Kings', chapters: 'VII–VIII' }
  ]);

  function createInitialState() {
    return {
      sceneId: 'ch1_start', started: false, turn: 0,
      stats: { patronage: 45, vassals: 50, treasure: 55, renown: 40 },
      flags: {
        spouse: null, vassal_halric: false, vassal_yvette: false, vassal_dorn: false,
        keep_walls: 'crumbling', keep_granary: 'lean', keep_spies: false,
        royal_relief: false, strategy: null, oswin_fate: 'unexposed'
      },
      history: [], lastDeltas: []
    };
  }

  function normalizeState(raw) {
    const initial = createInitialState();
    if (!raw || typeof raw !== 'object') return initial;
    const state = Object.assign(initial, raw);
    state.sceneId = typeof raw.sceneId === 'string' ? raw.sceneId : initial.sceneId;
    state.started = Boolean(raw.started);
    state.turn = Math.max(0, Math.floor(Number(raw.turn) || 0));
    state.stats = Object.assign({}, initial.stats, raw.stats || {});
    STAT_META.forEach(({ key }) => { state.stats[key] = clamp(state.stats[key]); });
    state.flags = Object.assign({}, initial.flags, raw.flags || {});
    state.history = Array.isArray(raw.history) ? raw.history.slice(-100) : [];
    state.lastDeltas = Array.isArray(raw.lastDeltas) ? raw.lastDeltas : [];
    return state;
  }

  function registerScenes(map) {
    if (!map || typeof map !== 'object') return;
    Object.keys(map).forEach((key) => {
      const scene = map[key];
      if (!scene || typeof scene !== 'object' || !scene.id) return;
      sceneMap[scene.id] = scene;
    });
  }
  function getScene(id) { return sceneMap[id] || null; }
  function getAllScenes() { return Object.keys(sceneMap).map((id) => sceneMap[id]); }

  function loadSave() {
    try {
      const raw = root.localStorage && root.localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : null;
    } catch (error) {
      return null;
    }
  }
  function saveState(state) {
    try {
      if (!root.localStorage) return false;
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
      return true;
    } catch (error) { return false; }
  }
  function clearSave() {
    try { if (root.localStorage) root.localStorage.removeItem(STORAGE_KEY); return true; }
    catch (error) { return false; }
  }
  function hasSave() { return Boolean(loadSave()); }

  function flagValue(path, state) {
    let parts = String(path || '').split('.');
    let value = state;
    if (parts[0] !== 'flags' && state && state.flags && !Object.prototype.hasOwnProperty.call(state, parts[0])) {
      value = state.flags;
    }
    for (const part of parts) {
      if (value == null || !Object.prototype.hasOwnProperty.call(value, part)) return undefined;
      value = value[part];
    }
    return value;
  }
  function evaluateCondition(cond, state) {
    if (cond == null) return true;
    if (Array.isArray(cond)) return cond.every((item) => evaluateCondition(item, state));
    if (typeof cond !== 'object') return Boolean(cond);
    if (Array.isArray(cond.all) && !cond.all.every((item) => evaluateCondition(item, state))) return false;
    if (Array.isArray(cond.any) && !cond.any.some((item) => evaluateCondition(item, state))) return false;
    if (Object.prototype.hasOwnProperty.call(cond, 'not') && evaluateCondition(cond.not, state)) return false;
    if (cond.stat) {
      const value = Number(state && state.stats && state.stats[cond.stat]) || 0;
      if (cond.min != null && value < Number(cond.min)) return false;
      if (cond.max != null && value > Number(cond.max)) return false;
    }
    if (cond.flag) {
      const value = flagValue(cond.flag, state || {});
      if (Object.prototype.hasOwnProperty.call(cond, 'eq') && value !== cond.eq) return false;
      if (Object.prototype.hasOwnProperty.call(cond, 'neq') && value === cond.neq) return false;
    }
    if (cond.musterMin != null && computeMuster(state || createInitialState()).strength < Number(cond.musterMin)) return false;
    return true;
  }

  function formatRequirementHint(req, state) {
    const met = evaluateCondition(req, state);
    const describe = (condition) => {
      if (!condition) return 'Available';
      if (Array.isArray(condition.all)) return condition.all.map(describe).join(' and ');
      if (Array.isArray(condition.any)) return condition.any.map(describe).join(' or ');
      if (condition.not) return 'not ' + describe(condition.not);
      if (condition.stat) {
        const label = (STAT_META.find((s) => s.key === condition.stat) || { label: condition.stat }).label;
        if (condition.min != null && condition.max != null) return `${label} ${condition.min}–${condition.max}`;
        if (condition.min != null) return `${label} ${condition.min}+`;
        if (condition.max != null) return `${label} ${condition.max} or less`;
      }
      if (condition.flag) {
        const label = String(condition.flag).replace(/^flags\./, '').replaceAll('_', ' ');
        if (Object.prototype.hasOwnProperty.call(condition, 'eq')) return `${label}: ${String(condition.eq).replaceAll('_', ' ')}`;
        if (Object.prototype.hasOwnProperty.call(condition, 'neq')) return `${label}: not ${String(condition.neq).replaceAll('_', ' ')}`;
        return `${label} required`;
      }
      if (condition.musterMin != null) return `Muster strength ${condition.musterMin}+`;
      return 'Special condition';
    };
    const text = describe(req);
    return { met, text: met ? `Met · ${text}` : `Requires ${text}` };
  }

  function applyEffects(state, effects) {
    const target = state || createInitialState();
    const applied = [];
    const stats = effects && effects.stats || {};
    Object.keys(stats).forEach((key) => {
      if (!Object.prototype.hasOwnProperty.call(target.stats, key)) return;
      const before = clamp(target.stats[key]);
      const requested = Number(stats[key]) || 0;
      const value = clamp(before + requested);
      const delta = value - before;
      target.stats[key] = value;
      if (delta) applied.push({ stat: key, delta, value });
    });
    Object.assign(target.flags, effects && effects.flags || {});
    target.lastDeltas = applied;
    return applied;
  }

  function computeMuster(state) {
    const s = state || createInitialState();
    const f = s.flags || {};
    const roster = [
      { id: 'halric', name: 'Baron Halric', title: 'of Greymoor', flag: 'vassal_halric', base: 120, note: 'Greymoor riders and levy' },
      { id: 'yvette', name: 'Castellan Yvette', title: 'of Redford', flag: 'vassal_yvette', base: 95, note: 'Redford crossbowmen' },
      { id: 'dorn', name: 'Reeve Dorn', title: 'of the Black Pines', flag: 'vassal_dorn', base: 75, note: 'Pineward scouts and foresters' }
    ];
    const lords = roster.map((lord) => ({
      id: lord.id, name: lord.name, title: lord.title, present: Boolean(f[lord.flag]),
      troops: f[lord.flag] ? lord.base : 0,
      note: f[lord.flag] ? lord.note : 'Did not answer the call'
    }));
    const spouseNames = {
      seraphina: 'Lady Seraphina of House Veren', kaelen: 'Lord Kaelen of Ironcrag',
      maren: 'Magister Maren of Solspire', unwed: 'No spouse'
    };
    const spousePresent = Boolean(f.spouse && f.spouse !== 'unwed');
    const spouseUnit = { name: spouseNames[f.spouse] || 'No spouse', present: spousePresent,
      note: spousePresent ? 'Alliance contingent answers the marriage bond' : 'No marriage contingent' };
    let strength = lords.reduce((sum, lord) => sum + lord.troops, 0);
    if (spousePresent) strength += 60;
    if (f.royal_relief) strength += 150;
    if (f.keep_walls === 'reinforced') strength += 45;
    else if (f.keep_walls === 'sound') strength += 20;
    if (f.keep_granary === 'full') strength += 20;
    if (f.keep_spies) strength += 15;
    const summary = strength >= 400 ? 'A formidable host gathers beneath Dunhald’s walls.'
      : strength >= 220 ? 'A workable defense answers your banners.'
        : 'Your muster is thin; every loyal hand will matter.';
    return { lords, spouseUnit, royalRelief: Boolean(f.royal_relief), strength, summary };
  }

  function resolveEnding(state, bias) {
    const s = state || createInitialState();
    const muster = computeMuster(s);
    const stats = s.stats || {};
    const command = bias || s.flags && s.flags.strategy;
    if (command === 'surrender') return 'end_exile';
    if (command === 'bargain') return (stats.patronage >= 45 || stats.renown >= 70) ? 'end_vassal' : 'end_exile';
    if (command === 'conquer') {
      return muster.strength >= 300 && stats.renown >= 55 && stats.vassals >= 35 ? 'end_sovereign' :
        (muster.strength >= 170 ? 'end_warden' : 'end_exile');
    }
    if (command === 'hold') {
      return muster.strength >= 180 && stats.vassals >= 30 ? 'end_warden' : 'end_exile';
    }
    if (muster.strength >= 400 && stats.renown >= 65 && stats.vassals >= 55) return 'end_sovereign';
    if (muster.strength >= 180 && stats.vassals >= 25) return 'end_warden';
    if (stats.patronage >= 45 && stats.renown >= 35) return 'end_vassal';
    return 'end_exile';
  }

  root.MarchOfKings = Object.assign(root.MarchOfKings || {}, {
    STORAGE_KEY, STAT_META, BOOKS, registerScenes, getScene, getAllScenes,
    createInitialState, loadSave, saveState, clearSave, hasSave, evaluateCondition,
    formatRequirementHint, applyEffects, computeMuster, resolveEnding
  });
})(window);
