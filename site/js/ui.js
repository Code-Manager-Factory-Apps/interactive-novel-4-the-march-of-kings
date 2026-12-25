(function (global) {
  'use strict';

  var MOK = (global.MarchOfKings = global.MarchOfKings || {});

  var DEFAULT_STAT_META = [
    { key: 'patronage', label: 'Patronage' },
    { key: 'vassals', label: 'Vassals' },
    { key: 'treasure', label: 'Treasure' },
    { key: 'renown', label: 'Renown' }
  ];

  var SPOUSE_LABELS = {
    seraphina: 'Lady Seraphina of House Veren',
    kaelen: 'Lord Kaelen of Ironcrag',
    maren: 'Magister Maren of Solspire',
    unwed: 'Unwed'
  };

  var OSWIN_LABELS = {
    unexposed: 'Unexposed (Steward of Dunhald)',
    exposed: 'Exposed',
    imprisoned: 'Imprisoned in the Underkeep',
    executed: 'Executed for Treason',
    fled: 'Fled to the Pale Reach',
    pardoned: 'Pardoned under Watch'
  };

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clear(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function clampStat(val) {
    var num = Number(val);
    if (Number.isNaN(num)) return 0;
    return Math.max(0, Math.min(100, Math.round(num)));
  }

  function getStatMeta() {
    return Array.isArray(MOK.STAT_META) && MOK.STAT_META.length
      ? MOK.STAT_META
      : DEFAULT_STAT_META;
  }

  function getStatLabel(key) {
    var meta = getStatMeta();
    for (var i = 0; i < meta.length; i++) {
      if (meta[i].key === key) return meta[i].label;
    }
    return key ? key.charAt(0).toUpperCase() + key.slice(1) : '';
  }

  function formatFlagValue(val) {
    if (val === null || val === undefined || val === '') return 'None';
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    var str = String(val).replace(/_/g, ' ');
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function evalCond(cond, state) {
    if (!cond) return true;
    if (typeof MOK.evaluateCondition === 'function') {
      return Boolean(MOK.evaluateCondition(cond, state));
    }
    return true;
  }

  function formatReq(req, state) {
    if (typeof MOK.formatRequirementHint === 'function') {
      return MOK.formatRequirementHint(req, state);
    }
    return { met: true, text: '' };
  }

  function setScreenVisible(screenEl, visible) {
    if (!screenEl) return;
    screenEl.hidden = !visible;
    screenEl.classList.toggle('is-active', Boolean(visible));
    screenEl.classList.toggle('is-hidden', !visible);
  }

  function renderStats(state) {
    var stats = (state && state.stats) || {};
    var bar = $('stat-bar');
    var meta = getStatMeta();
    var deltas = {};

    if (state && Array.isArray(state.lastDeltas)) {
      for (var d = 0; d < state.lastDeltas.length; d++) {
        var item = state.lastDeltas[d];
        if (item && item.stat) {
          deltas[item.stat] = item.delta;
        }
      }
    }

    for (var i = 0; i < meta.length; i++) {
      var key = meta[i].key;
      var val = clampStat(stats[key]);
      var root = bar
        ? bar.querySelector('[data-stat="' + key + '"]')
        : document.querySelector('[data-stat="' + key + '"]');
      if (!root) continue;

      var valEl = root.querySelector('.stat-value');
      if (valEl) valEl.textContent = String(val);

      var fillEl = root.querySelector('.stat-fill');
      if (fillEl) {
        fillEl.style.width = val + '%';
        fillEl.setAttribute('aria-valuenow', String(val));
      }

      root.classList.toggle('is-low', val <= 25);
      root.classList.toggle('is-high', val >= 75);

      var deltaEl = root.querySelector('.stat-delta');
      if (deltaEl) {
        var delta = deltas[key];
        if (typeof delta === 'number' && delta !== 0) {
          deltaEl.textContent = (delta > 0 ? '+' : '') + String(delta);
          deltaEl.classList.toggle('is-positive', delta > 0);
          deltaEl.classList.toggle('is-negative', delta < 0);
          deltaEl.hidden = false;
        } else {
          deltaEl.textContent = '';
          deltaEl.classList.remove('is-positive', 'is-negative');
          deltaEl.hidden = true;
        }
      }
    }
  }

  function renderCollectionShelf() {
    var shelf = $('collection-shelf');
    if (!shelf) return;
    var books = MOK.BOOKS;
    if (!Array.isArray(books) || books.length === 0) return;

    clear(shelf);

    for (var i = 0; i < books.length; i++) {
      var book = books[i];
      if (!book) continue;
      var isCurrent = Boolean(book.current || book.isCurrent || book.id === 'march-of-kings');
      var card = el('a', 'book-card' + (isCurrent ? ' is-current' : ''));
      card.href = book.href || book.url || 'library.html';
      if (book.accent) {
        card.style.setProperty('--book-accent', book.accent);
      }

      var top = el('div', 'book-card-head');
      if (book.badge || book.number) {
        top.appendChild(
          el('span', 'book-badge', book.badge || 'Book ' + book.number)
        );
      }
      if (isCurrent) {
        top.appendChild(el('span', 'book-current-tag', 'Now Reading'));
      }
      if (top.childNodes.length > 0) card.appendChild(top);

      card.appendChild(el('h3', 'book-title', book.title || book.name || 'Untitled'));
      if (book.subtitle || book.tagline) {
        card.appendChild(el('p', 'book-subtitle', book.subtitle || book.tagline));
      }
      if (book.description || book.summary) {
        card.appendChild(el('p', 'book-desc', book.description || book.summary));
      }

      shelf.appendChild(card);
    }
  }

  function renderTitle(state, handlers) {
    setScreenVisible($('title-screen'), true);
    setScreenVisible($('reader-screen'), false);

    var badge = $('chapter-badge');
    if (badge) badge.textContent = 'Prologue';

    var canResume = Boolean(
      (state && state.started) ||
      (typeof MOK.hasSave === 'function' && MOK.hasSave())
    );

    var btnStart = $('btn-start-game');
    var btnResume = $('btn-resume-game');

    if (btnResume) {
      btnResume.hidden = !canResume;
      btnResume.disabled = !canResume;
    }

    if (handlers) {
      var onStart = handlers.onStart || handlers.start;
      var onResume = handlers.onResume || handlers.resume;
      if (btnStart && typeof onStart === 'function') {
        btnStart.onclick = function () {
          onStart();
        };
      }
      if (btnResume && typeof onResume === 'function') {
        btnResume.onclick = function () {
          onResume();
        };
      }
    }

    if (state) {
      renderStats(state);
    }
    renderCollectionShelf();
  }

  function renderDeltaRibbon(state) {
    var ribbon = $('delta-ribbon');
    if (!ribbon) return;
    clear(ribbon);

    var deltas = (state && Array.isArray(state.lastDeltas)) ? state.lastDeltas : [];
    var count = 0;

    for (var i = 0; i < deltas.length; i++) {
      var entry = deltas[i];
      if (!entry || typeof entry.delta !== 'number' || entry.delta === 0) continue;
      var sign = entry.delta > 0 ? '+' : '';
      var pill = el(
        'span',
        'delta-pill ' + (entry.delta > 0 ? 'is-positive' : 'is-negative'),
        getStatLabel(entry.stat) + ' ' + sign + String(entry.delta)
      );
      ribbon.appendChild(pill);
      count++;
    }

    ribbon.hidden = count === 0;
  }

  function renderMusterRoll(scene, state) {
    var panel = $('muster-panel');
    if (!panel) return;
    clear(panel);

    if (!scene || !scene.showMusterRoll || typeof MOK.computeMuster !== 'function') {
      panel.hidden = true;
      return;
    }

    var muster = MOK.computeMuster(state);
    if (!muster) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;

    var card = el('section', 'muster-card');
    card.setAttribute('aria-label', 'War Council Muster Roll');

    var header = el('div', 'muster-header');
    var titleWrap = el('div', 'muster-title-wrap');
    titleWrap.appendChild(el('span', 'muster-kicker', 'Keep Dunhald War Council'));
    titleWrap.appendChild(el('h3', 'muster-heading', 'The Winter Muster Roll'));
    header.appendChild(titleWrap);

    var strengthBox = el('div', 'muster-strength-box');
    strengthBox.appendChild(el('span', 'muster-strength-label', 'Combined Strength'));
    strengthBox.appendChild(el('strong', 'muster-strength-value', String(muster.strength || 0)));
    header.appendChild(strengthBox);
    card.appendChild(header);

    var meter = el('div', 'muster-meter');
    var meterFill = el('div', 'muster-meter-fill');
    var pct = Math.max(0, Math.min(100, Number(muster.strength) || 0));
    meterFill.style.width = pct + '%';
    meter.appendChild(meterFill);
    card.appendChild(meter);

    if (muster.summary) {
      card.appendChild(el('p', 'muster-summary', muster.summary));
    }

    var lords = Array.isArray(muster.lords) ? muster.lords : [];
    if (lords.length > 0) {
      var list = el('ul', 'muster-lords');
      for (var i = 0; i < lords.length; i++) {
        var lord = lords[i];
        var li = el('li', 'muster-row ' + (lord.present ? 'is-present' : 'is-absent'));

        var rowTop = el('div', 'muster-row-top');
        var nameBlock = el('div', 'muster-lord-info');
        nameBlock.appendChild(el('span', 'muster-lord-name', lord.name || 'Unnamed Lord'));
        if (lord.title) {
          nameBlock.appendChild(el('span', 'muster-lord-title', lord.title));
        }
        rowTop.appendChild(nameBlock);

        var statusWrap = el('div', 'muster-status-wrap');
        if (lord.present && typeof lord.troops === 'number') {
          statusWrap.appendChild(el('span', 'muster-troops', lord.troops + ' spears'));
        }
        statusWrap.appendChild(
          el('span', 'muster-badge ' + (lord.present ? 'is-present' : 'is-absent'), lord.present ? 'Answered' : 'Absent')
        );
        rowTop.appendChild(statusWrap);
        li.appendChild(rowTop);

        if (lord.note) {
          li.appendChild(el('p', 'muster-note', lord.note));
        }
        list.appendChild(li);
      }
      card.appendChild(list);
    }

    var extras = el('div', 'muster-extras');

    if (muster.spouseUnit) {
      var sp = muster.spouseUnit;
      var spRow = el('div', 'muster-extra-row ' + (sp.present ? 'is-present' : 'is-absent'));
      var spHead = el('div', 'muster-row-top');
      spHead.appendChild(el('span', 'muster-extra-label', 'Marriage Contingent: ' + (sp.name || 'None')));
      spHead.appendChild(
        el('span', 'muster-badge ' + (sp.present ? 'is-present' : 'is-absent'), sp.present ? 'Allied' : 'None')
      );
      spRow.appendChild(spHead);
      if (sp.note) spRow.appendChild(el('p', 'muster-note', sp.note));
      extras.appendChild(spRow);
    }

    var reliefRow = el('div', 'muster-extra-row ' + (muster.royalRelief ? 'is-present' : 'is-absent'));
    var reliefHead = el('div', 'muster-row-top');
    reliefHead.appendChild(el('span', 'muster-extra-label', 'King Odran IV — Ash Throne Relief'));
    reliefHead.appendChild(
      el(
        'span',
        'muster-badge ' + (muster.royalRelief ? 'is-present' : 'is-absent'),
        muster.royalRelief ? 'Marching' : 'Withheld'
      )
    );
    reliefRow.appendChild(reliefHead);
    extras.appendChild(reliefRow);

    card.appendChild(extras);
    panel.appendChild(card);
  }

  function renderEndingSummary(scene, state, handlers) {
    var panel = $('ending-panel');
    if (!panel) return;
    clear(panel);

    if (!scene || !scene.isEnding) {
      panel.hidden = true;
      return;
    }

    panel.hidden = false;

    var card = el('section', 'ending-card');
    card.setAttribute('aria-label', 'Campaign Ending Summary');

    card.appendChild(el('span', 'ending-kicker', 'Chronicle Concluded'));
    card.appendChild(el('h3', 'ending-title', scene.endingTitle || scene.title || 'The March Settled'));
    if (scene.endingSubtitle) {
      card.appendChild(el('p', 'ending-subtitle', scene.endingSubtitle));
    }

    var statsGrid = el('div', 'ending-stats-grid');
    var meta = getStatMeta();
    var stats = (state && state.stats) || {};
    for (var i = 0; i < meta.length; i++) {
      var statItem = el('div', 'ending-stat-item');
      statItem.appendChild(el('span', 'ending-stat-label', meta[i].label));
      statItem.appendChild(el('strong', 'ending-stat-value', String(clampStat(stats[meta[i].key]))));
      statsGrid.appendChild(statItem);
    }
    card.appendChild(statsGrid);

    var flags = (state && state.flags) || {};
    var outcomes = el('dl', 'ending-outcomes');

    var spouseText = SPOUSE_LABELS[flags.spouse] || formatFlagValue(flags.spouse);
    var vassalCount =
      (flags.vassal_halric ? 1 : 0) +
      (flags.vassal_yvette ? 1 : 0) +
      (flags.vassal_dorn ? 1 : 0);

    var rows = [
      ['Marriage Alliance', spouseText],
      ['Loyal Vassals', vassalCount + ' of 3'],
      ['Keep Walls', formatFlagValue(flags.keep_walls)],
      ['Granary Stores', formatFlagValue(flags.keep_granary)],
      ['Steward Oswin', OSWIN_LABELS[flags.oswin_fate] || formatFlagValue(flags.oswin_fate)]
    ];

    for (var r = 0; r < rows.length; r++) {
      var dt = el('dt', 'ending-outcome-term', rows[r][0]);
      var dd = el('dd', 'ending-outcome-val', rows[r][1]);
      outcomes.appendChild(dt);
      outcomes.appendChild(dd);
    }
    card.appendChild(outcomes);

    var actions = el('div', 'ending-actions');
    var restartBtn = el('button', 'btn btn-primary ending-restart-btn', 'Begin a New Reign');
    restartBtn.type = 'button';
    restartBtn.addEventListener('click', function () {
      var onRestart = handlers && (handlers.onRestart || handlers.restart);
      if (typeof onRestart === 'function') {
        onRestart();
      } else {
        var headerRestart = $('btn-restart');
        if (headerRestart) headerRestart.click();
        else openRestartConfirm();
      }
    });
    actions.appendChild(restartBtn);

    var libraryLink = el('a', 'btn btn-secondary', 'Return to Library');
    libraryLink.href = 'library.html';
    actions.appendChild(libraryLink);

    card.appendChild(actions);
    panel.appendChild(card);
  }

  function renderScene(scene, state, handlers) {
    if (!scene) return;

    setScreenVisible($('title-screen'), false);
    setScreenVisible($('reader-screen'), true);

    var chapterText = scene.chapter
      ? 'Chapter ' + scene.chapter + (scene.chapterTitle ? ' — ' + scene.chapterTitle : '')
      : (scene.chapterTitle || '');

    var badge = $('chapter-badge');
    if (badge) {
      badge.textContent = scene.isEnding
        ? 'Epilogue'
        : (scene.chapter ? 'Ch. ' + scene.chapter : 'Chronicle');
    }

    var sceneChap = $('scene-chapter');
    if (sceneChap) sceneChap.textContent = chapterText;

    var sceneTitle = $('scene-title');
    if (sceneTitle) sceneTitle.textContent = scene.title || '';

    renderDeltaRibbon(state);

    var proseEl = $('scene-prose');
    if (proseEl) {
      clear(proseEl);
      var paragraphs = Array.isArray(scene.paragraphs) ? scene.paragraphs : [];
      for (var i = 0; i < paragraphs.length; i++) {
        var entry = paragraphs[i];
        if (typeof entry === 'string') {
          if (entry.trim()) proseEl.appendChild(el('p', 'prose-para', entry));
        } else if (entry && typeof entry === 'object') {
          if (evalCond(entry.when, state) && entry.text) {
            proseEl.appendChild(el('p', 'prose-para', entry.text));
          }
        }
      }
    }

    renderMusterRoll(scene, state);
    renderEndingSummary(scene, state, handlers);

    var choiceList = $('choice-list');
    if (choiceList) {
      clear(choiceList);
      var onChoice = typeof handlers === 'function'
        ? handlers
        : (handlers && (handlers.onChoice || handlers.choose));

      var choices = Array.isArray(scene.choices) ? scene.choices : [];
      for (var c = 0; c < choices.length; c++) {
        (function (choice) {
          if (!choice) return;
          if (choice.showIf && !evalCond(choice.showIf, state)) return;

          var reqInfo = choice.require ? formatReq(choice.require, state) : null;
          var locked = Boolean(reqInfo && !reqInfo.met);

          var btn = el('button', 'choice-btn' + (locked ? ' is-locked' : ' is-unlocked'));
          btn.type = 'button';
          if (choice.id) btn.dataset.choiceId = choice.id;

          btn.appendChild(el('span', 'choice-label', choice.label || 'Continue'));

          if (reqInfo || choice.hint) {
            var metaWrap = el('span', 'choice-meta');
            if (reqInfo && reqInfo.text) {
              var reqSpan = el(
                'span',
                'choice-req ' + (reqInfo.met ? 'is-met' : 'is-unmet'),
                (reqInfo.met ? '✓ ' : 'Locked — ') + reqInfo.text
              );
              metaWrap.appendChild(reqSpan);
            }
            if (choice.hint) {
              metaWrap.appendChild(el('span', 'choice-hint', choice.hint));
            }
            btn.appendChild(metaWrap);
          }

          if (locked) {
            btn.disabled = true;
            btn.setAttribute('aria-disabled', 'true');
          } else if (typeof onChoice === 'function') {
            btn.addEventListener('click', function () {
              onChoice(choice);
            });
          }

          choiceList.appendChild(btn);
        })(choices[c]);
      }
    }

    renderStats(state);

    if (typeof global.scrollTo === 'function') {
      try {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (_err) {
        global.scrollTo(0, 0);
      }
    }
  }

  function renderLedger(state) {
    var modal = $('ledger-modal');
    var body = $('ledger-body');
    if (!modal || !body) return;

    clear(body);

    var safeState = state || {};
    var flags = safeState.flags || {};
    var stats = safeState.stats || {};

    var overview = el('section', 'ledger-section');
    overview.appendChild(el('h3', 'ledger-section-title', 'Seat of Keep Dunhald'));
    var metaList = el('dl', 'ledger-dl');
    var currentScene = typeof MOK.getScene === 'function' && safeState.sceneId
      ? MOK.getScene(safeState.sceneId)
      : null;
    var sceneLabel = currentScene
      ? ('Ch. ' + (currentScene.chapter || '?') + ' — ' + (currentScene.title || safeState.sceneId))
      : (safeState.sceneId || 'Prologue');

    var overviewPairs = [
      ['Current Chronicle', sceneLabel],
      ['Turns Elapsed', String(safeState.turn || 0)],
      ['Marriage Alliance', SPOUSE_LABELS[flags.spouse] || formatFlagValue(flags.spouse)],
      ['Keep Walls', formatFlagValue(flags.keep_walls)],
      ['Granary Stores', formatFlagValue(flags.keep_granary)],
      ['Scout Network', flags.keep_spies ? 'Active' : 'Unfunded'],
      ['Royal Relief', flags.royal_relief ? 'Secured' : 'Uncertain'],
      ['Steward Oswin', OSWIN_LABELS[flags.oswin_fate] || formatFlagValue(flags.oswin_fate)]
    ];

    for (var i = 0; i < overviewPairs.length; i++) {
      metaList.appendChild(el('dt', 'ledger-dt', overviewPairs[i][0]));
      metaList.appendChild(el('dd', 'ledger-dd', overviewPairs[i][1]));
    }
    overview.appendChild(metaList);
    body.appendChild(overview);

    var statSec = el('section', 'ledger-section');
    statSec.appendChild(el('h3', 'ledger-section-title', 'Domain Standing'));
    var statList = el('div', 'ledger-stats');
    var meta = getStatMeta();
    for (var s = 0; s < meta.length; s++) {
      var val = clampStat(stats[meta[s].key]);
      var row = el('div', 'ledger-stat-row');
      var rowHead = el('div', 'ledger-stat-head');
      rowHead.appendChild(el('span', 'ledger-stat-name', meta[s].label));
      rowHead.appendChild(el('strong', 'ledger-stat-num', val + ' / 100'));
      row.appendChild(rowHead);

      var track = el('div', 'ledger-stat-track');
      var fill = el('div', 'ledger-stat-fill');
      fill.style.width = val + '%';
      track.appendChild(fill);
      row.appendChild(track);
      statList.appendChild(row);
    }
    statSec.appendChild(statList);
    body.appendChild(statSec);

    var vassalSec = el('section', 'ledger-section');
    vassalSec.appendChild(el('h3', 'ledger-section-title', 'Thornmark Vassals'));
    var vassalList = el('ul', 'ledger-vassals');
    var vassals = [
      ['Baron Halric of Greymoor', Boolean(flags.vassal_halric)],
      ['Castellan Yvette of Redford', Boolean(flags.vassal_yvette)],
      ['Reeve Dorn of the Black Pines', Boolean(flags.vassal_dorn)]
    ];
    for (var v = 0; v < vassals.length; v++) {
      var li = el('li', 'ledger-vassal-item ' + (vassals[v][1] ? 'is-loyal' : 'is-unsworn'));
      li.appendChild(el('span', 'ledger-vassal-name', vassals[v][0]));
      li.appendChild(el('span', 'ledger-vassal-status', vassals[v][1] ? 'Sworn' : 'Withheld'));
      vassalList.appendChild(li);
    }
    vassalSec.appendChild(vassalList);

    if (typeof MOK.computeMuster === 'function') {
      var muster = MOK.computeMuster(safeState);
      if (muster) {
        vassalSec.appendChild(
          el('p', 'ledger-muster-note', 'Projected Muster Strength: ' + (muster.strength || 0))
        );
      }
    }
    body.appendChild(vassalSec);

    var history = Array.isArray(safeState.history) ? safeState.history : [];
    if (history.length > 0) {
      var histSec = el('section', 'ledger-section');
      histSec.appendChild(el('h3', 'ledger-section-title', 'Recent Chronicle'));
      var histList = el('ol', 'ledger-history');
      var start = Math.max(0, history.length - 8);
      for (var h = history.length - 1; h >= start; h--) {
        var entry = history[h];
        var label = typeof entry === 'string'
          ? entry
          : (entry && (entry.label || entry.choiceLabel || entry.title || entry.sceneId));
        if (label) {
          histList.appendChild(el('li', 'ledger-history-item', label));
        }
      }
      histSec.appendChild(histList);
      body.appendChild(histSec);
    }

    modal.hidden = false;
    modal.classList.add('is-open');
    var closeBtn = $('btn-close-ledger');
    if (closeBtn) closeBtn.focus();
  }

  function closeLedger() {
    var modal = $('ledger-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.classList.remove('is-open');
  }

  function openRestartConfirm() {
    var modal = $('confirm-restart-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.classList.add('is-open');
    var cancelBtn = $('btn-cancel-restart');
    if (cancelBtn) cancelBtn.focus();
  }

  function closeRestartConfirm() {
    var modal = $('confirm-restart-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.classList.remove('is-open');
  }

  function showToast(message, variant) {
    var region = $('toast-region');
    if (!region || !message) return;

    var toast = el('div', 'toast' + (variant ? ' toast-' + variant : ''), message);
    toast.setAttribute('role', 'status');
    region.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('is-leaving');
      setTimeout(function () {
        if (toast.parentNode === region) {
          region.removeChild(toast);
        }
      }, 300);
    }, 3000);
  }

  function setAutosaveStatus(text) {
    var banner = $('autosave-banner');
    var textEl = $('autosave-text');
    if (textEl && text !== undefined) {
      textEl.textContent = String(text);
    }
    if (banner) {
      banner.hidden = !text;
    }
  }

  function toggleStats(forceExpanded) {
    var bar = $('stat-bar');
    var btn = $('stat-toggle-btn');
    if (!bar) return;
    var isCollapsed = bar.classList.contains('is-collapsed');
    var expand = typeof forceExpanded === 'boolean' ? forceExpanded : isCollapsed;
    bar.classList.toggle('is-collapsed', !expand);
    bar.classList.toggle('is-expanded', expand);
    if (btn) {
      btn.setAttribute('aria-expanded', expand ? 'true' : 'false');
    }
  }

  MOK.UI = {
    renderStats: renderStats,
    renderTitle: renderTitle,
    renderScene: renderScene,
    renderLedger: renderLedger,
    openLedger: renderLedger,
    closeLedger: closeLedger,
    openRestartConfirm: openRestartConfirm,
    closeRestartConfirm: closeRestartConfirm,
    showToast: showToast,
    setAutosaveStatus: setAutosaveStatus,
    toggleStats: toggleStats
  };
})(window);
