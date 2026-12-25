(function (root) {
  'use strict';
  const M = root.MarchOfKings;
  if (!M) return;

  let state = null;
  let currentScene = null;
  const byId = (id) => document.getElementById(id);

  function showAutosave(message) {
    const banner = byId('autosave-banner');
    const text = byId('autosave-text');
    if (text && message) text.textContent = message;
    if (banner) {
      banner.hidden = false;
      banner.classList.add('is-visible');
      clearTimeout(showAutosave.timer);
      showAutosave.timer = setTimeout(() => banner.classList.remove('is-visible'), 1600);
    }
  }
  function persist() {
    if (M.saveState(state)) showAutosave('Saved on this device');
  }
  function setScreen(screen) {
    const title = byId('title-screen');
    const reader = byId('reader-screen');
    if (title) title.hidden = screen !== 'title';
    if (reader) reader.hidden = screen !== 'reader';
  }

  function renderTitle() {
    const ui = M.UI;
    const handlers = {
      start: startGame,
      resume: resumeGame,
      onStart: startGame,
      onResume: resumeGame,
      onChoice: choose
    };
    if (ui && typeof ui.renderTitle === 'function') ui.renderTitle(state, handlers);
    setScreen('title');
    const resume = byId('btn-resume-game');
    if (resume) resume.hidden = !state.started;
  }

  function renderScene() {
    currentScene = M.getScene(state.sceneId);
    if (!currentScene) {
      state = M.createInitialState();
      currentScene = M.getScene(state.sceneId);
      if (!currentScene) return;
    }
    setScreen('reader');
    if (M.UI && typeof M.UI.renderStats === 'function') M.UI.renderStats(state);
    if (M.UI && typeof M.UI.renderScene === 'function') {
      M.UI.renderScene(currentScene, state, choose);
    }
  }

  function startGame() {
    state = M.createInitialState();
    state.started = true;
    state.turn = 0;
    state.history = [];
    persist();
    renderScene();
  }
  function resumeGame() {
    state.started = true;
    persist();
    renderScene();
  }

  function findChoice(choiceOrId) {
    const id = typeof choiceOrId === 'string' ? choiceOrId : choiceOrId && choiceOrId.id;
    if (!currentScene || !Array.isArray(currentScene.choices)) return null;
    const choice = currentScene.choices.find((item) => item.id === id);
    if (!choice || !M.evaluateCondition(choice.showIf, state) || !M.evaluateCondition(choice.require, state)) return null;
    return choice;
  }
  function choose(choiceOrId) {
    const choice = findChoice(choiceOrId);
    if (!choice) {
      const req = choiceOrId && (choiceOrId.require || choiceOrId.hint);
      const hint = req && M.formatRequirementHint(req, state);
      if (hint && M.UI && typeof M.UI.toast === 'function') M.UI.toast(hint.text);
      return false;
    }
    state.history.push({ sceneId: currentScene.id, choiceId: choice.id });
    if (choice.effects) M.applyEffects(state, choice.effects);
    else state.lastDeltas = [];
    state.turn += 1;
    let next = choice.next;
    if (next === '@resolveEnding') next = M.resolveEnding(state, choice.endingBias);
    if (!M.getScene(next)) return false;
    state.sceneId = next;
    state.started = true;
    persist();
    renderScene();
    return true;
  }

  function restart() {
    M.clearSave();
    state = M.createInitialState();
    renderTitle();
    showAutosave('A new chronicle awaits');
  }

  function bindControls() {
    const start = byId('btn-start-game');
    const resume = byId('btn-resume-game');
    const restartButton = byId('btn-restart');
    const confirm = byId('btn-confirm-restart');
    const cancel = byId('btn-cancel-restart');
    const modal = byId('confirm-restart-modal');
    const openModal = () => { if (modal) modal.hidden = false; else restart(); };
    const closeModal = () => { if (modal) modal.hidden = true; };
    if (start) start.addEventListener('click', startGame);
    if (resume) resume.addEventListener('click', resumeGame);
    if (restartButton) restartButton.addEventListener('click', openModal);
    if (confirm) confirm.addEventListener('click', () => { closeModal(); restart(); });
    if (cancel) cancel.addEventListener('click', closeModal);
    const home = byId('brand-home-btn');
    if (home) home.addEventListener('click', renderTitle);
  }

  function boot() {
    state = M.loadSave() || M.createInitialState();
    bindControls();
    if (state.started && M.getScene(state.sceneId)) renderScene();
    else renderTitle();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})(window);
