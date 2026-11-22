/*
 * وردي اليومي · Mi rutina diaria — definición de grupos, plantillas, textos y enlaces a los contenidos originales.
 * NO contiene textos religiosos: cada actividad apunta (category + contentId) a un grupo real de azkar / adya /
 * munajat / ruqyah, al lector del Corán o a la misbaha. Idiomas: árabe y español.
 */
(function (W) {
  'use strict';
  var R = W.ZadRoutine = W.ZadRoutine || {};

  /* ── Textos de la interfaz (centralizados) ── */
  R.STR = {
    title: ['وِرْدِي الْيَوْمِيُّ', 'Mi rutina diaria'],
    sub: ['رُوتِينُكَ الْيَوْمِيُّ فِي الْعِبَادَةِ', 'Tu constancia en la adoración'],
    done: ['أَنْجَزْتَ', 'completadas'], of: ['مِنْ', 'de'], acts: ['نَشَاطًا', 'actividades'],
    customize: ['تَخْصِيصُ وِرْدِي', 'Personalizar mi rutina'], history: ['السِّجِلُّ', 'Historial'],
    back: ['رجوع', 'Volver'], open: ['افْتَحْ', 'Abrir'], hijri: ['', ''],
    emptyGroup: ['لَا أَنْشِطَةَ هُنَا', 'Sin actividades'], noActs: ['أَضِفْ نَشَاطًا مِنْ «تَخْصِيصِ وِرْدِي»', 'Añade actividades desde «Personalizar»'],
    routines: ['الرُّوتِينَاتُ', 'Rutinas'], newRoutine: ['رُوتِينٌ جَدِيدٌ', 'Nueva rutina'], rename: ['إِعَادَةُ تَسْمِيَةٍ', 'Renombrar'],
    del: ['حَذْفٌ', 'Eliminar'], templates: ['الْقَوَالِبُ', 'Plantillas'], applyTpl: ['تَطْبِيقُ قَالِبٍ عَلَى رُوتِينٍ جَدِيدٍ', 'Crear rutina desde una plantilla'],
    addAct: ['إِضَافَةُ نَشَاطٍ', 'Añadir actividad'], edit: ['تَعْدِيلٌ', 'Editar'], save: ['حِفْظٌ', 'Guardar'], cancel: ['إِلْغَاءٌ', 'Cancelar'],
    titleAr: ['الِاسْمُ بِالْعَرَبِيَّةِ', 'Nombre en árabe'], titleEs: ['الِاسْمُ بِالْإِسْبَانِيَّةِ', 'Nombre en español'],
    group: ['الْوَقْتُ', 'Momento del día'], reps: ['عَدَدُ التَّكْرَارِ', 'Repeticiones'], link: ['الْمُحْتَوَى', 'Contenido enlazado'],
    none: ['بِلَا رَابِطٍ (نَشَاطٌ حُرٌّ)', 'Sin enlace (actividad libre)'], enabled: ['مُفَعَّلٌ', 'Activa'],
    reminders: ['التَّذْكِيرَاتُ', 'Recordatorios'], remNote: ['لَا يُطْلَبُ إِذْنُ الْإِشْعَارَاتِ إِلَّا عِنْدَ تَفْعِيلِ تَذْكِيرٍ.', 'El permiso de notificaciones solo se pide al activar un recordatorio.'],
    remMorning: ['أَذْكَارُ الصَّبَاحِ', 'Adhkar de la mañana'], remEvening: ['أَذْكَارُ الْمَسَاءِ', 'Adhkar de la tarde'],
    remQuran: ['قِرَاءَةُ الْقُرْآنِ', 'Lectura del Corán'], remSleep: ['قَبْلَ النَّوْمِ', 'Antes de dormir'],
    week: ['الْأُسْبُوعُ', 'Semana'], month: ['الشَّهْرُ', 'Mes'], stats: ['إِحْصَاءَاتُ الْأَنْشِطَةِ (٣٠ يَوْمًا)', 'Estadísticas de actividades (30 días)'],
    days: ['أَيَّامٌ', 'días'], noData: ['لَا بَيَانَاتٍ بَعْدُ', 'Aún no hay datos'], motto: ['الْمُدَاوَمَةُ خَيْرٌ مِنَ الْكَثْرَةِ', 'La constancia vale más que la cantidad'],
    confirmDel: ['هَلْ تُرِيدُ الْحَذْفَ؟', '¿Eliminar?'], moveUp: ['أَعْلَى', 'Subir'], moveDown: ['أَسْفَلَ', 'Bajar'],
    unavailable: ['هَذَا الْمُحْتَوَى غَيْرُ مُتَوَفِّرٍ', 'Este contenido no está disponible'], pageNo: ['رَقْمُ صَفْحَةِ الْمُصْحَفِ', 'N.º de página del Mushaf'],
    cat: { azkar: ['الْأَذْكَارُ', 'Azkar'], adya: ['الْأَدْعِيَةُ', 'Súplicas'], munajat: ['الْمُنَاجَاةُ', 'Munayat'], ruqyah: ['الرُّقْيَةُ', 'Ruqya'], quran: ['الْقُرْآنُ الْكَرِيمُ', 'Corán'], tasbeeh: ['الْمِسْبَحَةُ', 'Misbaha'], custom: ['نَشَاطٌ حُرٌّ', 'Actividad libre'] },
    tpl: { brief: ['مُخْتَصَرٌ', 'Rutina breve'], balanced: ['مُتَوَازِنٌ', 'Rutina equilibrada'], extended: ['مُوَسَّعٌ', 'Rutina ampliada'] },
    defaultName: ['وِرْدِي', 'Mi rutina'], saved: ['تَمَّ الْحِفْظُ', 'Guardado'], todayLbl: ['الْيَوْمُ', 'Hoy'],
    wd: [['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'], ['D', 'L', 'M', 'X', 'J', 'V', 'S']]
  };
  R.t = function (k) {
    var v = R.STR[k]; if (!v) return k;
    var es = (typeof currentLang !== 'undefined' && currentLang === 'es');
    return Array.isArray(v) ? v[es ? 1 : 0] : v;
  };
  R.isEs = function () { return typeof currentLang !== 'undefined' && currentLang === 'es'; };

  /* ── Momentos del día ── */
  R.GROUPS = [
    { id: 'after_fajr', ar: 'بَعْدَ الْفَجْرِ', es: 'Después del Fayr' },
    { id: 'duha', ar: 'الضُّحَى', es: 'Ad-Duha' },
    { id: 'after_dhuhr', ar: 'بَعْدَ الظُّهْرِ', es: 'Después del Dhuhr' },
    { id: 'after_asr', ar: 'بَعْدَ الْعَصْرِ', es: 'Después del Asr' },
    { id: 'after_maghrib_isha', ar: 'بَعْدَ الْمَغْرِبِ وَالْعِشَاءِ', es: 'Después del Maghrib e Isha' },
    { id: 'before_sleep', ar: 'قَبْلَ النَّوْمِ', es: 'Antes de dormir' }
  ];

  /* ── Actividades base: category + contentId = ids REALES de grupos existentes ── */
  function A(id, ar, es, cat, cid, grp, reps) {
    return { id: id, title: { ar: ar, es: es }, category: cat, contentId: cid || null, groupId: grp, repetitions: reps || 1, enabled: true };
  }
  var LIB = {
    morning_adhkar: A('morning_adhkar', 'أَذْكَارُ الصَّبَاحِ', 'Adhkar de la mañana', 'azkar', 'sabah', 'after_fajr'),
    quran_fajr: A('quran_fajr', 'قِرَاءَةُ الْقُرْآنِ', 'Lectura del Corán', 'quran', 'home', 'after_fajr'),
    istighfar: A('istighfar', 'الِاسْتِغْفَارُ', 'Pedir perdón (istighfar)', 'azkar', 'istighfar_tawbah', 'after_fajr'),
    duha_prayer: A('duha_prayer', 'صَلَاةُ الضُّحَى', 'Oración de Ad-Duha', 'custom', null, 'duha'),
    salawat: A('salawat', 'الصَّلَاةُ عَلَى النَّبِيِّ ﷺ', 'Bendecir al Profeta ﷺ', 'azkar', 'fadl_salah_ala_nabi', 'duha'),
    dhuhr_adhkar: A('dhuhr_adhkar', 'أَذْكَارٌ مُخْتَارَةٌ', 'Adhkar escogidos', 'azkar', 'azkar_bada_salah', 'after_dhuhr'),
    tasbih_tahlil: A('tasbih_tahlil', 'التَّسْبِيحُ وَالتَّحْمِيدُ وَالتَّهْلِيلُ', 'Tasbih, tahmid y tahlil', 'azkar', 'fadl_tasbih_tahlil', 'after_dhuhr'),
    evening_adhkar: A('evening_adhkar', 'أَذْكَارُ الْمَسَاءِ', 'Adhkar de la tarde', 'azkar', 'masaa', 'after_asr'),
    quran_night: A('quran_night', 'قِرَاءَةُ الْقُرْآنِ', 'Lectura del Corán', 'quran', 'home', 'after_maghrib_isha'),
    dua_quran: A('dua_quran', 'الدُّعَاءُ', 'Súplicas del Corán', 'adya', 'adya_quraniya', 'after_maghrib_isha'),
    munajat_hamd: A('munajat_hamd', 'الْحَمْدُ وَالشُّكْرُ', 'Alabanza y gratitud', 'munajat', 'alabanza', 'after_maghrib_isha'),
    sleep_adhkar: A('sleep_adhkar', 'أَذْكَارُ النَّوْمِ', 'Adhkar antes de dormir', 'azkar', 'nawm', 'before_sleep'),
    witr: A('witr', 'الْوِتْرُ', 'Oración de Witr', 'azkar', 'witr', 'before_sleep'),
    misbaha: A('misbaha', 'الْمِسْبَحَةُ', 'Misbaha', 'tasbeeh', 'home', 'before_sleep')
  };
  R.LIB = LIB;
  function pick(ids) { return ids.map(function (i) { return JSON.parse(JSON.stringify(LIB[i])); }); }

  R.TEMPLATES = {
    brief: { id: 'brief', acts: ['morning_adhkar', 'evening_adhkar', 'sleep_adhkar'] },
    balanced: { id: 'balanced', acts: ['morning_adhkar', 'quran_fajr', 'istighfar', 'duha_prayer', 'salawat', 'dhuhr_adhkar', 'evening_adhkar', 'quran_night', 'dua_quran', 'sleep_adhkar', 'witr'] },
    extended: { id: 'extended', acts: ['morning_adhkar', 'quran_fajr', 'istighfar', 'duha_prayer', 'salawat', 'dhuhr_adhkar', 'tasbih_tahlil', 'evening_adhkar', 'quran_night', 'dua_quran', 'munajat_hamd', 'sleep_adhkar', 'witr', 'misbaha'] }
  };
  R.templateActs = function (tid) { return pick(R.TEMPLATES[tid].acts); };

  R.uid = function (p) { return (p || 'u') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };

  /* ── Enlace con el contenido original ── */
  R.modules = { azkar: 1, adya: 1, munajat: 1, ruqyah: 1 };
  R.findGroup = function (cat, id) {
    try { var m = getSectionModule(cat); return m && m.findGroup ? m.findGroup(id) : null; } catch (e) { return null; }
  };
  // Lista (aplanada) de los grupos de una sección: [{id, ar, es}]
  R.listGroups = function (cat) {
    var out = [];
    try {
      var m = getSectionModule(cat); var walk = function (gs) {
        (gs || []).forEach(function (g) {
          if (g.items) out.push({ id: g.id, ar: g.titleAr || g.titleEs || g.id, es: g.titleEs || g.titleAr || g.id });
          if (g.groups) walk(g.groups); if (g.children) walk(g.children);
        });
      }; walk(m.getGroups());
    } catch (e) {}
    return out;
  };
  R.exists = function (a) {
    if (!a.contentId) return a.category === 'custom';
    if (R.modules[a.category]) return !!R.findGroup(a.category, a.contentId);
    if (a.category === 'quran') return typeof showQuranView === 'function';
    if (a.category === 'tasbeeh') return typeof showTasbeeh === 'function';
    return false;
  };
  R.openContent = function (a) {
    try {
      if (R.modules[a.category] && a.contentId) {
        var go = function () { if (R.findGroup(a.category, a.contentId)) openGroup(a.contentId, false, a.category); else R.toast(R.t('unavailable')); };
        if (!R.findGroup(a.category, a.contentId) && typeof loadAllSections === 'function') loadAllSections().then(go); else go();
      } else if (a.category === 'quran') {
        var m = /^page:(\d+)$/.exec(a.contentId || '');
        if (m && typeof openQuranPage === 'function') openQuranPage(parseInt(m[1], 10)); else showQuranView();
      } else if (a.category === 'tasbeeh') showTasbeeh();
    } catch (e) { R.toast(R.t('unavailable')); }
  };
  R.toast = function (m) { try { showToast(m); } catch (e) {} };
  R.actTitle = function (a) { return (R.isEs() ? (a.title.es || a.title.ar) : (a.title.ar || a.title.es)) || ''; };
  R.groupTitle = function (g) { return R.isEs() ? g.es : g.ar; };
})(window);
