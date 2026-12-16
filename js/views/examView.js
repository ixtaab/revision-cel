(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let activeSubTab = 'mock'; // mock | annales
  let examInterval = null;
  let examSeconds = 40 * 60;
  let examRunning = false;

  function formatInline(text) {
    return window.CEL.utils.escapeHtml(text || '')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function computeScore(ctx) {
    const exam = window.CEL.mockExam;
    const checks = ctx.state.examChecks || {};
    let mainScore = 0;
    exam.exercises.forEach(function (ex) {
      ex.questions.forEach(function (q) {
        q.rubric.forEach(function (r) {
          if (checks[r.id]) mainScore += r.pts;
        });
      });
    });
    let bonusScore = 0;
    exam.bonus.questions.forEach(function (q) {
      q.rubric.forEach(function (r) {
        if (checks[r.id]) bonusScore += r.pts;
      });
    });
    return { main: mainScore, bonus: bonusScore };
  }

  function renderQuestion(q, ctx) {
    const utils = window.CEL.utils;
    const checks = ctx.state.examChecks || {};
    const notes = ctx.state.examNotes || {};
    const userNote = notes[q.id] || '';

    return (
      '<div class="exam-question">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">' +
          '<h3 style="font-size:1.08rem; margin:0;">' + utils.escapeHtml(q.title) + '</h3>' +
          '<span class="badge badge-accent">' + q.points + ' pt' + (q.points > 1 ? 's' : '') + '</span>' +
        '</div>' +
        '<p style="font-size:14.5px;">' + formatInline(q.prompt) + '</p>' +
        (q.codeSnippet ? utils.renderCodeBlock(q.codeSnippet, 'Code fourni dans l\'énoncé') : '') +
        '<textarea class="answer-textarea" data-exam-note="' + q.id + '" placeholder="Brouillon / esquisse de ta réponse avant de déplier le corrigé…">' + utils.escapeHtml(userNote) + '</textarea>' +

        '<details class="accordion" style="margin-top:10px;">' +
          '<summary>Afficher le corrigé détaillé &amp; le barème d\'auto-évaluation</summary>' +
          (q.answerText ? '<div style="font-size:14px; margin-bottom:10px;">' + formatInline(q.answerText) + '</div>' : '') +
          (q.codeAnswer ? utils.renderCodeBlock(q.codeAnswer, 'Corrigé Java') : '') +
          '<div class="rubric-list">' +
            '<div style="font-size:12.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Coche les points acquis :</div>' +
            q.rubric.map(function (r) {
              const checked = !!checks[r.id];
              return (
                '<label class="rubric-item">' +
                  '<input type="checkbox" data-rubric-id="' + r.id + '" ' + (checked ? 'checked' : '') + '>' +
                  '<span><strong>+' + r.pts + ' pt :</strong> ' + formatInline(r.label) + '</span>' +
                '</label>'
              );
            }).join('') +
          '</div>' +
        '</details>' +
      '</div>'
    );
  }

  function render(container, ctx) {
    const utils = window.CEL.utils;
    const exam = window.CEL.mockExam;
    const annales = window.CEL.annales;
    const scores = computeScore(ctx);

    let html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Simulation d\'examen &amp; Sujets officiels 2023–2026</span>' +
        '<h1>Partiel Blanc /20 &amp; Annales Décryptées</h1>' +
        '<p class="lead">Sujet complet bâti à partir des priorités du prof et des annales de Nantes Université. Utilise uniquement ta Feuille A4 Recto-Verso et évalue ta copie au barème.</p>' +
        '<div class="filter-bar" style="margin-top:18px; margin-bottom:0;">' +
          '<button class="pill-btn' + (activeSubTab === 'mock' ? ' is-active' : '') + '" type="button" data-subtab="mock">Partiel Blanc (/20 + Bonus)</button>' +
          '<button class="pill-btn' + (activeSubTab === 'annales' ? ' is-active' : '') + '" type="button" data-subtab="annales">Annales réelles 2023–2026 (5 sujets)</button>' +
        '</div>' +
      '</section>';

    if (activeSubTab === 'mock') {
      html +=
        '<div class="qcm-stats">' +
          '<div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;">' +
            '<div><span style="font-size:12px;color:var(--text-muted);display:block;font-weight:700;">NOTE ESTIMÉE</span>' +
            '<strong id="exam-score-display" style="font-size:1.45rem; color:var(--accent);">' + scores.main.toFixed(2).replace(/\.00$/, '') + ' / 20</strong>' +
            (scores.bonus > 0 ? ' <span class="badge badge-success">+' + scores.bonus + ' bonus</span>' : '') +
            '</div>' +
            '<div style="border-left:1px solid var(--border); padding-left:14px;">' +
              '<span style="font-size:12px;color:var(--text-muted);display:block;font-weight:700;">CHRONO PARTIEL</span>' +
              '<span class="timer-readout" id="exam-timer-readout" style="font-size:1.35rem;">' + utils.formatDuration(examSeconds) + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<button class="btn btn-primary btn-sm" id="exam-timer-toggle" type="button">' + (examRunning ? 'Pause' : 'Démarrer') + '</button>' +
            '<button class="btn btn-sm" data-exam-preset="2400" type="button">40 min (révision)</button>' +
            '<button class="btn btn-sm" data-exam-preset="5400" type="button">1h30 (réel)</button>' +
            '<button class="btn btn-sm btn-ghost" id="exam-reset" type="button">Réinitialiser</button>' +
          '</div>' +
        '</div>';

      html += '<div class="callout"><div class="callout-title">Consigne</div><div>' + utils.escapeHtml(exam.instructions) + '</div></div>';

      exam.exercises.forEach(function (ex) {
        html +=
          '<section class="exam-exercise">' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
              '<h2 style="font-family:var(--font-serif); font-size:1.38rem; margin:0;">' + utils.escapeHtml(ex.title) + '</h2>' +
              '<span class="badge badge-p0">' + ex.points + ' points</span>' +
            '</div>' +
            ex.questions.map(function (q) { return renderQuestion(q, ctx); }).join('') +
          '</section>';
      });

      html +=
        '<section class="exam-exercise">' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
            '<h2 style="font-family:var(--font-serif); font-size:1.32rem; margin:0;">' + utils.escapeHtml(exam.bonus.title) + '</h2>' +
            '<span class="badge badge-p2">+' + exam.bonus.points + ' pts</span>' +
          '</div>' +
          exam.bonus.questions.map(function (q) { return renderQuestion(q, ctx); }).join('') +
        '</section>';
    } else {
      html += '<div style="display:flex; flex-direction:column; gap:18px;">';
      annales.forEach(function (an) {
        html +=
          '<article class="card">' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">' +
              '<div>' +
                '<h2 style="font-family:var(--font-serif); font-size:1.38rem; margin:0;">' + utils.escapeHtml(an.title) + '</h2>' +
                '<div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">' +
                  an.tags.map(function (t) { return '<span class="badge badge-accent">' + utils.escapeHtml(t) + '</span>'; }).join('') +
                '</div>' +
              '</div>' +
              '<a class="btn btn-sm" href="' + utils.escapeHtml(an.url) + '" target="_blank" rel="noopener noreferrer">Source officielle ↗</a>' +
            '</div>' +
            an.items.map(function (item) {
              return (
                '<details class="accordion" style="margin-top:8px;">' +
                  '<summary>' + utils.escapeHtml(item.q) + '</summary>' +
                  '<div style="font-size:14px;">' + formatInline(item.a) + '</div>' +
                '</details>'
              );
            }).join('') +
          '</article>';
      });
      html += '</div>';
    }

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSubTab = btn.getAttribute('data-subtab');
        render(container, ctx);
      });
    });

    container.querySelectorAll('[data-rubric-id]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        const id = chk.getAttribute('data-rubric-id');
        ctx.state.examChecks[id] = chk.checked;
        ctx.persist();
        const s = computeScore(ctx);
        const disp = document.getElementById('exam-score-display');
        if (disp) disp.textContent = s.main.toFixed(2).replace(/\.00$/, '') + ' / 20';
      });
    });

    container.querySelectorAll('[data-exam-note]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        const id = ta.getAttribute('data-exam-note');
        ctx.state.examNotes[id] = ta.value;
        ctx.persist();
      });
    });

    const tToggle = container.querySelector('#exam-timer-toggle');
    if (tToggle) {
      tToggle.addEventListener('click', function () {
        if (examRunning) {
          clearInterval(examInterval);
          examRunning = false;
        } else {
          examRunning = true;
          examInterval = setInterval(function () {
            if (examSeconds > 0) examSeconds--;
            else {
              clearInterval(examInterval);
              examRunning = false;
            }
            const el = document.getElementById('exam-timer-readout');
            if (el) el.textContent = utils.formatDuration(examSeconds);
          }, 1000);
        }
        tToggle.textContent = examRunning ? 'Pause' : 'Démarrer';
      });
    }

    container.querySelectorAll('[data-exam-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearInterval(examInterval);
        examRunning = false;
        examSeconds = parseInt(btn.getAttribute('data-exam-preset'), 10);
        const el = document.getElementById('exam-timer-readout');
        if (el) el.textContent = utils.formatDuration(examSeconds);
        const tb = document.getElementById('exam-timer-toggle');
        if (tb) tb.textContent = 'Démarrer';
      });
    });

    const rstBtn = container.querySelector('#exam-reset');
    if (rstBtn) {
      rstBtn.addEventListener('click', function () {
        ctx.state.examChecks = {};
        ctx.state.examNotes = {};
        ctx.persist();
        render(container, ctx);
      });
    }
  }

  window.CEL.views.partiel = { render: render };
})();
