(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let categoryFilter = 'Toutes';
  let onlyWrong = false;
  let currentIdx = 0;
  let customOrder = null;

  function getFilteredQuestions(ctx) {
    const all = window.CEL.qcm;
    const wrongSet = new Set(ctx.state.qcmWrongIds || []);
    let list = all.filter(function (q) {
      const okCat = categoryFilter === 'Toutes' || q.category === categoryFilter;
      const okWrong = !onlyWrong || wrongSet.has(q.id);
      return okCat && okWrong;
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
    const all = window.CEL.qcm;

    if (filter && ['Toutes', 'Design Patterns', 'Coding Techniques', 'Code Smells', 'Refactorings', 'Tests Logiciels', 'Intro & Évolution'].indexOf(filter) !== -1) {
      categoryFilter = filter;
      onlyWrong = false;
      currentIdx = 0;
    }

    const categories = ['Toutes', 'Design Patterns', 'Coding Techniques', 'Code Smells', 'Refactorings', 'Tests Logiciels', 'Intro & Évolution'];
    const answers = ctx.state.qcmAnswers || {};
    const wrongIds = ctx.state.qcmWrongIds || [];

    const totalAnswered = Object.keys(answers).length;
    const totalCorrect = Object.keys(answers).filter(function (id) {
      const q = all.find(function (item) { return item.id === id; });
      return q && answers[id] === q.answer;
    }).length;
    const rate = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const list = getFilteredQuestions(ctx);
    if (currentIdx >= list.length) currentIdx = Math.max(0, list.length - 1);
    const q = list[currentIdx];

    let html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Entraînement actif • 56 questions calibrées annales</span>' +
        '<h1>QCM Interactif &amp; Pièges d\'Examen</h1>' +
        '<p class="lead">Réponds immédiatement, lis la justification issue des corrigés officiels et utilise le mode « Erreurs uniquement » lors des 10 dernières minutes du plan 4h.</p>' +
      '</section>';

    html +=
      '<div class="qcm-shell">' +
        '<div class="filter-bar">' +
          categories.map(function (c) {
            return '<button class="pill-btn' + (c === categoryFilter ? ' is-active' : '') + '" type="button" data-qcm-cat="' + c + '">' + utils.escapeHtml(c) + '</button>';
          }).join('') +
        '</div>' +

        '<div class="qcm-stats">' +
          '<div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">' +
            '<span class="badge badge-accent">Score : ' + totalCorrect + ' / ' + totalAnswered + ' (' + rate + '%)</span>' +
            '<span class="badge badge-neutral">Questions filtrées : ' + list.length + '</span>' +
            (wrongIds.length > 0 ? '<span class="badge badge-p0">Erreurs à revoir : ' + wrongIds.length + '</span>' : '<span class="badge badge-success">0 erreur enregistrée</span>') +
          '</div>' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<button class="btn btn-sm ' + (onlyWrong ? 'btn-primary' : '') + '" id="qcm-toggle-wrong" type="button">Erreurs uniquement (' + wrongIds.length + ')</button>' +
            '<button class="btn btn-sm" id="qcm-shuffle" type="button">Mélanger</button>' +
            '<button class="btn btn-sm btn-ghost" id="qcm-reset" type="button">Réinitialiser</button>' +
          '</div>' +
        '</div>';

    if (!q) {
      html +=
        '<div class="qcm-card" style="text-align:center;">' +
          '<h3>Aucune question dans cette sélection</h3>' +
          '<p style="color:var(--text-muted);">' + (onlyWrong ? 'Bravo, tu n\'as aucune erreur enregistrée à revoir !' : 'Change de catégorie pour continuer.') + '</p>' +
          '<button class="btn btn-primary" id="qcm-show-all" type="button">Afficher toutes les questions</button>' +
        '</div>';
    } else {
      const userAns = answers[q.id];
      const hasAnswered = userAns !== undefined;
      const letters = ['A', 'B', 'C', 'D'];

      html +=
        '<div class="qcm-card">' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
            '<div style="display:flex; gap:8px; align-items:center;">' +
              '<span class="badge badge-accent">' + utils.escapeHtml(q.category) + '</span>' +
              '<span class="badge badge-neutral">' + utils.escapeHtml(q.difficulty) + '</span>' +
              '<span style="font-size:12.5px; color:var(--text-faint);">' + utils.escapeHtml(q.source) + '</span>' +
            '</div>' +
            '<span style="font-family:var(--font-mono); font-size:13px; color:var(--text-muted);">Question ' + (currentIdx + 1) + ' / ' + list.length + '</span>' +
          '</div>' +

          '<div class="qcm-question">' + utils.escapeHtml(q.question) + '</div>' +
          (q.code ? utils.renderCodeBlock(q.code, 'Extrait Java') : '') +

          '<div class="qcm-choices">' +
            q.choices.map(function (ch, idx) {
              let cls = 'choice-btn';
              if (hasAnswered) {
                if (idx === q.answer) cls += ' is-correct';
                else if (idx === userAns) cls += ' is-wrong';
              }
              return (
                '<button class="' + cls + '" type="button" data-choice-idx="' + idx + '" ' + (hasAnswered ? 'disabled' : '') + '>' +
                  '<span class="choice-letter">' + letters[idx] + '</span>' +
                  '<span>' + utils.escapeHtml(ch) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +

          (hasAnswered
            ? '<div class="qcm-feedback">' +
                '<div style="font-weight:700; margin-bottom:6px; color:' + (userAns === q.answer ? 'var(--success)' : 'var(--danger)') + ';">' +
                  (userAns === q.answer ? '✓ Bonne réponse !' : '✗ Réponse attendue : ' + letters[q.answer]) +
                '</div>' +
                '<div style="font-size:14.5px;">' + utils.escapeHtml(q.explanation) + '</div>' +
              '</div>'
            : ''
          ) +

          '<div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; gap:10px;">' +
            '<button class="btn" id="qcm-prev" type="button" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Précédente</button>' +
            '<div style="display:flex; flex-wrap:wrap; gap:4px; justify-content:center; max-width:440px;">' +
              list.map(function (item, idx) {
                const a = answers[item.id];
                let bg = 'var(--surface-alt)';
                let col = 'var(--text-muted)';
                if (a !== undefined) {
                  bg = a === item.answer ? 'var(--success-bg)' : 'var(--danger-bg)';
                  col = a === item.answer ? 'var(--success)' : 'var(--danger)';
                }
                const border = idx === currentIdx ? '2px solid var(--accent)' : '1px solid var(--border)';
                return '<button type="button" data-qcm-jump="' + idx + '" style="width:26px;height:26px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + col + ';border:' + border + ';">' + (idx + 1) + '</button>';
              }).join('') +
            '</div>' +
            '<button class="btn btn-primary" id="qcm-next" type="button" ' + (currentIdx >= list.length - 1 ? 'disabled' : '') + '>Suivante →</button>' +
          '</div>' +
        '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-qcm-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        categoryFilter = btn.getAttribute('data-qcm-cat');
        currentIdx = 0;
        render(container, ctx);
      });
    });

    const wrongBtn = container.querySelector('#qcm-toggle-wrong');
    if (wrongBtn) {
      wrongBtn.addEventListener('click', function () {
        onlyWrong = !onlyWrong;
        currentIdx = 0;
        render(container, ctx);
      });
    }

    const showAllBtn = container.querySelector('#qcm-show-all');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', function () {
        categoryFilter = 'Toutes';
        onlyWrong = false;
        currentIdx = 0;
        render(container, ctx);
      });
    }

    const shuffleBtn = container.querySelector('#qcm-shuffle');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        const ids = all.map(function (item) { return item.id; });
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
        }
        customOrder = ids;
        currentIdx = 0;
        render(container, ctx);
      });
    }

    const resetBtn = container.querySelector('#qcm-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        ctx.state.qcmAnswers = {};
        ctx.state.qcmWrongIds = [];
        onlyWrong = false;
        currentIdx = 0;
        ctx.persist();
        render(container, ctx);
      });
    }

    container.querySelectorAll('[data-choice-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const choice = parseInt(btn.getAttribute('data-choice-idx'), 10);
        ctx.state.qcmAnswers[q.id] = choice;
        const w = ctx.state.qcmWrongIds || [];
        const wIdx = w.indexOf(q.id);
        if (choice !== q.answer) {
          if (wIdx === -1) w.push(q.id);
        } else {
          if (wIdx !== -1) w.splice(wIdx, 1);
        }
        ctx.state.qcmWrongIds = w;
        ctx.persist();
        render(container, ctx);
      });
    });

    const prevBtn = container.querySelector('#qcm-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (currentIdx > 0) { currentIdx--; render(container, ctx); }
      });
    }

    const nextBtn = container.querySelector('#qcm-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (currentIdx < list.length - 1) { currentIdx++; render(container, ctx); }
      });
    }

    container.querySelectorAll('[data-qcm-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentIdx = parseInt(btn.getAttribute('data-qcm-jump'), 10);
        render(container, ctx);
      });
    });
  }

  window.CEL.views.qcm = { render: render };
})();
