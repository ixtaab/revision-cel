(function () {
  'use strict';

  window.CEL = window.CEL || {};
  window.CEL.views = window.CEL.views || {};

  let density = 'standard'; // standard | compact

  function buildPrintHtml() {
    const cs = window.CEL.cheatsheet;
    const cls = density === 'compact' ? 'a4-sheet density-compact' : 'a4-sheet';
    return (
      '<section class="' + cls + ' recto">' + cs.rectoHtml + '</section>' +
      '<section class="' + cls + ' verso">' + cs.versoHtml + '</section>'
    );
  }

  function syncPrintContainer() {
    const pc = document.getElementById('print-container');
    if (pc) pc.innerHTML = buildPrintHtml();
  }

  function checkOverflow() {
    const r = document.getElementById('preview-recto');
    const v = document.getElementById('preview-verso');
    const badgeR = document.getElementById('status-recto');
    const badgeV = document.getElementById('status-verso');
    if (!r || !v) return;

    const okR = r.scrollHeight <= r.clientHeight + 2;
    const okV = v.scrollHeight <= v.clientHeight + 2;

    if (badgeR) {
      badgeR.className = 'badge ' + (okR ? 'badge-success' : 'badge-p0');
      badgeR.textContent = okR ? '✓ Recto tient sur 1 page A4' : '⚠ Débordement Recto (+' + (r.scrollHeight - r.clientHeight) + 'px — passe en Compact)';
    }
    if (badgeV) {
      badgeV.className = 'badge ' + (okV ? 'badge-success' : 'badge-p0');
      badgeV.textContent = okV ? '✓ Verso tient sur 1 page A4' : '⚠ Débordement Verso (+' + (v.scrollHeight - v.clientHeight) + 'px — passe en Compact)';
    }
  }

  function render(container) {
    const cs = window.CEL.cheatsheet;
    const cls = density === 'compact' ? 'a4-sheet density-compact' : 'a4-sheet';

    const html =
      '<section class="page-hero">' +
        '<span class="eyebrow">Autorisée le jour de l\'examen</span>' +
        '<h1>Feuille A4 Recto-Verso prête à imprimer</h1>' +
        '<p class="lead">Calibrée sur exactement 2 pages A4 portrait (marges 5 mm). L\'impression masque automatiquement le site pour n\'imprimer que le Recto (page 1) et le Verso (page 2).</p>' +
      '</section>' +

      '<div class="a4-toolbar">' +
        '<div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">' +
          '<span style="font-size:13px; font-weight:700; color:var(--text-muted);">Densité :</span>' +
          '<button class="pill-btn' + (density === 'standard' ? ' is-active' : '') + '" type="button" data-density="standard">Standard (très lisible)</button>' +
          '<button class="pill-btn' + (density === 'compact' ? ' is-active' : '') + '" type="button" data-density="compact">Compact (marge de sécurité)</button>' +
          '<span id="status-recto" class="badge badge-neutral">Vérification…</span>' +
          '<span id="status-verso" class="badge badge-neutral">Vérification…</span>' +
        '</div>' +
        '<button class="btn btn-primary" id="btn-print-a4" type="button">🖨 Imprimer / Sauver en PDF (A4 Recto-Verso)</button>' +
      '</div>' +

      '<div class="a4-preview-stage">' +
        '<div class="a4-page-wrapper">' +
          '<div class="a4-page-label">Page 1 — RECTO (Coding Techniques, Tests, Refactorings, Intro &amp; Évolution)</div>' +
          '<div class="' + cls + ' recto" id="preview-recto">' + cs.rectoHtml + '</div>' +
        '</div>' +
        '<div class="a4-page-wrapper">' +
          '<div class="a4-page-label">Page 2 — VERSO (14 Design Patterns, Snippets Java, 25 Code Smells)</div>' +
          '<div class="' + cls + ' verso" id="preview-verso">' + cs.versoHtml + '</div>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
    syncPrintContainer();
    requestAnimationFrame(checkOverflow);

    container.querySelectorAll('[data-density]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        density = btn.getAttribute('data-density');
        render(container);
      });
    });

    const printBtn = container.querySelector('#btn-print-a4');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        syncPrintContainer();
        window.print();
      });
    }
  }

  window.CEL.views['fiche-a4'] = {
    render: render,
    syncPrintContainer: syncPrintContainer
  };
})();
