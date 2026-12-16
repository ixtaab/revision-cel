(function () {
  'use strict';

  const STORAGE_KEY = 'cel_rev_v1';

  const DEFAULT_STATE = {
    theme: 'light',
    completedBlocks: [],
    qcmAnswers: {},
    qcmWrongIds: [],
    flashcardStatus: {}, // id -> 'known' | 'review'
    examChecks: {},      // criterionId -> boolean
    examNotes: {}        // questionId -> string
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefault(), parsed);
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota / private browsing errors silently
    }
  }

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Single-pass Java syntax highlighter on raw code, escaping HTML per segment.
   * Avoids HTML-entity regex collisions (e.g., &#39; or &quot;) and nested spans.
   */
  function highlightJava(rawCode) {
    const code = String(rawCode || '');
    const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|(@[A-Za-z_][A-Za-z0-9_]*)|\b(abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|synchronized|this|throw|throws|true|false|try|void|volatile|while|var)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d+(?:\.\d+)?[LlFfDd]?)\b/g;

    let out = '';
    let lastIndex = 0;
    let m;
    while ((m = tokenRegex.exec(code)) !== null) {
      if (m.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, m.index));
      }
      const text = escapeHtml(m[0]);
      if (m[1]) out += '<span class="tok-com">' + text + '</span>';
      else if (m[2]) out += '<span class="tok-str">' + text + '</span>';
      else if (m[3]) out += '<span class="tok-ann">' + text + '</span>';
      else if (m[4]) out += '<span class="tok-kw">' + text + '</span>';
      else if (m[5]) out += '<span class="tok-type">' + text + '</span>';
      else if (m[6]) out += '<span class="tok-num">' + text + '</span>';
      else out += text;
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function renderCodeBlock(code, title) {
    const label = title ? escapeHtml(title) : 'Java';
    const encoded = encodeURIComponent(code || '');
    return (
      '<div class="code-wrap">' +
        '<div class="code-head">' +
          '<span>' + label + '</span>' +
          '<button class="copy-code-btn" type="button" data-copy-code="' + encoded + '">Copier</button>' +
        '</div>' +
        '<pre class="code-block"><code>' + highlightJava(code) + '</code></pre>' +
      '</div>'
    );
  }

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = function (n) { return n < 10 ? '0' + n : String(n); };
    if (hrs > 0) return pad(hrs) + ':' + pad(mins) + ':' + pad(secs);
    return pad(mins) + ':' + pad(secs);
  }

  function priorityBadge(priority) {
    if (priority === 'P0') return '<span class="badge badge-p0">P0 · Critique</span>';
    if (priority === 'P1') return '<span class="badge badge-p1">P1 · Important</span>';
    return '<span class="badge badge-p2">P2 · Consolidation</span>';
  }

  window.CEL = window.CEL || {};
  window.CEL.utils = {
    loadState: loadState,
    saveState: saveState,
    cloneDefault: cloneDefault,
    escapeHtml: escapeHtml,
    highlightJava: highlightJava,
    renderCodeBlock: renderCodeBlock,
    formatDuration: formatDuration,
    priorityBadge: priorityBadge
  };
})();
