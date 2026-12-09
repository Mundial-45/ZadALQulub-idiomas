/* Compatibilidad con WebView / navegadores antiguos (p. ej. Chrome 74 en Android 8-10 sin actualizar).
   Solo actúa cuando el navegador NO soporta la función: en uno moderno no hace nada.
   1) «gap» en flexbox (Chrome 84+): se imita con márgenes entre hijos.
   2) «aspect-ratio» (Chrome 88+): se imita igualando alto y ancho en los elementos que lo usan. */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ───────── 1) gap en flexbox ───────── */
  function supportsFlexGap() {
    try {
      var d = document.createElement('div');
      d.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden;left:-9999px';
      var a = document.createElement('div'), b = document.createElement('div');
      a.style.height = '1px'; b.style.height = '1px';
      d.appendChild(a); d.appendChild(b);
      document.body.appendChild(d);
      var ok = d.scrollHeight === 3;
      document.body.removeChild(d);
      return ok;
    } catch (e) { return true; }
  }

  function gapOf(style) {
    var g = style.getPropertyValue('gap') || '', r = style.getPropertyValue('row-gap') || '', c = style.getPropertyValue('column-gap') || '';
    if (g) { var p = g.trim().split(/\s+/); r = r || p[0]; c = c || p[1] || p[0]; }
    return { r: r, c: c };
  }

  function prefixed(sel, tail, prefix) {
    return sel.split(',').map(function (s) { return prefix + ' ' + s.trim() + tail; }).join(',');
  }

  function collect(rules, media, out) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.type === 1) {
        var st = r.style, sel = r.selectorText || '', d = st.getPropertyValue('display') || '';
        var g = gapOf(st);
        if (!g.r && !g.c) continue;
        var util = /^\.((?:[a-z]+\\:)?)gap-[^\s,{>+~:]+$/.test(sel.trim());
        var css = '';
        if (util) {
          var v = g.r || g.c, base = sel.trim();
          css = 'html.no-flex-gap .flex' + base + ':not(.flex-col)>*+*,html.no-flex-gap .inline-flex' + base + ':not(.flex-col)>*+*{margin-inline-start:' + (g.c || v) + '}' +
                'html.no-flex-gap .flex.flex-col' + base + '>*+*{margin-top:' + (g.r || v) + '}';
        } else if (/flex/.test(d)) {
          var col = /^column/.test(st.getPropertyValue('flex-direction') || '');
          if (col && g.r) css = prefixed(sel, '>*+*{margin-top:' + g.r + '}', 'html.no-flex-gap');
          else if (!col && g.c) css = prefixed(sel, '>*+*{margin-inline-start:' + g.c + '}', 'html.no-flex-gap');
        }
        if (css) out.push(media ? '@media ' + media + '{' + css + '}' : css);
      } else if (r.type === 4 && r.cssRules) {
        collect(r.cssRules, r.conditionText || (r.media && r.media.mediaText) || '', out);
      }
    }
  }

  var seen = [];
  function shimGap() {
    var out = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var sh = document.styleSheets[i];
      if (seen.indexOf(sh) >= 0) continue;
      seen.push(sh);
      try { if (sh.cssRules) collect(sh.cssRules, '', out); } catch (e) {}
    }
    if (out.length) {
      var el = document.createElement('style');
      el.setAttribute('data-zad-compat', 'gap');
      el.textContent = out.join('\n');
      document.head.appendChild(el);
      seen.push(el.sheet);
    }
  }

  /* ───────── 2) aspect-ratio ───────── */
  var AR_SEL = ['.rt-cd', '#quran3View .q3-tag .m', '#quran3View .q3-tag .n'];
  function fixAspect() {
    try {
      AR_SEL.forEach(function (sel) {
        var list = document.querySelectorAll(sel);
        for (var i = 0; i < list.length; i++) {
          var el = list[i], w = el.getBoundingClientRect().width;
          if (w > 0 && Math.abs(el.offsetHeight - w) > 1) el.style.height = w + 'px';
        }
      });
    } catch (e) {}
  }

  ready(function () {
    var timer = null;
    function later(fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); }

    if (!supportsFlexGap()) {
      document.documentElement.classList.add('no-flex-gap');
      shimGap();
      window.addEventListener('load', shimGap);
      setTimeout(shimGap, 800); setTimeout(shimGap, 2500);
      try {
        new MutationObserver(function () { later(shimGap, 60); }).observe(document.head, { childList: true });
      } catch (e) {}
    }

    var noAspect = !('aspectRatio' in document.documentElement.style);
    if (noAspect) {
      fixAspect();
      window.addEventListener('load', fixAspect);
      window.addEventListener('resize', function () { later(fixAspect, 120); });
      window.addEventListener('orientationchange', function () { setTimeout(fixAspect, 250); });
      try {
        new MutationObserver(function () { later(fixAspect, 150); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
      } catch (e) {}
    }
  });
})();

/* Botón/gesto «atrás» de Android: la app decide qué hacer, no el historial del WebView.
   Devuelve true si ha gestionado el gesto (cerrar ventana o subir un nivel) y false si estamos en
   el inicio (entonces Android cierra la app). Si history.back() no mueve nada (entradas de historial
   saltadas o perdidas), se vuelve al inicio en vez de salir de la app. */
(function () {
  function homeVisible() {
    var h = document.getElementById('homeView');
    return !!h && !h.classList.contains('hidden');
  }
  window.zadBack = function () {
    try {
      var m = document.getElementById('transliterationModal');
      if (m && !m.classList.contains('hidden') && typeof hideTransliterationGuide === 'function') { hideTransliterationGuide(); return true; }
      if (homeVisible()) return false;
      var moved = false;
      var onPop = function () { moved = true; };
      window.addEventListener('popstate', onPop);
      var hadHistory = window.history && window.history.length > 1;
      if (hadHistory) window.history.back();
      setTimeout(function () {
        window.removeEventListener('popstate', onPop);
        if (!moved && !homeVisible() && typeof goHome === 'function') { try { goHome(true); } catch (e) {} }
      }, 350);
      return true;
    } catch (e) { return false; }
  };
})();
