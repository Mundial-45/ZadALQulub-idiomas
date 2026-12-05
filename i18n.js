// i18n.js — idiomas adicionales (francés y inglés) sobre la base ar/es.
// Para el resto de la app, currentLang sigue siendo 'ar' o 'es'; fr y en usan la maquetación latina de 'es'
// y aquí se superponen: textos de interfaz (uiTexts), frases sueltas (DICT) y contenido traducido (ZAD_I18N).
// Lo que aún no está traducido se ve en español.
(function () {
  'use strict';
  var LANGS = [
    { code: 'ar', label: 'العربية' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' }
  ];
  function lang() { return typeof appLang !== 'undefined' ? appLang : 'es'; }
  function extra() { var l = lang(); return l === 'fr' || l === 'en'; }

  // ---------- Textos de interfaz (mismas claves que uiTexts.es) ----------
  var UI = {
    fr: {
      headerTitle: 'Zad Al-Qulub',
      headerSubtitle: 'Provisions des cœurs - Invocations et supplications',
      homeWelcome: 'Choisis une catégorie :',
      btnAzkarTitle: 'Azkar quotidiens',
      btnAzkarSub: 'Matin, soir, coucher, réveil et prière',
      btnAdyaTitle: 'Invocations (Du\'as)',
      btnAdyaSub: 'Subsistance, guérison, soulagement et protection',
      btnTasbeehTitle: 'Chapelet électronique (Tasbeeh)',
      btnTasbeehSub: 'Compteur numérique pour le rappel d\'Allah',
      btnFavTitle: 'Favoris',
      btnFavSub: 'Invocations enregistrées',
      back: 'Retour',
      home: 'Accueil',
      resetAll: 'Tout réinitialiser',
      reset: 'Réinitialiser',
      searchPlaceholder: 'Chercher une invocation, un dhikr ou un numéro...',
      countLabel: 'Répétition',
      doneLabel: 'Terminé',
      progressLabel: 'Progression totale',
      arabicOriginal: 'Texte original en arabe :',
      azkarSectionTitle: 'Azkar quotidiens',
      adyaSectionTitle: 'Invocations choisies',
      noFavs: 'Aucune invocation enregistrée dans les favoris.',
      removeFav: 'Retirer des favoris',
      prevBtn: 'Précédent',
      nextBtn: 'Suivant',
      itemProgress: 'Invocation {current} sur {total}',
      completedGroup: 'Tu as terminé toutes les invocations ! 🎉',
      pressToCount: 'Touche pour compter',
      completedItem: 'Terminé ✓',
      btnMunajatTitle: 'Invocations et supplications',
      btnMunajatSub: 'Louange, repentir et désir intime d\'Allah',
      munajatSectionTitle: 'Invocations et supplications intimes',
      btnQuranTitle: 'Le Saint Coran (lecture Warsh)',
      btnQuranSub: 'Lecture complète du Coran selon la récitation Warsh',
      quranHeaderTitle: 'Le Saint Coran (Warsh)',
      startReadingBtn: 'Commencer la lecture',
      indexBtnText: 'Index du Coran 📖',
      jumpBtnText: 'Aller',
      nextPageBtn: 'Page suivante',
      prevPageBtn: 'Page précédente',
      pageLabelText: 'Page',
      pageOfText: 'sur 638',
      hizbLabelText: 'Hizb',
      swipeHintText: 'Glisse vers la droite pour aller à la page suivante',
      surahSearchPlaceholder: 'Chercher une sourate par nom ou numéro...',
      tabSurahsText: '1. Sourates',
      tabSurahsSub: '114 sourates',
      tabAhzabText: '2. Ahzab',
      tabAhzabSub: '60 hizb',
      tabContinueText: '3. Reprendre la lecture',
      btnRuqyahTitle: 'Roqya légitime (char\'iyya)',
      btnRuqyahSub: 'Guérison, protection contre l\'envie, le mauvais œil et le mal',
      ruqyahSectionTitle: 'Roqya légitime (char\'iyya)',
      btnAsmaTitle: 'Les Noms d\'Allah',
      btnAsmaSub: 'Leur signification et une brève explication',
      asmaSectionTitle: 'Les Noms d\'Allah',
      btnGlosarioTitle: 'Glossaire',
      btnGlosarioSub: 'Termes islamiques expliqués',
      glosarioSectionTitle: 'Glossaire des termes islamiques'
    },
    en: {
      headerTitle: 'Zad Al-Qulub',
      headerSubtitle: 'Provision of the Hearts - Invocations and Supplications',
      homeWelcome: 'Choose a category:',
      btnAzkarTitle: 'Daily Azkar',
      btnAzkarSub: 'Morning, evening, sleep, waking up and prayer',
      btnAdyaTitle: 'Supplications (Du\'as)',
      btnAdyaSub: 'Provision, healing, relief and protection',
      btnTasbeehTitle: 'Electronic Rosary (Tasbeeh)',
      btnTasbeehSub: 'Digital counter for the remembrance of Allah',
      btnFavTitle: 'Favorites',
      btnFavSub: 'Saved invocations',
      back: 'Back',
      home: 'Home',
      resetAll: 'Reset all',
      reset: 'Reset',
      searchPlaceholder: 'Search a supplication, dhikr or number...',
      countLabel: 'Repetition',
      doneLabel: 'Completed',
      progressLabel: 'Total progress',
      arabicOriginal: 'Original Arabic text:',
      azkarSectionTitle: 'Daily Azkar',
      adyaSectionTitle: 'Selected Supplications',
      noFavs: 'There are no invocations saved in favorites.',
      removeFav: 'Remove from favorites',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      itemProgress: 'Invocation {current} of {total}',
      completedGroup: 'You have completed all the invocations! 🎉',
      pressToCount: 'Tap to count',
      completedItem: 'Completed ✓',
      btnMunajatTitle: 'Invocations and Supplications',
      btnMunajatSub: 'Praise, repentance and intimate longing for Allah',
      munajatSectionTitle: 'Intimate Invocations and Supplications',
      btnQuranTitle: 'The Holy Quran (Warsh reading)',
      btnQuranSub: 'Complete reading of the Quran in the Warsh recitation',
      quranHeaderTitle: 'The Holy Quran (Warsh)',
      startReadingBtn: 'Start reading',
      indexBtnText: 'Quran index 📖',
      jumpBtnText: 'Go',
      nextPageBtn: 'Next page',
      prevPageBtn: 'Previous page',
      pageLabelText: 'Page',
      pageOfText: 'of 638',
      hizbLabelText: 'Hizb',
      swipeHintText: 'Swipe right to go to the next page',
      surahSearchPlaceholder: 'Search a surah by name or number...',
      tabSurahsText: '1. Surahs',
      tabSurahsSub: '114 surahs',
      tabAhzabText: '2. Ahzab',
      tabAhzabSub: '60 hizb',
      tabContinueText: '3. Continue reading',
      btnRuqyahTitle: 'Legitimate Ruqyah (shar\'iyyah)',
      btnRuqyahSub: 'Healing, protection from envy, the evil eye and harm',
      ruqyahSectionTitle: 'Legitimate Ruqyah (shar\'iyyah)',
      btnAsmaTitle: 'The Names of Allah',
      btnAsmaSub: 'Their meaning and a short explanation',
      asmaSectionTitle: 'The Names of Allah',
      btnGlosarioTitle: 'Glossary',
      btnGlosarioSub: 'Islamic terms explained',
      glosarioSectionTitle: 'Glossary of Islamic terms'
    }
  };
  window.getUiTexts = function () {
    var l = lang();
    var base = uiTexts[currentLang] || uiTexts.es;
    if (!UI[l]) return base;
    var out = {}; var k;
    for (k in uiTexts.es) out[k] = uiTexts.es[k];
    for (k in UI[l]) out[k] = UI[l][k];
    return out;
  };

  // ---------- Frases sueltas: español -> fr / en (coincidencia exacta) ----------
  var D = {};
  function add(es, fr, en) { D[es] = { fr: fr, en: en }; }
  window.ZAD_I18N_ADD = add;
  window.ZAD_I18N = window.ZAD_I18N || {};

  // Pie, botones y avisos
  add('No me olvidéis en vuestras súplicas 🤲', 'Ne nous oubliez pas dans vos invocations 🤲', 'Do not forget us in your supplications 🤲');
  add('Repetir: activado', 'Répétition : activée', 'Repeat: on');
  add('Repetir: desactivado', 'Répétition : désactivée', 'Repeat: off');
  add('Pausar', 'Pause', 'Pause');
  add('Escuchar', 'Écouter', 'Listen');
  add('Detener', 'Arrêter', 'Stop');
  add('Copiar', 'Copier', 'Copy');
  add('Compartir', 'Partager', 'Share');
  add('Editar', 'Modifier', 'Edit');
  add('Reiniciar contador', 'Réinitialiser le compteur', 'Reset counter');
  add('Progreso del audio', 'Progression de l\'audio', 'Audio progress');
  add('No se pudo reproducir el audio', 'Impossible de lire l\'audio', 'The audio could not be played');
  add('Un audio no se pudo cargar; continuando...', 'Un audio n\'a pas pu être chargé ; on continue...', 'An audio file could not be loaded; continuing...');
  add('Repetición activada', 'Répétition activée', 'Repeat turned on');
  add('Repetición desactivada', 'Répétition désactivée', 'Repeat turned off');
  add('Copiado al portapapeles', 'Copié dans le presse-papiers', 'Copied to clipboard');
  add('Preparando imagen…', 'Préparation de l\'image…', 'Preparing image…');
  add('Eliminado de favoritos', 'Retiré des favoris', 'Removed from favorites');
  add('Añadido a favoritos', 'Ajouté aux favoris', 'Added to favorites');
  add('Contador reiniciado', 'Compteur réinitialisé', 'Counter reset');
  add('Se han reiniciado todos los contadores', 'Tous les compteurs ont été réinitialisés', 'All counters have been reset');
  add('Todos los contadores reiniciados', 'Tous les compteurs réinitialisés', 'All counters reset');
  add('Contar en el rosario', 'Compter sur le chapelet', 'Count on the rosary');
  add('Leer en el Mushaf', 'Lire dans le Mushaf', 'Read in the Mushaf');
  add('Ver en', 'Voir dans', 'View in');
  add('invocaciones', 'invocations', 'invocations');
  add('Zad Al-Qulub © 2026', 'Zad Al-Qulub © 2026', 'Zad Al-Qulub © 2026');

  // Inicio (tarjetas de otras secciones que fija cada módulo)
  add('Mi rutina diaria', 'Ma routine quotidienne', 'My daily routine');
  add('Organiza tus azkar y tu lectura del Corán, y sigue tu constancia', 'Organise tes azkar et ta lecture du Coran, et suis ta régularité', 'Organise your azkar and Quran reading, and track your consistency');
  add('El viaje del corazón', 'Le voyage du cœur', 'The journey of the heart');
  add('Gratitud, paciencia, sinceridad…', 'Gratitude, patience, sincérité…', 'Gratitude, patience, sincerity…');
  add('Súplicas según la situación', 'Invocations selon la situation', 'Supplications by situation');
  add('Elige cómo te sientes', 'Choisis comment tu te sens', 'Choose how you feel');
  add('Créditos y fuentes', 'Crédits et sources', 'Credits and sources');
  add('El Sagrado Corán (Lectura Warsh)', 'Le Saint Coran (lecture Warsh)', 'The Holy Quran (Warsh reading)');
  add('Lectura completa del Corán según la recitación Warsh', 'Lecture complète du Coran selon la récitation Warsh', 'Complete reading of the Quran in the Warsh recitation');

  // Guía de transliteración y pronunciación
  add('Guía de Transliteración y Pronunciación', 'Guide de translittération et de prononciation', 'Transliteration and Pronunciation Guide');
  add('Equivalencia de letras árabes en caracteres latinos', 'Équivalence des lettres arabes en caractères latins', 'Arabic letters written in Latin characters');
  add('Esta guía te ayuda a pronunciar correctamente los Azkar en árabe leyendo el texto en caracteres latinos:', 'Ce guide t\'aide à prononcer correctement les azkar en arabe en lisant le texte en caractères latins :', 'This guide helps you pronounce the Azkar in Arabic correctly by reading the text in Latin characters:');
  add('Árabe', 'Arabe', 'Arabic');
  add('Latino', 'Latin', 'Latin');
  add('Pronunciación en Español', 'Prononciation en français', 'Pronunciation in English');
  add('Entendido', 'Compris', 'Got it');
  add('Al inicio de palabra, solo la vocal (a, i, u). En medio o al final se escribe ʾ: un corte suave de la voz (Hamzah), ej. asʾaluka, shayʾ',
      'En début de mot, seulement la voyelle (a, i, u). Au milieu ou à la fin, on écrit ʾ : une brève coupure de la voix (hamza), ex. asʾaluka, shayʾ',
      'At the start of a word, only the vowel (a, i, u). In the middle or at the end it is written ʾ: a light stop of the voice (hamzah), e.g. asʾaluka, shayʾ');
  add("Como la 'b' en español", 'Comme le « b » français', "Like the 'b' in 'book'");
  add("Como la 't' en español", 'Comme le « t » français', "Like the 't' in 'tea'");
  add("Como la 'z' en 'zapato' (o 'th' en 'think')", 'Comme le « th » anglais de « think » (langue entre les dents)', "Like the 'th' in 'think'");
  add("Como la 'j' en inglés o 'y' fuerte", 'Comme le « dj » de « djinn » (ou le « j » anglais de « jam »)', "Like the 'j' in 'jam'");
  add("'H' aspirada profunda desde la garganta", '« H » aspiré, profond, du fond de la gorge', "A deep, breathy 'h' from the throat");
  add("Como la 'j' en español (ej. 'juan')", 'Comme la « jota » espagnole ou le « ch » allemand de « Bach »', "Like the 'ch' in Scottish 'loch'");
  add("Como la 'd' en español", 'Comme le « d » français', "Like the 'd' in 'day'");
  add("Como la 'd' suave en 'cada' (o 'th' en 'this')", 'Comme le « th » anglais de « this » (langue entre les dents, voisé)', "Like the 'th' in 'this'");
  add("Como la 'r' suave en español", 'Un « r » roulé léger, avec la pointe de la langue', "A light rolled 'r', with the tip of the tongue");
  add("Como la 'z' en inglés (sonido zumbado)", 'Comme le « z » français de « zèbre »', "Like the 'z' in 'zoo'");
  add("Como la 's' en español", 'Comme le « s » français de « soleil »', "Like the 's' in 'sun'");
  add("Como la 'sh' en inglés (ej. 'show')", 'Comme le « ch » français de « chat »', "Like the 'sh' in 'show'");
  add("'S' enfática y profunda (Ṣād)", '« S » emphatique et profond (Ṣād)', "An emphatic, deep 's' (Ṣād)");
  add("'D' enfática y profunda (Ḍād)", '« D » emphatique et profond (Ḍād)', "An emphatic, deep 'd' (Ḍād)");
  add("'T' enfática y profunda (Ṭā)", '« T » emphatique et profond (Ṭā)', "An emphatic, deep 't' (Ṭā)");
  add("'Z / Dh' enfática y profunda (Ẓā)", '« Z / Dh » emphatique et profond (Ẓā)', "An emphatic, deep 'z / dh' (Ẓā)");
  add("Sonido gutural profundo ('Ayn)", 'Son guttural profond (ʿayn)', "A deep guttural sound (ʿAyn)");
  add("Como la 'r' en francés o 'g' suave (Ghayn)", 'Comme le « r » français (Ghayn)', "Like a French 'r', or a soft gargled 'g' (Ghayn)");
  add("Como la 'f' en español", 'Comme le « f » français', "Like the 'f' in 'fish'");
  add("'K' profunda desde la parte posterior de la garganta", '« K » profond, du fond de la gorge', "A deep 'k' from the back of the throat");
  add("Como la 'k' o 'c' en español", 'Comme le « k » français', "Like the 'k' in 'kite'");
  add("Como la 'l' en español", 'Comme le « l » français', "Like the 'l' in 'light'");
  add("Como la 'm' en español", 'Comme le « m » français', "Like the 'm' in 'moon'");
  add("Como la 'n' en español", 'Comme le « n » français', "Like the 'n' in 'noon'");
  add("'H' aspirada suave (ej. 'hello' en inglés)", '« H » aspiré léger (comme dans « hello » en anglais)', "A light breathy 'h' (as in 'hello')");
  add("'W' consonante (ej. 'water') o 'Ū' vocal larga", '« W » consonne (comme dans « water ») ou « Ū » voyelle longue', "Consonant 'w' (as in 'water') or the long vowel 'Ū'");
  add("'Y' consonante (ej. 'yo') o 'Ī' vocal larga", '« Y » consonne (comme dans « yeux ») ou « Ī » voyelle longue', "Consonant 'y' (as in 'yes') or the long vowel 'Ī'");
  add("'A' larga (se sostiene el doble de tiempo)", '« A » long (tenu deux fois plus longtemps)', "A long 'a' (held twice as long)");
  add("'I' larga (se sostiene el doble de tiempo)", '« I » long (tenu deux fois plus longtemps)', "A long 'i' (held twice as long)");
  add("'U' larga (se sostiene el doble de tiempo)", '« OU » long (tenu deux fois plus longtemps)', "A long 'u' as in 'moon' (held twice as long)");
  add('Guía de pronunciación latina / Transliteración', 'Guide de prononciation latine / Translittération', 'Latin pronunciation guide / Transliteration');
  add('Buscar', 'Chercher', 'Search');
  add('Buscar en toda la app', 'Chercher dans toute l\'application', 'Search the whole app');
  add('Buscar súplica, dhikr o número...', 'Chercher une invocation, un dhikr ou un numéro...', 'Search a supplication, dhikr or number...');
  add('Guardar esta sección en favoritos', 'Enregistrer cette section dans les favoris', 'Save this section to favorites');
  add('Cerrar', 'Fermer', 'Close');
  add('Volver', 'Retour', 'Back');
  add('Inicio', 'Accueil', 'Home');
  add('Reiniciar todo', 'Tout réinitialiser', 'Reset all');
  add('Progreso total', 'Progression totale', 'Total progress');
  add('Página', 'Page', 'Page');
  add('Ir', 'Aller', 'Go');

  // Patrones con números
  var PAT = [
    [/^(\d+) invocaciones$/, '$1 invocations', '$1 invocations'],
    [/^(\d+) invocación$/, '$1 invocation', '$1 invocation'],
    [/^Invocación (\d+) de (\d+)$/, 'Invocation $1 sur $2', 'Invocation $1 of $2'],
    [/^Ruqya n\.º (\d+)$/, 'Roqya n° $1', 'Ruqyah no. $1'],
    [/^Munajat n\.º (\d+)$/, 'Munajat n° $1', 'Munajat no. $1'],
    [/^Zikr n\.º (\d+)$/, 'Dhikr n° $1', 'Dhikr no. $1'],
    [/^Dua n\.º (\d+)$/, 'Du\'a n° $1', 'Du\'a no. $1'],
    [/^Invocaciones encontradas \((\d+)\):$/, 'Invocations trouvées ($1) :', 'Invocations found ($1):'],
    [/^(\d+) consejos$/, '$1 conseils', '$1 tips']
  ];
  window.ZAD_I18N_HAS = function (k) { return Object.prototype.hasOwnProperty.call(D, k); };
  window.ZAD_I18N_PAT = function (re, fr, en) { PAT.push([re, fr, en]); };
  function tr(s) {
    var l = lang(); if (l !== 'fr' && l !== 'en') return null;
    var t = s.trim(); if (!t) return null;
    var e = D[t];
    if (e && e[l] && e[l] !== t) return s.replace(t, e[l]);
    // sección azkar: títulos de carpeta/grupo ya se cambian en los datos
    for (var i = 0; i < PAT.length; i++) {
      var p = PAT[i];
      if (p[0].test(t)) return s.replace(t, t.replace(p[0], l === 'fr' ? p[1] : p[2]));
    }
    return null;
  }
  window.zadTr = function (s) { var r = tr(s); return r === null ? s : r; };

  // ---------- Traductor de texto del DOM (con restauración al volver a ar/es) ----------
  var orig = new WeakMap(); var origAttr = new WeakMap();
  var busy = false;
  function trNode(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode; if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'TEXTAREA') return;
      var v = n.nodeValue; var r = tr(v);
      if (r !== null && r !== v) { if (!orig.has(n)) orig.set(n, v); n.nodeValue = r; }
    } else if (n.nodeType === 1) {
      ['title', 'aria-label', 'placeholder'].forEach(function (a) {
        var v = n.getAttribute && n.getAttribute(a); if (!v) return;
        var r = tr(v);
        if (r !== null && r !== v) {
          var m = origAttr.get(n) || {}; if (!(a in m)) m[a] = v; origAttr.set(n, m);
          n.setAttribute(a, r);
        }
      });
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { trNode(root); return; }
    if (root.nodeType !== 1) return;
    trNode(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n; while ((n = w.nextNode())) trNode(n);
  }
  function restoreAll() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3 && orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); }
      else if (n.nodeType === 1 && origAttr.has(n)) {
        var m = origAttr.get(n); for (var a in m) n.setAttribute(a, m[a]); origAttr.delete(n);
      }
    }
  }
  var mo = new MutationObserver(function (list) {
    if (busy || !extra()) return;
    busy = true;
    try {
      list.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (nd) { walk(nd); });
        else if (m.type === 'characterData') trNode(m.target);
        else if (m.type === 'attributes') trNode(m.target);
      });
    } finally { busy = false; }
  });
  function startObserver() {
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder'] });
  }

  // ---------- Contenido traducido superpuesto sobre los campos *Es ----------
  // La traducción fr/en va guardada DIRECTAMENTE en cada dato (titleFr/titleEn, explanationFr/explanationEn, noteFr…, proof.esFr/refFr/gradeFr…).
  // Ya no hay diccionarios de contenido: si falta el campo fr/en, se muestra el español.
  var FIELDS_ITEM = ['subtitleEs', 'explanationEs', 'noteBeforeEs', 'noteAfterEs', 'noteEs', 'sourceNameEs', 'sharhEs', 'sharhLabEs'];
  function pick(T, es, l) { var e = T && es && T[es]; return (e && e[l]) || es; }
  function applyContent(groups, T, l) {
    if (!groups) return;
    groups.forEach(function (g) {
      if (!g.__es) g.__es = { titleEs: g.titleEs, descEs: g.descEs };
      var dT = (l === 'fr' || l === 'en') ? g['title' + (l === 'fr' ? 'Fr' : 'En')] : undefined;
      var dD = (l === 'fr' || l === 'en') ? g['desc' + (l === 'fr' ? 'Fr' : 'En')] : undefined;
      g.titleEs = (dT !== undefined && dT !== '') ? dT : pick(T, g.__es.titleEs, l);
      if (g.__es.descEs) g.descEs = (dD !== undefined && dD !== '') ? dD : pick(T, g.__es.descEs, l);
      (g.items || []).forEach(function (it) {
        if (!it.__es) { it.__es = {}; FIELDS_ITEM.forEach(function (k) { it.__es[k] = it[k]; }); }
        FIELDS_ITEM.forEach(function (k) {
          if (it.__es[k] === undefined) return;
          // Traducción guardada directamente en el elemento (p. ej. explanationFr/explanationEn desde los CSV del Corán): no depende del texto español.
          var direct = (l === 'fr' || l === 'en') ? it[k.slice(0, -2) + (l === 'fr' ? 'Fr' : 'En')] : undefined;
          it[k] = (direct !== undefined && direct !== '') ? direct : pick(T, it.__es[k], l);
        });
        if (it.proof) {
          var pf = it.proof;
          if (!pf.__es) pf.__es = { es: pf.es, refEs: pf.refEs, gradeEs: pf.gradeEs };
          ['es', 'refEs', 'gradeEs'].forEach(function (k) {
            if (pf.__es[k] === undefined) return;
            // La prueba coránica (proof.es) puede traer su traducción directa en proof.esFr / proof.esEn.
            var d2 = (l === 'fr' || l === 'en') ? pf[(k === 'es' ? 'es' : k.slice(0, -2)) + (l === 'fr' ? 'Fr' : 'En')] : undefined;
            pf[k] = (d2 !== undefined && d2 !== '') ? d2 : pick(T, pf.__es[k], l);
          });
        }
        if (it.xref && it.xref.phraseEs) {
          if (!it.xref.__es) it.xref.__es = it.xref.phraseEs;
          var dx = (l === 'fr' || l === 'en') ? it.xref['phrase' + (l === 'fr' ? 'Fr' : 'En')] : undefined;
          it.xref.phraseEs = (dx !== undefined && dx !== '') ? dx : pick(T, it.xref.__es, l);
        }
        if (it.table) {
          var tb = it.table;
          if (!tb.__es) tb.__es = { t: tb.titleEs, h: (tb.headEs || []).slice() };
          var sx = (l === 'fr' || l === 'en') ? (l === 'fr' ? 'Fr' : 'En') : '';
          if (tb.__es.t) tb.titleEs = (sx && tb['title' + sx]) || pick(T, tb.__es.t, l);
          if (tb.__es.h.length) tb.headEs = (sx && tb['head' + sx]) || tb.__es.h.map(function (h) { return pick(T, h, l); });
        }
      });
    });
  }
  window.applyContentLang = function () {
    var l = lang(); var useL = (l === 'fr' || l === 'en') ? l : 'es';
    var T = (window.ZAD_AZKAR_I18N && window.ZAD_AZKAR_I18N.T) || null;
    if (typeof azkarData !== 'undefined') applyContent(azkarData, T, useL);
    if (typeof adyaData !== 'undefined') applyContent(adyaData, T, useL);
    if (typeof ruqyahData !== 'undefined') applyContent(ruqyahData, T, useL);
    if (typeof munajatData !== 'undefined') applyContent(munajatData, T, useL);
    if (typeof asmaData !== 'undefined') applyContent(asmaData, T, useL);
    if (typeof glosarioData !== 'undefined') applyContent(glosarioData, T, useL);
    if (typeof qalbData !== 'undefined') applyContent(qalbData, T, useL);
    if (typeof rosarioData !== 'undefined') applyContent(rosarioData, T, useL);
    if (typeof ahwalData !== 'undefined') applyContent(ahwalData, T, useL);
    if (typeof ramadanData !== 'undefined') applyContent(ramadanData, T, useL);
    Object.keys(window.ZadSectionModules || {}).forEach(function (mk) {
      var mod = window.ZadSectionModules[mk];
      if (!mod || !mod.folders || mk === 'ahwal') return;
      mod.folders.forEach(function (f) {
        if (!f.__es) f.__es = f.titleEs;
        var df = (useL === 'fr' || useL === 'en') ? f['title' + (useL === 'fr' ? 'Fr' : 'En')] : undefined;
        f.titleEs = (df !== undefined && df !== '') ? df : pick(T, f.__es, useL);
      });
    });
    // Situaciones: carpetas (título/subtítulo) y subtítulos de grupo con traducción directa en el propio archivo.
    var ah = window.ZadSectionModules && window.ZadSectionModules.ahwal;
    if (ah) {
      var sfx = useL === 'fr' ? 'Fr' : (useL === 'en' ? 'En' : '');
      (ah.folders || []).forEach(function (f) {
        if (!f.__es) f.__es = { t: f.titleEs, s: f.subtitleEs };
        f.titleEs = (sfx && f['title' + sfx]) || f.__es.t;
        f.subtitleEs = (sfx && f['subtitle' + sfx]) || f.__es.s;
      });
      if (ah.subtitles) Object.keys(ah.subtitles).forEach(function (k) {
        var a = ah.subtitles[k];
        if (!a.__es) a.__es = a[1];
        a[1] = (useL === 'fr' && a[2]) || (useL === 'en' && a[3]) || a.__es;
      });
    }
  };

  // ---------- Selector de idioma ----------
  window.showLangMenu = function () {
    var old = document.getElementById('zadLangMenu');
    if (old) { old.remove(); return; }
    var wrap = document.createElement('div');
    wrap.id = 'zadLangMenu';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(15,23,42,.45);display:flex;align-items:flex-start;justify-content:flex-end;padding:3.6rem .8rem 0';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#0f172a;border-radius:1rem;box-shadow:0 12px 40px rgba(0,0,0,.35);min-width:11rem;overflow:hidden;font-weight:700';
    if (document.documentElement.classList.contains('dark')) box.style.cssText += ';background:#1e293b;color:#f1f5f9';
    LANGS.forEach(function (L) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = (L.code === lang() ? '✓ ' : '') + L.label;
      b.style.cssText = 'display:block;width:100%;text-align:start;padding:.8rem 1rem;font-size:1rem;border:0;background:transparent;color:inherit;cursor:pointer;' + (L.code === 'ar' ? 'direction:rtl;font-family:inherit;' : '') + (L.code === lang() ? 'color:#047857;' : '');
      b.onclick = function () { wrap.remove(); setAppLang(L.code); };
      box.appendChild(b);
    });
    wrap.appendChild(box);
    wrap.onclick = function (e) { if (e.target === wrap) wrap.remove(); };
    document.body.appendChild(wrap);
  };

  // ---------- Enganche en applyLanguageUI ----------
  var origApply = window.applyLanguageUI;
  window.applyLanguageUI = function () {
    var r = origApply.apply(this, arguments);
    try {
      window.applyContentLang();
      if (extra()) { busy = true; try { walk(document.body); } finally { busy = false; } }
      else { busy = true; try { restoreAll(); } finally { busy = false; } }
    } catch (e) {}
    return r;
  };

  function init() {
    try { window.applyContentLang(); } catch (e) {}
    startObserver();
    if (lang() === 'fr' || lang() === 'en') {
      // Re-aplica la interfaz con los textos del idioma elegido
      try { applyLanguageUI(); } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
