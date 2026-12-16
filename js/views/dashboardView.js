(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let timerInterval = null;
  let timerSeconds = 4 * 3600;
  let timerRunning = false;

  function render(container, ctx) {
    const utils = window.CEL.utils;
    const data = window.CEL.analysis;
    const doneSet = new Set(ctx.state.completedBlocks || []);

    const completedMin = data.plan.reduce(function (acc, b) {
      return doneSet.has(b.id) ? acc + b.durationMin : acc;
    }, 0);
    const pct = Math.round((completedMin / 240) * 100);

    let html = '';

    // Hero + Message du prof + Chrono 4h
    html +=
      '<section class="page-hero">' +
        '<div class="page-hero-top">' +
          '<div style="flex:1; min-width:260px;">' +
            '<span class="eyebrow">Stratégie 4h • Nantes Université</span>' +
            '<h1>Plan de Bataille &amp; Analyse des Annales (2023–2026)</h1>' +
            '<p class="lead">Synthèse croisée de tes 21 PDF de cours, du fascicule de TD, des 5 annales (CC 2023–2025, Examens 2024 &amp; 2025) et du QCM officiel pour maximiser ta note en 4 heures chrono.</p>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">' +
            '<span class="badge badge-p0">Objectif : 240 min ciblées</span>' +
            '<span class="badge badge-success">Avancement : ' + completedMin + ' / 240 min (' + pct + '%)</span>' +
          '</div>' +
        '</div>' +

        '<div class="prof-quote">' + utils.escapeHtml(data.profMessage.quote) + '</div>' +
        '<ul>' +
          data.profMessage.takeaways.map(function (t) {
            return '<li>' + utils.escapeHtml(t) + '</li>';
          }).join('') +
        '</ul>' +

        '<div class="timer-card">' +
          '<div>' +
            '<div style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em;">Chronomètre de session</div>' +
            '<div class="timer-readout" id="plan-timer-readout">' + utils.formatDuration(timerSeconds) + '</div>' +
          '</div>' +
          '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
            '<button class="btn btn-primary btn-sm" id="plan-timer-toggle" type="button">' + (timerRunning ? 'Pause' : 'Démarrer') + '</button>' +
            '<button class="btn btn-sm" data-timer-preset="14400" type="button">4h00</button>' +
            '<button class="btn btn-sm" data-timer-preset="3300" type="button">55 min</button>' +
            '<button class="btn btn-sm" data-timer-preset="2400" type="button">40 min</button>' +
            '<button class="btn btn-sm" data-timer-preset="1800" type="button">30 min</button>' +
            '<button class="btn btn-sm btn-ghost" id="plan-reset-progress" type="button">Réinitialiser cases</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    // Tendances Annales
    html +=
      '<div class="section-header">' +
        '<h2>Similitudes &amp; Tendances des Annales</h2>' +
        '<span class="section-sub">Ce qui revient systématiquement d\'année en année</span>' +
      '</div>' +
      '<div class="grid-3">' +
        data.examTrends.map(function (tr) {
          return (
            '<article class="card">' +
              '<span class="badge badge-accent" style="margin-bottom:10px;">' + utils.escapeHtml(tr.badge) + '</span>' +
              '<h3 style="font-size:1.08rem;">' + utils.escapeHtml(tr.title) + '</h3>' +
              '<p style="font-size:14px; color:var(--text-muted); margin:0;">' + utils.escapeHtml(tr.body) + '</p>' +
            '</article>'
          );
        }).join('') +
      '</div>';

    // Matrice des similitudes
    html +=
      '<div class="section-header">' +
        '<h2>Matrice de Priorisation (Annales × Message du Prof)</h2>' +
        '<span class="section-sub">P0 = Indispensable • P1 = Très probable • P2 = Points rapides</span>' +
      '</div>' +
      '<div class="table-wrap">' +
        '<table class="data-table">' +
          '<thead><tr>' +
            '<th>Thème</th><th>Priorité</th><th>Temps</th>' +
            '<th>CC23</th><th>CC24</th><th>Ex24</th><th>CC25</th><th>Ex25</th><th>Prof 26</th>' +
            '<th>Ce qu\'il faut absolument maîtriser</th>' +
          '</tr></thead>' +
          '<tbody>' +
            data.matrix.map(function (row) {
              function mark(v) {
                return v ? '<td class="check-cell" style="color:var(--success);">✓</td>' : '<td class="check-cell" style="color:var(--text-faint);">—</td>';
              }
              return (
                '<tr>' +
                  '<td><strong>' + utils.escapeHtml(row.topic) + '</strong></td>' +
                  '<td>' + utils.priorityBadge(row.priority) + '</td>' +
                  '<td><code>' + utils.escapeHtml(row.budget) + '</code></td>' +
                  mark(row.cc2023) + mark(row.cc2024) + mark(row.exam2024) + mark(row.cc2025) + mark(row.exam2025) + mark(row.prof) +
                  '<td style="font-size:13.5px; color:var(--text-muted);">' + utils.escapeHtml(row.details) + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table>' +
      '</div>';

    // Feuille de route 4h00
    html +=
      '<div class="section-header">' +
        '<h2>Feuille de Route Chronométrée — 4h00 (8 Blocs)</h2>' +
        '<span class="section-sub">Coche chaque bloc terminé pour suivre ta progression</span>' +
      '</div>' +
      '<div class="roadmap-list">' +
        data.plan.map(function (b) {
          const isDone = doneSet.has(b.id);
          return (
            '<div class="roadmap-item' + (isDone ? ' is-done' : '') + '">' +
              '<input type="checkbox" class="block-check" data-block-id="' + b.id + '" ' + (isDone ? 'checked' : '') + ' aria-label="Marquer bloc ' + b.order + ' terminé">' +
              '<div>' +
                '<div class="block-meta">' +
                  '<span class="block-time">Bloc ' + b.order + ' • ' + utils.escapeHtml(b.timeRange) + ' (' + b.durationMin + ' min)</span>' +
                  utils.priorityBadge(b.priority) +
                '</div>' +
                '<h3 style="font-size:1.12rem; margin-bottom:4px;">' + utils.escapeHtml(b.title) + '</h3>' +
                '<p style="font-size:14px; color:var(--text-muted); margin-bottom:8px;">' + utils.escapeHtml(b.objective) + '</p>' +
                '<ul style="font-size:13.5px; margin-bottom:0;">' +
                  b.tasks.map(function (tk) { return '<li>' + utils.escapeHtml(tk) + '</li>'; }).join('') +
                '</ul>' +
              '</div>' +
              '<div class="block-actions">' +
                '<button class="btn btn-primary btn-sm" type="button" data-go-route="' + b.cta.route + '" data-go-filter="' + (b.cta.filter || '') + '">' + utils.escapeHtml(b.cta.label) + '</button>' +
                (b.cta2 ? '<button class="btn btn-sm" type="button" data-go-route="' + b.cta2.route + '" data-go-filter="' + (b.cta2.filter || '') + '">' + utils.escapeHtml(b.cta2.label) + '</button>' : '') +
              '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('.block-check').forEach(function (chk) {
      chk.addEventListener('change', function () {
        const id = chk.getAttribute('data-block-id');
        const list = ctx.state.completedBlocks || [];
        if (chk.checked && list.indexOf(id) === -1) list.push(id);
        if (!chk.checked) {
          const idx = list.indexOf(id);
          if (idx !== -1) list.splice(idx, 1);
        }
        ctx.state.completedBlocks = list;
        ctx.persist();
        ctx.updateGlobalProgress();
        render(container, ctx);
      });
    });

    container.querySelectorAll('[data-go-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ctx.navigate(btn.getAttribute('data-go-route'), btn.getAttribute('data-go-filter') || null);
      });
    });

    const toggleBtn = container.querySelector('#plan-timer-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (timerRunning) {
          clearInterval(timerInterval);
          timerRunning = false;
        } else {
          timerRunning = true;
          timerInterval = setInterval(function () {
            if (timerSeconds > 0) timerSeconds--;
            else {
              clearInterval(timerInterval);
              timerRunning = false;
            }
            const el = document.getElementById('plan-timer-readout');
            if (el) el.textContent = utils.formatDuration(timerSeconds);
          }, 1000);
        }
        toggleBtn.textContent = timerRunning ? 'Pause' : 'Démarrer';
      });
    }

    container.querySelectorAll('[data-timer-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearInterval(timerInterval);
        timerRunning = false;
        timerSeconds = parseInt(btn.getAttribute('data-timer-preset'), 10);
        const el = document.getElementById('plan-timer-readout');
        if (el) el.textContent = utils.formatDuration(timerSeconds);
        const tb = document.getElementById('plan-timer-toggle');
        if (tb) tb.textContent = 'Démarrer';
      });
    });

    const resetBtn = container.querySelector('#plan-reset-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        ctx.state.completedBlocks = [];
        ctx.persist();
        ctx.updateGlobalProgress();
        render(container, ctx);
      });
    }
  }

  window.CEL.views.plan = { render: render };
})();
