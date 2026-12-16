(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let activeModuleId = 'coding';
  let smellCatFilter = 'Toutes';
  let smellSearch = '';

  function formatInlineCode(text) {
    const escaped = window.CEL.utils.escapeHtml(text);
    return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function render(container, ctx, filter) {
    const utils = window.CEL.utils;
    const courses = window.CEL.courses;

    if (filter && courses.modules.some(function (m) { return m.id === filter; })) {
      activeModuleId = filter;
    }

    const activeMod = courses.modules.find(function (m) { return m.id === activeModuleId; }) || courses.modules[0];

    let html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Synthèse fidèle aux 21 PDF &amp; TD</span>' +
        '<h1>Fiches de Cours Essentielles</h1>' +
        '<p class="lead">Toutes les définitions exactes du cours, tableaux comparatifs d\'examen, préconditions Java et la matrice complète des 25 Code Smells en 6 familles.</p>' +
        '<div class="filter-bar" style="margin-top:18px; margin-bottom:0;">' +
          courses.modules.map(function (m) {
            return '<button class="pill-btn' + (m.id === activeMod.id ? ' is-active' : '') + '" type="button" data-module-id="' + m.id + '">' + utils.escapeHtml(m.title) + '</button>';
          }).join('') +
        '</div>' +
      '</section>';

    html +=
      '<article class="card">' +
        '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">' +
          '<h2 style="font-family:var(--font-serif); font-size:1.55rem; margin:0;">' + utils.escapeHtml(activeMod.title) + '</h2>' +
          utils.priorityBadge(activeMod.priority) +
        '</div>' +
        '<div style="font-size:13px; color:var(--text-faint); margin-bottom:14px;">Sources : ' + utils.escapeHtml(activeMod.sources) + '</div>' +
        '<p style="font-size:15.5px; color:var(--text-muted); margin-bottom:20px;">' + utils.escapeHtml(activeMod.summary) + '</p>';

    activeMod.sections.forEach(function (sec) {
      html += '<div style="border-top:1px solid var(--border); padding-top:20px; margin-top:20px;">';
      html += '<h3 style="font-size:1.18rem; color:var(--accent); margin-bottom:10px;">' + utils.escapeHtml(sec.heading) + '</h3>';
      if (sec.body) html += sec.body;
      if (sec.bullets && sec.bullets.length) {
        html += '<ul>' + sec.bullets.map(function (b) { return '<li>' + formatInlineCode(b) + '</li>'; }).join('') + '</ul>';
      }
      if (sec.comparisonTable) {
        html +=
          '<div class="table-wrap" style="margin:14px 0;"><table class="data-table"><thead><tr>' +
          sec.comparisonTable.headers.map(function (h) { return '<th>' + utils.escapeHtml(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          sec.comparisonTable.rows.map(function (r) {
            return '<tr>' + r.map(function (cell, i) {
              return i === 0 ? '<td><strong>' + formatInlineCode(cell) + '</strong></td>' : '<td>' + formatInlineCode(cell) + '</td>';
            }).join('') + '</tr>';
          }).join('') +
          '</tbody></table></div>';
      }
      if (sec.callout) {
        const cls = sec.callout.type === 'warn' ? 'callout callout-warn' : 'callout';
        html += '<div class="' + cls + '"><div class="callout-title">' + utils.escapeHtml(sec.callout.title) + '</div><div>' + formatInlineCode(sec.callout.text) + '</div></div>';
      }
      if (sec.code) {
        html += utils.renderCodeBlock(sec.code, sec.codeTitle || 'Exemple Java');
      }
      html += '</div>';
    });

    // Catalogue interactif des 25 Code Smells
    if (activeMod.hasSmellsCatalog) {
      const cats = ['Toutes', 'Comprehensive', 'Overweighted', 'Lack of abstraction', 'OO Gluttons', 'OO Timidness', 'Naming'];
      const filtered = courses.smellCatalog.filter(function (s) {
        const okCat = smellCatFilter === 'Toutes' || s.category === smellCatFilter;
        const q = smellSearch.trim().toLowerCase();
        const okQ = !q || (s.name + ' ' + s.symptom + ' ' + s.problem + ' ' + s.fix).toLowerCase().indexOf(q) !== -1;
        return okCat && okQ;
      });

      html +=
        '<div style="border-top:1px solid var(--border); padding-top:22px; margin-top:22px;">' +
          '<h3 style="font-size:1.22rem; color:var(--accent); margin-bottom:12px;">Catalogue complet des 25 Code Smells (6 familles)</h3>' +
          '<div class="filter-bar">' +
            cats.map(function (c) {
              return '<button class="pill-btn' + (c === smellCatFilter ? ' is-active' : '') + '" type="button" data-smell-cat="' + c + '">' + utils.escapeHtml(c) + '</button>';
            }).join('') +
            '<input type="search" id="smell-search" class="search-input" placeholder="Rechercher un smell, Déméter, YAGNI…" value="' + utils.escapeHtml(smellSearch) + '">' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table">' +
            '<thead><tr><th>Famille</th><th>Code Smell</th><th>Symptômes</th><th>Problème / Principe violé</th><th>Remède (Refactoring)</th></tr></thead>' +
            '<tbody>' +
              filtered.map(function (s) {
                return (
                  '<tr>' +
                    '<td><span class="badge badge-neutral">' + utils.escapeHtml(s.category) + '</span></td>' +
                    '<td><strong>' + utils.escapeHtml(s.name) + '</strong></td>' +
                    '<td>' + formatInlineCode(s.symptom) + '</td>' +
                    '<td>' + formatInlineCode(s.problem) + '</td>' +
                    '<td><code>' + utils.escapeHtml(s.fix) + '</code></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</div>';
    }

    html += '</article>';
    container.innerHTML = html;

    // Bind events
    container.querySelectorAll('[data-module-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeModuleId = btn.getAttribute('data-module-id');
        render(container, ctx);
      });
    });

    container.querySelectorAll('[data-smell-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        smellCatFilter = btn.getAttribute('data-smell-cat');
        render(container, ctx);
      });
    });

    const sInput = container.querySelector('#smell-search');
    if (sInput) {
      sInput.addEventListener('input', function () {
        smellSearch = sInput.value;
        render(container, ctx);
        const refocused = container.querySelector('#smell-search');
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(smellSearch.length, smellSearch.length);
        }
      });
    }
  }

  window.CEL.views.cours = { render: render };
})();
