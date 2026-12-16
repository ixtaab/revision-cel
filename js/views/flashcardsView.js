(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let categoryFilter = 'Toutes';
  let statusFilter = 'all'; // all | review | unseen | known
  let currentIdx = 0;
  let isFlipped = false;
  let customOrder = null;

  function formatBackText(text) {
    const escaped = window.CEL.utils.escapeHtml(text || '');
    return escaped
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  function getFilteredCards(ctx) {
    const all = window.CEL.flashcards;
    const statusMap = ctx.state.flashcardStatus || {};
    let list = all.filter(function (c) {
      const okCat = categoryFilter === 'Toutes' || c.category === categoryFilter;
      const st = statusMap[c.id] || 'unseen';
      const okSt = statusFilter === 'all' || st === statusFilter;
      return okCat && okSt;
    });
    if (customOrder) {
      const pos = new Map();
      customOrder.forEach(function (id, i) { pos.set(id, i); });
      list = list.slice().sort(function (a, b) {
        return (pos.get(a.id) || 0) - (pos.get(b.id) || 0);
      });
    }
    return list;
  }

  function render(container, ctx, filter) {
    const utils = window.CEL.utils;
    const all = window.CEL.flashcards;
    const statusMap = ctx.state.flashcardStatus || {};

    if (filter && ['Toutes', 'Design Patterns', 'Coding Techniques', 'Code Smells', 'Refactorings', 'Tests Logiciels', 'Intro & Évolution'].indexOf(filter) !== -1) {
      categoryFilter = filter;
      statusFilter = 'all';
      currentIdx = 0;
      isFlipped = false;
    }

    const categories = ['Toutes', 'Design Patterns', 'Coding Techniques', 'Code Smells', 'Refactorings', 'Tests Logiciels', 'Intro & Évolution'];
    const knownCount = all.filter(function (c) { return statusMap[c.id] === 'known'; }).length;
    const reviewCount = all.filter(function (c) { return statusMap[c.id] === 'review'; }).length;
    const unseenCount = all.length - knownCount - reviewCount;

    const list = getFilteredCards(ctx);
    if (currentIdx >= list.length) currentIdx = Math.max(0, list.length - 1);
    const card = list[currentIdx];

    let html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Mémorisation active • 64 Flashcards ciblées</span>' +
        '<h1>Flashcards — Définitions, Pièges &amp; Code</h1>' +
        '<p class="lead">Clique sur la carte (ou appuie sur Espace) pour révéler la réponse, puis classe chaque carte en « Maîtrisée » ou « À revoir ».</p>' +
      '</section>';

    html +=
      '<div class="flashcard-stage">' +
        '<div class="filter-bar">' +
          categories.map(function (c) {
            return '<button class="pill-btn' + (c === categoryFilter ? ' is-active' : '') + '" type="button" data-fc-cat="' + c + '">' + utils.escapeHtml(c) + '</button>';
          }).join('') +
        '</div>' +

        '<div class="qcm-stats">' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<button class="pill-btn' + (statusFilter === 'all' ? ' is-active' : '') + '" type="button" data-fc-st="all">Toutes (' + all.length + ')</button>' +
            '<button class="pill-btn' + (statusFilter === 'review' ? ' is-active' : '') + '" type="button" data-fc-st="review">À revoir (' + reviewCount + ')</button>' +
            '<button class="pill-btn' + (statusFilter === 'unseen' ? ' is-active' : '') + '" type="button" data-fc-st="unseen">Non vues (' + unseenCount + ')</button>' +
            '<button class="pill-btn' + (statusFilter === 'known' ? ' is-active' : '') + '" type="button" data-fc-st="known">Maîtrisées (' + knownCount + ')</button>' +
          '</div>' +
          '<div style="display:flex; gap:8px;">' +
            '<button class="btn btn-sm" id="fc-shuffle" type="button">Mélanger</button>' +
            '<button class="btn btn-sm btn-ghost" id="fc-reset" type="button">Réinitialiser</button>' +
          '</div>' +
        '</div>';

    if (!card) {
      html +=
        '<div class="card" style="text-align:center;">' +
          '<h3>Aucune flashcard dans ce filtre</h3>' +
          '<button class="btn btn-primary" id="fc-show-all" type="button">Voir toutes les cartes</button>' +
        '</div>';
    } else {
      const st = statusMap[card.id] || 'unseen';
      const stBadge = st === 'known'
        ? '<span class="badge badge-success">✓ Maîtrisée</span>'
        : (st === 'review' ? '<span class="badge badge-p0">↻ À revoir</span>' : '<span class="badge badge-neutral">Non vue</span>');

      html +=
        '<div class="flashcard-scene">' +
          '<div class="flashcard' + (isFlipped ? ' is-flipped' : '') + '" id="fc-card" tabindex="0" role="button" aria-label="Retourner la flashcard">' +
            '<div class="flashcard-face flashcard-front">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
                '<div style="display:flex; gap:6px; align-items:center;">' +
                  '<span class="badge badge-accent">' + utils.escapeHtml(card.category) + '</span>' +
                  utils.priorityBadge(card.priority) +
                  stBadge +
                '</div>' +
                '<span style="font-family:var(--font-mono); font-size:13px; color:var(--text-muted);">' + (currentIdx + 1) + ' / ' + list.length + '</span>' +
              '</div>' +
              '<div class="flashcard-front-q">' + formatBackText(card.front) + '</div>' +
              '<div style="text-align:center; font-size:12.5px; color:var(--text-faint);">Cliquer ou appuyer sur Espace pour voir la réponse</div>' +
            '</div>' +

            '<div class="flashcard-face flashcard-back">' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<span class="badge badge-accent">Réponse · ' + utils.escapeHtml(card.category) + '</span>' +
                '<span style="font-family:var(--font-mono); font-size:13px; color:var(--text-muted);">' + (currentIdx + 1) + ' / ' + list.length + '</span>' +
              '</div>' +
              '<div class="flashcard-back-a">' + formatBackText(card.back) + '</div>' +
              '<div style="text-align:center; font-size:12.5px; color:var(--text-faint);">Cliquer pour revenir au recto</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="flashcard-controls">' +
          '<button class="btn" id="fc-prev" type="button" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Précédente</button>' +
          '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
            '<button class="btn" id="fc-mark-review" type="button" style="border-color:var(--p0); color:var(--p0);">↻ À revoir</button>' +
            '<button class="btn btn-primary" id="fc-flip-btn" type="button">Retourner</button>' +
            '<button class="btn" id="fc-mark-known" type="button" style="border-color:var(--success); color:var(--success);">✓ Maîtrisée</button>' +
          '</div>' +
          '<button class="btn" id="fc-next" type="button" ' + (currentIdx >= list.length - 1 ? 'disabled' : '') + '>Suivante →</button>' +
        '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-fc-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        categoryFilter = btn.getAttribute('data-fc-cat');
        currentIdx = 0;
        isFlipped = false;
        render(container, ctx);
      });
    });

    container.querySelectorAll('[data-fc-st]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        statusFilter = btn.getAttribute('data-fc-st');
        currentIdx = 0;
        isFlipped = false;
        render(container, ctx);
      });
    });

    const fcCard = container.querySelector('#fc-card');
    if (fcCard) {
      fcCard.addEventListener('click', function () {
        isFlipped = !isFlipped;
        fcCard.classList.toggle('is-flipped', isFlipped);
      });
      fcCard.addEventListener('keydown', function (ev) {
        if (ev.key === ' ' || ev.key === 'Enter') {
          ev.preventDefault();
          isFlipped = !isFlipped;
          fcCard.classList.toggle('is-flipped', isFlipped);
        } else if (ev.key === 'ArrowRight' && currentIdx < list.length - 1) {
          currentIdx++; isFlipped = false; render(container, ctx);
        } else if (ev.key === 'ArrowLeft' && currentIdx > 0) {
          currentIdx--; isFlipped = false; render(container, ctx);
        }
      });
    }

    const flipBtn = container.querySelector('#fc-flip-btn');
    if (flipBtn && fcCard) {
      flipBtn.addEventListener('click', function () {
        isFlipped = !isFlipped;
        fcCard.classList.toggle('is-flipped', isFlipped);
      });
    }

    function markCard(status) {
      if (!card) return;
      ctx.state.flashcardStatus[card.id] = status;
      ctx.persist();
      isFlipped = false;
      if (currentIdx < list.length - 1) currentIdx++;
      render(container, ctx);
    }

    const revBtn = container.querySelector('#fc-mark-review');
    if (revBtn) revBtn.addEventListener('click', function () { markCard('review'); });

    const knownBtn = container.querySelector('#fc-mark-known');
    if (knownBtn) knownBtn.addEventListener('click', function () { markCard('known'); });

    const prevBtn = container.querySelector('#fc-prev');
    if (prevBtn) prevBtn.addEventListener('click', function () {
      if (currentIdx > 0) { currentIdx--; isFlipped = false; render(container, ctx); }
    });

    const nextBtn = container.querySelector('#fc-next');
    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (currentIdx < list.length - 1) { currentIdx++; isFlipped = false; render(container, ctx); }
    });

    const shufBtn = container.querySelector('#fc-shuffle');
    if (shufBtn) shufBtn.addEventListener('click', function () {
      const ids = all.map(function (c) { return c.id; });
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
      }
      customOrder = ids;
      currentIdx = 0;
      isFlipped = false;
      render(container, ctx);
    });

    const rstBtn = container.querySelector('#fc-reset');
    if (rstBtn) rstBtn.addEventListener('click', function () {
      ctx.state.flashcardStatus = {};
      statusFilter = 'all';
      currentIdx = 0;
      isFlipped = false;
      ctx.persist();
      render(container, ctx);
    });

    const showAllBtn = container.querySelector('#fc-show-all');
    if (showAllBtn) showAllBtn.addEventListener('click', function () {
      categoryFilter = 'Toutes';
      statusFilter = 'all';
      currentIdx = 0;
      isFlipped = false;
      render(container, ctx);
    });
  }

  window.CEL.views.flashcards = { render: render };
})();
