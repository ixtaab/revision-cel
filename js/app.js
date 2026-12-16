(function () {
  'use strict';

  const utils = window.CEL.utils;
  const state = utils.loadState();

  const VALID_ROUTES = ['plan', 'cours', 'patterns', 'qcm', 'flashcards', 'partiel', 'fiche-a4'];
  let currentRoute = 'plan';

  function persist() {
    utils.saveState(state);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
  }

  function updateGlobalProgress() {
    const data = window.CEL.analysis;
    const doneSet = new Set(state.completedBlocks || []);
    const completedMin = data.plan.reduce(function (acc, b) {
      return doneSet.has(b.id) ? acc + b.durationMin : acc;
    }, 0);
    const el = document.getElementById('global-progress-text');
    if (el) el.textContent = completedMin + ' / 240 min';
  }

  function navigate(route, filter) {
    const target = VALID_ROUTES.indexOf(route) !== -1 ? route : 'plan';
    currentRoute = target;
    if (window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('data-route') === target);
    });

    const nav = document.querySelector('.main-nav');
    if (nav) nav.classList.remove('is-open');

    const main = document.getElementById('app-main');
    const view = window.CEL.views[target];
    if (main && view && typeof view.render === 'function') {
      view.render(main, ctx, filter || null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  const ctx = {
    state: state,
    persist: persist,
    navigate: navigate,
    updateGlobalProgress: updateGlobalProgress
  };

  function init() {
    applyTheme(state.theme || 'light');
    updateGlobalProgress();

    // Prepare print container even if user hits Ctrl+P from another tab
    if (window.CEL.views['fiche-a4'] && window.CEL.views['fiche-a4'].syncPrintContainer) {
      window.CEL.views['fiche-a4'].syncPrintContainer();
    }
    window.addEventListener('beforeprint', function () {
      if (window.CEL.views['fiche-a4'] && window.CEL.views['fiche-a4'].syncPrintContainer) {
        window.CEL.views['fiche-a4'].syncPrintContainer();
      }
    });

    // Nav tabs
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        navigate(tab.getAttribute('data-route'));
      });
    });

    const brand = document.querySelector('[data-nav="plan"]');
    if (brand) {
      brand.addEventListener('click', function (e) {
        e.preventDefault();
        navigate('plan');
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(state.theme);
        persist();
      });
    }

    // Mobile menu toggle
    const mobBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('.main-nav');
    if (mobBtn && nav) {
      mobBtn.addEventListener('click', function () {
        nav.classList.toggle('is-open');
      });
    }

    // Global delegated copy button for Java code snippets
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-copy-code]');
      if (!btn) return;
      const code = decodeURIComponent(btn.getAttribute('data-copy-code') || '');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          const old = btn.textContent;
          btn.textContent = 'Copié ✓';
          setTimeout(function () { btn.textContent = old; }, 1400);
        }).catch(function () {});
      }
    });

    // Hash routing
    function handleHash() {
      const h = (window.location.hash || '#plan').replace('#', '');
      navigate(VALID_ROUTES.indexOf(h) !== -1 ? h : 'plan');
    }

    window.addEventListener('hashchange', handleHash);
    handleHash();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
