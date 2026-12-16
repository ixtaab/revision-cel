(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let activeFilter = 'all';
  let searchTerm = '';

  function render(container) {
    const utils = window.CEL.utils;
    const patternsData = window.CEL.patterns;
    const th = patternsData.theory;

    const filters = [
      { id: 'all', label: 'Tous (14)' },
      { id: 'must-code', label: '★ À savoir coder (5 P0)' },
      { id: 'top9', label: 'Les 9 essentiels CM 2.2' },
      { id: 'Création', label: 'Création' },
      { id: 'Structure', label: 'Structure' },
      { id: 'Comportement', label: 'Comportement' }
    ];

    const list = patternsData.list.filter(function (p) {
      const okF =
        activeFilter === 'all' ||
        (activeFilter === 'must-code' && p.priority === 'must-code') ||
        (activeFilter === 'top9' && p.isTop9CM) ||
        p.family.indexOf(activeFilter) !== -1;
      const q = searchTerm.trim().toLowerCase();
      const okQ = !q || (p.nameFr + ' ' + p.nameEn + ' ' + p.intention + ' ' + p.problem + ' ' + p.examHistory).toLowerCase().indexOf(q) !== -1;
      return okF && okQ;
    });

    let html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Cœur du programme (« encore une fois particulièrement importants »)</span>' +
        '<h1>Les 14 Design Patterns du Cours</h1>' +
        '<p class="lead">« Les patrons ne sont pas du code, mais de la documentation. » Ce qui est réutilisable : la connaissance, l\'expérience et la logique derrière la solution. Voici la théorie, les 14 diagrammes UML et le code Java prêt pour l\'examen.</p>' +

        '<div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:16px;">' +
          '<details class="accordion" style="flex:1; min-width:280px;">' +
            '<summary>Théorie GoF, Alexander &amp; les 6 éléments d\'un patron (CM 2.2)</summary>' +
            '<p style="font-size:14px;">' + utils.escapeHtml(th.definition) + ' ' + utils.escapeHtml(th.keyStatement) + '</p>' +
            '<div class="grid-2" style="margin-top:10px;">' +
              '<div><strong style="font-size:13.5px;">Les 6 éléments :</strong><ul style="font-size:13.5px;">' +
                th.sixElements.map(function (e) { return '<li><strong>' + utils.escapeHtml(e.name) + ' :</strong> ' + utils.escapeHtml(e.desc) + '</li>'; }).join('') +
              '</ul></div>' +
              '<div><strong style="font-size:13.5px;">Repères &amp; Limites :</strong><ul style="font-size:13.5px;">' +
                th.history.map(function (h) { return '<li>' + utils.escapeHtml(h) + '</li>'; }).join('') +
                th.limits.map(function (l) { return '<li><strong>Limite :</strong> ' + utils.escapeHtml(l) + '</li>'; }).join('') +
              '</ul></div>' +
            '</div>' +
          '</details>' +

          '<details class="accordion" style="flex:1; min-width:280px;">' +
            '<summary>Tableau décisionnel : Point de variabilité → Patron (CM Refactorings p. 26)</summary>' +
            '<div class="table-wrap" style="margin-top:8px;"><table class="data-table">' +
              '<thead><tr><th>Point de variabilité</th><th>Patron(s) associé(s)</th><th>Source</th></tr></thead>' +
              '<tbody>' +
                patternsData.variabilityTable.map(function (r) {
                  return '<tr><td><strong>' + utils.escapeHtml(r.variability) + '</strong></td><td><code>' + utils.escapeHtml(r.patterns) + '</code></td><td style="font-size:12.5px;color:var(--text-muted);">' + utils.escapeHtml(r.source) + '</td></tr>';
                }).join('') +
              '</tbody>' +
            '</table></div>' +
          '</details>' +
        '</div>' +
      '</section>';

    // Filter bar
    html +=
      '<div class="filter-bar">' +
        filters.map(function (f) {
          return '<button class="pill-btn' + (f.id === activeFilter ? ' is-active' : '') + '" type="button" data-pat-filter="' + f.id + '">' + utils.escapeHtml(f.label) + '</button>';
        }).join('') +
        '<input type="search" id="pat-search" class="search-input" placeholder="Filtrer par nom, JDK, annale…" value="' + utils.escapeHtml(searchTerm) + '">' +
      '</div>';

    // Grid of patterns
    html += '<div class="pattern-grid">';
    if (list.length === 0) {
      html += '<div class="card is-full"><p>Aucun patron ne correspond à ce filtre.</p></div>';
    } else {
      list.forEach(function (p) {
        const isMust = p.priority === 'must-code';
        html +=
          '<article class="pattern-card' + (isMust ? ' is-full' : '') + '" id="pat-' + p.id + '">' +
            '<div class="pattern-head">' +
              '<div>' +
                '<h2 class="pattern-title">' + utils.escapeHtml(p.nameFr) + ' <span style="font-weight:500;color:var(--text-muted);font-size:0.9em;">(' + utils.escapeHtml(p.nameEn) + ')</span></h2>' +
                '<div class="pattern-sub">Annales / Cours : ' + utils.escapeHtml(p.examHistory) + '</div>' +
              '</div>' +
              '<div style="display:flex; flex-wrap:wrap; gap:6px;">' +
                (isMust ? '<span class="badge badge-p0">★ À savoir coder</span>' : '<span class="badge badge-p2">Essentiel</span>') +
                '<span class="badge badge-accent">' + utils.escapeHtml(p.family) + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="' + (isMust ? 'grid-2' : '') + '">' +
              '<div>' +
                '<p><strong>Intention :</strong> ' + utils.escapeHtml(p.intention) + '</p>' +
                '<p style="color:var(--text-muted); font-size:14px;"><strong>Problème résolu :</strong> ' + utils.escapeHtml(p.problem) + '</p>' +
                '<div class="uml-box">' + p.umlSvg + '</div>' +
              '</div>' +
              '<div>' +
                utils.renderCodeBlock(p.javaCode, p.nameEn + ' — Java') +
              '</div>' +
            '</div>' +

            '<div class="grid-2" style="gap:12px;">' +
              '<div class="card-soft" style="padding:12px 15px;">' +
                '<strong style="font-size:13px; color:var(--success);">Avantages</strong>' +
                '<ul style="font-size:13.5px; margin:6px 0 0;">' +
                  p.pros.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') +
                '</ul>' +
              '</div>' +
              '<div class="card-soft" style="padding:12px 15px;">' +
                '<strong style="font-size:13px; color:var(--p0);">Inconvénients &amp; Limites</strong>' +
                '<ul style="font-size:13.5px; margin:6px 0 0;">' +
                  p.cons.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') +
                '</ul>' +
              '</div>' +
            '</div>' +

            '<details class="accordion">' +
              '<summary>Participants, Pièges d\'examen &amp; Exemples JDK</summary>' +
              '<div style="font-size:13.5px;">' +
                '<p><strong>Participants :</strong></p><ul>' + p.participants.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
                '<p><strong>Applicabilité :</strong></p><ul>' + p.applicability.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
                '<p><strong>Pièges &amp; Variantes :</strong></p><ul>' + p.variantsOrTraps.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
                '<p><strong>Exemples JDK / Cours :</strong></p><ul style="margin-bottom:0;">' + p.jdkExamples.map(function (x) { return '<li>' + utils.escapeHtml(x) + '</li>'; }).join('') + '</ul>' +
              '</div>' +
            '</details>' +
          '</article>';
      });
    }
    html += '</div>';

    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-pat-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-pat-filter');
        render(container);
      });
    });

    const pInput = container.querySelector('#pat-search');
    if (pInput) {
      pInput.addEventListener('input', function () {
        searchTerm = pInput.value;
        render(container);
        const refocused = container.querySelector('#pat-search');
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(searchTerm.length, searchTerm.length);
        }
      });
    }
  }

  window.CEL.views.patterns = { render: render };
})();
