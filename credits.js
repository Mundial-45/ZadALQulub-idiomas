// Créditos y fuentes (enlace en el pie de página). Para añadir más créditos, basta con añadir un objeto a ZAD_CREDITS.
(function () {
  const ZAD_CREDITS = [
    {
      ar: 'أذكار الصباح والمساء والنوم والاستيقاظ، والرقية، والقنوت: المسجَّلة بصوت الشيخ قادر الكردي، وقد استُعملت بإذنه جزاه الله خيرًا.',
      es: 'Azkar de la mañana, de la tarde, de antes de dormir y de al despertar, la Ruqya y el Qunut: grabaciones con la voz del Sheij Qadir al-Kurdi, utilizadas con su permiso. Que Allah lo recompense.'
    },
    {
      ar: 'بعض تسجيلات الأدعية والأذكار: بصوت آلي.',
      es: 'Algunas grabaciones de súplicas y azkar: voz sintética.'
    },
    {
      ar: 'شرح آيات القرآن الكريم بالإسبانية: من شرح الشيخ عيسى غارسيا.',
      es: 'Explicación de los versículos del Corán en español: según la explicación del Sheij Isa García.'
    }
  ];
  const isEs = () => (typeof currentLang !== 'undefined' ? currentLang === 'es' : false);
  const TITLE = { ar: 'الشكر والمصادر', es: 'Créditos y fuentes' };

  function ensure() {
    const grid = document.querySelector('#homeView .home-category-grid');
    const host = grid || document.querySelector('footer');
    if (!host || document.getElementById('creditsLink')) return;
    const a = document.createElement('button');
    a.type = 'button'; a.id = 'creditsLink';
    a.className = 'block mx-auto mt-3 underline font-semibold text-emerald-700 dark:text-emerald-400';
    a.addEventListener('click', openCredits);
    if (grid) grid.insertAdjacentElement('afterend', a); else host.appendChild(a);
    const ov = document.createElement('div');
    ov.id = 'creditsOverlay';
    ov.className = 'hidden fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4';
    ov.innerHTML = '<div role="dialog" aria-modal="true" aria-labelledby="creditsTitle" class="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-y-auto p-5 text-right">' +
      '<div class="flex items-center justify-between gap-3 mb-3"><h2 id="creditsTitle" class="font-bold text-lg"></h2><button type="button" id="creditsClose" class="text-2xl leading-none px-2" aria-label="Cerrar / إغلاق">×</button></div>' +
      '<ul id="creditsList" class="space-y-3 text-sm leading-relaxed"></ul></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target === ov) closeCredits(); });
    document.getElementById('creditsClose').addEventListener('click', closeCredits);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCredits(); });
    refresh();
  }
  function refresh() {
    const es = isEs();
    const a = document.getElementById('creditsLink'); if (a) a.textContent = es ? TITLE.es : TITLE.ar;
    const t = document.getElementById('creditsTitle'); if (t) t.textContent = es ? TITLE.es : TITLE.ar;
    const l = document.getElementById('creditsList');
    if (l) {
      l.setAttribute('dir', es ? 'ltr' : 'rtl');
      l.parentElement.style.textAlign = es ? 'left' : 'right';
      l.innerHTML = ZAD_CREDITS.map(c => '<li class="p-3 rounded-xl bg-emerald-50 dark:bg-slate-700/60 border border-emerald-200 dark:border-slate-600"></li>').join('');
      [...l.children].forEach((li, i) => { li.textContent = es ? ZAD_CREDITS[i].es : ZAD_CREDITS[i].ar; });
    }
  }
  function openCredits() { refresh(); const o = document.getElementById('creditsOverlay'); if (o) { o.classList.remove('hidden'); document.getElementById('creditsClose').focus(); } }
  function closeCredits() { const o = document.getElementById('creditsOverlay'); if (o) o.classList.add('hidden'); }
  window.zadCreditsRefresh = refresh;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensure); else ensure();
})();
