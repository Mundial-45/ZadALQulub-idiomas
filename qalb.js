// qalb.js — «رحلة القلب · El viaje del corazón». Sección con las mismas tarjetas que Súplicas y Ruqya.
// Ayat: texto uzmaní (Quran API) y traducción de Isa García; audio de cada aya: Mishari Alafasy (everyayah.com).
// Hadices: texto árabe con fuente y grado. Traducciones de hadices y reflexiones: redacción propia (sentido), pendientes de revisión.
const qalbData = [
 {
  "id": "qalb_intro",
  "titleAr": "مُقَدِّمَةٌ",
  "titleEs": "Introducción",
  "titleFr": "Introduction",
  "titleEn": "Introduction",
  "descAr": "",
  "descEs": "",
  "duas": [],
  "items": [
   {
    "isInfo": true,
    "text": "رِحْلَةُ الْقَلْبِ إِلَى اللَّهِ",
    "explanationAr": "• الْقَلْبُ مَحَلُّ نَظَرِ اللَّهِ، قَالَ النَّبِيُّ ﷺ: «إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ» (مسلم 2564).\n• وَقَالَ ﷺ: «أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ» (البخاري 52 ومسلم 1599).\n• هَذِهِ الرِّحْلَةُ مَحَطَّاتٌ يَسِيرُ فِيهَا الْقَلْبُ إِلَى رَبِّهِ: الشُّكْرُ، ثُمَّ الصَّبْرُ، ثُمَّ التَّوْبَةُ، وَهَكَذَا إِلَى الرِّضَا وَالْيَقِينِ وَحُسْنِ الظَّنِّ بِاللَّهِ.\n• فِي كُلِّ مَحَطَّةٍ: آيَاتٌ بِالرَّسْمِ الْعُثْمَانِيِّ مَعَ تِلَاوَتِهَا، وَأَحَادِيثُ مَعَ مَصَادِرِهَا وَدَرَجَاتِهَا، وَتَأَمُّلَاتٌ، وَتَطْبِيقٌ عَمَلِيٌّ، ثُمَّ أَدْعِيَةٌ مُنَاسِبَةٌ بِصَوْتِهَا.\n• يُسْتَحَبُّ أَنْ تَبْقَى فِي كُلِّ مَحَطَّةٍ يَوْمًا أَوْ أُسْبُوعًا، وَتَعْمَلَ بِالتَّطْبِيقِ الْعَمَلِيِّ قَبْلَ الِانْتِقَالِ إِلَى الَّتِي بَعْدَهَا.",
    "explanationEs": "• El corazón es el lugar donde Allah mira. Dijo el Profeta ﷺ: «Allah no mira sus cuerpos ni sus riquezas, sino sus corazones y sus obras» (Muslim 2564).\n• Y dijo ﷺ: «En el cuerpo hay un trozo de carne que, si está sano, todo el cuerpo está sano, y si se corrompe, todo el cuerpo se corrompe: es el corazón» (Bujari 52 y Muslim 1599).\n• Este viaje son etapas por las que el corazón avanza hacia su Señor: gratitud, paciencia, arrepentimiento… hasta la satisfacción, la certeza y la buena opinión de Allah.\n• En cada etapa: ayat en grafía uzmaní con su recitación, hadices con su fuente y grado, reflexiones, una práctica diaria y súplicas relacionadas con su audio.\n• Se recomienda detenerse en cada etapa un día o una semana y poner en práctica el ejercicio antes de pasar a la siguiente.\n• Fuentes: ayat (Quran API, traducción de Isa García; recitación de Mishari Alafasy); hadices (colecciones de Bujari, Muslim y Tirmidhi). Las traducciones de los hadices y las reflexiones son un resumen del sentido; ante cualquier duda, consulta a una persona de conocimiento.",
    "explanationFr": "• Le cœur est le lieu où Allah regarde. Le Prophète ﷺ a dit : « Allah ne regarde ni vos corps ni vos richesses, mais vos cœurs et vos actions » (Muslim 2564).\n• Et il a dit ﷺ : « Dans le corps il y a un morceau de chair qui, s'il est sain, tout le corps est sain, et s'il se corrompt, tout le corps se corrompt : c'est le cœur » (Bukhari 52 et Muslim 1599).\n• Ce voyage est fait d'étapes que le cœur parcourt vers son Seigneur : gratitude, patience, repentir… jusqu'à la satisfaction, la certitude et la bonne opinion d'Allah.\n• À chaque étape : des versets en graphie 'uthmani avec leur récitation, des hadiths avec leur source et leur degré, des réflexions, une pratique quotidienne et des invocations liées, avec leur audio.\n• Il est recommandé de s'arrêter à chaque étape un jour ou une semaine et de mettre l'exercice en pratique avant de passer à la suivante.\n• Sources : versets (Quran API, traduction d'Isa García ; récitation de Mishari Alafasy) ; hadiths (recueils de Bukhari, Muslim et Tirmidhi). Les traductions des hadiths et les réflexions sont un résumé du sens ; en cas de doute, consulte une personne de science.",
    "explanationEn": "• The heart is the place Allah looks at. The Prophet ﷺ said: “Allah does not look at your bodies or your wealth, but at your hearts and your deeds” (Muslim 2564).\n• And he ﷺ said: “In the body there is a piece of flesh which, if sound, the whole body is sound, and if it is corrupted, the whole body is corrupted: it is the heart” (Bukhari 52 and Muslim 1599).\n• This journey is made of stages through which the heart advances toward its Lord: gratitude, patience, repentance… up to contentment, certainty and good opinion of Allah.\n• At each stage: verses in Uthmani script with their recitation, hadiths with their source and grading, reflections, a daily practice and related supplications with their audio.\n• It is recommended to stay at each stage for a day or a week and to practise the exercise before moving on to the next.\n• Sources: verses (Quran API, translation by Isa García; recitation by Mishari Alafasy); hadiths (collections of Bukhari, Muslim and Tirmidhi). The translations of the hadiths and the reflections are a summary of the meaning; if in doubt, consult a person of knowledge."
   }
  ]
 },
 {
  "id": "qalb_shukr",
  "titleAr": "الشُّكْرُ",
  "titleEs": "Gratitud",
  "titleFr": "Gratitude",
  "titleEn": "Gratitude",
  "stage": "shukr",
  "descAr": "معرفة النعمة، وحمد المنعم، واستعمالها في طاعته",
  "descEs": "Reconocer la bendición, alabar a Quien la da y usarla en Su obediencia",
  "descFr": "Reconnaître le bienfait, louer Celui qui le donne et l'employer dans Son obéissance",
  "descEn": "Recognising the blessing, praising the One who gives it and using it in obedience to Him",
  "duas": [
   [
    "munajat",
    "alabanza"
   ],
   [
    "azkar",
    "sabah"
   ],
   [
    "azkar",
    "masaa"
   ]
  ],
  "items": [
   {
    "sharhAr": "وَعَدَ اللَّهُ مَنْ شَكَرَ نِعَمَهُ بِالزِّيَادَةِ مِنْهَا، وَالشُّكْرُ يَكُونُ بِالْقَلْبِ وَاللِّسَانِ وَالْجَوَارِحِ؛ وَمَنْ جَحَدَ النِّعْمَةَ وَاسْتَعْمَلَهَا فِي الْمَعْصِيَةِ فَقَدْ عَرَّضَ نَفْسَهُ لِعَذَابِ اللَّهِ الشَّدِيدِ وَزَوَالِ مَا بِيَدِهِ.",
    "sharhEs": "Allah promete aumentar las bendiciones a quien las agradece; la gratitud es con el corazón, la lengua y los miembros. Quien niega la bendición y la usa en el pecado se expone al castigo severo de Allah y a perderla.",
    "sharhFr": "Allah promet d'augmenter les bienfaits à celui qui les remercie ; la gratitude est du cœur, de la langue et des membres. Celui qui renie le bienfait et l'emploie dans le péché s'expose au châtiment sévère d'Allah et à le perdre.",
    "sharhEn": "Allah promises to increase blessings for whoever is grateful for them; gratitude is of the heart, the tongue and the limbs. Whoever denies the blessing and uses it in sin exposes himself to Allah's severe punishment and to losing it.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَإِذۡ تَأَذَّنَ رَبُّكُمۡ لَئِن شَكَرۡتُمۡ لَأَزِيدَنَّكُمۡۖ وَلَئِن كَفَرۡتُمۡ إِنَّ عَذَابِي لَشَدِيدٞ﴾",
    "explanationEs": "Y cuando su Señor anunció: “Si Le agradecen, Él incrementará su sustento; y sepan que si lo rechazan, Su castigo será severo”. (14:7) — Traducción de Isa García",
    "explanationEn": "And [remember] when your Lord declared, ‘If you are grateful, I will surely give you more; but if you are ungrateful, My punishment is severe indeed.’” (14:7) — Translation by Rowwad Translation Center",
    "explanationFr": "Et lorsque votre Seigneur proclama : « Si vous êtes reconnaissants, Je multiplierai certainement Mes faveurs envers vous. Mais si vous vous montrez ingrats, Mon châtiment sera terrible. » (14:7) — Traduction de Rashid Maash",
    "note": "سُورَةُ إِبْرَاهِيمَ (14:7)",
    "noteEs": "Sura Ibrahim (14:7)",
    "noteFr": "Sourate Ibrahim (14:7)",
    "noteEn": "Surah Ibrahim (14:7)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/014007.mp3"
    ],
    "isAyah": true,
    "itemNumber": 1,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "أَمَرَ اللَّهُ عِبَادَهُ بِذِكْرِهِ وَوَعَدَهُمْ بِأَنْ يَذْكُرَهُمْ، وَذِكْرُ اللَّهِ لِعَبْدِهِ أَعْظَمُ مِنْ ذِكْرِ الْعَبْدِ لَهُ، ثُمَّ قَرَنَ الشُّكْرَ بِالذِّكْرِ وَنَهَى عَنِ الْكُفْرَانِ لِأَنَّ الْغَفْلَةَ عَنِ النِّعَمِ بَابُ الْجُحُودِ.",
    "sharhEs": "Allah ordena recordarLo y promete recordar a Sus siervos; Su recuerdo del siervo es mayor que el del siervo hacia Él. Une la gratitud al recuerdo y prohíbe la ingratitud, pues olvidar las bendiciones abre la puerta a la negación.",
    "sharhFr": "Allah ordonne de Le mentionner et promet de mentionner Ses serviteurs ; Sa mention du serviteur est plus grande que celle du serviteur envers Lui. Il unit la gratitude au rappel et interdit l'ingratitude, car oublier les bienfaits ouvre la porte au reniement.",
    "sharhEn": "Allah commands remembering Him and promises to remember His servants; His remembrance of the servant is greater than the servant's of Him. He joins gratitude to remembrance and forbids ingratitude, for forgetting blessings opens the door to denial.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿فَٱذۡكُرُونِيٓ أَذۡكُرۡكُمۡ وَٱشۡكُرُواْ لِي وَلَا تَكۡفُرُونِ﴾",
    "explanationEs": "Recuérdenme que Yo los recordaré; agradézcanme y no sean ingratos conmigo. (2:152) — Traducción de Isa García",
    "explanationEn": "Therefore remember Me; I will remember you. Be grateful to Me, and do not be ungrateful. (2:152) — Translation by Rowwad Translation Center",
    "explanationFr": "Souvenez-vous donc de Moi, Je me souviendrai de vous. Montrez-vous reconnaissants envers Moi, gardez-vous de renier Mes bienfaits. (2:152) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَقَرَةِ (2:152)",
    "noteEs": "Sura Al-Baqara (2:152)",
    "noteFr": "Sourate Al-Baqara (2:152)",
    "noteEn": "Surah Al-Baqara (2:152)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002152.mp3"
    ],
    "isAyah": true,
    "itemNumber": 2
   },
   {
    "sharhAr": "آتَى اللَّهُ لُقْمَانَ الْحِكْمَةَ وَأَوَّلُ مَا أُمِرَ بِهِ الشُّكْرُ، وَهَذَا يُبَيِّنُ أَنَّ الشُّكْرَ رَأْسُ الْحِكْمَةِ؛ وَنَفْعُهُ يَعُودُ عَلَى الشَّاكِرِ، أَمَّا اللَّهُ فَغَنِيٌّ عَنْ خَلْقِهِ مَحْمُودٌ بِذَاتِهِ سَوَاءٌ شَكَرُوهُ أَمْ كَفَرُوا.",
    "sharhEs": "Allah dio sabiduría a Luqman y lo primero que se le ordenó fue agradecer: la gratitud es la cabeza de la sabiduría. Su beneficio vuelve al agradecido; Allah es autosuficiente y digno de alabanza, Lo agradezcan o no.",
    "sharhFr": "Allah donna la sagesse à Luqman et la première chose qui lui fut ordonnée fut de remercier : la gratitude est la tête de la sagesse. Son bénéfice revient à celui qui remercie ; Allah est Autosuffisant et digne de louange, qu'on Le remercie ou non.",
    "sharhEn": "Allah gave wisdom to Luqman and the first thing he was commanded was to give thanks: gratitude is the head of wisdom. Its benefit returns to the grateful one; Allah is Self-Sufficient and Praiseworthy, whether or not He is thanked.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَلَقَدۡ ءَاتَيۡنَا لُقۡمَٰنَ ٱلۡحِكۡمَةَ أَنِ ٱشۡكُرۡ لِلَّهِۚ وَمَن يَشۡكُرۡ فَإِنَّمَا يَشۡكُرُ لِنَفۡسِهِۦۖ وَمَن كَفَرَ فَإِنَّ ٱللَّهَ غَنِيٌّ حَمِيدٞ﴾",
    "explanationEs": "Agracié a Luqmán con la sabiduría [y le dije]: “Sé agradecido con Dios, pues quien agradece lo hace en beneficio propio, mientras que el ingrato debe saber que Dios no precisa del agradecimiento [de las personas] y es digno de toda alabanza”. (31:12) — Traducción de Isa García",
    "explanationEn": "Indeed, We endowed Luqmān with wisdom, [saying], “Be grateful to Allah.” Whoever is grateful, it is only for his own good; and whoever is ungrateful, then Allah is Self-Sufficient, Praiseworthy. (31:12) — Translation by Rowwad Translation Center",
    "explanationFr": "Nous avons, en vérité, accordé la sagesse à Louqman, lui inspirant de rendre grâce au Seigneur. Quiconque est reconnaissant l’est en effet dans son seul intérêt. Quant à celui qui se montre ingrat, qu’il sache qu’Allah peut parfaitement se passer de sa reconnaissance et qu’Il est digne de toutes les louanges. (31:12) — Traduction de Rashid Maash",
    "note": "سُورَةُ لُقْمَانَ (31:12)",
    "noteEs": "Sura Luqman (31:12)",
    "noteFr": "Sourate Luqman (31:12)",
    "noteEn": "Surah Luqman (31:12)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/031012.mp3"
    ],
    "isAyah": true,
    "itemNumber": 3
   },
   {
    "text": "عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ وَلَيْسَ ذَاكَ لِأَحَدٍ إِلاَّ لِلْمُؤْمِنِ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ",
    "explanationEs": "¡Qué asombroso es el asunto del creyente! Todo su asunto es un bien para él, y eso no ocurre con nadie salvo con el creyente: si le sucede algo agradable, agradece y eso es un bien para él; y si le sucede algo dañino, tiene paciencia y eso es un bien para él.",
    "explanationFr": "Que l'affaire du croyant est étonnante ! Toute son affaire est un bien pour lui, et cela n'arrive à personne sauf au croyant : s'il lui arrive quelque chose d'agréable, il remercie et c'est un bien pour lui ; et s'il lui arrive quelque chose de nuisible, il patiente et c'est un bien pour lui.",
    "explanationEn": "How wonderful is the affair of the believer! All his affair is good for him, and that is not the case for anyone except the believer: if something pleasant happens to him, he is grateful and that is good for him; and if something harmful happens to him, he is patient and that is good for him.",
    "note": "صحيح مسلم (2999) · صحيح",
    "noteEs": "Sahih Muslim 2999 · Sahih",
    "noteFr": "Sahih Muslim 2999 · Sahih",
    "noteEn": "Sahih Muslim 2999 · Sahih",
    "sharhAr": "يَتَعَجَّبُ النَّبِيُّ ﷺ تَعَجُّبَ اسْتِحْسَانٍ مِنْ حَالِ الْمُؤْمِنِ، فَكُلُّ أَحْوَالِهِ خَيْرٌ. إِنْ أَصَابَتْهُ سَرَّاءٌ مِنْ صِحَّةٍ أَوْ مَالٍ أَوْ عِلْمٍ شَكَرَ اللَّهَ فَنَالَ أَجْرَ الشَّاكِرِينَ، وَإِنْ أَصَابَتْهُ ضَرَّاءٌ مِنْ فَقْرٍ أَوْ مَرَضٍ أَوْ مُصِيبَةٍ صَبَرَ وَاحْتَسَبَ فَنَالَ أَجْرَ الصَّابِرِينَ. وَهَذَا الْخَيْرُ الدَّائِمُ لَا يَكُونُ إِلَّا لِلْمُؤْمِنِ، لِأَنَّهُ يَرَى كُلَّ مَا يَجْرِي بِقَضَاءِ اللَّهِ وَحِكْمَتِهِ، فَيَرْضَى وَيَطْمَئِنُّ، بِخِلَافِ غَيْرِهِ الَّذِي يَسْخَطُ عِنْدَ الشِّدَّةِ وَيَنْشَغِلُ بِالنِّعْمَةِ عَنِ الطَّاعَةِ.",
    "sharhEs": "El Profeta ﷺ se admira de la situación del creyente, pues todo en él es bien. Si le llega la bonanza —salud, dinero, conocimiento— agradece a Allah y recibe la recompensa de los agradecidos; si le llega la adversidad —pobreza, enfermedad, desgracia— es paciente y espera la recompensa de Allah, y recibe la de los pacientes. Este bien constante solo lo tiene el creyente, porque ve todo lo que ocurre como decreto y sabiduría de Allah, se complace y se sosiega; a diferencia de quien se enoja en la dificultad y se distrae de la obediencia con la bendición.",
    "sharhFr": "Le Prophète ﷺ s'émerveille de la situation du croyant, car tout en lui est bien. Si l'aisance lui arrive — santé, argent, science — il remercie Allah et reçoit la récompense des reconnaissants ; si l'adversité lui arrive — pauvreté, maladie, malheur — il est patient et espère la récompense d'Allah, et reçoit celle des patients. Ce bien constant, seul le croyant l'a, car il voit tout ce qui arrive comme décret et sagesse d'Allah, il s'en satisfait et s'apaise ; à la différence de celui qui s'irrite dans la difficulté et se laisse détourner de l'obéissance par le bienfait.",
    "sharhEn": "The Prophet ﷺ marvels at the believer's situation, for everything in it is good. If ease comes to him — health, money, knowledge — he thanks Allah and receives the reward of the grateful; if hardship comes to him — poverty, illness, misfortune — he is patient and hopes for Allah's reward, and receives that of the patient. This constant good belongs only to the believer, because he sees all that happens as the decree and wisdom of Allah, is content and finds calm; unlike one who is angry in hardship and distracted from obedience by blessing.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 4,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "أَفَلَا أَكُونُ عَبْدًا شَكُورًا",
    "explanationEs": "(El Profeta ﷺ rezaba de noche hasta que se le hinchaban los pies; cuando le decían algo al respecto, respondía:) «¿Acaso no he de ser un siervo agradecido?»",
    "explanationFr": "(Le Prophète ﷺ priait la nuit jusqu'à ce que ses pieds enflent ; lorsqu'on lui en parlait, il répondait :) « Ne dois-je donc pas être un serviteur reconnaissant ? »",
    "explanationEn": "(The Prophet ﷺ would pray at night until his feet swelled; when told about it, he would reply:) “Should I not be a grateful servant?”",
    "note": "صحيح البخاري (1130) · صحيح",
    "noteEs": "Sahih al-Bujari 1130 · Sahih",
    "noteFr": "Sahih al-Bukhari 1130 · Sahih",
    "noteEn": "Sahih al-Bukhari 1130 · Sahih",
    "sharhAr": "كَانَ النَّبِيُّ ﷺ يَقُومُ مِنَ اللَّيْلِ حَتَّى تَتَفَطَّرَ قَدَمَاهُ، فَلَمَّا سُئِلَ كَيْفَ يَفْعَلُ هَذَا وَقَدْ غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ وَمَا تَأَخَّرَ؟ قَالَ: «أَفَلَا أَكُونُ عَبْدًا شَكُورًا؟». فَدَلَّ ذَلِكَ عَلَى أَنَّ الشُّكْرَ الْحَقِيقِيَّ يَكُونُ بِالْعَمَلِ وَكَثْرَةِ الْعِبَادَةِ، لَا بِاللِّسَانِ وَحْدَهُ، وَأَنَّ كَثْرَةَ النِّعَمِ تَقْتَضِي زِيَادَةً فِي الشُّكْرِ، لَا تَقْصِيرًا فِيهِ اتِّكَالًا عَلَى الْمَغْفِرَةِ.",
    "sharhEs": "El Profeta ﷺ rezaba de noche hasta que se le hinchaban los pies; cuando le preguntaron cómo lo hacía si Allah ya le había perdonado lo pasado y lo futuro, respondió: «¿Acaso no he de ser un siervo agradecido?». Enseña que la gratitud verdadera se expresa con obras y mucha adoración, no solo con la lengua, y que cuantas más bendiciones se reciben, más gratitud se debe, no menos por confiar en el perdón.",
    "sharhFr": "Le Prophète ﷺ priait la nuit jusqu'à ce que ses pieds enflent ; quand on lui demanda pourquoi, alors qu'Allah lui avait déjà pardonné ses fautes passées et futures, il répondit : « Ne dois-je donc pas être un serviteur reconnaissant ? ». Cela enseigne que la vraie gratitude s'exprime par des actes et beaucoup d'adoration, pas seulement par la langue, et que plus on reçoit de bienfaits, plus on doit de gratitude, non moins en se fiant au pardon.",
    "sharhEn": "The Prophet ﷺ would pray at night until his feet swelled; when asked how he did so when Allah had already forgiven his past and future sins, he replied: “Should I not be a grateful servant?” It teaches that true gratitude is expressed through deeds and much worship, not only with the tongue, and that the more blessings one receives, the more gratitude one owes, not less because one trusts in forgiveness.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 5
   },
   {
    "text": "انْظُرُوا إِلَى مَنْ أَسْفَلَ مِنْكُمْ وَلَا تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ فَهُوَ أَجْدَرُ أَنْ لَا تَزْدَرُوا نِعْمَةَ اللَّهِ",
    "explanationEs": "Miren a quien está por debajo de ustedes y no miren a quien está por encima de ustedes; eso es lo más adecuado para que no menosprecien la bendición de Allah.",
    "explanationFr": "Regardez celui qui est en dessous de vous et ne regardez pas celui qui est au-dessus de vous ; c'est plus propre à ce que vous ne méprisiez pas le bienfait d'Allah.",
    "explanationEn": "Look at those below you and do not look at those above you; that is more fitting so that you do not belittle Allah's blessing.",
    "note": "صحيح مسلم (2963) · صحيح",
    "noteEs": "Sahih Muslim 2963 · Sahih",
    "noteFr": "Sahih Muslim 2963 · Sahih",
    "noteEn": "Sahih Muslim 2963 · Sahih",
    "sharhAr": "يُرْشِدُ النَّبِيُّ ﷺ إِلَى مَنْهَجٍ يُعِينُ عَلَى الشُّكْرِ: أَنْ يَنْظُرَ الْإِنْسَانُ فِي أُمُورِ الدُّنْيَا مِنْ مَالٍ وَصِحَّةٍ وَمَكَانَةٍ إِلَى مَنْ هُوَ دُونَهُ، فَيَرَى فَضْلَ اللَّهِ عَلَيْهِ وَلَا يَحْتَقِرُ نِعْمَتَهُ. أَمَّا إِذَا نَظَرَ إِلَى مَنْ هُوَ فَوْقَهُ فِي الدُّنْيَا فَقَدْ يَسْخَطُ وَيَزْدَرِي مَا عِنْدَهُ. أَمَّا فِي الدِّينِ وَالطَّاعَةِ فَالنَّظَرُ إِلَى الْأَعْلَى هُوَ الْمَطْلُوبُ، لِيَزْدَادَ الْعَبْدُ هِمَّةً وَيُنَافِسَ فِي الْخَيْرِ.",
    "sharhEs": "El Profeta ﷺ enseña un método que ayuda a agradecer: en los asuntos mundanos (dinero, salud, posición) mirar a quien tiene menos, para ver el favor de Allah y no menospreciar Su bendición; mirar a quien tiene más puede generar disgusto y desprecio de lo que uno posee. En lo religioso, en cambio, conviene mirar a quien está por encima para aumentar la ambición y competir en el bien.",
    "sharhFr": "Le Prophète ﷺ enseigne une méthode qui aide à remercier : dans les affaires de ce monde (argent, santé, position), regarder celui qui a moins, pour voir la faveur d'Allah et ne pas mépriser Son bienfait ; regarder celui qui a plus peut engendrer mécontentement et mépris de ce que l'on possède. Dans le domaine religieux, en revanche, il convient de regarder celui qui est au-dessus pour accroître l'ambition et rivaliser dans le bien.",
    "sharhEn": "The Prophet ﷺ teaches a method that helps one be grateful: in worldly matters (money, health, position) look at those who have less, to see Allah's favour and not belittle His blessing; looking at those who have more can generate dissatisfaction and contempt for what one has. In religious matters, on the other hand, it is fitting to look at those above to increase ambition and compete in good.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 6
   },
   {
    "text": "قَالَ ابْنُ الْقَيِّمِ: «الشُّكْرُ ظُهُورُ أَثَرِ نِعْمَةِ اللَّهِ عَلَى لِسَانِ عَبْدِهِ ثَنَاءً وَاعْتِرَافًا، وَعَلَى قَلْبِهِ شُهُودًا وَمَحَبَّةً، وَعَلَى جَوَارِحِهِ انْقِيَادًا وَطَاعَةً».",
    "explanationEs": "Ibn al-Qayyim dijo: «La gratitud es que aparezca el rastro de la bendición de Allah en la lengua de Su siervo, como alabanza y reconocimiento; en su corazón, como testimonio y amor; y en sus miembros, como sumisión y obediencia».",
    "explanationFr": "Ibn al-Qayyim a dit : « La gratitude est que paraisse la trace du bienfait d'Allah sur la langue de Son serviteur, en louange et reconnaissance ; dans son cœur, en témoignage et amour ; et sur ses membres, en soumission et obéissance ».",
    "explanationEn": "Ibn al-Qayyim said: “Gratitude is that the trace of Allah's blessing appears on the tongue of His servant, as praise and acknowledgement; in his heart, as witnessing and love; and on his limbs, as submission and obedience.”",
    "note": "مَدَارِجُ السَّالِكِينَ",
    "noteEs": "Madarij as-Salikin",
    "noteFr": "Madarij as-Salikin",
    "noteEn": "Madarij as-Salikin",
    "itemNumber": 7,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اسْأَلْ نَفْسَكَ اللَّيْلَةَ: مَا ثَلَاثُ نِعَمٍ لَمْ أَشْكُرْهَا بَعْدُ؟ ثُمَّ اشْكُرِ اللَّهَ عَلَيْهَا.",
    "explanationEs": "Pregúntate esta noche: ¿cuáles son tres bendiciones que aún no he agradecido? Y luego agradécelas a Allah.",
    "explanationFr": "Demande-toi ce soir : quels sont trois bienfaits dont je n'ai pas encore remercié Allah ? Puis remercie-Le pour eux.",
    "explanationEn": "Ask yourself tonight: what are three blessings I have not yet been grateful for? Then thank Allah for them.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 8
   },
   {
    "text": "اكْتُبْ ثَلَاثَ نِعَمٍ لَمْ تَشْكُرْهَا بَعْدُ، وَاشْكُرِ اللَّهَ عَلَيْهَا بِلِسَانِكَ وَبِعَمَلٍ صَالِحٍ.",
    "explanationEs": "Escribe tres bendiciones que aún no has agradecido y agradécelas a Allah con la lengua y con una buena obra.",
    "explanationFr": "Écris trois bienfaits dont tu n'as pas encore remercié Allah et remercie-Le par la langue et par une bonne action.",
    "explanationEn": "Write down three blessings you have not yet thanked Allah for, and thank Him with your tongue and with a good deed.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 9,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_sabr",
  "titleAr": "الصَّبْرُ",
  "titleEs": "Paciencia",
  "titleFr": "Patience",
  "titleEn": "Patience",
  "stage": "sabr",
  "descAr": "حبس النفس على طاعة الله وعن معصيته وعلى أقداره",
  "descEs": "Sostener el alma en la obediencia, lejos del pecado y ante los decretos de Allah",
  "descFr": "Soutenir l'âme dans l'obéissance, loin du péché et face aux décrets d'Allah",
  "descEn": "Sustaining the soul in obedience, away from sin and in the face of Allah's decrees",
  "duas": [
   [
    "adya",
    "adya_karb_shidda"
   ],
   [
    "azkar",
    "amr_yakrahuh"
   ],
   [
    "munajat",
    "confianza"
   ]
  ],
  "items": [
   {
    "sharhAr": "يَبْتَلِي اللَّهُ عِبَادَهُ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصِ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ لِيَظْهَرَ الصَّادِقُ مِنَ الْكَاذِبِ، وَيُبَشِّرُ الصَّابِرِينَ الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، إِقْرَارًا بِأَنَّهُمْ مِلْكٌ لِلَّهِ وَأَنَّ مَرْجِعَهُمْ إِلَيْهِ.",
    "sharhEs": "Allah prueba a Sus siervos con algo de miedo, hambre y pérdida de bienes, vidas y frutos para que se distinga al sincero; da la buena noticia a los pacientes que ante la desgracia dicen «Somos de Allah y a Él regresaremos», reconociendo que le pertenecen y que volverán a Él.",
    "sharhFr": "Allah éprouve Ses serviteurs par un peu de peur, de faim et de perte de biens, de vies et de fruits pour distinguer le sincère ; Il annonce la bonne nouvelle aux patients qui, face au malheur, disent « Nous appartenons à Allah et c'est à Lui que nous retournerons », reconnaissant qu'ils Lui appartiennent et qu'ils reviendront à Lui.",
    "sharhEn": "Allah tests His servants with some fear, hunger and loss of wealth, lives and fruits to distinguish the sincere; He gives glad tidings to the patient who, when calamity strikes, say “We belong to Allah and to Him we shall return,” acknowledging that they belong to Him and will return to Him.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَلَنَبۡلُوَنَّكُم بِشَيۡءٖ مِّنَ ٱلۡخَوۡفِ وَٱلۡجُوعِ وَنَقۡصٖ مِّنَ ٱلۡأَمۡوَٰلِ وَٱلۡأَنفُسِ وَٱلثَّمَرَٰتِۗ وَبَشِّرِ ٱلصَّٰبِرِينَ ٱلَّذِينَ إِذَآ أَصَٰبَتۡهُم مُّصِيبَةٞ قَالُوٓاْ إِنَّا لِلَّهِ وَإِنَّآ إِلَيۡهِ رَٰجِعُونَ﴾",
    "explanationEs": "Los pondremos a prueba con algo de temor, hambre, pérdida de bienes materiales, vidas y frutos, pero albricia a los pacientes. Aquellos que cuando les alcanza una desgracia dicen: “De Dios somos, y a Él retornaremos [para que nos juzgue por nuestras acciones]”. (2:155-156) — Traducción de Isa García",
    "explanationEn": "We will surely test you with something of fear and famine, and loss of property, lives and fruits. But give glad tidings to those who are patient. Those who, when afflicted by a calamity, say, “We belong to Allah, and to Him we will return.” (2:155-156) — Translation by Rowwad Translation Center",
    "explanationFr": "Nous allons vous éprouver quelque peu par la peur, la faim, l’appauvrissement, des pertes en vies humaines et une diminution des récoltes. Fais donc heureuse annonce à ceux qui font preuve de constance, ceux qui, frappés d’un malheur, disent : « Nous appartenons à Allah et c’est à Lui que nous retournerons. » (2:155-156) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَقَرَةِ (2:155-156)",
    "noteEs": "Sura Al-Baqara (2:155-156)",
    "noteFr": "Sourate Al-Baqara (2:155-156)",
    "noteEn": "Surah Al-Baqara (2:155-156)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002155.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/002156.mp3"
    ],
    "isAyah": true,
    "itemNumber": 10,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "الصَّابِرُونَ يُعْطَوْنَ أَجْرَهُمْ بِلَا عَدٍّ وَلَا حِسَابٍ، وَذَلِكَ لِعِظَمِ شَأْنِ الصَّبْرِ، وَلِأَنَّ الصَّبْرَ يَحْتَاجُ إِلَى مُجَاهَدَةِ النَّفْسِ عَلَى الطَّاعَةِ وَعَنِ الْمَعْصِيَةِ وَعَلَى الْأَقْدَارِ. وَفِي الْآيَةِ أَنَّ الْمُحْسِنِينَ لَهُمْ حَسَنَةٌ، وَأَنَّ أَرْضَ اللَّهِ وَاسِعَةٌ لِمَنْ ضُيِّقَ عَلَيْهِ فِي دِينِهِ.",
    "sharhEs": "Los pacientes reciben su recompensa sin cuenta ni medida, por la grandeza de la paciencia, que exige esforzarse en la obediencia, en abandonar el pecado y ante los decretos. La aleya añade que los que hacen el bien tendrán bien, y que la tierra de Allah es amplia para quien se ve oprimido en su fe.",
    "sharhFr": "Les patients reçoivent leur récompense sans compte ni mesure, par la grandeur de la patience, qui exige de s'efforcer dans l'obéissance, d'abandonner le péché et face aux décrets. Le verset ajoute que ceux qui font le bien auront du bien, et que la terre d'Allah est vaste pour celui qui est opprimé dans sa foi.",
    "sharhEn": "The patient receive their reward without account or measure, because of the greatness of patience, which requires striving in obedience, abandoning sin and facing decrees. The verse adds that those who do good will have good, and that Allah's earth is vast for one who is oppressed in his faith.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿قُلۡ يَٰعِبَادِ ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ رَبَّكُمۡۚ لِلَّذِينَ أَحۡسَنُواْ فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةٞۗ وَأَرۡضُ ٱللَّهِ وَٰسِعَةٌۗ إِنَّمَا يُوَفَّى ٱلصَّٰبِرُونَ أَجۡرَهُم بِغَيۡرِ حِسَابٖ﴾",
    "explanationEs": "Diles: “¡Oh, siervos creyentes! Tengan temor de su Señor, y sepan que quienes obren bien en este mundo recibirán una bella recompensa, y que la Tierra de Dios es amplia. La recompensa para quienes sean pacientes y perseverantes no tendrá límite”. (39:10) — Traducción de Isa García",
    "explanationEn": "Say, “O My slaves who believe, fear your Lord. Those who do good in this world will have a good return, and Allah’s earth is spacious. Those who observe patience will be given their reward without measure.” (39:10) — Translation by Rowwad Translation Center",
    "explanationFr": "Dis : « Mes serviteurs qui avez la foi, craignez votre Seigneur ! » A ceux qui font le bien ici-bas est réservée une généreuse récompense. La terre d’Allah est assez vaste. En vérité, ceux qui font preuve de constance seront rétribués sans mesure. (39:10) — Traduction de Rashid Maash",
    "note": "سُورَةُ الزُّمَرِ (39:10)",
    "noteEs": "Sura Az-Zumar (39:10)",
    "noteFr": "Sourate Az-Zumar (39:10)",
    "noteEn": "Surah Az-Zumar (39:10)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/039010.mp3"
    ],
    "isAyah": true,
    "itemNumber": 11
   },
   {
    "sharhAr": "أَمَرَ اللَّهُ الْمُؤْمِنِينَ بِالِاسْتِعَانَةِ بِالصَّبْرِ وَالصَّلَاةِ عَلَى أُمُورِ الدِّينِ وَالدُّنْيَا، فَالصَّبْرُ يُقَوِّي الْقَلْبَ وَالصَّلَاةُ تَصِلُهُ بِاللَّهِ، وَقَدْ ضَمِنَ اللَّهُ لِلصَّابِرِينَ مَعِيَّتَهُ الْخَاصَّةَ بِالنُّصْرَةِ وَالتَّأْيِيدِ.",
    "sharhEs": "Allah ordena a los creyentes buscar ayuda en la paciencia y la oración para los asuntos de religión y mundo: la paciencia fortalece el corazón y la oración lo une a Allah. Allah garantiza a los pacientes Su compañía especial, con apoyo y auxilio.",
    "sharhFr": "Allah ordonne aux croyants de chercher de l'aide dans la patience et la prière pour les affaires de la religion et du monde : la patience fortifie le cœur et la prière l'unit à Allah. Allah garantit aux patients Sa compagnie particulière, avec soutien et secours.",
    "sharhEn": "Allah commands the believers to seek help through patience and prayer in matters of religion and the world: patience strengthens the heart and prayer unites it with Allah. Allah guarantees the patient His special companionship, with support and aid.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ﴾",
    "explanationEs": "¡Oh, creyentes! Busquen ayuda en la paciencia y la oración; que Dios está con los pacientes. (2:153) — Traducción de Isa García",
    "explanationEn": "O you who believe, seek help in patience and prayer, for Allah is with those who are patient. (2:153) — Translation by Rowwad Translation Center",
    "explanationFr": "Vous qui croyez ! Armez-vous de patience et aidez-vous de la prière. Allah est avec ceux qui font preuve de constance. (2:153) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَقَرَةِ (2:153)",
    "noteEs": "Sura Al-Baqara (2:153)",
    "noteFr": "Sourate Al-Baqara (2:153)",
    "noteEn": "Surah Al-Baqara (2:153)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002153.mp3"
    ],
    "isAyah": true,
    "itemNumber": 12
   },
   {
    "text": "مَا يَكُونُ عِنْدِي مِنْ خَيْرٍ فَلَنْ أَدَّخِرَهُ عَنْكُمْ، وَمَنْ يَسْتَعْفِفْ يُعِفَّهُ اللَّهُ، وَمَنْ يَسْتَغْنِ يُغْنِهِ اللَّهُ، وَمَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللَّهُ، وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ",
    "explanationEs": "Lo que tenga de bien no se lo ocultaré. Quien se abstenga [de pedir], Allah lo preservará; quien se baste a sí mismo, Allah lo enriquecerá; y quien procure la paciencia, Allah le dará paciencia. Y a nadie se le ha dado una dádiva mejor ni más amplia que la paciencia.",
    "explanationFr": "Ce que j'ai de bien, je ne vous le cacherai pas. Celui qui s'abstient [de demander], Allah le préservera ; celui qui se suffit, Allah l'enrichira ; et celui qui s'efforce à la patience, Allah lui donnera la patience. Et nul n'a reçu de don meilleur ni plus vaste que la patience.",
    "explanationEn": "Whatever good I have, I will not withhold it from you. Whoever abstains [from asking], Allah will preserve him; whoever is self-sufficient, Allah will enrich him; and whoever strives for patience, Allah will grant him patience. And no one has been given a gift better or more expansive than patience.",
    "note": "صحيح البخاري (1469) · صحيح",
    "noteEs": "Sahih al-Bujari 1469 · Sahih",
    "noteFr": "Sahih al-Bukhari 1469 · Sahih",
    "noteEn": "Sahih al-Bukhari 1469 · Sahih",
    "sharhAr": "فِي هَذَا الْحَدِيثِ أَنَّ النَّبِيَّ ﷺ كَانَ يُعْطِي مَنْ سَأَلَهُ ثُمَّ يُبَيِّنُ لَهُمْ مَا هُوَ خَيْرٌ مِنَ السُّؤَالِ: مَنْ تَعَفَّفَ وَتَرَكَ سُؤَالَ النَّاسِ أَعَفَّهُ اللَّهُ، وَمَنِ اسْتَغْنَى بِاللَّهِ أَغْنَاهُ، وَمَنْ جَاهَدَ نَفْسَهُ عَلَى الصَّبْرِ رَزَقَهُ اللَّهُ الصَّبْرَ وَأَعَانَهُ عَلَيْهِ. ثُمَّ بَيَّنَ أَنَّ الصَّبْرَ أَوْسَعُ عَطَاءٍ يُعْطَاهُ الْعَبْدُ، لِأَنَّهُ يَجْمَعُ لَهُ خَيْرَ الدُّنْيَا وَالْآخِرَةِ وَيُعِينُهُ عَلَى كُلِّ طَاعَةٍ.",
    "sharhEs": "El Profeta ﷺ daba a quien le pedía y luego señalaba algo mejor que pedir: quien se abstiene, Allah lo preserva; quien se basta con Allah, Él lo enriquece; y quien se esfuerza por ser paciente, Allah le concede paciencia y lo ayuda. Concluye que la paciencia es la dádiva más amplia, porque reúne el bien de este mundo y del otro y ayuda en toda obediencia.",
    "sharhFr": "Le Prophète ﷺ donnait à celui qui lui demandait, puis indiquait quelque chose de mieux que demander : celui qui s'abstient, Allah le préserve ; celui qui se contente d'Allah, Il l'enrichit ; et celui qui s'efforce d'être patient, Allah lui accorde la patience et l'aide. Il conclut que la patience est le don le plus vaste, car elle réunit le bien de ce monde et de l'autre et aide dans toute obéissance.",
    "sharhEn": "The Prophet ﷺ would give to whoever asked him, then point to something better than asking: whoever abstains, Allah preserves him; whoever is content with Allah, He enriches him; and whoever strives to be patient, Allah grants him patience and helps him. He concludes that patience is the most expansive gift, because it gathers the good of this world and the next and helps in all obedience.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 13,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الأُولَى",
    "explanationEs": "«La verdadera paciencia es la del primer golpe [de la desgracia].»",
    "explanationFr": "« La vraie patience est celle du premier choc [du malheur]. »",
    "explanationEn": "“True patience is at the first shock [of calamity].”",
    "note": "صحيح البخاري (1283) · صحيح",
    "noteEs": "Sahih al-Bujari 1283 · Sahih",
    "noteFr": "Sahih al-Bukhari 1283 · Sahih",
    "noteEn": "Sahih al-Bukhari 1283 · Sahih",
    "sharhAr": "مَرَّ النَّبِيُّ ﷺ بِامْرَأَةٍ تَبْكِي عِنْدَ قَبْرٍ فَأَمَرَهَا بِالتَّقْوَى وَالصَّبْرِ، فَلَمْ تَعْرِفْهُ وَأَجَابَتْهُ بِجَفَاءٍ، ثُمَّ عَلِمَتْ فَجَاءَتْ تَعْتَذِرُ فَقَالَ: «إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى». وَمَعْنَاهُ أَنَّ الصَّبْرَ الْمَحْمُودَ الَّذِي يَعْظُمُ أَجْرُهُ هُوَ مَا يَكُونُ عِنْدَ أَوَّلِ وُقُوعِ الْمُصِيبَةِ، حِينَ تَشْتَدُّ عَلَى النَّفْسِ، أَمَّا بَعْدَ أَنْ يَسْكُنَ الْأَلَمُ فَقَدْ يَسْلُو الْإِنْسَانُ بِطَبْعِهِ وَلَيْسَ لَهُ فِي ذَلِكَ مِثْلُ الْأَجْرِ.",
    "sharhEs": "El Profeta ﷺ pasó junto a una mujer que lloraba ante una tumba y le ordenó temer a Allah y ser paciente; ella, sin reconocerlo, le respondió con aspereza, y luego fue a disculparse. Él dijo: «La verdadera paciencia es la del primer golpe». Es decir, la paciencia más meritoria es la de los primeros instantes de la desgracia, cuando duele más; después, al calmarse el dolor, la persona se serena de forma natural y sin el mismo mérito.",
    "sharhFr": "Le Prophète ﷺ passa près d'une femme qui pleurait devant une tombe et lui ordonna de craindre Allah et d'être patiente ; elle, sans le reconnaître, lui répondit sèchement, puis alla s'excuser. Il dit : « La vraie patience est celle du premier choc ». C'est-à-dire que la patience la plus méritoire est celle des premiers instants du malheur, quand la douleur est la plus vive ; ensuite, lorsque la douleur s'apaise, la personne se calme naturellement et sans le même mérite.",
    "sharhEn": "The Prophet ﷺ passed by a woman weeping at a grave and commanded her to fear Allah and be patient; she, not recognising him, answered him harshly, and then went to apologise. He said: “True patience is at the first shock.” That is, the most meritorious patience is that of the first moments of calamity, when it hurts most; afterwards, when the pain subsides, the person calms naturally and without the same merit.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 14
   },
   {
    "text": "مَا يُصِيبُ الْمُؤْمِنَ مِنْ وَصَبٍ وَلَا نَصَبٍ وَلَا سَقَمٍ وَلَا حَزَنٍ حَتَّى الْهَمِّ يُهَمُّهُ إِلاَّ كُفِّرَ بِهِ مِنْ سَيِّئَاتِهِ",
    "explanationEs": "No le alcanza al creyente fatiga, enfermedad, tristeza ni aflicción —hasta la preocupación que le inquieta— sin que Allah le borre con ello algunas de sus faltas.",
    "explanationFr": "Il n'arrive au croyant ni fatigue, ni maladie, ni tristesse, ni affliction — pas même le souci qui l'inquiète — sans qu'Allah ne lui efface par cela certaines de ses fautes.",
    "explanationEn": "No fatigue, illness, sadness or affliction — not even the worry that disturbs him — befalls the believer without Allah erasing some of his faults through it.",
    "note": "صحيح مسلم (2573) · صحيح",
    "noteEs": "Sahih Muslim 2573 · Sahih",
    "noteFr": "Sahih Muslim 2573 · Sahih",
    "noteEn": "Sahih Muslim 2573 · Sahih",
    "sharhAr": "يُبَشِّرُ النَّبِيُّ ﷺ الْمُؤْمِنَ بِأَنَّ كُلَّ مَا يُصِيبُهُ فِي حَيَاتِهِ مِنْ تَعَبٍ جَسَدِيٍّ، وَمَرَضٍ، وَهَمٍّ يَشْغَلُ الْقَلْبَ، وَحُزْنٍ عَلَى فَائِتٍ، وَأَذًى، وَغَمٍّ، حَتَّى الشَّوْكَةُ الصَّغِيرَةُ تُصِيبُهُ، كُلُّ ذَلِكَ سَبَبٌ لِتَكْفِيرِ خَطَايَاهُ. وَفِيهِ تَسْلِيَةٌ لِلْمُبْتَلَى وَحَثٌّ عَلَى الصَّبْرِ وَالِاحْتِسَابِ، وَبَيَانٌ لِرَحْمَةِ اللَّهِ الَّتِي تَجْعَلُ الْآلَامَ طَهَارَةً وَرِفْعَةً.",
    "sharhEs": "El Profeta ﷺ anuncia al creyente que todo lo que le alcanza —cansancio físico, enfermedad, preocupación que ocupa el corazón, tristeza por lo perdido, daño, aflicción, incluso una espina— es motivo de que se le borren sus faltas. Consuela al afligido, anima a la paciencia y a esperar la recompensa de Allah, y muestra Su misericordia, que convierte los dolores en purificación y elevación.",
    "sharhFr": "Le Prophète ﷺ annonce au croyant que tout ce qui l'atteint — fatigue physique, maladie, souci qui occupe le cœur, tristesse pour ce qui est perdu, dommage, affliction, même une épine — est cause d'effacement de ses fautes. Cela console l'affligé, encourage à la patience et à espérer la récompense d'Allah, et montre Sa miséricorde, qui transforme les douleurs en purification et en élévation.",
    "sharhEn": "The Prophet ﷺ announces to the believer that everything that befalls him — physical fatigue, illness, worry that occupies the heart, sadness over what is lost, harm, affliction, even a thorn — is a cause for the erasing of his faults. It consoles the afflicted, encourages patience and hoping for Allah's reward, and shows His mercy, which turns pains into purification and elevation.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 15
   },
   {
    "text": "ذَكَرَ ابْنُ الْقَيِّمِ أَنَّ الصَّبْرَ ثَلَاثَةُ أَنْوَاعٍ: صَبْرٌ عَلَى الطَّاعَةِ، وَصَبْرٌ عَنِ الْمَعْصِيَةِ، وَصَبْرٌ عَلَى الْأَقْدَارِ الْمُؤْلِمَةِ.",
    "explanationEs": "Ibn al-Qayyim menciona tres clases de paciencia: en la obediencia, para abandonar el pecado y ante los decretos dolorosos.",
    "explanationFr": "Ibn al-Qayyim mentionne trois sortes de patience : dans l'obéissance, pour abandonner le péché et face aux décrets douloureux.",
    "explanationEn": "Ibn al-Qayyim mentions three kinds of patience: in obedience, in abandoning sin and in the face of painful decrees.",
    "note": "عُدَّةُ الصَّابِرِينَ وَالْمَدَارِجُ (بِالْمَعْنَى)",
    "noteEs": "ʿUddat as-Sābirīn y Madarij (sentido)",
    "noteFr": "'Uddat as-Sabirin et Madarij (sens)",
    "noteEn": "'Uddat as-Sabirin and Madarij (meaning)",
    "itemNumber": 16,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "الصَّبْرُ الْجَمِيلُ لَا شَكْوَى فِيهِ إِلَى الْخَلْقِ، أَمَّا الشَّكْوَى إِلَى اللَّهِ فَلَا تُنَافِيهِ، كَمَا قَالَ يَعْقُوبُ عَلَيْهِ السَّلَامُ: ﴿إِنَّمَآ أَشْكُوا۟ بَثِّى وَحُزْنِىٓ إِلَى ٱللَّهِ﴾ [يُوسُفُ: ٨٦].",
    "explanationEs": "La paciencia hermosa no se queja ante las criaturas; quejarse ante Allah no la contradice, como hizo Yaqub (la paz sea con él): «Solo me quejo ante Allah de mi aflicción y mi tristeza» (12:86).",
    "explanationEn": "Beautiful patience does not complain to creatures; complaining to Allah does not contradict it, as Yaqub (peace be upon him) did: “I only complain of my suffering and my grief to Allah” (12:86).",
    "explanationFr": "La belle patience ne se plaint pas aux créatures ; se plaindre à Allah ne la contredit pas, comme l'a fait Yaqub (paix sur lui) : « Je ne me plains qu'à Allah de ma peine et de ma tristesse » (12:86).",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 17
   },
   {
    "text": "إِذَا غَضِبْتَ أَوْ ضِقْتَ الْيَوْمَ فَقُلْ: «إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» وَأَمْسِكْ لِسَانَكَ دَقِيقَةً.",
    "explanationEs": "Si hoy te enfadas o te agobias, di «Innā lillāhi wa innā ilayhi rāŷiʿūn» y contén la lengua un minuto.",
    "explanationFr": "Si tu t'énerves ou te sens accablé aujourd'hui, dis « Inna lillahi wa inna ilayhi raji'un » et retiens ta langue une minute.",
    "explanationEn": "If you get angry or overwhelmed today, say “Inna lillahi wa inna ilayhi raji'un” and hold your tongue for a minute.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 18,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_tawba",
  "titleAr": "التَّوْبَةُ",
  "titleEs": "Arrepentimiento",
  "titleFr": "Repentir",
  "titleEn": "Repentance",
  "stage": "tawba",
  "descAr": "الرجوع إلى الله بالندم والإقلاع والعزم على ألا يعود",
  "descEs": "Volver a Allah con remordimiento, abandono del pecado y propósito de no repetirlo",
  "descFr": "Revenir à Allah avec remords, abandon du péché et résolution de ne pas le répéter",
  "descEn": "Returning to Allah with remorse, abandoning sin and resolving not to repeat it",
  "duas": [
   [
    "rosario",
    "istighfar_tawbah"
   ],
   [
    "adya",
    "adya_tawba_maghfirah"
   ],
   [
    "munajat",
    "arrepentimiento"
   ]
  ],
  "items": [
   {
    "sharhAr": "هَذِهِ الْآيَةُ مِنْ أَرْجَى آيَاتِ الْقُرْآنِ؛ فَقَدْ نَادَى اللَّهُ الْمُسْرِفِينَ عَلَى أَنْفُسِهِمْ بِوَصْفِ الْعُبُودِيَّةِ وَنَهَاهُمْ عَنِ الْقُنُوطِ، وَوَعَدَهُمْ بِمَغْفِرَةِ الذُّنُوبِ كُلِّهَا لِمَنْ تَابَ، وَلَا يَيْأَسُ مِنَ الرَّحْمَةِ إِلَّا الْقَوْمُ الضَّالُّونَ.",
    "sharhEs": "Esta aleya es de las más esperanzadoras del Corán: Allah llama a quienes se han excedido contra sí mismos con el título de siervos, les prohíbe desesperar y promete perdonar todos los pecados a quien se arrepienta. Solo desesperan de la misericordia los extraviados.",
    "sharhFr": "Ce verset est l'un des plus pleins d'espoir du Coran : Allah appelle ceux qui se sont montrés excessifs envers eux-mêmes du titre de serviteurs, leur interdit de désespérer et promet de pardonner tous les péchés à qui se repent. Seuls les égarés désespèrent de la miséricorde.",
    "sharhEn": "This verse is one of the most hopeful in the Quran: Allah calls those who have transgressed against themselves by the title of servants, forbids them to despair and promises to forgive all sins to whoever repents. Only the astray despair of mercy.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ إِنَّهُۥ هُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ﴾",
    "explanationEs": "Di: “¡Oh, siervos míos que están sumidos en el pecado [perjudicándose a sí mismos]! No desesperen de la misericordia de Dios. Dios tiene poder para perdonar todos los pecados. Él es el Perdonador, el Misericordioso”. (39:53) — Traducción de Isa García",
    "explanationEn": "Say [Allah says], “O My slaves who have transgressed against themselves, do not despair of Allah’s mercy, for indeed Allah forgives all sins. He is indeed the All-Forgiving, the Most Merciful. (39:53) — Translation by Rowwad Translation Center",
    "explanationFr": "Dis : « Vous, mes serviteurs qui avez péché contre vous-mêmes. Ne désespérez pas de la miséricorde d’Allah qui, en vérité, pardonne tous les péchés. C’est Lui en effet le Très Clément, le Très Miséricordieux. » (39:53) — Traduction de Rashid Maash",
    "note": "سُورَةُ الزُّمَرِ (39:53)",
    "noteEs": "Sura Az-Zumar (39:53)",
    "noteFr": "Sourate Az-Zumar (39:53)",
    "noteEn": "Surah Az-Zumar (39:53)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/039053.mp3"
    ],
    "isAyah": true,
    "itemNumber": 19,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "أَمَرَ اللَّهُ الْمُؤْمِنِينَ بِالتَّوْبَةِ النَّصُوحِ، وَهِيَ الصَّادِقَةُ الْخَالِصَةُ الَّتِي يَقْلَعُ بِهَا الْعَبْدُ عَنِ الذَّنْبِ وَيَنْدَمُ وَيَعْزِمُ عَلَى عَدَمِ الْعَوْدَةِ، وَثَمَرَتُهَا تَكْفِيرُ السَّيِّئَاتِ وَدُخُولُ الْجَنَّاتِ وَالنُّورُ يَوْمَ الْقِيَامَةِ.",
    "sharhEs": "Allah ordena a los creyentes el arrepentimiento sincero, aquel con el que el siervo abandona el pecado, se arrepiente y resuelve no repetirlo. Su fruto: borrar las faltas, entrar a los jardines y recibir luz el Día del Juicio.",
    "sharhFr": "Allah ordonne aux croyants le repentir sincère, celui par lequel le serviteur abandonne le péché, s'en repent et résout de ne pas le répéter. Son fruit : effacer les fautes, entrer dans les jardins et recevoir une lumière le Jour du Jugement.",
    "sharhEn": "Allah commands the believers to sincere repentance, by which the servant abandons sin, regrets it and resolves not to repeat it. Its fruit: erasing faults, entering the gardens and receiving light on the Day of Judgement.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ تُوبُوٓاْ إِلَى ٱللَّهِ تَوۡبَةٗ نَّصُوحًا عَسَىٰ رَبُّكُمۡ أَن يُكَفِّرَ عَنكُمۡ سَيِّـَٔاتِكُمۡ وَيُدۡخِلَكُمۡ جَنَّٰتٖ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ يَوۡمَ لَا يُخۡزِي ٱللَّهُ ٱلنَّبِيَّ وَٱلَّذِينَ ءَامَنُواْ مَعَهُۥۖ نُورُهُمۡ يَسۡعَىٰ بَيۡنَ أَيۡدِيهِمۡ وَبِأَيۡمَٰنِهِمۡ يَقُولُونَ رَبَّنَآ أَتۡمِمۡ لَنَا نُورَنَا وَٱغۡفِرۡ لَنَآۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ﴾",
    "explanationEs": "¡Creyentes! Arrepiéntanse sinceramente ante Dios, puede que así su Señor borre sus faltas y los introduzca en jardines del Paraíso por donde corren ríos. Ese día Dios no avergonzará al Profeta ni a los que creyeron junto a él. Una luz se extenderá delante de ellos y a su derecha, y ellos dirán: “¡Señor nuestro! Auméntanos nuestra luz y perdónanos. Tú eres sobre toda cosa poderoso”. (66:8) — Traducción de Isa García",
    "explanationEn": "O you who believe, turn to Allah in sincere repentance. It may be that your Lord will absolve you of your bad deeds and admit you to gardens under which rivers flow, on the Day when Allah will not disgrace the Prophet and those who believed with him. Their light will stream ahead of them and on their right. They will say, “Our Lord, complete our light for us and forgive us, for You are Most Capable of all things.” (66:8) — Translation by Rowwad Translation Center",
    "explanationFr": "Vous qui croyez ! Revenez à Allah en vous repentant sincèrement afin que votre Seigneur efface vos péchés et vous accueille dans des jardins traversés de rivières, le Jour où Allah préservera de l’humiliation le Prophète et ceux qui auront cru avec lui qui verront leur lumière courir devant eux et sur leur droite. Ils diront : « Veuille, Seigneur, parfaire notre lumière et nous pardonner ! Tu as pouvoir sur toute chose ! » (66:8) — Traduction de Rashid Maash",
    "note": "سُورَةُ التَّحْرِيمِ (66:8)",
    "noteEs": "Sura At-Tahrim (66:8)",
    "noteFr": "Sourate At-Tahrim (66:8)",
    "noteEn": "Surah At-Tahrim (66:8)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/066008.mp3"
    ],
    "isAyah": true,
    "itemNumber": 20
   },
   {
    "sharhAr": "مَنْ تَابَ مِنْ ذُنُوبِهِ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا بَدَّلَ اللَّهُ سَيِّئَاتِهِ حَسَنَاتٍ، وَهَذَا مِنْ كَرَمِ اللَّهِ وَفَضْلِهِ، وَفِيهِ أَنَّ التَّوْبَةَ تَمْحُو أَعْظَمَ الذُّنُوبِ كَالشِّرْكِ وَالْقَتْلِ وَالزِّنَا.",
    "sharhEs": "A quien se arrepiente, cree y obra bien, Allah le cambia sus malas obras por buenas, por Su generosidad y favor. Muestra que el arrepentimiento borra incluso los mayores pecados, como la asociación, el homicidio y la fornicación.",
    "sharhFr": "À celui qui se repent, croit et fait de bonnes œuvres, Allah change ses mauvaises actions en bonnes, par Sa générosité et Sa faveur. Cela montre que le repentir efface même les plus grands péchés, comme l'association, l'homicide et la fornication.",
    "sharhEn": "To one who repents, believes and does good deeds, Allah changes his evil deeds into good ones, by His generosity and favour. It shows that repentance erases even the greatest sins, such as association, murder and fornication.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿إِلَّا مَن تَابَ وَءَامَنَ وَعَمِلَ عَمَلٗا صَٰلِحٗا فَأُوْلَٰٓئِكَ يُبَدِّلُ ٱللَّهُ سَيِّـَٔاتِهِمۡ حَسَنَٰتٖۗ وَكَانَ ٱللَّهُ غَفُورٗا رَّحِيمٗا﴾",
    "explanationEs": "salvo quienes se arrepientan, crean y hagan obras de bien. A estos Dios les perdonará sus pecados, y en su lugar les registrará buenas obras. Dios es Absolvedor, Misericordioso. (25:70) — Traducción de Isa García",
    "explanationEn": "except those who repent and believe, and do righteous deeds; for them Allah will change their evil deeds into good deeds, for Allah is All-Forgiving, Most Merciful. (25:70) — Translation by Rowwad Translation Center",
    "explanationFr": "A l’exception de ceux qui se repentent, retournent à la foi et accomplissent de bonnes œuvres, dont Allah remplacera les péchés par de bonnes actions. Allah est Très Clément et Très Miséricordieux. (25:70) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْفُرْقَانِ (25:70)",
    "noteEs": "Sura Al-Furqan (25:70)",
    "noteFr": "Sourate Al-Furqan (25:70)",
    "noteEn": "Surah Al-Furqan (25:70)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/025070.mp3"
    ],
    "isAyah": true,
    "itemNumber": 21
   },
   {
    "text": "إِنَّ اللَّهَ يَقْبَلُ تَوْبَةَ الْعَبْدِ مَا لَمْ يُغَرْغِرْ",
    "explanationEs": "Allah acepta el arrepentimiento del siervo mientras no llegue al estertor de la muerte.",
    "explanationFr": "Allah accepte le repentir du serviteur tant qu'il n'est pas arrivé au râle de la mort.",
    "explanationEn": "Allah accepts the servant's repentance as long as he has not reached the death rattle.",
    "note": "سنن الترمذي (3537) · حسن",
    "noteEs": "Sunan at-Tirmidhi 3537 · Hasan",
    "noteFr": "Sunan at-Tirmidhi 3537 · Hasan",
    "noteEn": "Sunan at-Tirmidhi 3537 · Hasan",
    "sharhAr": "بَابُ التَّوْبَةِ مَفْتُوحٌ لِلْعَبْدِ مَا دَامَ حَيًّا وَلَمْ تَبْلُغْ رُوحُهُ الْحُلْقُومَ، وَالْغَرْغَرَةُ هِيَ حَالُ خُرُوجِ الرُّوحِ عِنْدَ الْمَوْتِ. فَإِذَا بَلَغَتْهَا وَعَايَنَ الْمَوْتَ لَمْ تُقْبَلْ تَوْبَتُهُ، لِأَنَّهَا تَوْبَةُ اضْطِرَارٍ لَا اخْتِيَارٍ. وَفِي ذَلِكَ حَثٌّ عَلَى الْمُبَادَرَةِ وَعَدَمِ التَّسْوِيفِ، فَالْأَجَلُ مَجْهُولٌ.",
    "sharhEs": "La puerta del arrepentimiento está abierta mientras el siervo esté vivo y el alma no llegue a la garganta; el estertor (gharghara) es el estado en que sale el alma al morir. Cuando llega a ese punto y ve la muerte, su arrepentimiento ya no se acepta, pues es de apuro y no de elección. Anima a apresurarse y a no posponer, porque nadie conoce su hora.",
    "sharhFr": "La porte du repentir est ouverte tant que le serviteur est en vie et que l'âme n'est pas arrivée à la gorge ; le râle (ghargara) est l'état où l'âme sort à la mort. Lorsqu'elle arrive à ce point et qu'il voit la mort, son repentir n'est plus accepté, car il est de détresse et non de choix. Cela encourage à se hâter et à ne pas remettre, car nul ne connaît son heure.",
    "sharhEn": "The door of repentance is open as long as the servant is alive and the soul has not reached the throat; the death rattle (ghargara) is the state in which the soul departs at death. When it reaches that point and he sees death, his repentance is no longer accepted, for it is out of distress and not of choice. It encourages haste and not postponing, for no one knows his hour.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 22,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ الْمُؤْمِنِ مِنْ رَجُلٍ فِي أَرْضٍ دَوِّيَّةٍ مَهْلَكَةٍ مَعَهُ رَاحِلَتُهُ عَلَيْهَا طَعَامُهُ وَشَرَابُهُ فَنَامَ فَاسْتَيْقَظَ وَقَدْ ذَهَبَتْ فَطَلَبَهَا حَتَّى أَدْرَكَهُ الْعَطَشُ ثُمَّ قَالَ أَرْجِعُ إِلَى مَكَانِي الَّذِي كُنْتُ فِيهِ فَأَنَامُ حَتَّى أَمُوتَ. فَوَضَعَ رَأْسَهُ عَلَى سَاعِدِهِ لِيَمُوتَ فَاسْتَيْقَظَ وَعِنْدَهُ رَاحِلَتُهُ وَعَلَيْهَا زَادُهُ وَطَعَامُهُ وَشَرَابُهُ فَاللَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ الْعَبْدِ الْمُؤْمِنِ مِنْ هَذَا بِرَاحِلَتِهِ وَزَادِهِ",
    "explanationEs": "Allah se alegra más por el arrepentimiento de Su siervo creyente que la alegría de un hombre en una tierra desierta y mortal, con su montura cargada de comida y bebida: se duerme, despierta y la montura se ha ido; la busca hasta que le alcanza la sed y se dice: «Volveré a mi lugar y dormiré hasta morir». Apoya la cabeza en el brazo para morir, pero despierta y su montura está a su lado con su provisión, su comida y su bebida. Allah se alegra más del arrepentimiento del siervo creyente que este hombre por su montura y su provisión.",
    "explanationFr": "Allah se réjouit davantage du repentir de Son serviteur croyant que la joie d'un homme dans une terre désertique et mortelle, avec sa monture chargée de nourriture et de boisson : il s'endort, se réveille et la monture est partie ; il la cherche jusqu'à ce que la soif l'atteigne et il se dit : « Je retournerai à mon lieu et dormirai jusqu'à mourir ». Il pose la tête sur son bras pour mourir, mais se réveille et sa monture est à côté de lui avec ses provisions, sa nourriture et sa boisson. Allah se réjouit plus du repentir du serviteur croyant que cet homme pour sa monture et ses provisions.",
    "explanationEn": "Allah rejoices more at the repentance of His believing servant than a man in a barren, deadly land with his mount carrying his food and drink: he falls asleep, wakes up and the mount is gone; he searches for it until thirst overtakes him and says: “I will return to my place and sleep until I die.” He lays his head on his arm to die, but wakes up and his mount is beside him with his provision, his food and his drink. Allah rejoices more at the believing servant's repentance than this man over his mount and provision.",
    "note": "صحيح مسلم (2744) · صحيح",
    "noteEs": "Sahih Muslim 2744 · Sahih",
    "noteFr": "Sahih Muslim 2744 · Sahih",
    "noteEn": "Sahih Muslim 2744 · Sahih",
    "sharhAr": "يَضْرِبُ النَّبِيُّ ﷺ مَثَلًا لِفَرَحِ اللَّهِ بِتَوْبَةِ عَبْدِهِ: رَجُلٌ فِي صَحْرَاءَ مُهْلِكَةٍ مَعَهُ رَاحِلَتُهُ عَلَيْهَا طَعَامُهُ وَشَرَابُهُ فَضَاعَتْ مِنْهُ، فَيَئِسَ مِنَ الْحَيَاةِ ثُمَّ وَجَدَهَا، فَكَيْفَ يَكُونُ فَرَحُهُ؟ وَاللَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ مِنْ هَذَا الرَّجُلِ. وَفَرَحُ اللَّهِ صِفَةٌ تَلِيقُ بِجَلَالِهِ وَلَا تُشْبِهُ فَرَحَ الْمَخْلُوقِينَ، وَفِي الْحَدِيثِ بَيَانٌ لِسَعَةِ رَحْمَتِهِ وَدَعْوَةٌ لِلرُّجُوعِ إِلَيْهِ.",
    "sharhEs": "El Profeta ﷺ pone un ejemplo de la alegría de Allah por el arrepentimiento de Su siervo: un hombre en un desierto mortal pierde su montura, que lleva su comida y bebida, desespera de vivir y luego la encuentra; ¿cuál sería su alegría? Allah se alegra más aún. Esa alegría es un atributo digno de Su majestad, distinto del de las criaturas, y muestra la amplitud de Su misericordia y la invitación a volver a Él.",
    "sharhFr": "Le Prophète ﷺ donne un exemple de la joie d'Allah pour le repentir de Son serviteur : un homme dans un désert mortel perd sa monture, qui porte sa nourriture et sa boisson, désespère de vivre puis la retrouve ; quelle serait sa joie ? Allah se réjouit plus encore. Cette joie est un attribut digne de Sa majesté, différent de celui des créatures, et montre l'étendue de Sa miséricorde et l'invitation à revenir à Lui.",
    "sharhEn": "The Prophet ﷺ gives an example of Allah's joy at His servant's repentance: a man in a deadly desert loses his mount, which carries his food and drink, despairs of living and then finds it; what would his joy be? Allah rejoices even more. That joy is an attribute befitting His majesty, different from that of creatures, and shows the breadth of His mercy and the invitation to return to Him.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 23
   },
   {
    "text": "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    "explanationEs": "El señor de las súplicas de perdón consiste en decir: «Oh Allah, Tú eres mi Señor, no hay más dios que Tú; me creaste y yo soy Tu siervo, y mantengo Tu pacto y Tu promesa en la medida de mi capacidad. Me refugio en Ti del mal que he hecho. Reconozco ante Ti Tu bendición sobre mí y reconozco mi pecado; perdóname, pues nadie perdona los pecados sino Tú.»",
    "explanationFr": "Le maître des demandes de pardon consiste à dire : « Ô Allah, Tu es mon Seigneur, il n'y a de dieu que Toi ; Tu m'as créé et je suis Ton serviteur, et je tiens Ton pacte et Ta promesse autant que je le puis. Je me réfugie auprès de Toi contre le mal que j'ai commis. Je reconnais devant Toi Ton bienfait envers moi et je reconnais mon péché ; pardonne-moi, car nul ne pardonne les péchés sinon Toi. »",
    "explanationEn": "The master of supplications for forgiveness is to say: “O Allah, You are my Lord, there is no god but You; You created me and I am Your servant, and I keep Your covenant and Your promise as far as I am able. I seek refuge in You from the evil I have done. I acknowledge before You Your blessing upon me and I acknowledge my sin; forgive me, for no one forgives sins but You.”",
    "note": "صحيح البخاري (6306) · صحيح",
    "noteEs": "Sahih al-Bujari 6306 · Sahih",
    "noteFr": "Sahih al-Bukhari 6306 · Sahih",
    "noteEn": "Sahih al-Bukhari 6306 · Sahih",
    "sharhAr": "سَمَّاهُ النَّبِيُّ ﷺ «سَيِّدَ الِاسْتِغْفَارِ» لِأَنَّهُ جَمَعَ مَعَانِيَ عَظِيمَةً: الِاعْتِرَافَ بِرُبُوبِيَّةِ اللَّهِ وَتَوْحِيدِهِ، وَالْإِقْرَارَ بِالْعُبُودِيَّةِ وَالْعَهْدِ وَالْوَعْدِ، وَالِاسْتِعَاذَةَ مِنْ شَرِّ مَا اقْتَرَفَ الْعَبْدُ، وَالِاعْتِرَافَ بِنِعَمِ اللَّهِ وَبِالذَّنْبِ، ثُمَّ طَلَبَ الْمَغْفِرَةِ. وَمَنْ قَالَهُ فِي الصَّبَاحِ أَوِ الْمَسَاءِ مُوقِنًا بِهِ ثُمَّ مَاتَ فِي يَوْمِهِ أَوْ لَيْلَتِهِ دَخَلَ الْجَنَّةَ.",
    "sharhEs": "El Profeta ﷺ lo llamó «el señor de las súplicas de perdón» porque reúne grandes significados: reconocer la soberanía y unicidad de Allah, admitir la servidumbre, el pacto y la promesa, refugiarse del mal de lo que uno ha hecho, reconocer Sus bendiciones y el propio pecado, y pedir perdón. Quien lo dice por la mañana o por la tarde con certeza y muere ese día o esa noche entra al Paraíso.",
    "sharhFr": "Le Prophète ﷺ l'a appelé « le maître des demandes de pardon » parce qu'il réunit de grands sens : reconnaître la souveraineté et l'unicité d'Allah, admettre la servitude, le pacte et la promesse, se réfugier contre le mal de ce que l'on a fait, reconnaître Ses bienfaits et son propre péché, et demander pardon. Celui qui le dit le matin ou le soir avec certitude et meurt ce jour-là ou cette nuit-là entre au Paradis.",
    "sharhEn": "The Prophet ﷺ called it “the master of supplications for forgiveness” because it gathers great meanings: acknowledging Allah's sovereignty and oneness, admitting servitude, the covenant and the promise, seeking refuge from the evil of what one has done, acknowledging His blessings and one's own sin, and asking forgiveness. Whoever says it in the morning or evening with certainty and dies that day or night enters Paradise.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 24
   },
   {
    "text": "ذَكَرَ النَّوَوِيُّ أَنَّ لِلتَّوْبَةِ شُرُوطًا: الْإِقْلَاعَ عَنِ الْمَعْصِيَةِ، وَالنَّدَمَ عَلَى فِعْلِهَا، وَالْعَزْمَ أَلَّا يَعُودَ إِلَيْهَا، وَإِنْ كَانَتْ تَتَعَلَّقُ بِحَقِّ آدَمِيٍّ فَرَدُّ الْحَقِّ إِلَى صَاحِبِهِ أَوِ اسْتِحْلَالُهُ.",
    "explanationEs": "An-Nawawi menciona las condiciones del arrepentimiento: abandonar el pecado, arrepentirse de haberlo cometido, resolver no volver a él y, si implica el derecho de una persona, devolvérselo o pedirle que te perdone.",
    "explanationFr": "An-Nawawi mentionne les conditions du repentir : abandonner le péché, regretter de l'avoir commis, résoudre de ne pas y revenir et, s'il implique le droit d'une personne, le lui rendre ou lui demander de te pardonner.",
    "explanationEn": "An-Nawawi mentions the conditions of repentance: abandoning the sin, regretting having committed it, resolving not to return to it and, if it involves a person's right, returning it to them or asking them to forgive you.",
    "note": "رِيَاضُ الصَّالِحِينَ (بِالْمَعْنَى)",
    "noteEs": "Riyad as-Salihin (sentido)",
    "noteFr": "Riyad as-Salihin (sens)",
    "noteEn": "Riyad as-Salihin (meaning)",
    "itemNumber": 25,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "لَا تُؤَخِّرِ التَّوْبَةَ؛ فَالْبَابُ مَفْتُوحٌ، وَلَا يَأْسَ مَعَ رَحْمَةِ اللَّهِ، وَلَا أَمَانَ مَعَ الْغَفْلَةِ عَنِ الْمَوْتِ.",
    "explanationEs": "No pospongas el arrepentimiento: la puerta está abierta, no hay desesperación con la misericordia de Allah ni seguridad si olvidas la muerte.",
    "explanationFr": "Ne remets pas le repentir : la porte est ouverte, il n'y a pas de désespoir de la miséricorde d'Allah ni de sécurité si tu oublies la mort.",
    "explanationEn": "Do not postpone repentance: the door is open, there is no despair of Allah's mercy nor security if you forget death.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 26
   },
   {
    "text": "اكْتُبْ ذَنْبًا تُرِيدُ تَرْكَهُ، وَاسْتَغْفِرِ اللَّهَ مِنْهُ مِائَةَ مَرَّةٍ، وَاعْزِمْ عَلَى عَدَمِ الْعَوْدَةِ.",
    "explanationEs": "Anota un pecado que quieras dejar, pide perdón a Allah cien veces por él y resuelve no volver a él.",
    "explanationFr": "Note un péché que tu veux laisser, demande pardon à Allah cent fois pour lui et résous de ne pas y revenir.",
    "explanationEn": "Write down a sin you want to leave, ask Allah's forgiveness a hundred times for it and resolve not to return to it.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 27,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_tawakkul",
  "titleAr": "التَّوَكُّلُ عَلَى اللَّهِ",
  "titleEs": "Confianza en Allah",
  "titleFr": "Confiance en Allah",
  "titleEn": "Trust in Allah",
  "stage": "tawakkul",
  "descAr": "صدق الاعتماد على الله مع الأخذ بالأسباب",
  "descEs": "Apoyar el corazón en Allah con sinceridad, tomando a la vez los medios",
  "descFr": "Appuyer le cœur sur Allah avec sincérité, tout en prenant les moyens",
  "descEn": "Leaning the heart on Allah with sincerity, while also taking the means",
  "duas": [
   [
    "munajat",
    "confianza"
   ],
   [
    "azkar",
    "sabah"
   ],
   [
    "azkar",
    "ind_faza"
   ]
  ],
  "items": [
   {
    "sharhAr": "مَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا مِنْ كُلِّ ضِيقٍ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ، وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ كَافِيهِ، وَاللَّهُ بَالِغٌ أَمْرَهُ لَا يَمْنَعُهُ شَيْءٌ، وَقَدْ جَعَلَ لِكُلِّ شَيْءٍ قَدْرًا وَوَقْتًا.",
    "sharhEs": "A quien teme a Allah, Él le abre una salida de toda estrechez y lo sustenta de donde no espera; quien confía en Allah, Él le basta. Allah cumple Su designio sin que nada se lo impida y ha puesto a cada cosa su medida y su tiempo.",
    "sharhFr": "À celui qui craint Allah, Il ouvre une issue à toute détresse et lui pourvoit d'où il ne s'attend pas ; celui qui se confie à Allah, Il lui suffit. Allah accomplit Son dessein sans que rien ne L'en empêche et a placé pour chaque chose sa mesure et son terme.",
    "sharhEn": "For whoever fears Allah, He opens a way out of every hardship and provides for him from where he does not expect; whoever relies on Allah, He is sufficient for him. Allah accomplishes His purpose without anything preventing Him and has set for each thing its measure and term.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَيَرۡزُقۡهُ مِنۡ حَيۡثُ لَا يَحۡتَسِبُۚ وَمَن يَتَوَكَّلۡ عَلَى ٱللَّهِ فَهُوَ حَسۡبُهُۥٓۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمۡرِهِۦۚ قَدۡ جَعَلَ ٱللَّهُ لِكُلِّ شَيۡءٖ قَدۡرٗا﴾",
    "explanationEs": "y le dará sustento de donde no lo esperaba. Quien deposite su confianza en Dios, sepa que Él le será suficiente. Dios hará que el designio se cumpla, y ha establecido para cada cosa un término y una medida. (65:3) — Traducción de Isa García",
    "explanationEn": "and He will provide for him from where he does not expect. Whoever puts his trust in Allah, He is sufficient for him. Indeed, Allah will surely accomplish His purpose, for Allah has set a destiny for everything. (65:3) — Translation by Rowwad Translation Center",
    "explanationFr": "et pourvoira, de la manière la plus inattendue, à ses besoins. Allah sera toujours d’un soutien suffisant à celui qui s’en remet à Lui. Allah, qui a assigné une mesure et un terme à toute chose, exécute toujours Ses décrets. (65:3) — Traduction de Rashid Maash",
    "note": "سُورَةُ الطَّلَاقِ (65:3)",
    "noteEs": "Sura At-Talaq (65:3)",
    "noteFr": "Sourate At-Talaq (65:3)",
    "noteEn": "Surah At-Talaq (65:3)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/065003.mp3"
    ],
    "isAyah": true,
    "itemNumber": 28,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "الْمُؤْمِنُونَ لَمَّا خُوِّفُوا بِجَمْعِ الْأَعْدَاءِ لَمْ يَزِدْهُمْ ذَلِكَ إِلَّا إِيمَانًا وَثَبَاتًا، وَقَالُوا: حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ؛ فَرَجَعُوا بِنِعْمَةٍ وَفَضْلٍ مِنَ اللَّهِ لَمْ يَمَسَّهُمْ سُوءٌ، وَاتَّبَعُوا رِضْوَانَهُ.",
    "sharhEs": "Cuando se intimidó a los creyentes con la reunión de los enemigos, esto solo les aumentó la fe y la firmeza; dijeron «Nos basta Allah y qué excelente Garante» y regresaron con bendición y favor de Allah sin que les alcanzara mal alguno, siguiendo Su complacencia.",
    "sharhFr": "Quand on a voulu intimider les croyants par le rassemblement des ennemis, cela n'a fait qu'augmenter leur foi et leur fermeté ; ils ont dit « Allah nous suffit, quel excellent Garant » et sont revenus avec bienfait et faveur d'Allah sans qu'aucun mal ne les touche, suivant Son agrément.",
    "sharhEn": "When the believers were intimidated by the gathering of the enemies, this only increased their faith and steadfastness; they said “Allah is sufficient for us, and He is the best Disposer of affairs” and returned with blessing and favour from Allah, with no harm touching them, following His pleasure.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ﴾",
    "explanationEs": "A ellos les fue dicho: “Los enemigos se han agrupado contra ustedes, no podrán con ellos”. Pero esto solo les aumentó la fe y dijeron: “Dios es suficiente para nosotros, porque Él es el mejor protector”, (3:173) — Traducción de Isa García",
    "explanationEn": "those to whom people said, “Indeed, the people have gathered against you, so fear them.” But it only increased them in faith, and they said, “Allah is Sufficient for us, and He is the best Protector.” (3:173) — Translation by Rowwad Translation Center",
    "explanationFr": "Ceux qui, lorsqu’il leur fut dit : « Prenez garde ! Vos ennemis ont rassemblé leurs forces contre vous », n’en furent que plus raffermis dans leur foi, affirmant : « Allah, notre plus sûr appui, nous suffit. » (3:173) — Traduction de Rashid Maash",
    "note": "سُورَةُ آلِ عِمْرَانَ (3:173)",
    "noteEs": "Sura Aal Imran (3:173)",
    "noteFr": "Sourate Al 'Imran (3:173)",
    "noteEn": "Surah Aal 'Imran (3:173)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/003173.mp3"
    ],
    "isAyah": true,
    "itemNumber": 29
   },
   {
    "sharhAr": "قَالَ الرُّسُلُ لِأَقْوَامِهِمْ: وَمَا لَنَا أَلَّا نَتَوَكَّلَ عَلَى اللَّهِ وَقَدْ هَدَانَا سُبُلَنَا؟ فَنِعْمَةُ الْهِدَايَةِ تُوجِبُ التَّوَكُّلَ، وَالصَّبْرُ عَلَى أَذَى الْأَعْدَاءِ مِنْ لَوَازِمِهِ، وَالْمُتَوَكِّلُونَ هُمُ الَّذِينَ يَعْتَمِدُونَ عَلَى اللَّهِ وَحْدَهُ.",
    "sharhEs": "Los mensajeros dijeron a sus pueblos: «¿Cómo no hemos de confiar en Allah si Él nos ha guiado a nuestros caminos?». La bendición de la guía obliga a confiar en Allah; la paciencia ante el daño de los enemigos acompaña a la confianza, y quienes confían se apoyan solo en Allah.",
    "sharhFr": "Les messagers dirent à leurs peuples : « Comment ne nous confierions-nous pas à Allah alors qu'Il nous a guidés vers nos voies ? ». Le bienfait de la guidée oblige à se confier à Allah ; la patience face au mal des ennemis accompagne la confiance, et ceux qui se confient ne s'appuient que sur Allah.",
    "sharhEn": "The messengers said to their peoples: “How could we not rely on Allah when He has guided us to our ways?” The blessing of guidance obliges reliance on Allah; patience in the face of the enemies' harm accompanies trust, and those who rely depend on Allah alone.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَمَا لَنَآ أَلَّا نَتَوَكَّلَ عَلَى ٱللَّهِ وَقَدۡ هَدَىٰنَا سُبُلَنَاۚ وَلَنَصۡبِرَنَّ عَلَىٰ مَآ ءَاذَيۡتُمُونَاۚ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُتَوَكِّلُونَ﴾",
    "explanationEs": "Nosotros nos encomendamos a Dios, pues Él nos ha guiado por Su camino, y seremos pacientes ante sus hostilidades. A Dios se encomiendan quienes en Él confían”. (14:12) — Traducción de Isa García",
    "explanationEn": "Why should we not put our trust in Allah, and it is He Who has guided us to our ways? We will surely be patient against whatever harm you cause us. And in Allah let the faithful put their trust.” (14:12) — Translation by Rowwad Translation Center",
    "explanationFr": "Qu’aurions-nous à ne pas nous en remettre à Allah alors qu’Il nous a montré le droit chemin ? Nous supporterons patiemment vos persécutions. C’est à Allah que doivent s’en remettre ceux qui cherchent un appui sûr. » (14:12) — Traduction de Rashid Maash",
    "note": "سُورَةُ إِبْرَاهِيمَ (14:12)",
    "noteEs": "Sura Ibrahim (14:12)",
    "noteFr": "Sourate Ibrahim (14:12)",
    "noteEn": "Surah Ibrahim (14:12)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/014012.mp3"
    ],
    "isAyah": true,
    "itemNumber": 30
   },
   {
    "text": "لَوْ أَنَّكُمْ كُنْتُمْ تَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرُزِقْتُمْ كَمَا تُرْزَقُ الطَّيْرُ تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا",
    "explanationEs": "Si confiaran en Allah como se debe confiar en Él, los sustentaría como sustenta a las aves: salen por la mañana con el buche vacío y regresan por la tarde repletas.",
    "explanationFr": "Si vous vous confiiez à Allah comme il se doit, Il vous pourvoirait comme Il pourvoit les oiseaux : ils sortent le matin le ventre vide et reviennent le soir rassasiés.",
    "explanationEn": "If you relied on Allah as He should be relied upon, He would provide for you as He provides for the birds: they go out in the morning empty and return in the evening full.",
    "note": "سنن الترمذي (2344) · صحيح (الألباني)",
    "noteEs": "At-Tirmidhi 2344 · Sahih",
    "noteFr": "At-Tirmidhi 2344 · Sahih",
    "noteEn": "At-Tirmidhi 2344 · Sahih",
    "sharhAr": "يُبَيِّنُ الْحَدِيثُ أَنَّ التَّوَكُّلَ الصَّادِقَ لَا يَعْنِي تَرْكَ الْعَمَلِ، فَالطَّيْرُ تَخْرُجُ صَبَاحًا جَائِعَةً وَتَعُودُ مَسَاءً شَبْعَانَةً، فَهِيَ تَسْعَى وَتَطْلُبُ وَقَلْبُهَا مُتَوَكِّلٌ عَلَى رَبِّهَا. فَمَنْ تَوَكَّلَ عَلَى اللَّهِ حَقَّ التَّوَكُّلِ، بِأَنْ أَخَذَ بِالْأَسْبَابِ وَاعْتَمَدَ بِقَلْبِهِ عَلَى خَالِقِهَا، رَزَقَهُ اللَّهُ مِنْ حَيْثُ لَا يَحْتَسِبُ.",
    "sharhEs": "El hadiz aclara que la verdadera confianza en Allah no es dejar de obrar: las aves salen por la mañana hambrientas y regresan por la tarde satisfechas; se esfuerzan y buscan, con el corazón confiado en su Señor. Quien confía en Allah como se debe, tomando los medios y apoyando el corazón en su Creador, recibe sustento de donde no lo espera.",
    "sharhFr": "Le hadith précise que la vraie confiance en Allah n'est pas de cesser d'agir : les oiseaux sortent le matin affamés et reviennent le soir rassasiés ; ils s'efforcent et cherchent, le cœur confiant en leur Seigneur. Celui qui se confie à Allah comme il se doit, en prenant les moyens et en appuyant son cœur sur son Créateur, reçoit sa subsistance d'où il ne s'y attend pas.",
    "sharhEn": "The hadith makes clear that true reliance on Allah is not to cease acting: the birds go out hungry in the morning and return full in the evening; they strive and seek, with a heart trusting in their Lord. Whoever relies on Allah as he should, taking the means and resting his heart on his Creator, receives provision from where he does not expect.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 31,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "قَالَ ابْنُ عَبَّاسٍ: حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ قَالَهَا إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ حِينَ أُلْقِيَ فِي النَّارِ، وَقَالَهَا مُحَمَّدٌ ﷺ حِينَ قَالُوا إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ",
    "explanationEs": "Dijo Ibn Abbas: «“Nos basta Allah, ¡qué excelente Garante!” lo dijo Ibrahim (la paz sea con él) cuando fue arrojado al fuego, y lo dijo Muhammad ﷺ cuando le dijeron: “La gente se ha reunido contra ustedes…”».",
    "explanationFr": "Ibn 'Abbas a dit : « “Allah nous suffit, quel excellent Garant !” fut dit par Ibrahim (paix sur lui) lorsqu'il fut jeté au feu, et fut dit par Muhammad ﷺ lorsqu'on lui dit : “Les gens se sont rassemblés contre vous…” ».",
    "explanationEn": "Ibn 'Abbas said: “‘Allah is sufficient for us, and He is the best Disposer of affairs!’ was said by Ibrahim (peace be upon him) when he was thrown into the fire, and by Muhammad ﷺ when they said to him: ‘The people have gathered against you…’”",
    "note": "صحيح البخاري (4563) · صحيح",
    "noteEs": "Sahih al-Bujari 4563 · Sahih",
    "noteFr": "Sahih al-Bukhari 4563 · Sahih",
    "noteEn": "Sahih al-Bukhari 4563 · Sahih",
    "sharhAr": "قَوْلُ «حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» كَلِمَةٌ عَظِيمَةٌ فِي التَّوَكُّلِ، قَالَهَا إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ حِينَ أُلْقِيَ فِي النَّارِ فَجَعَلَهَا اللَّهُ بَرْدًا وَسَلَامًا، وَقَالَهَا النَّبِيُّ ﷺ حِينَ قِيلَ لَهُ وَلِأَصْحَابِهِ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ فَاخْشَوْهُمْ، فَزَادَهُمْ ذَلِكَ إِيمَانًا وَنَجَّاهُمُ اللَّهُ. فَهِيَ سِلَاحُ الْمُؤْمِنِ عِنْدَ الشَّدَائِدِ وَالتَّخْوِيفِ.",
    "sharhEs": "La frase «Nos basta Allah, ¡qué excelente Garante!» es una gran expresión de confianza: la dijo Ibrahim al ser arrojado al fuego, que Allah volvió frescura y paz, y la dijo el Profeta ﷺ cuando advirtieron a él y a sus compañeros de que la gente se había reunido contra ellos; les aumentó la fe y Allah los salvó. Es el arma del creyente ante las dificultades y las amenazas.",
    "sharhFr": "La phrase « Allah nous suffit, quel excellent Garant ! » est une grande expression de confiance : Ibrahim la dit lorsqu'il fut jeté au feu, qu'Allah rendit fraîcheur et paix, et le Prophète ﷺ la dit lorsqu'on l'avertit, lui et ses compagnons, que les gens s'étaient rassemblés contre eux ; cela augmenta leur foi et Allah les sauva. C'est l'arme du croyant face aux difficultés et aux menaces.",
    "sharhEn": "The phrase “Allah is sufficient for us, and He is the best Disposer of affairs!” is a great expression of reliance: Ibrahim said it when he was thrown into the fire, which Allah made coolness and peace, and the Prophet ﷺ said it when he and his companions were warned that the people had gathered against them; it increased their faith and Allah saved them. It is the believer's weapon in the face of difficulties and threats.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 32
   },
   {
    "text": "هُمُ الَّذِينَ لَا يَسْتَرْقُونَ، وَلَا يَتَطَيَّرُونَ، وَلَا يَكْتَوُونَ وَعَلَى رَبِّهِمْ يَتَوَكَّلُونَ",
    "explanationEs": "[Son] aquellos que no piden ruqya, no se guían por presagios de aves, no se cauterizan y se encomiendan a su Señor.",
    "explanationFr": "[Ce sont] ceux qui ne demandent pas la ruqya, ne se fient pas aux présages des oiseaux, ne se cautérisent pas et se confient à leur Seigneur.",
    "explanationEn": "[They are] those who do not ask for ruqya, do not rely on omens from birds, do not cauterise and put their trust in their Lord.",
    "note": "صحيح البخاري (5705) · صحيح",
    "noteEs": "Sahih al-Bujari 5705 · Sahih",
    "noteFr": "Sahih al-Bukhari 5705 · Sahih",
    "noteEn": "Sahih al-Bukhari 5705 · Sahih",
    "sharhAr": "وَصَفَ النَّبِيُّ ﷺ السَّبْعِينَ أَلْفًا الَّذِينَ يَدْخُلُونَ الْجَنَّةَ بِغَيْرِ حِسَابٍ بِأَنَّهُمْ لَا يَسْتَرْقُونَ، أَيْ لَا يَطْلُبُونَ الرُّقْيَةَ مِنْ غَيْرِهِمْ، وَلَا يَتَطَيَّرُونَ، وَلَا يَكْتَوُونَ، وَعَلَى رَبِّهِمْ يَتَوَكَّلُونَ. وَمَعْنَى ذَلِكَ كَمَالُ تَعَلُّقِ قُلُوبِهِمْ بِاللَّهِ وَعَدَمُ الِالْتِفَاتِ إِلَى الْأَسْبَابِ، وَلَيْسَ فِي الْحَدِيثِ تَحْرِيمُ الْعِلَاجِ أَوِ الرُّقْيَةِ، فَقَدْ تَدَاوَى النَّبِيُّ ﷺ وَرَقَى غَيْرَهُ.",
    "sharhEs": "El Profeta ﷺ describió a los setenta mil que entran al Paraíso sin cuentas: no piden ruqya a otros, no se guían por presagios, no se cauterizan y confían en su Señor. Indica la plenitud de la dependencia del corazón en Allah, sin apego a los medios; el hadiz no prohíbe el tratamiento ni la ruqya, pues el Profeta ﷺ se curó y recitó ruqya a otros.",
    "sharhFr": "Le Prophète ﷺ a décrit les soixante-dix mille qui entrent au Paradis sans compte : ils ne demandent pas la ruqya aux autres, ne se fient pas aux présages, ne se cautérisent pas et se confient à leur Seigneur. Cela indique la plénitude de la dépendance du cœur envers Allah, sans attachement aux moyens ; le hadith n'interdit pas le traitement ni la ruqya, car le Prophète ﷺ s'est soigné et a récité la ruqya à d'autres.",
    "sharhEn": "The Prophet ﷺ described the seventy thousand who enter Paradise without reckoning: they do not ask others for ruqya, do not rely on omens, do not cauterise and put their trust in their Lord. It indicates the fullness of the heart's dependence on Allah, without attachment to the means; the hadith does not forbid treatment or ruqya, for the Prophet ﷺ sought treatment and recited ruqya for others.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 33
   },
   {
    "text": "قَالَ ﷺ لِلرَّجُلِ الَّذِي سَأَلَهُ عَنْ نَاقَتِهِ: «اعْقِلْهَا وَتَوَكَّلْ»؛ فَالتَّوَكُّلُ لَا يُنَافِي الْأَخْذَ بِالْأَسْبَابِ.",
    "explanationEs": "El Profeta ﷺ dijo al hombre que le preguntó por su camella: «Átala y confía en Allah». La confianza en Allah no se opone a tomar los medios.",
    "explanationFr": "Le Prophète ﷺ dit à l'homme qui l'interrogeait sur sa chamelle : « Attache-la et confie-toi à Allah ». La confiance en Allah ne s'oppose pas à la prise des moyens.",
    "explanationEn": "The Prophet ﷺ said to the man who asked him about his camel: “Tie it and rely on Allah.” Reliance on Allah does not oppose taking the means.",
    "note": "التِّرْمِذِيُّ ٢٥١٧ · حسن",
    "noteEs": "At-Tirmidhi 2517 · Hasan",
    "noteFr": "At-Tirmidhi 2517 · Hasan",
    "noteEn": "At-Tirmidhi 2517 · Hasan",
    "itemNumber": 34,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اخْتَرْ أَمْرًا يَشْغَلُكَ، وَاعْمَلْ مَا تَسْتَطِيعُ فِيهِ ثُمَّ قُلْ: «حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» وَسَلِّمْهُ لِلَّهِ.",
    "explanationEs": "Elige un asunto que te ocupe, haz lo que puedas y luego di «Hasbunā Allāh wa niʿma-l-wakīl» y entrégaselo a Allah.",
    "explanationFr": "Choisis une affaire qui t'occupe, fais ce que tu peux, puis dis « Hasbuna Allah wa ni'ma-l-wakil » et remets-la à Allah.",
    "explanationEn": "Choose a matter that occupies you, do what you can, then say “Hasbuna Allah wa ni'ma-l-wakil” and entrust it to Allah.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 35,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_ikhlas",
  "titleAr": "الْإِخْلَاصُ",
  "titleEs": "Sinceridad",
  "titleFr": "Sincérité",
  "titleEn": "Sincerity",
  "stage": "ikhlas",
  "descAr": "تصفية العمل من كل شائبة، قصدًا لوجه الله وحده",
  "descEs": "Purificar la obra de toda mezcla, buscando solo el rostro de Allah",
  "descFr": "Purifier l'œuvre de tout mélange, en ne cherchant que la Face d'Allah",
  "descEn": "Purifying the deed of any mixture, seeking only the Face of Allah",
  "duas": [
   [
    "munajat",
    "guia"
   ],
   [
    "adya",
    "adya_quraniya"
   ],
   [
    "azkar",
    "sabah"
   ]
  ],
  "items": [
   {
    "sharhAr": "الْأَمْرُ الَّذِي أُمِرَ بِهِ النَّاسُ فِي كُلِّ الشَّرَائِعِ هُوَ عِبَادَةُ اللَّهِ وَحْدَهُ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ، مَعَ إِقَامَةِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ، وَهَذَا هُوَ الدِّينُ الْقَيِّمُ الْمُسْتَقِيمُ.",
    "sharhEs": "Lo que se ordenó a la gente en todas las leyes divinas es adorar solo a Allah con sinceridad, como monoteístas, y establecer la oración y pagar el zakat: esa es la religión recta.",
    "sharhFr": "Ce qui a été ordonné aux gens dans toutes les lois divines, c'est d'adorer Allah seul avec sincérité, en monothéistes, d'accomplir la prière et de verser la zakat : telle est la religion droite.",
    "sharhEn": "What people were commanded in all divine laws is to worship Allah alone with sincerity, as monotheists, and to establish prayer and pay zakat: that is the upright religion.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَمَآ أُمِرُوٓاْ إِلَّا لِيَعۡبُدُواْ ٱللَّهَ مُخۡلِصِينَ لَهُ ٱلدِّينَ حُنَفَآءَ وَيُقِيمُواْ ٱلصَّلَوٰةَ وَيُؤۡتُواْ ٱلزَّكَوٰةَۚ وَذَٰلِكَ دِينُ ٱلۡقَيِّمَةِ﴾",
    "explanationEs": "En la que únicamente se les ordenaba que fueran monoteístas adorando solo a Dios con sinceridad, que realizaran la oración y pagaran el zakat, pues esa es la verdadera religión. (98:5) — Traducción de Isa García",
    "explanationEn": "although they were commanded only to worship Allah with sincere devotion to Him, being inclined to the true faith, and to establish prayer and give zakah; that is the true religion. (98:5) — Translation by Rowwad Translation Center",
    "explanationFr": "un livre leur ordonnant simplement d’adorer Allah en Lui vouant un culte exclusif et sincère, d’accomplir la prière et de faire la charité, professant ainsi la religion de vérité. (98:5) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَيِّنَةِ (98:5)",
    "noteEs": "Sura Al-Bayyina (98:5)",
    "noteFr": "Sourate Al-Bayyina (98:5)",
    "noteEn": "Surah Al-Bayyina (98:5)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/098005.mp3"
    ],
    "isAyah": true,
    "itemNumber": 36,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "أُمِرَ النَّبِيُّ ﷺ أَنْ يُعْلِنَ أَنَّ صَلَاتَهُ وَنُسُكَهُ وَحَيَاتَهُ وَمَمَاتَهُ كُلَّهَا لِلَّهِ رَبِّ الْعَالَمِينَ لَا شَرِيكَ لَهُ؛ فَالْإِخْلَاصُ لَا يَقْتَصِرُ عَلَى الْعِبَادَاتِ الْمَحْضَةِ بَلْ يَشْمَلُ الْحَيَاةَ كُلَّهَا حَتَّى الْمَمَاتَ.",
    "sharhEs": "Se ordenó al Profeta ﷺ declarar que su oración, su ofrenda, su vida y su muerte pertenecen a Allah, Señor de los mundos, sin asociados. La sinceridad no se limita a los actos de culto, sino que abarca toda la vida hasta la muerte.",
    "sharhFr": "Il fut ordonné au Prophète ﷺ de déclarer que sa prière, son sacrifice, sa vie et sa mort appartiennent à Allah, Seigneur des mondes, sans associé. La sincérité ne se limite pas aux actes de culte, mais embrasse toute la vie jusqu'à la mort.",
    "sharhEn": "The Prophet ﷺ was commanded to declare that his prayer, his sacrifice, his life and his death belong to Allah, Lord of the worlds, without partner. Sincerity is not limited to acts of worship, but embraces the whole of life until death.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿قُلۡ إِنَّ صَلَاتِي وَنُسُكِي وَمَحۡيَايَ وَمَمَاتِي لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ لَا شَرِيكَ لَهُۥۖ وَبِذَٰلِكَ أُمِرۡتُ وَأَنَا۠ أَوَّلُ ٱلۡمُسۡلِمِينَ﴾",
    "explanationEs": "Diles: “Mi oración, mi ofrenda, mi vida y mi muerte pertenecen a Dios, Señor del universo, Quien no tiene iguales. Esto es lo que se me ha ordenado creer, y soy el primero en someterse a Dios”. (6:162-163) — Traducción de Isa García",
    "explanationEn": "Say, “Indeed, my prayer, my sacrifice, my living and my dying are all for Allah, Lord of the worlds. He has no partner. This is what I have been commanded, and I am the first to submit to Allah.” (6:162-163) — Translation by Rowwad Translation Center",
    "explanationFr": "Dis : « Mes prières, mes actes de dévotion, ma vie tout entière et ma mort, sont voués à Allah, Seigneur de la Création auquel je rends, comme cela m’a été ordonné, un culte exclusif et sincère et auquel je suis le premier à faire acte de soumission. » (6:162-163) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَنْعَامِ (6:162-163)",
    "noteEs": "Sura Al-Anam (6:162-163)",
    "noteFr": "Sourate Al-An'am (6:162-163)",
    "noteEn": "Surah Al-An'am (6:162-163)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/006162.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/006163.mp3"
    ],
    "isAyah": true,
    "itemNumber": 37
   },
   {
    "sharhAr": "أَنْزَلَ اللَّهُ الْقُرْآنَ بِالْحَقِّ وَأَمَرَ نَبِيَّهُ بِعِبَادَتِهِ مُخْلِصًا لَهُ الدِّينَ، وَبَيَّنَ أَنَّ الدِّينَ الْخَالِصَ حَقٌّ لِلَّهِ وَحْدَهُ، وَأَنَّ مَنِ اتَّخَذَ مِنْ دُونِهِ شُفَعَاءَ يَدَّعِي أَنَّهُمْ يُقَرِّبُونَهُ إِلَى اللَّهِ فَقَدْ ضَلَّ وَافْتَرَى.",
    "sharhEs": "Allah reveló el Corán con la verdad y ordenó a Su Profeta adorarLo con sinceridad; la religión pura es solo de Allah, y quien toma a otros como intercesores diciendo que lo acercan a Allah se extravía e inventa.",
    "sharhFr": "Allah a révélé le Coran avec la vérité et a ordonné à Son Prophète de L'adorer avec sincérité ; la religion pure est à Allah seul, et celui qui prend d'autres intercesseurs en disant qu'ils le rapprochent d'Allah s'égare et invente.",
    "sharhEn": "Allah revealed the Quran with the truth and commanded His Prophet to worship Him with sincerity; pure religion belongs to Allah alone, and whoever takes others as intercessors saying that they bring him closer to Allah goes astray and invents.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿إِنَّآ أَنزَلۡنَآ إِلَيۡكَ ٱلۡكِتَٰبَ بِٱلۡحَقِّ فَٱعۡبُدِ ٱللَّهَ مُخۡلِصٗا لَّهُ ٱلدِّينَ أَلَا لِلَّهِ ٱلدِّينُ ٱلۡخَالِصُۚ وَٱلَّذِينَ ٱتَّخَذُواْ مِن دُونِهِۦٓ أَوۡلِيَآءَ مَا نَعۡبُدُهُمۡ إِلَّا لِيُقَرِّبُونَآ إِلَى ٱللَّهِ زُلۡفَىٰٓ إِنَّ ٱللَّهَ يَحۡكُمُ بَيۡنَهُمۡ فِي مَا هُمۡ فِيهِ يَخۡتَلِفُونَۗ إِنَّ ٱللَّهَ لَا يَهۡدِي مَنۡ هُوَ كَٰذِبٞ كَفَّارٞ﴾",
    "explanationEs": "Te he revelado el Libro [¡Oh, Mujámmad!] con la Verdad; adora solo a Dios rindiéndole culto sincero. La devoción y el culto sincero se deben únicamente a Dios. Aquellos que toman a otros como protectores [y objeto de adoración] fuera de Él, dicen: “Solo los adoramos para que nos acerquen a Dios [e intercedan por nosotros]”. Dios juzgará entre ellos [y los creyentes] acerca de lo que discrepan. Dios no guía a quien es mentiroso y niega la verdad. (39:2-3) — Traducción de Isa García",
    "explanationEn": "Indeed, We have sent down to you [O Prophet] the Book with the truth, so worship Allah with sincere devotion to Him. Indeed, sincere devotion is due to Allah alone. As for those who take others as guardians besides Him, [saying], “We only worship them so that they may bring us closer to Allah.” Allah will judge between them concerning that over which they differ. Allah does not guide anyone who is a liar and a persistent disbeliever. (39:2-3) — Translation by Rowwad Translation Center",
    "explanationFr": "Nous t’avons révélé le Livre de vérité. Adore donc Allah en Lui vouant un culte sans partage. Allah seul, en effet, est digne d’être adoré. Quant à ceux qui prennent des maîtres en dehors de Lui, prétendant qu’ils ne vénèrent ces fausses divinités que pour se rapprocher du Seigneur par leur intermédiaire, qu’ils sachent qu’Allah tranchera leurs différends. Allah ne saurait guider les mécréants qui mentent obstinément. (39:2-3) — Traduction de Rashid Maash",
    "note": "سُورَةُ الزُّمَرِ (39:2-3)",
    "noteEs": "Sura Az-Zumar (39:2-3)",
    "noteFr": "Sourate Az-Zumar (39:2-3)",
    "noteEn": "Surah Az-Zumar (39:2-3)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/039002.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/039003.mp3"
    ],
    "isAyah": true,
    "itemNumber": 38
   },
   {
    "text": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
    "explanationEs": "Las obras valen por las intenciones, y cada persona obtendrá lo que se propuso. Quien emigró hacia Allah y Su Mensajero, su emigración es hacia Allah y Su Mensajero; y quien emigró por un beneficio mundano o por casarse con una mujer, su emigración es hacia aquello por lo que emigró.",
    "explanationFr": "Les actes ne valent que par les intentions, et chacun n'obtiendra que ce qu'il s'est proposé. Celui dont l'émigration est vers Allah et Son Messager, son émigration est vers Allah et Son Messager ; et celui qui a émigré pour un avantage de ce monde ou pour épouser une femme, son émigration est vers ce pour quoi il a émigré.",
    "explanationEn": "Deeds are but by intentions, and each person will have only what he intended. Whoever emigrated for Allah and His Messenger, his emigration is for Allah and His Messenger; and whoever emigrated for worldly gain or to marry a woman, his emigration is for that for which he emigrated.",
    "note": "صحيح البخاري (1) · صحيح",
    "noteEs": "Sahih al-Bujari 1 · Sahih",
    "noteFr": "Sahih al-Bukhari 1 · Sahih",
    "noteEn": "Sahih al-Bukhari 1 · Sahih",
    "sharhAr": "هَذَا الْحَدِيثُ أَصْلٌ عَظِيمٌ مِنْ أُصُولِ الدِّينِ، قَالَ بَعْضُ الْعُلَمَاءِ إِنَّهُ ثُلُثُ الْعِلْمِ. فَالْأَعْمَالُ لَا تُقْبَلُ وَلَا يُؤْجَرُ عَلَيْهَا صَاحِبُهَا إِلَّا بِالنِّيَّةِ الصَّالِحَةِ، وَالْعَمَلُ الْوَاحِدُ كَالْهِجْرَةِ تَخْتَلِفُ قِيمَتُهُ بِاخْتِلَافِ قَصْدِ صَاحِبِهِ: فَمَنْ هَاجَرَ لِلَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَيْهِمَا، وَمَنْ هَاجَرَ لِدُنْيَا أَوِ امْرَأَةٍ فَلَهُ مَا نَوَى فَحَسْبُ. فَيَنْبَغِي تَصْحِيحُ النِّيَّةِ وَتَجْدِيدُهَا فِي كُلِّ عَمَلٍ.",
    "sharhEs": "Es uno de los grandes fundamentos de la religión; algunos sabios dijeron que equivale a un tercio del conocimiento. Las obras solo se aceptan y se recompensan con la intención correcta, y una misma obra, como la emigración, vale distinto según el propósito de quien la hace: quien emigra por Allah y Su Mensajero, su emigración es hacia ellos; quien lo hace por un beneficio mundano o por una mujer, obtiene solo eso. Conviene corregir y renovar la intención en cada obra.",
    "sharhFr": "C'est l'un des grands fondements de la religion ; certains savants ont dit qu'il équivaut à un tiers de la science. Les actes ne sont acceptés et récompensés qu'avec l'intention correcte, et un même acte, comme l'émigration, vaut différemment selon le but de celui qui le fait : celui qui émigre pour Allah et Son Messager, son émigration est vers eux ; celui qui le fait pour un avantage de ce monde ou pour une femme n'obtient que cela. Il convient de corriger et de renouveler l'intention à chaque acte.",
    "sharhEn": "It is one of the great foundations of the religion; some scholars said it equals a third of knowledge. Deeds are accepted and rewarded only with the right intention, and the same deed, like emigration, is worth differently according to the purpose of the one who does it: whoever emigrates for Allah and His Messenger, his emigration is toward them; whoever does so for worldly gain or for a woman obtains only that. It is fitting to correct and renew the intention at every deed.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 39,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "قَالَ اللَّهُ تَبَارَكَ وَتَعَالَى أَنَا أَغْنَى الشُّرَكَاءِ عَنِ الشِّرْكِ مَنْ عَمِلَ عَمَلاً أَشْرَكَ فِيهِ مَعِي غَيْرِي تَرَكْتُهُ وَشِرْكَهُ",
    "explanationEs": "Dijo Allah, Bendito y Altísimo: «Yo soy el más autosuficiente de los asociados respecto a la asociación. Quien realice una obra en la que me asocie a otro, lo dejo a él y a su asociación.»",
    "explanationFr": "Allah, Béni et Très-Haut, a dit : « Je suis le plus indépendant des associés quant à l'association. Quiconque accomplit une œuvre en M'associant quelqu'un d'autre, Je le laisse, lui et son association. »",
    "explanationEn": "Allah, Blessed and Most High, said: “I am the most self-sufficient of partners regarding association. Whoever does a deed in which he associates someone else with Me, I leave him and his association.”",
    "note": "صحيح مسلم (2985) · صحيح",
    "noteEs": "Sahih Muslim 2985 · Sahih",
    "noteFr": "Sahih Muslim 2985 · Sahih",
    "noteEn": "Sahih Muslim 2985 · Sahih",
    "sharhAr": "هَذَا حَدِيثٌ قُدُسِيٌّ يَرْوِيهِ النَّبِيُّ ﷺ عَنْ رَبِّهِ: أَنَّ اللَّهَ غَنِيٌّ عَنْ كُلِّ شَرِيكٍ، فَمَنْ عَمِلَ عَمَلًا أَشْرَكَ فِيهِ مَعَهُ غَيْرَهُ، كَأَنْ يَقْصِدَ بِهِ رِيَاءَ النَّاسِ، تَرَكَهُ اللَّهُ وَتَرَكَ شَرِيكَهُ وَلَمْ يَقْبَلْ مِنْهُ شَيْئًا. فَالْمَقْبُولُ مِنَ الْأَعْمَالِ مَا كَانَ خَالِصًا لِوَجْهِ اللَّهِ وَحْدَهُ، وَفِي ذَلِكَ تَحْذِيرٌ شَدِيدٌ مِنَ الرِّيَاءِ وَالشِّرْكِ الْخَفِيِّ.",
    "sharhEs": "Es un hadiz qudsi que el Profeta ﷺ transmite de su Señor: Allah es autosuficiente respecto a cualquier asociado; quien realiza una obra asociando a otro con Él, por ejemplo buscando la ostentación ante la gente, Allah lo deja a él y a su asociado y no acepta nada. Solo se acepta lo que se hace puramente por el rostro de Allah; es una seria advertencia contra la ostentación y la asociación oculta.",
    "sharhFr": "C'est un hadith qudsi que le Prophète ﷺ rapporte de son Seigneur : Allah est indépendant de tout associé ; celui qui accomplit une œuvre en Lui associant quelqu'un, par exemple en recherchant l'ostentation devant les gens, Allah le laisse, lui et son associé, et n'accepte rien. Seul est accepté ce qui est fait purement pour la Face d'Allah ; c'est un sérieux avertissement contre l'ostentation et l'association cachée.",
    "sharhEn": "It is a hadith qudsi that the Prophet ﷺ relates from his Lord: Allah is independent of any partner; whoever does a deed associating someone with Him, for example seeking show before people, Allah leaves him and his partner and accepts nothing. Only what is done purely for the Face of Allah is accepted; it is a serious warning against showing off and hidden association.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 40
   },
   {
    "text": "قَالَ الْفُضَيْلُ بْنُ عِيَاضٍ: «تَرْكُ الْعَمَلِ مِنْ أَجْلِ النَّاسِ رِيَاءٌ، وَالْعَمَلُ مِنْ أَجْلِ النَّاسِ شِرْكٌ، وَالْإِخْلَاصُ أَنْ يُعَافِيَكَ اللَّهُ مِنْهُمَا».",
    "explanationEs": "Al-Fudayl ibn Iyad dijo: «Dejar una obra por la gente es ostentación, hacerla por la gente es asociación, y la sinceridad es que Allah te libre de ambas».",
    "explanationFr": "Al-Fudayl ibn 'Iyad a dit : « Laisser une œuvre à cause des gens est de l'ostentation, la faire à cause des gens est de l'association, et la sincérité est qu'Allah t'en préserve toutes deux ».",
    "explanationEn": "Al-Fudayl ibn 'Iyad said: “Leaving a deed because of people is showing off, doing it for people is association, and sincerity is that Allah frees you from both.”",
    "note": "سِيَرُ أَعْلَامِ النُّبَلَاءِ",
    "noteEs": "Siyar Aʿlām an-Nubalāʾ",
    "noteFr": "Siyar A'lam an-Nubala'",
    "noteEn": "Siyar A'lam an-Nubala'",
    "itemNumber": 41,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اعْمَلْ عَمَلًا صَالِحًا فِي السِّرِّ لَا يَعْلَمُهُ أَحَدٌ الْيَوْمَ، وَجَدِّدِ النِّيَّةَ قَبْلَ كُلِّ عَمَلٍ.",
    "explanationEs": "Haz hoy una buena obra en secreto que nadie sepa y renueva la intención antes de cada obra.",
    "explanationFr": "Fais aujourd'hui une bonne action en secret que personne ne connaisse, et renouvelle l'intention avant chaque acte.",
    "explanationEn": "Do a good deed in secret today that no one knows about, and renew your intention before every deed.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 42,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_mahabba",
  "titleAr": "مَحَبَّةُ اللَّهِ",
  "titleEs": "Amor a Allah",
  "titleFr": "Amour d'Allah",
  "titleEn": "Love of Allah",
  "stage": "mahabba",
  "descAr": "ميل القلب إلى الله تعظيمًا وتعلقًا واتباعًا لرسوله",
  "descEs": "La inclinación del corazón hacia Allah, con veneración, apego y seguimiento de Su Mensajero",
  "descFr": "L'inclination du cœur vers Allah, avec vénération, attachement et suivi de Son Messager",
  "descEn": "The inclination of the heart toward Allah, with reverence, attachment and following His Messenger",
  "duas": [
   [
    "munajat",
    "amor"
   ],
   [
    "munajat",
    "atributos"
   ],
   [
    "azkar",
    "sabah"
   ]
  ],
  "items": [
   {
    "sharhAr": "مِنْ صِفَاتِ الَّذِينَ يُحِبُّهُمُ اللَّهُ وَيُحِبُّونَهُ: التَّوَاضُعُ وَالرَّحْمَةُ لِلْمُؤْمِنِينَ، وَالْقُوَّةُ وَالْعِزَّةُ عَلَى الْكَافِرِينَ، وَالْجِهَادُ فِي سَبِيلِ اللَّهِ، وَعَدَمُ الْخَوْفِ مِنْ لَوْمِ اللَّائِمِينَ، وَذَلِكَ فَضْلُ اللَّهِ يُؤْتِيهِ مَنْ يَشَاءُ.",
    "sharhEs": "Entre los rasgos de quienes Allah ama y que Lo aman: humildad y compasión con los creyentes, firmeza ante los incrédulos, esfuerzo en la causa de Allah y no temer el reproche de nadie. Ese es el favor de Allah, que concede a quien quiere.",
    "sharhFr": "Parmi les traits de ceux qu'Allah aime et qui L'aiment : humilité et compassion envers les croyants, fermeté envers les mécréants, effort dans la voie d'Allah et ne craindre le blâme de personne. Telle est la faveur d'Allah, qu'Il accorde à qui Il veut.",
    "sharhEn": "Among the traits of those whom Allah loves and who love Him: humility and compassion toward the believers, firmness toward the disbelievers, striving in the cause of Allah and not fearing the blame of anyone. That is the favour of Allah, which He gives to whom He wills.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ مَن يَرۡتَدَّ مِنكُمۡ عَن دِينِهِۦ فَسَوۡفَ يَأۡتِي ٱللَّهُ بِقَوۡمٖ يُحِبُّهُمۡ وَيُحِبُّونَهُۥٓ أَذِلَّةٍ عَلَى ٱلۡمُؤۡمِنِينَ أَعِزَّةٍ عَلَى ٱلۡكَٰفِرِينَ يُجَٰهِدُونَ فِي سَبِيلِ ٱللَّهِ وَلَا يَخَافُونَ لَوۡمَةَ لَآئِمٖۚ ذَٰلِكَ فَضۡلُ ٱللَّهِ يُؤۡتِيهِ مَن يَشَآءُۚ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ﴾",
    "explanationEs": "¡Oh, creyentes! Si apostatan de su religión, Dios los reemplazará por otros a quienes amará y ellos Lo amarán, que serán compasivos con los creyentes, severos con los que niegan la verdad, y combatirán por la causa de Dios sin temor a los reproches. Esas son las cualidades de quienes Dios ha bendecido. Dios es Vasto, todo lo sabe. (5:54) — Traducción de Isa García",
    "explanationEn": "O you who believe, Whoever among you renounces his faith, Allah will bring a people whom He loves and who love Him. They will be humble towards the believers but strict towards the disbelievers, striving in the way of Allah and fearing no reproach from any critic. This is Allah’s favor which He gives to whom He wills. And Allah is All-Bountiful, All-Knowing. (5:54) — Translation by Rowwad Translation Center",
    "explanationFr": "Vous qui croyez ! Que ceux parmi vous qui renient la foi sachent qu’Allah fera venir à leur place des hommes qu’Il aimera et qui L’aimeront. Humbles et cléments envers les croyants, fiers et implacables à l’égard des mécréants, ils lutteront pour la cause d’Allah sans craindre le moindre reproche. Telles sont les faveurs d’Allah qu’Il accorde à qui Il veut. Les faveurs et la science d’Allah sont infinies. (5:54) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْمَائِدَةِ (5:54)",
    "noteEs": "Sura Al-Maida (5:54)",
    "noteFr": "Sourate Al-Ma'ida (5:54)",
    "noteEn": "Surah Al-Ma'ida (5:54)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/005054.mp3"
    ],
    "isAyah": true,
    "itemNumber": 43,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "جَعَلَ اللَّهُ اتِّبَاعَ الرَّسُولِ ﷺ دَلِيلَ صِدْقِ مَحَبَّةِ اللَّهِ، وَثَمَرَتَهُ أَنْ يُحِبَّ اللَّهُ عَبْدَهُ وَيَغْفِرَ ذُنُوبَهُ؛ فَمَنِ ادَّعَى الْمَحَبَّةَ وَلَمْ يَتَّبِعِ النَّبِيَّ ﷺ فَدَعْوَاهُ بَاطِلَةٌ.",
    "sharhEs": "Allah hizo de seguir al Mensajero ﷺ la prueba de la sinceridad del amor a Allah, y su fruto es que Allah ame al siervo y le perdone los pecados. Quien dice amar a Allah y no sigue al Profeta ﷺ, su afirmación es falsa.",
    "sharhFr": "Allah a fait de suivre le Messager ﷺ la preuve de la sincérité de l'amour d'Allah, et son fruit est qu'Allah aime le serviteur et lui pardonne ses péchés. Celui qui dit aimer Allah et ne suit pas le Prophète ﷺ, son affirmation est fausse.",
    "sharhEn": "Allah made following the Messenger ﷺ the proof of the sincerity of love for Allah, and its fruit is that Allah loves the servant and forgives his sins. Whoever claims to love Allah and does not follow the Prophet ﷺ, his claim is false.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿قُلۡ إِن كُنتُمۡ تُحِبُّونَ ٱللَّهَ فَٱتَّبِعُونِي يُحۡبِبۡكُمُ ٱللَّهُ وَيَغۡفِرۡ لَكُمۡ ذُنُوبَكُمۡۚ وَٱللَّهُ غَفُورٞ رَّحِيمٞ﴾",
    "explanationEs": "Di: “Si de verdad aman a Dios, ¡síganme!, que Dios los amará y perdonará sus pecados”. Dios es Absolvedor, Misericordioso. (3:31) — Traducción de Isa García",
    "explanationEn": "Say, “If you love Allah then follow me; Allah will love you and forgive you your sins: for Allah is All-Forgiving, Most Merciful.” (3:31) — Translation by Rowwad Translation Center",
    "explanationFr": "Dis : « Si vous aimez véritablement Allah, suivez-moi ! Allah vous aimera et vous pardonnera vos péchés. Allah est Très Clément et Très Miséricordieux. » (3:31) — Traduction de Rashid Maash",
    "note": "سُورَةُ آلِ عِمْرَانَ (3:31)",
    "noteEs": "Sura Aal Imran (3:31)",
    "noteFr": "Sourate Al 'Imran (3:31)",
    "noteEn": "Surah Aal 'Imran (3:31)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/003031.mp3"
    ],
    "isAyah": true,
    "itemNumber": 44
   },
   {
    "sharhAr": "الْمُؤْمِنُونَ أَشَدُّ حُبًّا لِلَّهِ مِنْ أَهْلِ الشِّرْكِ لِأَنْدَادِهِمْ، لِأَنَّ حُبَّ الْمُؤْمِنِ خَالِصٌ لِلَّهِ ثَابِتٌ فِي الرَّخَاءِ وَالشِّدَّةِ، أَمَّا الْمُشْرِكُونَ فَحُبُّهُمْ مُشْتَرَكٌ يَتَخَلَّى عَنْهُمْ عِنْدَ الشِّدَّةِ.",
    "sharhEs": "Los creyentes aman a Allah más intensamente que los idólatras a sus ídolos, porque el amor del creyente es puro y firme en la bonanza y en la dificultad; el de los idólatras es compartido y los abandona en el apuro.",
    "sharhFr": "Les croyants aiment Allah plus intensément que les idolâtres n'aiment leurs idoles, car l'amour du croyant est pur et ferme dans l'aisance comme dans la difficulté ; celui des idolâtres est partagé et les abandonne dans la détresse.",
    "sharhEn": "The believers love Allah more intensely than the idolaters love their idols, because the believer's love is pure and firm in ease and in hardship; that of the idolaters is shared and abandons them in distress.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَمِنَ ٱلنَّاسِ مَن يَتَّخِذُ مِن دُونِ ٱللَّهِ أَندَادٗا يُحِبُّونَهُمۡ كَحُبِّ ٱللَّهِۖ وَٱلَّذِينَ ءَامَنُوٓاْ أَشَدُّ حُبّٗا لِّلَّهِۗ وَلَوۡ يَرَى ٱلَّذِينَ ظَلَمُوٓاْ إِذۡ يَرَوۡنَ ٱلۡعَذَابَ أَنَّ ٱلۡقُوَّةَ لِلَّهِ جَمِيعٗا وَأَنَّ ٱللَّهَ شَدِيدُ ٱلۡعَذَابِ﴾",
    "explanationEs": "Existen personas que toman en lugar de Dios a otros que consideran iguales [a Dios], y los aman como solo debe amarse a Dios; pero los creyentes aman más a Dios [de lo que éstos aman a sus divinidades]. Ya sabrán los injustos cuando vean el suplicio que les espera, que a Dios pertenece el poder absoluto y que Dios es severo en el castigo. (2:165) — Traducción de Isa García",
    "explanationEn": "And among people, there are some who take others as equals to Allah: they love them as they should love Allah. But those who believe are stronger in their love for Allah. If only the wrongdoers could see the punishment, they would surely realize that all power belongs to Allah and that Allah is severe in punishment. (2:165) — Translation by Rowwad Translation Center",
    "explanationFr": "Il est pourtant des hommes qui ont décidé d’adopter en dehors d’Allah de fausses divinités qu’ils aiment à l’égal du Seigneur. Quant à ceux qui ont la foi, ils vouent à Allah un amour bien plus ardent. Si seulement les idolâtres pouvaient voir dès à présent les tourments qu’ils auront à affronter, ils sauraient qu’il n’est de puissance qu’en Allah et que Son châtiment est terrible. (2:165) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَقَرَةِ (2:165)",
    "noteEs": "Sura Al-Baqara (2:165)",
    "noteFr": "Sourate Al-Baqara (2:165)",
    "noteEn": "Surah Al-Baqara (2:165)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002165.mp3"
    ],
    "isAyah": true,
    "itemNumber": 45
   },
   {
    "text": "ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلَاوَةَ الإِيمَانِ أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلاَّ لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الْكُفْرِ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ",
    "explanationEs": "Quien tenga tres cosas encontrará la dulzura de la fe: que Allah y Su Mensajero le sean más queridos que todo lo demás; que ame a una persona solo por Allah; y que deteste volver a la incredulidad como detesta ser arrojado al fuego.",
    "explanationFr": "Celui qui possède trois choses trouvera la douceur de la foi : qu'Allah et Son Messager lui soient plus chers que tout autre ; qu'il aime une personne uniquement pour Allah ; et qu'il déteste retourner à la mécréance comme il déteste être jeté dans le feu.",
    "explanationEn": "Whoever has three things will find the sweetness of faith: that Allah and His Messenger are dearer to him than anything else; that he loves a person only for Allah; and that he hates returning to disbelief as he hates being thrown into the fire.",
    "note": "صحيح البخاري (16) · صحيح",
    "noteEs": "Sahih al-Bujari 16 · Sahih",
    "noteFr": "Sahih al-Bukhari 16 · Sahih",
    "noteEn": "Sahih al-Bukhari 16 · Sahih",
    "sharhAr": "ذَكَرَ النَّبِيُّ ﷺ ثَلَاثَ خِصَالٍ مَنْ وُجِدَتْ فِيهِ ذَاقَ حَلَاوَةَ الْإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ الْمَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ، وَأَنْ يَكْرَهَ الْعَوْدَةَ إِلَى الْكُفْرِ بَعْدَ أَنْ أَنْقَذَهُ اللَّهُ مِنْهُ كَمَا يَكْرَهُ أَنْ يُلْقَى فِي النَّارِ. وَالْإِيمَانُ لَهُ حَلَاوَةٌ يَجِدُهَا الْقَلْبُ كَمَا يَجِدُ اللِّسَانُ حَلَاوَةَ الطَّعَامِ، وَهِيَ لَذَّةُ الطَّاعَةِ وَالْأُنْسِ بِاللَّهِ.",
    "sharhEs": "El Profeta ﷺ mencionó tres rasgos con los que se saborea la dulzura de la fe: que Allah y Su Mensajero sean más queridos que todo lo demás, amar a una persona solo por Allah, y detestar volver a la incredulidad después de que Allah lo salvó de ella, como detesta ser arrojado al fuego. La fe tiene una dulzura que el corazón percibe como la lengua percibe lo dulce: el placer de obedecer y de la intimidad con Allah.",
    "sharhFr": "Le Prophète ﷺ a mentionné trois traits grâce auxquels on goûte la douceur de la foi : qu'Allah et Son Messager soient plus chers que tout autre, aimer une personne uniquement pour Allah, et détester retourner à la mécréance après qu'Allah l'en a sauvé, comme il déteste être jeté dans le feu. La foi a une douceur que le cœur perçoit comme la langue perçoit le sucré : le plaisir d'obéir et de l'intimité avec Allah.",
    "sharhEn": "The Prophet ﷺ mentioned three traits by which one tastes the sweetness of faith: that Allah and His Messenger be dearer than anything else, loving a person only for Allah, and hating to return to disbelief after Allah saved him from it, as he hates being thrown into the fire. Faith has a sweetness that the heart perceives as the tongue perceives sweetness: the pleasure of obedience and of intimacy with Allah.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 46,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "إِنَّ اللَّهَ قَالَ مَنْ عَادَى لِي وَلِيًّا فَقَدْ آذَنْتُهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إِلَىَّ عَبْدِي بِشَيْءٍ أَحَبَّ إِلَىَّ مِمَّا افْتَرَضْتُ عَلَيْهِ، وَمَا يَزَالُ عَبْدِي يَتَقَرَّبُ إِلَىَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْتُ سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطُشُ بِهَا وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَإِنْ سَأَلَنِي لأُعْطِيَنَّهُ، وَلَئِنِ اسْتَعَاذَنِي لأُعِيذَنَّهُ، وَمَا تَرَدَّدْتُ عَنْ شَيْءٍ أَنَا فَاعِلُهُ تَرَدُّدِي عَنْ نَفْسِ الْمُؤْمِنِ، يَكْرَهُ الْمَوْتَ وَأَنَا أَكْرَهُ مَسَاءَتَهُ",
    "explanationEs": "Allah dijo: «Quien se enemiste con un amigo Mío, Yo le declaro la guerra. Mi siervo no se acerca a Mí con nada más querido que lo que le he obligado; y Mi siervo sigue acercándose a Mí con obras voluntarias hasta que Yo lo amo. Y cuando lo amo, soy su oído con el que oye, su vista con la que ve, su mano con la que golpea y su pie con el que camina. Si Me pide, se lo concedo; y si busca refugio en Mí, lo protejo. Y no vacilo en nada de lo que hago como vacilo al tomar el alma del creyente: él detesta la muerte y Yo detesto causarle aflicción.»",
    "explanationFr": "Allah a dit : « Quiconque s'oppose à un ami à Moi, Je lui déclare la guerre. Mon serviteur ne se rapproche de Moi par rien de plus cher que ce que Je lui ai imposé ; et Mon serviteur continue de se rapprocher de Moi par des œuvres surérogatoires jusqu'à ce que Je l'aime. Et lorsque Je l'aime, Je suis son ouïe par laquelle il entend, sa vue par laquelle il voit, sa main avec laquelle il frappe et son pied avec lequel il marche. S'il Me demande, Je lui accorde ; et s'il cherche refuge auprès de Moi, Je le protège. Et Je n'hésite en rien de ce que Je fais comme J'hésite à prendre l'âme du croyant : il déteste la mort et Je déteste lui causer de la peine. »",
    "explanationEn": "Allah said: “Whoever shows enmity to a friend of Mine, I declare war on him. My servant does not draw near to Me with anything dearer to Me than what I have made obligatory upon him; and My servant continues to draw near to Me with voluntary deeds until I love him. And when I love him, I am his hearing with which he hears, his sight with which he sees, his hand with which he strikes and his foot with which he walks. If he asks Me, I give him; and if he seeks refuge in Me, I protect him. And I do not hesitate in anything I do as I hesitate in taking the soul of the believer: he dislikes death and I dislike causing him distress.”",
    "note": "صحيح البخاري (6502) · صحيح",
    "noteEs": "Sahih al-Bujari 6502 · Sahih",
    "noteFr": "Sahih al-Bukhari 6502 · Sahih",
    "noteEn": "Sahih al-Bukhari 6502 · Sahih",
    "sharhAr": "هَذَا الْحَدِيثُ الْقُدُسِيُّ أَصْلٌ فِي بَيَانِ طَرِيقِ الْوِلَايَةِ: فَمَنْ عَادَى وَلِيًّا لِلَّهِ آذَنَهُ اللَّهُ بِالْحَرْبِ، وَأَحَبُّ مَا يَتَقَرَّبُ بِهِ الْعَبْدُ هُوَ أَدَاءُ الْفَرَائِضِ، ثُمَّ يَزِيدُ بِالنَّوَافِلِ حَتَّى يُحِبَّهُ اللَّهُ، فَيُوَفِّقُهُ فِي جَوَارِحِهِ فَلَا يَسْمَعُ وَلَا يُبْصِرُ وَلَا يَبْطِشُ وَلَا يَمْشِي إِلَّا فِيمَا يُرْضِي اللَّهَ، وَيُجِيبُ دُعَاءَهُ وَيُعِيذُهُ. وَلَيْسَ مَعْنَاهُ أَنَّ اللَّهَ يَحُلُّ فِي عَبْدِهِ، تَعَالَى اللَّهُ عَنْ ذَلِكَ.",
    "sharhEs": "Este hadiz qudsi es una base para entender el camino de la cercanía a Allah: quien se enemista con un aliado de Allah recibe de Él la declaración de guerra; lo más amado con lo que el siervo se acerca son las obligaciones, y luego aumenta con las obras voluntarias hasta que Allah lo ama, lo encamina en sus sentidos y miembros para que solo los use en lo que Él aprueba, responde su súplica y lo protege. No significa que Allah resida en Su siervo; ¡exaltado sea por encima de eso!",
    "sharhFr": "Ce hadith qudsi est une base pour comprendre le chemin de la proximité d'Allah : celui qui s'oppose à un allié d'Allah reçoit de Lui la déclaration de guerre ; ce qui rapproche le plus sont les obligations, puis il augmente par les œuvres surérogatoires jusqu'à ce qu'Allah l'aime, le dirige dans ses sens et ses membres pour qu'il ne les emploie que dans ce qu'Il agrée, exauce son invocation et le protège. Cela ne signifie pas qu'Allah réside dans Son serviteur ; Il est exalté bien au-dessus de cela !",
    "sharhEn": "This hadith qudsi is a basis for understanding the path of nearness to Allah: whoever shows enmity to an ally of Allah receives from Him a declaration of war; what brings closest are the obligations, then he increases with voluntary deeds until Allah loves him, directs him in his senses and limbs so that he uses them only in what He approves, answers his supplication and protects him. It does not mean that Allah resides in His servant; exalted is He far above that!",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 47
   },
   {
    "text": "مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ، وَمَنْ كَرِهَ لِقَاءَ اللَّهِ كَرِهَ اللَّهُ لِقَاءَهُ",
    "explanationEs": "Quien ama encontrarse con Allah, Allah ama encontrarse con él; y quien detesta encontrarse con Allah, Allah detesta encontrarse con él.",
    "explanationFr": "Celui qui aime rencontrer Allah, Allah aime le rencontrer ; et celui qui déteste rencontrer Allah, Allah déteste le rencontrer.",
    "explanationEn": "Whoever loves to meet Allah, Allah loves to meet him; and whoever dislikes meeting Allah, Allah dislikes meeting him.",
    "note": "صحيح البخاري (6507) · صحيح",
    "noteEs": "Sahih al-Bujari 6507 · Sahih",
    "noteFr": "Sahih al-Bukhari 6507 · Sahih",
    "noteEn": "Sahih al-Bukhari 6507 · Sahih",
    "sharhAr": "مَنْ أَحَبَّ لِقَاءَ اللَّهِ بِصِدْقٍ وَشَوْقٍ أَحَبَّ اللَّهُ لِقَاءَهُ، وَمَنْ كَرِهَ لِقَاءَهُ كَرِهَ اللَّهُ لِقَاءَهُ. وَسَأَلَتْ عَائِشَةُ رَضِيَ اللَّهُ عَنْهَا: أَهُوَ كَرَاهِيَةُ الْمَوْتِ؟ فَبَيَّنَ النَّبِيُّ ﷺ أَنَّ الْمُرَادَ لَيْسَ الْخَوْفَ الطَّبِيعِيَّ مِنَ الْمَوْتِ، وَإِنَّمَا حَالُ الْمُحْتَضَرِ: فَالْمُؤْمِنُ يُبَشَّرُ بِرِضْوَانِ اللَّهِ فَيُحِبُّ لِقَاءَهُ، وَالْكَافِرُ يُبَشَّرُ بِالْعَذَابِ فَيَكْرَهُهُ.",
    "sharhEs": "Quien ama encontrarse con Allah con sinceridad y anhelo, Allah ama encontrarse con él; y quien detesta encontrarse con Él, Allah detesta encontrarse con él. Aisha (que Allah esté complacido con ella) preguntó si se trataba de aborrecer la muerte, y el Profeta ﷺ aclaró que no es el temor natural, sino el estado del moribundo: al creyente se le anuncia la complacencia de Allah y ama el encuentro; al incrédulo, el castigo, y lo aborrece.",
    "sharhFr": "Celui qui aime rencontrer Allah avec sincérité et désir, Allah aime le rencontrer ; et celui qui déteste Le rencontrer, Allah déteste le rencontrer. 'A'isha (qu'Allah soit satisfait d'elle) demanda s'il s'agissait de détester la mort, et le Prophète ﷺ précisa que non, ce n'est pas la crainte naturelle, mais l'état du mourant : au croyant on annonce l'agrément d'Allah et il aime la rencontre ; au mécréant, le châtiment, et il la déteste.",
    "sharhEn": "Whoever loves to meet Allah with sincerity and longing, Allah loves to meet him; and whoever dislikes meeting Him, Allah dislikes meeting him. 'A'isha (may Allah be pleased with her) asked whether this meant hating death, and the Prophet ﷺ clarified that it is not the natural fear, but the state of the dying: the believer is given the glad tidings of Allah's pleasure and loves the meeting; the disbeliever, of punishment, and dislikes it.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 48
   },
   {
    "text": "قَالَ تَعَالَى: ﴿قُلْ إِن كُنتُمْ تُحِبُّونَ ٱللَّهَ فَٱتَّبِعُونِى يُحْبِبْكُمُ ٱللَّهُ﴾ [آلِ عِمْرَانَ: ٣١]؛ فَعَلَامَةُ مَحَبَّةِ اللَّهِ اتِّبَاعُ رَسُولِهِ ﷺ.",
    "explanationEs": "Dice el Altísimo: «Di: Si aman a Allah, síganme y Allah los amará» (3:31). La señal del amor a Allah es seguir a Su Mensajero ﷺ.",
    "explanationEn": "The Most High says: “Say: If you love Allah, follow me and Allah will love you” (3:31). The sign of love for Allah is following His Messenger ﷺ.",
    "explanationFr": "Le Très-Haut dit : « Dis : Si vous aimez Allah, suivez-moi et Allah vous aimera » (3:31). Le signe de l'amour d'Allah est de suivre Son Messager ﷺ.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 49,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "وَصَفَ ابْنُ الْقَيِّمِ الْمَحَبَّةَ بِأَنَّهَا الْمَنْزِلَةُ الَّتِي فِيهَا تَنَافَسَ الْمُتَنَافِسُونَ، وَإِلَيْهَا شَخَصَ الْعَامِلُونَ.",
    "explanationEs": "Ibn al-Qayyim describe el amor como la estación en la que compiten los que compiten y hacia la que se dirigen los que obran.",
    "explanationFr": "Ibn al-Qayyim décrit l'amour comme la station dans laquelle rivalisent ceux qui rivalisent et vers laquelle se dirigent ceux qui œuvrent.",
    "explanationEn": "Ibn al-Qayyim describes love as the station in which those who compete compete and toward which those who strive head.",
    "note": "مَدَارِجُ السَّالِكِينَ (بِالْمَعْنَى)",
    "noteEs": "Madarij as-Salikin (sentido)",
    "noteFr": "Madarij as-Salikin (sens)",
    "noteEn": "Madarij as-Salikin (meaning)",
    "itemNumber": 50
   },
   {
    "text": "أَكْثِرْ مِنَ الصَّلَاةِ عَلَى النَّبِيِّ ﷺ الْيَوْمَ، وَصَلِّ رَكْعَتَيْنِ نَافِلَةً قُرْبَةً لِلَّهِ.",
    "explanationEs": "Multiplica hoy las bendiciones sobre el Profeta ﷺ y reza dos rakaas voluntarias para acercarte a Allah.",
    "explanationFr": "Multiplie aujourd'hui les bénédictions sur le Prophète ﷺ et prie deux rak'as surérogatoires pour te rapprocher d'Allah.",
    "explanationEn": "Increase blessings upon the Prophet ﷺ today and pray two voluntary rak'as to draw closer to Allah.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 51,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_rasul",
  "titleAr": "مَحَبَّةُ الرَّسُولِ ﷺ",
  "titleEs": "Amor al Mensajero ﷺ",
  "titleFr": "Amour du Messager ﷺ",
  "titleEn": "Love of the Messenger ﷺ",
  "stage": "rasul",
  "descAr": "محبة تُترجَم اتباعًا وصلاةً عليه وإحياءً لسنّته",
  "descEs": "Un amor que se traduce en seguirlo, bendecirlo y mantener viva su sunna",
  "descFr": "Un amour qui se traduit en le suivant, en le bénissant et en maintenant vivante sa sunna",
  "descEn": "A love expressed in following him, blessing him and keeping his sunnah alive",
  "duas": [
   [
    "rosario",
    "fadl_salah_ala_nabi"
   ],
   [
    "adya",
    "adya_nabawiya"
   ],
   [
    "munajat",
    "comunidad"
   ]
  ],
  "items": [
   {
    "sharhAr": "وَصَفَ اللَّهُ نَبِيَّهُ ﷺ بِأَنَّهُ رَسُولٌ مِنْ أَنْفُسِهِمْ يَشُقُّ عَلَيْهِ مَا يَشُقُّ عَلَيْهِمْ وَيَحْرِصُ عَلَى هِدَايَتِهِمْ، وَهُوَ بِالْمُؤْمِنِينَ رَءُوفٌ رَحِيمٌ؛ فَحَقُّهُ عَلَى الْأُمَّةِ أَنْ تُحِبَّهُ وَتَتَّبِعَهُ.",
    "sharhEs": "Allah describe a Su Profeta ﷺ como un mensajero de entre ellos mismos al que le pesa lo que les pesa, afanoso por su guía y, con los creyentes, compasivo y misericordioso; su derecho sobre la comunidad es que lo ame y lo siga.",
    "sharhFr": "Allah décrit Son Prophète ﷺ comme un messager issu d'eux-mêmes, à qui pèse ce qui leur pèse, soucieux de leur guidance et, envers les croyants, compatissant et miséricordieux ; son droit sur la communauté est qu'elle l'aime et le suive.",
    "sharhEn": "Allah describes His Prophet ﷺ as a messenger from among themselves, to whom what burdens them is grievous, anxious for their guidance and, toward the believers, compassionate and merciful; his right over the community is that it love him and follow him.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿لَقَدۡ جَآءَكُمۡ رَسُولٞ مِّنۡ أَنفُسِكُمۡ عَزِيزٌ عَلَيۡهِ مَا عَنِتُّمۡ حَرِيصٌ عَلَيۡكُم بِٱلۡمُؤۡمِنِينَ رَءُوفٞ رَّحِيمٞ﴾",
    "explanationEs": "Se les ha presentado un Mensajero de entre ustedes mismos que se apena por sus adversidades, se preocupa y desea que alcancen el bien [e ingresen al Paraíso]; es compasivo y misericordioso con los creyentes. (9:128) — Traducción de Isa García",
    "explanationEn": "There has come to you a Messenger from among yourselves; he is grieved by your suffering, and is concerned for you, and is gracious and merciful towards the believers. (9:128) — Translation by Rowwad Translation Center",
    "explanationFr": "Voilà que vous est venu un Messager issu de vous, à la fois sensible à vos souffrances, désireux de vous voir embrasser la foi et plein de compassion et de miséricorde envers les croyants. (9:128) — Traduction de Rashid Maash",
    "note": "سُورَةُ التَّوْبَةِ (9:128)",
    "noteEs": "Sura At-Tawba (9:128)",
    "noteFr": "Sourate At-Tawba (9:128)",
    "noteEn": "Surah At-Tawba (9:128)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/009128.mp3"
    ],
    "isAyah": true,
    "itemNumber": 52,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "بَيَّنَ اللَّهُ مَكَانَةَ نَبِيِّهِ ﷺ فَهُوَ سُبْحَانَهُ يُثْنِي عَلَيْهِ فِي الْمَلَإِ الْأَعْلَى وَالْمَلَائِكَةُ تَدْعُو لَهُ، وَأَمَرَ الْمُؤْمِنِينَ بِالصَّلَاةِ وَالتَّسْلِيمِ عَلَيْهِ، وَفِي ذَلِكَ شَرَفٌ لَهُمْ وَقِيَامٌ بِبَعْضِ حَقِّهِ.",
    "sharhEs": "Allah muestra la posición de Su Profeta ﷺ: lo elogia ante la asamblea suprema, los ángeles piden por él, y ordena a los creyentes bendecirlo y saludarlo, lo que es un honor para ellos y cumple parte de su derecho.",
    "sharhFr": "Allah montre la position de Son Prophète ﷺ : Il le loue devant l'assemblée suprême, les anges prient pour lui, et Il ordonne aux croyants de le bénir et de le saluer, ce qui est un honneur pour eux et accomplit une partie de son droit.",
    "sharhEn": "Allah shows the standing of His Prophet ﷺ: He praises him before the highest assembly, the angels pray for him, and He commands the believers to bless him and greet him, which is an honour for them and fulfils part of his right.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿إِنَّ ٱللَّهَ وَمَلَٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِيِّۚ يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ صَلُّواْ عَلَيۡهِ وَسَلِّمُواْ تَسۡلِيمًا﴾",
    "explanationEs": "Dios bendice al Profeta y Sus ángeles piden [a Dios] que lo bendiga. ¡Oh, creyentes! Pidan bendiciones y paz por él. (33:56) — Traducción de Isa García",
    "explanationEn": "Indeed, Allah sends His blessings upon the Prophet, and His angels pray for him. O you who believe, invoke Allah’s blessings upon him and send him greetings of peace. (33:56) — Translation by Rowwad Translation Center",
    "explanationFr": "Allah et Ses anges bénissent le Prophète. Vous qui croyez ! Bénissez-le et saluez-le vous aussi ! (33:56) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَحْزَابِ (33:56)",
    "noteEs": "Sura Al-Ahzab (33:56)",
    "noteFr": "Sourate Al-Ahzab (33:56)",
    "noteEn": "Surah Al-Ahzab (33:56)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/033056.mp3"
    ],
    "isAyah": true,
    "itemNumber": 53
   },
   {
    "sharhAr": "مَا أَرْسَلَ اللَّهُ مُحَمَّدًا ﷺ إِلَّا رَحْمَةً لِلْعَالَمِينَ، فَرِسَالَتُهُ نَجَاةٌ لِمَنْ آمَنَ بِهَا وَسَبَبٌ لِتَخْفِيفِ الْعَذَابِ عَنِ الْعَالَمِ، وَتَضَمَّنَتْ شَرِيعَةً رَحِيمَةً وَخُلُقًا كَرِيمًا.",
    "sharhEs": "Allah no envió a Muhammad ﷺ sino como misericordia para todos los mundos: su mensaje es salvación para quien cree y alivio para la humanidad, e incluye una ley misericordiosa y un carácter generoso.",
    "sharhFr": "Allah n'a envoyé Muhammad ﷺ que comme miséricorde pour tous les mondes : son message est salut pour qui croit et soulagement pour l'humanité, et comporte une loi miséricordieuse et un caractère généreux.",
    "sharhEn": "Allah did not send Muhammad ﷺ except as a mercy to all the worlds: his message is salvation for whoever believes and relief for humanity, and includes a merciful law and a generous character.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَمَآ أَرۡسَلۡنَٰكَ إِلَّا رَحۡمَةٗ لِّلۡعَٰلَمِينَ﴾",
    "explanationEs": "No te he enviado [¡Oh, Mujámmad!] sino como misericordia para todos los seres. (21:107) — Traducción de Isa García",
    "explanationEn": "We have not sent you [O Prophet] except as a mercy to the worlds. (21:107) — Translation by Rowwad Translation Center",
    "explanationFr": "Nous ne t’avons suscité que par miséricorde pour l’humanité. (21:107) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَنْبِيَاءِ (21:107)",
    "noteEs": "Sura Al-Anbiya (21:107)",
    "noteFr": "Sourate Al-Anbiya' (21:107)",
    "noteEn": "Surah Al-Anbiya' (21:107)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/021107.mp3"
    ],
    "isAyah": true,
    "itemNumber": 54
   },
   {
    "text": "فَوَالَّذِي نَفْسِي بِيَدِهِ لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ",
    "explanationEs": "¡Por Aquel en Cuya mano está mi alma! Ninguno de ustedes creerá [plenamente] hasta que yo le sea más querido que su padre y su hijo.",
    "explanationFr": "Par Celui qui tient mon âme dans Sa main ! Aucun de vous ne croira [pleinement] tant que je ne lui serai pas plus cher que son père et son enfant.",
    "explanationEn": "By the One in whose hand is my soul! None of you will [fully] believe until I am dearer to him than his father and his child.",
    "note": "صحيح البخاري (14) · صحيح",
    "noteEs": "Sahih al-Bujari 14 · Sahih",
    "noteFr": "Sahih al-Bukhari 14 · Sahih",
    "noteEn": "Sahih al-Bukhari 14 · Sahih",
    "sharhAr": "يُبَيِّنُ النَّبِيُّ ﷺ أَنَّ الْإِيمَانَ لَا يَكْمُلُ حَتَّى تَكُونَ مَحَبَّتُهُ ﷺ أَعْظَمَ مِنْ مَحَبَّةِ الْمَرْءِ لِوَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ. وَمَحَبَّتُهُ لَيْسَتْ دَعْوَى بِاللِّسَانِ، بَلْ عَلَامَتُهَا اتِّبَاعُ سُنَّتِهِ، وَتَقْدِيمُ أَمْرِهِ عَلَى هَوَى النَّفْسِ، وَالدِّفَاعُ عَنْ شَرِيعَتِهِ، وَمَحَبَّةُ مَنْ يُحِبُّهُ. وَمَنْ أَحَبَّهُ حَقًّا وَجَدَ فِي ذَلِكَ سَعَادَةً فِي دِينِهِ وَدُنْيَاهُ.",
    "sharhEs": "El Profeta ﷺ aclara que la fe no se completa hasta que su amor sea mayor que el que se tiene a los padres, a los hijos y a todos los demás. Ese amor no es una afirmación de lengua: su señal es seguir su sunna, anteponer su orden a los deseos propios, defender su ley y amar a quienes él amaba. Quien lo ama de verdad encuentra en ello felicidad en su religión y en su vida.",
    "sharhFr": "Le Prophète ﷺ précise que la foi n'est complète que lorsque son amour est plus grand que celui que l'on a pour ses parents, ses enfants et tous les autres. Cet amour n'est pas une affirmation de la langue : son signe est de suivre sa sunna, de faire passer son ordre avant ses propres désirs, de défendre sa loi et d'aimer ceux qu'il aimait. Celui qui l'aime vraiment y trouve le bonheur dans sa religion et dans sa vie.",
    "sharhEn": "The Prophet ﷺ makes clear that faith is not complete until love for him is greater than the love one has for parents, children and everyone else. That love is not a claim of the tongue: its sign is following his sunnah, putting his command before one's own desires, defending his law and loving those he loved. Whoever truly loves him finds happiness in this in his religion and his life.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 55,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "يَا رَسُولَ اللَّهِ لَأَنْتَ أَحَبُّ إِلَىَّ مِنْ كُلِّ شَيْءٍ إِلاَّ مِنْ نَفْسِي. فَقَالَ النَّبِيُّ ﷺ: «لَا وَالَّذِي نَفْسِي بِيَدِهِ حَتَّى أَكُونَ أَحَبَّ إِلَيْكَ مِنْ نَفْسِكَ». فَقَالَ لَهُ عُمَرُ فَإِنَّهُ الآنَ وَاللَّهِ لَأَنْتَ أَحَبُّ إِلَىَّ مِنْ نَفْسِي. فَقَالَ النَّبِيُّ ﷺ: «الْآنَ يَا عُمَرُ»",
    "explanationEs": "Umar dijo: «Oh Mensajero de Allah, me eres más querido que todo, salvo mi propia alma». El Profeta ﷺ dijo: «No, por Aquel en Cuya mano está mi alma, hasta que te sea más querido que tu propia alma». Umar dijo: «Ahora, por Allah, me eres más querido que mi propia alma». El Profeta ﷺ dijo: «Ahora sí, Umar.»",
    "explanationFr": "'Umar dit : « Ô Messager d'Allah, tu m'es plus cher que tout, sauf mon âme elle-même ». Le Prophète ﷺ dit : « Non, par Celui qui tient mon âme dans Sa main, jusqu'à ce que je te sois plus cher que ton âme elle-même ». 'Umar dit : « Maintenant, par Allah, tu m'es plus cher que mon âme elle-même ». Le Prophète ﷺ dit : « Maintenant, 'Umar. »",
    "explanationEn": "'Umar said: “O Messenger of Allah, you are dearer to me than everything except my own soul.” The Prophet ﷺ said: “No, by the One in whose hand is my soul, until I am dearer to you than your own soul.” 'Umar said: “Now, by Allah, you are dearer to me than my own soul.” The Prophet ﷺ said: “Now, 'Umar.”",
    "note": "صحيح البخاري (6632) · صحيح",
    "noteEs": "Sahih al-Bujari 6632 · Sahih",
    "noteFr": "Sahih al-Bukhari 6632 · Sahih",
    "noteEn": "Sahih al-Bukhari 6632 · Sahih",
    "sharhAr": "فِي هَذَا الْحَدِيثِ مَوْقِفٌ تَرْبَوِيٌّ عَظِيمٌ: كَانَ عُمَرُ رَضِيَ اللَّهُ عَنْهُ يُحِبُّ النَّبِيَّ ﷺ أَكْثَرَ مِنْ كُلِّ شَيْءٍ إِلَّا نَفْسَهُ، فَبَيَّنَ لَهُ النَّبِيُّ ﷺ أَنَّ الْإِيمَانَ الْكَامِلَ يَقْتَضِي أَنْ يَكُونَ أَحَبَّ إِلَيْهِ مِنْ نَفْسِهِ. فَتَأَمَّلَ عُمَرُ وَعَلِمَ أَنَّ النَّبِيَّ ﷺ سَبَبُ نَجَاتِهِ مِنَ الضَّلَالِ فَقَالَ: «فَإِنَّهُ الْآنَ وَاللَّهِ لَأَنْتَ أَحَبُّ إِلَيَّ مِنْ نَفْسِي». فَقَالَ ﷺ: «الْآنَ يَا عُمَرُ».",
    "sharhEs": "En este hadiz hay una gran lección educativa: Umar (que Allah esté complacido con él) amaba al Profeta ﷺ más que a todo salvo a sí mismo; el Profeta ﷺ le aclaró que la fe plena exige que le sea más querido que su propia alma. Umar reflexionó y comprendió que el Profeta ﷺ era la causa de su salvación del extravío, y dijo: «Ahora, por Allah, me eres más querido que mi propia alma». El Profeta ﷺ dijo: «Ahora, oh Umar».",
    "sharhFr": "Ce hadith contient une grande leçon éducative : 'Umar (qu'Allah soit satisfait de lui) aimait le Prophète ﷺ plus que tout sauf lui-même ; le Prophète ﷺ lui précisa que la foi pleine exige qu'il lui soit plus cher que son âme elle-même. 'Umar réfléchit et comprit que le Prophète ﷺ était la cause de son salut de l'égarement, et dit : « Maintenant, par Allah, tu m'es plus cher que mon âme elle-même ». Le Prophète ﷺ dit : « Maintenant, ô 'Umar ».",
    "sharhEn": "This hadith holds a great educational lesson: 'Umar (may Allah be pleased with him) loved the Prophet ﷺ more than everything except himself; the Prophet ﷺ clarified that full faith requires that he be dearer to him than his own soul. 'Umar reflected and understood that the Prophet ﷺ was the cause of his salvation from misguidance, and said: “Now, by Allah, you are dearer to me than my own soul.” The Prophet ﷺ said: “Now, O 'Umar.”",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 56
   },
   {
    "text": "إِذَا سَمِعْتُمُ الْمُؤَذِّنَ فَقُولُوا مِثْلَ مَا يَقُولُ ثُمَّ صَلُّوا عَلَىَّ فَإِنَّهُ مَنْ صَلَّى عَلَىَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا ثُمَّ سَلُوا اللَّهَ لِيَ الْوَسِيلَةَ فَإِنَّهَا مَنْزِلَةٌ فِي الْجَنَّةِ لَا تَنْبَغِي إِلاَّ لِعَبْدٍ مِنْ عِبَادِ اللَّهِ وَأَرْجُو أَنْ أَكُونَ أَنَا هُوَ فَمَنْ سَأَلَ لِيَ الْوَسِيلَةَ حَلَّتْ لَهُ الشَّفَاعَةُ",
    "explanationEs": "Cuando oigan al muédano, digan lo mismo que dice; luego pidan bendiciones sobre mí, pues quien pide una bendición sobre mí, Allah lo bendice por ello diez veces. Luego pidan a Allah para mí la wasila, que es un rango en el Paraíso que solo corresponde a un siervo de los siervos de Allah, y espero ser yo; y quien pida para mí la wasila, merece mi intercesión.",
    "explanationFr": "Quand vous entendez le muezzin, dites comme il dit ; puis invoquez des bénédictions sur moi, car celui qui invoque une bénédiction sur moi, Allah le bénit dix fois pour cela. Puis demandez à Allah pour moi la wasila, qui est un rang au Paradis qui ne convient qu'à un serviteur parmi les serviteurs d'Allah, et j'espère que ce sera moi ; et celui qui demande pour moi la wasila, mon intercession lui est due.",
    "explanationEn": "When you hear the muezzin, say as he says; then send blessings upon me, for whoever sends one blessing upon me, Allah blesses him ten times for it. Then ask Allah for me the wasila, which is a rank in Paradise suitable for only one servant among Allah's servants, and I hope that I will be he; and whoever asks the wasila for me, my intercession becomes due for him.",
    "note": "صحيح مسلم (384) · صحيح",
    "noteEs": "Sahih Muslim 384 · Sahih",
    "noteFr": "Sahih Muslim 384 · Sahih",
    "noteEn": "Sahih Muslim 384 · Sahih",
    "sharhAr": "مِنْ حُقُوقِ النَّبِيِّ ﷺ الصَّلَاةُ عَلَيْهِ، وَقَدْ بَيَّنَ فِي هَذَا الْحَدِيثِ أَنَّ مَنْ صَلَّى عَلَيْهِ مَرَّةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا، وَأَنَّ الْمُسْلِمَ إِذَا سَمِعَ الْمُؤَذِّنَ قَالَ مِثْلَ مَا يَقُولُ ثُمَّ صَلَّى عَلَى النَّبِيِّ ﷺ وَسَأَلَ اللَّهَ لَهُ الْوَسِيلَةَ، وَهِيَ مَنْزِلَةٌ فِي الْجَنَّةِ لَا تَنْبَغِي إِلَّا لِعَبْدٍ وَاحِدٍ وَهُوَ النَّبِيُّ ﷺ. وَمَنْ سَأَلَهَا لَهُ حَلَّتْ لَهُ شَفَاعَتُهُ يَوْمَ الْقِيَامَةِ.",
    "sharhEs": "Entre los derechos del Profeta ﷺ está bendecirlo; el hadiz indica que quien lo bendice una vez recibe diez bendiciones de Allah, y que quien oye al muédano repite lo que dice, luego bendice al Profeta ﷺ y pide para él la wasila, un rango del Paraíso reservado a un solo siervo, el propio Profeta ﷺ. A quien la pide para él, le corresponde su intercesión el Día del Juicio.",
    "sharhFr": "Parmi les droits du Prophète ﷺ figure de le bénir ; le hadith indique que celui qui le bénit une fois reçoit dix bénédictions d'Allah, et que celui qui entend le muezzin répète ce qu'il dit, puis bénit le Prophète ﷺ et demande pour lui la wasila, un rang du Paradis réservé à un seul serviteur, le Prophète ﷺ lui-même. À celui qui la demande pour lui, son intercession est due le Jour du Jugement.",
    "sharhEn": "Among the rights of the Prophet ﷺ is to bless him; the hadith indicates that whoever blesses him once receives ten blessings from Allah, and that whoever hears the muezzin repeats what he says, then blesses the Prophet ﷺ and asks the wasila for him, a rank of Paradise reserved for a single servant, the Prophet ﷺ himself. Whoever asks it for him is owed his intercession on the Day of Judgement.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 57
   },
   {
    "text": "الْمَرْءُ مَعَ مَنْ أَحَبَّ",
    "explanationEs": "El hombre estará con quien ama.",
    "explanationFr": "L'homme sera avec celui qu'il aime.",
    "explanationEn": "A man will be with the one he loves.",
    "note": "صحيح البخاري (6168) · صحيح",
    "noteEs": "Sahih al-Bujari 6168 · Sahih",
    "noteFr": "Sahih al-Bukhari 6168 · Sahih",
    "noteEn": "Sahih al-Bukhari 6168 · Sahih",
    "sharhAr": "جَاءَ رَجُلٌ إِلَى النَّبِيِّ ﷺ يَسْأَلُهُ عَنِ السَّاعَةِ، فَسَأَلَهُ: «مَا أَعْدَدْتَ لَهَا؟» قَالَ: حُبَّ اللَّهِ وَرَسُولِهِ. فَقَالَ ﷺ: «أَنْتَ مَعَ مَنْ أَحْبَبْتَ». وَقَدْ فَرِحَ الصَّحَابَةُ بِهَذَا فَرَحًا شَدِيدًا. وَفِيهِ أَنَّ مَحَبَّةَ الصَّالِحِينَ وَاتِّبَاعَهُمْ سَبَبٌ لِلِاجْتِمَاعِ بِهِمْ فِي الْآخِرَةِ، مَعَ الْجِدِّ فِي الِاتِّبَاعِ وَعَدَمِ الِاتِّكَالِ عَلَى الْمَحَبَّةِ وَحْدَهَا.",
    "sharhEs": "Un hombre preguntó al Profeta ﷺ por la Hora, y él le dijo: «¿Qué has preparado para ella?». Respondió: «El amor a Allah y a Su Mensajero». Dijo ﷺ: «Estarás con quien amas». Los compañeros se alegraron mucho. Enseña que amar a los justos y seguirlos es causa de reunirse con ellos en la otra vida, procurando seguirlos y sin confiar solo en el amor.",
    "sharhFr": "Un homme demanda au Prophète ﷺ à propos de l'Heure, et il lui dit : « Qu'as-tu préparé pour elle ? ». Il répondit : « L'amour d'Allah et de Son Messager ». Il dit ﷺ : « Tu seras avec celui que tu aimes ». Les compagnons s'en réjouirent beaucoup. Cela enseigne qu'aimer les justes et les suivre est cause de les rejoindre dans l'au-delà, en s'efforçant de les suivre et sans se fier au seul amour.",
    "sharhEn": "A man asked the Prophet ﷺ about the Hour, and he said to him: “What have you prepared for it?” He replied: “The love of Allah and His Messenger.” He ﷺ said: “You will be with those you love.” The companions rejoiced greatly. It teaches that loving the righteous and following them is a cause of joining them in the Hereafter, striving to follow them and not relying on love alone.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 58
   },
   {
    "text": "عَلَامَةُ مَحَبَّتِهِ ﷺ اتِّبَاعُ سُنَّتِهِ، وَالْإِكْثَارُ مِنَ الصَّلَاةِ عَلَيْهِ، وَمَحَبَّةُ أَصْحَابِهِ وَآلِ بَيْتِهِ، وَنَشْرُ هَدْيِهِ.",
    "explanationEs": "La señal de amarlo ﷺ es seguir su sunna, multiplicar las bendiciones sobre él, amar a sus compañeros y a su familia y difundir su guía.",
    "explanationFr": "Le signe de l'aimer ﷺ est de suivre sa sunna, de multiplier les bénédictions sur lui, d'aimer ses compagnons et sa famille et de diffuser sa guidance.",
    "explanationEn": "The sign of loving him ﷺ is following his sunnah, increasing blessings upon him, loving his companions and his family and spreading his guidance.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 59,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "صَلِّ عَلَيْهِ ﷺ مِائَةَ مَرَّةٍ الْيَوْمَ، وَاقْرَأْ صَفْحَةً مِنْ سِيرَتِهِ.",
    "explanationEs": "Bendícelo ﷺ cien veces hoy y lee una página de su biografía.",
    "explanationFr": "Bénis-le ﷺ cent fois aujourd'hui et lis une page de sa biographie.",
    "explanationEn": "Send blessings upon him ﷺ a hundred times today and read a page of his biography.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 60,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_khawf",
  "titleAr": "الْخَوْفُ وَالرَّجَاءُ",
  "titleEs": "Temor y esperanza",
  "titleFr": "Crainte et espérance",
  "titleEn": "Fear and hope",
  "stage": "khawf",
  "descAr": "جناحا القلب إلى الله: خوف يمنع من المعصية ورجاء يبعث على الطاعة",
  "descEs": "Las dos alas del corazón: temor que frena el pecado y esperanza que impulsa la obediencia",
  "descFr": "Les deux ailes du cœur : la crainte qui freine le péché et l'espérance qui pousse à l'obéissance",
  "descEn": "The two wings of the heart: fear that restrains sin and hope that drives obedience",
  "duas": [
   [
    "munajat",
    "esperanza"
   ],
   [
    "munajat",
    "refugio"
   ],
   [
    "adya",
    "adya_tawba_maghfirah"
   ]
  ],
  "items": [
   {
    "sharhAr": "وَصَفَ اللَّهُ عِبَادَهُ الصَّالِحِينَ بِأَنَّهُمْ يَتْرُكُونَ لَذَّةَ النَّوْمِ وَيَقُومُونَ لِدُعَاءِ رَبِّهِمْ خَوْفًا مِنْ عَذَابِهِ وَطَمَعًا فِي رَحْمَتِهِ، وَيُنْفِقُونَ مِمَّا رَزَقَهُمُ اللَّهُ، فَجَمَعُوا بَيْنَ عِبَادَةِ الْبَدَنِ وَالْمَالِ وَبَيْنَ الْخَوْفِ وَالرَّجَاءِ.",
    "sharhEs": "Allah describe a Sus siervos justos como quienes dejan el placer del sueño para invocar a su Señor con temor a Su castigo y esperanza en Su misericordia, y dan de lo que Él les proveyó: reúnen la adoración del cuerpo y de los bienes, el temor y la esperanza.",
    "sharhFr": "Allah décrit Ses serviteurs justes comme ceux qui quittent le plaisir du sommeil pour invoquer leur Seigneur avec crainte de Son châtiment et espoir en Sa miséricorde, et donnent de ce qu'Il leur a accordé : ils réunissent l'adoration du corps et des biens, la crainte et l'espérance.",
    "sharhEn": "Allah describes His righteous servants as those who leave the pleasure of sleep to call upon their Lord in fear of His punishment and hope for His mercy, and give from what He provided them: they combine worship of the body and of wealth, fear and hope.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿تَتَجَافَىٰ جُنُوبُهُمۡ عَنِ ٱلۡمَضَاجِعِ يَدۡعُونَ رَبَّهُمۡ خَوۡفٗا وَطَمَعٗا وَمِمَّا رَزَقۡنَٰهُمۡ يُنفِقُونَ﴾",
    "explanationEs": "se levantan de sus lechos para invocar a su Señor con temor y anhelo [de Su respuesta], y dan en caridad parte de lo que les he proveído. (32:16) — Traducción de Isa García",
    "explanationEn": "They forsake their beds, invoking their Lord with fear and hope, and spend out of what We have provided for them. (32:16) — Translation by Rowwad Translation Center",
    "explanationFr": "ceux qui, après s’être arrachés à leurs lits, prient leur Seigneur, remplis de crainte et d’espoir, et qui offrent une partie de ce que Nous leur avons accordé par charité. (32:16) — Traduction de Rashid Maash",
    "note": "سُورَةُ السَّجْدَةِ (32:16)",
    "noteEs": "Sura As-Sajda (32:16)",
    "noteFr": "Sourate As-Sajda (32:16)",
    "noteEn": "Surah As-Sajda (32:16)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/032016.mp3"
    ],
    "isAyah": true,
    "itemNumber": 61,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "لَا يَسْتَوِي مَنْ هُوَ قَانِتٌ يَقُومُ اللَّيْلَ سَاجِدًا وَقَائِمًا يَحْذَرُ الْآخِرَةَ وَيَرْجُو رَحْمَةَ رَبِّهِ، وَمَنْ لَيْسَ كَذَلِكَ؛ وَلَا يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ، فَالْعِلْمُ بِاللَّهِ يُثْمِرُ الْخَشْيَةَ وَالْعَمَلَ.",
    "sharhEs": "No son iguales quien reza de noche, en prosternación y de pie, temiendo la otra vida y esperando la misericordia de su Señor, y quien no es así; ni los que saben y los que no saben, pues el conocimiento de Allah produce temor reverente y obras.",
    "sharhFr": "Ne sont pas égaux celui qui prie la nuit, prosterné et debout, craignant l'au-delà et espérant la miséricorde de son Seigneur, et celui qui n'est pas ainsi ; ni ceux qui savent et ceux qui ne savent pas, car la connaissance d'Allah produit crainte révérencielle et œuvres.",
    "sharhEn": "Not equal are one who prays at night, prostrating and standing, fearing the Hereafter and hoping for the mercy of his Lord, and one who is not so; nor those who know and those who do not know, for knowledge of Allah produces reverent fear and deeds.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿أَمَّنۡ هُوَ قَٰنِتٌ ءَانَآءَ ٱلَّيۡلِ سَاجِدٗا وَقَآئِمٗا يَحۡذَرُ ٱلۡأٓخِرَةَ وَيَرۡجُواْ رَحۡمَةَ رَبِّهِۦۗ قُلۡ هَلۡ يَسۡتَوِي ٱلَّذِينَ يَعۡلَمُونَ وَٱلَّذِينَ لَا يَعۡلَمُونَۗ إِنَّمَا يَتَذَكَّرُ أُوْلُواْ ٱلۡأَلۡبَٰبِ﴾",
    "explanationEs": "¿Acaso se puede comparar a [ese incrédulo] con quien se prosterna e inclina [en oración] consagrándose en la noche, está consciente de la otra vida y anhela la misericordia de su Señor? Dile: “¿Acaso son iguales los que tienen conocimiento y los que no tienen conocimiento?” Solo reflexionan los dotados de entendimiento. (39:9) — Traducción de Isa García",
    "explanationEn": "[Is he better] or the one who constantly worships during the night, prostrating and standing, fearing the Hereafter and hoping for the mercy of his Lord? Say, “Are those who know equal to those who do not know?” It is only the people of understanding who will take heed. (39:9) — Translation by Rowwad Translation Center",
    "explanationFr": "Celui qui agit ainsi est-il comparable à celui qui, aux heures de la nuit, se voue pieusement à son Seigneur, prosterné ou debout, animé par la crainte du châtiment de l’au-delà et l’espoir d’obtenir Sa miséricorde ? Dis : « Ceux qui savent sont-ils comparables à ceux qui ne savent pas ? » Non, mais seuls les hommes doués de raison en sont conscients. (39:9) — Traduction de Rashid Maash",
    "note": "سُورَةُ الزُّمَرِ (39:9)",
    "noteEs": "Sura Az-Zumar (39:9)",
    "noteFr": "Sourate Az-Zumar (39:9)",
    "noteEn": "Surah Az-Zumar (39:9)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/039009.mp3"
    ],
    "isAyah": true,
    "itemNumber": 62
   },
   {
    "sharhAr": "أَمَرَ اللَّهُ نَبِيَّهُ أَنْ يُخْبِرَ عِبَادَهُ أَنَّهُ الْغَفُورُ الرَّحِيمُ وَأَنَّ عَذَابَهُ هُوَ الْعَذَابُ الْأَلِيمُ، فَيَجْتَمِعُ فِي قَلْبِ الْمُؤْمِنِ الرَّجَاءُ فِي مَغْفِرَتِهِ وَالْخَوْفُ مِنْ عَذَابِهِ دُونَ إِفْرَاطٍ فِي أَحَدِهِمَا.",
    "sharhEs": "Allah ordena a Su Profeta informar a Sus siervos de que Él es el Absolvedor, el Misericordioso, y de que Su castigo es el doloroso; así se juntan en el corazón del creyente la esperanza en el perdón y el temor al castigo, sin exceso en ninguno.",
    "sharhFr": "Allah ordonne à Son Prophète d'informer Ses serviteurs qu'Il est le Pardonneur, le Miséricordieux, et que Son châtiment est le douloureux ; ainsi se joignent dans le cœur du croyant l'espérance du pardon et la crainte du châtiment, sans excès en aucun des deux.",
    "sharhEn": "Allah commands His Prophet to inform His servants that He is the Forgiving, the Merciful, and that His punishment is the painful one; thus hope for forgiveness and fear of punishment come together in the believer's heart, without excess in either.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿نَبِّئۡ عِبَادِيٓ أَنِّيٓ أَنَا ٱلۡغَفُورُ ٱلرَّحِيمُ وَأَنَّ عَذَابِي هُوَ ٱلۡعَذَابُ ٱلۡأَلِيمُ﴾",
    "explanationEs": "Anúnciales a Mis siervos [¡Oh, Mujámmad!] que soy el Absolvedor, el Misericordioso, y que Mi castigo es el verdadero castigo doloroso. (15:49-50) — Traducción de Isa García",
    "explanationEn": "Inform My slaves that I am indeed the All-Forgiving, the Most Merciful, and that My punishment is the most painful punishment. (15:49-50) — Translation by Rowwad Translation Center",
    "explanationFr": "Informe Mes serviteurs que Je suis le Très Clément, le Très Miséricordieux, mais aussi que Mon châtiment est des plus douloureux. (15:49-50) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْحِجْرِ (15:49-50)",
    "noteEs": "Sura Al-Hijr (15:49-50)",
    "noteFr": "Sourate Al-Hijr (15:49-50)",
    "noteEn": "Surah Al-Hijr (15:49-50)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/015049.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/015050.mp3"
    ],
    "isAyah": true,
    "itemNumber": 63
   },
   {
    "text": "لَوْ يَعْلَمُ الْمُؤْمِنُ مَا عِنْدَ اللَّهِ مِنَ الْعُقُوبَةِ مَا طَمِعَ بِجَنَّتِهِ أَحَدٌ وَلَوْ يَعْلَمُ الْكَافِرُ مَا عِنْدَ اللَّهِ مِنَ الرَّحْمَةِ مَا قَنِطَ مِنْ جَنَّتِهِ أَحَدٌ",
    "explanationEs": "Si el creyente supiera el castigo que hay junto a Allah, nadie anhelaría Su Paraíso; y si el incrédulo supiera la misericordia que hay junto a Allah, nadie desesperaría de Su Paraíso.",
    "explanationFr": "Si le croyant savait le châtiment qui est auprès d'Allah, nul n'aspirerait à Son Paradis ; et si le mécréant savait la miséricorde qui est auprès d'Allah, nul ne désespérerait de Son Paradis.",
    "explanationEn": "If the believer knew the punishment that is with Allah, no one would hope for His Paradise; and if the disbeliever knew the mercy that is with Allah, no one would despair of His Paradise.",
    "note": "صحيح مسلم (2755) · صحيح",
    "noteEs": "Sahih Muslim 2755 · Sahih",
    "noteFr": "Sahih Muslim 2755 · Sahih",
    "noteEn": "Sahih Muslim 2755 · Sahih",
    "sharhAr": "يَجْمَعُ هَذَا الْحَدِيثُ بَيْنَ الْخَوْفِ وَالرَّجَاءِ: لَوْ عَلِمَ الْمُؤْمِنُ حَقِيقَةَ عُقُوبَةِ اللَّهِ لَمَا طَمِعَ فِي الْجَنَّةِ اعْتِمَادًا عَلَى عَمَلِهِ، وَلَوْ عَلِمَ الْكَافِرُ سَعَةَ رَحْمَةِ اللَّهِ لَمَا يَئِسَ مِنْهَا. فَيَنْبَغِي لِلْعَبْدِ أَنْ يَسِيرَ إِلَى اللَّهِ بَيْنَ الْخَوْفِ وَالرَّجَاءِ، فَلَا يَأْمَنُ مَكْرَهُ وَلَا يَقْنَطُ مِنْ رَحْمَتِهِ.",
    "sharhEs": "El hadiz reúne temor y esperanza: si el creyente conociera la realidad del castigo de Allah no confiaría en sus obras para alcanzar el Paraíso, y si el incrédulo conociera lo amplio de la misericordia de Allah no desesperaría. Por eso el siervo debe caminar hacia Allah entre el temor y la esperanza: ni sentirse a salvo de Su plan ni perder la esperanza en Su misericordia.",
    "sharhFr": "Le hadith réunit crainte et espérance : si le croyant connaissait la réalité du châtiment d'Allah, il ne se fierait pas à ses œuvres pour atteindre le Paradis, et si le mécréant connaissait l'immensité de la miséricorde d'Allah, il ne désespérerait pas. C'est pourquoi le serviteur doit marcher vers Allah entre la crainte et l'espérance : ni se sentir à l'abri de Son plan ni perdre l'espoir en Sa miséricorde.",
    "sharhEn": "The hadith joins fear and hope: if the believer knew the reality of Allah's punishment he would not rely on his deeds to reach Paradise, and if the disbeliever knew the vastness of Allah's mercy he would not despair. That is why the servant must walk toward Allah between fear and hope: neither feeling safe from His plan nor losing hope in His mercy.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 64,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "يَقُولُ اللَّهُ تَعَالَى أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلأٍ ذَكَرْتُهُ فِي مَلأٍ خَيْرٍ مِنْهُمْ، وَإِنْ تَقَرَّبَ إِلَىَّ بِشِبْرٍ تَقَرَّبْتُ إِلَيْهِ ذِرَاعًا، وَإِنْ تَقَرَّبَ إِلَىَّ ذِرَاعًا تَقَرَّبْتُ إِلَيْهِ بَاعًا، وَإِنْ أَتَانِي يَمْشِي أَتَيْتُهُ هَرْوَلَةً",
    "explanationEs": "Allah, el Altísimo, dice: «Yo estoy según la opinión que Mi siervo tiene de Mí, y estoy con él cuando Me recuerda. Si Me recuerda en su interior, lo recuerdo en Mí; si Me recuerda en un grupo, lo recuerdo en un grupo mejor. Si se acerca a Mí un palmo, me acerco a él un codo; si se acerca un codo, me acerco una braza; y si viene a Mí caminando, voy a él corriendo.»",
    "explanationFr": "Allah, le Très-Haut, dit : « Je suis selon l'opinion que Mon serviteur a de Moi, et Je suis avec lui lorsqu'il Me mentionne. S'il Me mentionne en lui-même, Je le mentionne en Moi-même ; s'il Me mentionne dans une assemblée, Je le mentionne dans une assemblée meilleure. S'il s'approche de Moi d'un empan, Je m'approche de lui d'une coudée ; s'il s'approche d'une coudée, Je m'approche d'une brasse ; et s'il vient à Moi en marchant, Je vais à lui en courant. »",
    "explanationEn": "Allah, the Most High, says: “I am as My servant thinks of Me, and I am with him when he remembers Me. If he remembers Me within himself, I remember him within Myself; if he remembers Me in a gathering, I remember him in a better gathering. If he draws near to Me a hand's span, I draw near to him an arm's length; if he draws near an arm's length, I draw near a fathom; and if he comes to Me walking, I go to him running.”",
    "note": "صحيح البخاري (7405) · صحيح",
    "noteEs": "Sahih al-Bujari 7405 · Sahih",
    "noteFr": "Sahih al-Bukhari 7405 · Sahih",
    "noteEn": "Sahih al-Bukhari 7405 · Sahih",
    "sharhAr": "يَقُولُ اللَّهُ تَعَالَى فِي الْحَدِيثِ الْقُدُسِيِّ: «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي»، أَيْ أُعَامِلُهُ عَلَى حَسَبِ ظَنِّهِ بِي؛ فَمَنْ ظَنَّ بِرَبِّهِ خَيْرًا مَعَ حُسْنِ الْعَمَلِ وَجَدَ خَيْرًا. وَفِيهِ فَضْلُ الذِّكْرِ وَقُرْبُ اللَّهِ مِنْ ذَاكِرِهِ، وَأَنَّ مَنْ تَقَرَّبَ إِلَى اللَّهِ بِقَلِيلٍ أَقْبَلَ اللَّهُ عَلَيْهِ بِأَكْثَرَ مِنْهُ، حَتَّى إِذَا أَتَاهُ يَمْشِي أَتَاهُ هَرْوَلَةً، وَهَذَا كِنَايَةٌ عَنْ سُرْعَةِ الْإِثَابَةِ وَالْقَبُولِ.",
    "sharhEs": "Allah dice en el hadiz qudsi: «Yo estoy según la opinión que Mi siervo tiene de Mí», es decir, lo trato conforme a lo que piensa de Mí; quien piensa bien de su Señor y obra bien, encuentra bien. Muestra el mérito del recuerdo y la cercanía de Allah a quien Lo recuerda, y que a quien se acerca poco, Allah se le acerca más; si viene caminando, Él va corriendo, expresión de la rapidez con que recompensa y acepta.",
    "sharhFr": "Allah dit dans le hadith qudsi : « Je suis selon l'opinion que Mon serviteur a de Moi », c'est-à-dire que Je le traite selon ce qu'il pense de Moi ; celui qui pense du bien de son Seigneur et agit bien, trouve le bien. Cela montre le mérite du rappel et la proximité d'Allah envers celui qui Le mentionne, et qu'à celui qui s'approche peu, Allah s'approche davantage ; s'il vient en marchant, Il va en courant, expression de la rapidité avec laquelle Il récompense et accepte.",
    "sharhEn": "Allah says in the hadith qudsi: “I am as My servant thinks of Me,” that is, I treat him according to what he thinks of Me; whoever thinks well of his Lord and does good, finds good. It shows the merit of remembrance and Allah's nearness to whoever remembers Him, and that to whoever draws near a little, Allah draws nearer; if he comes walking, He goes running, an expression of the speed with which He rewards and accepts.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 65
   },
   {
    "text": "جَعَلَ اللَّهُ الرَّحْمَةَ مِائَةَ جُزْءٍ، فَأَمْسَكَ عِنْدَهُ تِسْعَةً وَتِسْعِينَ جُزْءًا، وَأَنْزَلَ فِي الْأَرْضِ جُزْءًا وَاحِدًا، فَمِنْ ذَلِكَ الْجُزْءِ يَتَرَاحَمُ الْخَلْقُ، حَتَّى تَرْفَعَ الْفَرَسُ حَافِرَهَا عَنْ وَلَدِهَا خَشْيَةَ أَنْ تُصِيبَهُ",
    "explanationEs": "Allah dividió la misericordia en cien partes; retuvo noventa y nueve junto a Él y envió una sola parte a la tierra; de esa parte se compadecen las criaturas, hasta el punto de que la yegua levanta su pezuña de su cría por temor a lastimarla.",
    "explanationFr": "Allah a divisé la miséricorde en cent parts ; Il en a retenu quatre-vingt-dix-neuf auprès de Lui et n'a envoyé qu'une seule part sur la terre ; c'est de cette part que les créatures se montrent compatissantes, au point que la jument lève son sabot de son petit par crainte de lui faire mal.",
    "explanationEn": "Allah divided mercy into one hundred parts; He kept ninety-nine with Him and sent down only one part to earth; from that part creatures show compassion, to the point that the mare lifts her hoof from her foal for fear of hurting it.",
    "note": "صحيح البخاري (6000) · صحيح",
    "noteEs": "Sahih al-Bujari 6000 · Sahih",
    "noteFr": "Sahih al-Bukhari 6000 · Sahih",
    "noteEn": "Sahih al-Bukhari 6000 · Sahih",
    "sharhAr": "جَعَلَ اللَّهُ الرَّحْمَةَ مِائَةَ جُزْءٍ، أَنْزَلَ مِنْهَا جُزْءًا وَاحِدًا إِلَى الْأَرْضِ، فَبِهِ تَتَرَاحَمُ الْخَلَائِقُ حَتَّى تَرْفَعَ الدَّابَّةُ حَافِرَهَا عَنْ وَلَدِهَا خَشْيَةَ أَنْ تُصِيبَهُ، وَادَّخَرَ تِسْعَةً وَتِسْعِينَ يَرْحَمُ بِهَا عِبَادَهُ يَوْمَ الْقِيَامَةِ. فَإِذَا كَانَ هَذَا مِنْ جُزْءٍ وَاحِدٍ فَكَيْفَ بِرَحْمَةِ اللَّهِ الْكَامِلَةِ؟ وَهَذَا يَبْعَثُ الرَّجَاءَ وَحُسْنَ الظَّنِّ بِاللَّهِ.",
    "sharhEs": "Allah dispuso la misericordia en cien partes: envió una sola a la tierra, con la que se compadecen las criaturas hasta el punto de que la yegua levanta su pezuña de su cría por temor a lastimarla, y reservó noventa y nueve con las que tendrá misericordia de Sus siervos el Día del Juicio. Si esto es una parte, ¿cómo será Su misericordia completa? Esto despierta la esperanza y la buena opinión de Allah.",
    "sharhFr": "Allah a disposé la miséricorde en cent parts : Il n'en a envoyé qu'une seule sur la terre, par laquelle les créatures se montrent compatissantes au point que la jument lève son sabot de son petit par crainte de lui faire mal, et Il en a réservé quatre-vingt-dix-neuf avec lesquelles Il fera miséricorde à Ses serviteurs le Jour du Jugement. Si ceci n'est qu'une part, comment sera Sa miséricorde complète ? Cela éveille l'espérance et la bonne opinion d'Allah.",
    "sharhEn": "Allah arranged mercy in one hundred parts: He sent down only one to earth, through which creatures show compassion to the point that the mare lifts her hoof from her foal for fear of hurting it, and He reserved ninety-nine with which He will have mercy on His servants on the Day of Judgement. If this is only one part, how will His complete mercy be? It awakens hope and good opinion of Allah.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 66
   },
   {
    "text": "قَالَ ابْنُ الْقَيِّمِ: «الْقَلْبُ فِي سَيْرِهِ إِلَى اللَّهِ عَزَّ وَجَلَّ بِمَنْزِلَةِ الطَّائِرِ، فَالْمَحَبَّةُ رَأْسُهُ، وَالْخَوْفُ وَالرَّجَاءُ جَنَاحَاهُ».",
    "explanationEs": "Ibn al-Qayyim dijo: «El corazón, en su viaje hacia Allah, es como un ave: el amor es su cabeza, y el temor y la esperanza son sus dos alas».",
    "explanationFr": "Ibn al-Qayyim a dit : « Le cœur, dans son voyage vers Allah, est comme un oiseau : l'amour est sa tête, et la crainte et l'espérance sont ses deux ailes ».",
    "explanationEn": "Ibn al-Qayyim said: “The heart, in its journey toward Allah, is like a bird: love is its head, and fear and hope are its two wings.”",
    "note": "مَدَارِجُ السَّالِكِينَ (بِالْمَعْنَى)",
    "noteEs": "Madarij as-Salikin (sentido)",
    "noteFr": "Madarij as-Salikin (sens)",
    "noteEn": "Madarij as-Salikin (meaning)",
    "itemNumber": 67,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اذْكُرْ ذَنْبَكَ فَيَخَافَ قَلْبُكَ، ثُمَّ اذْكُرْ رَحْمَةَ اللَّهِ فَيَرْجُوَ، وَقُلْ: «يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ».",
    "explanationEs": "Recuerda tu pecado para que tu corazón tema, luego recuerda la misericordia de Allah para que espere, y di: «Oh Transformador de los corazones, afirma mi corazón en Tu religión».",
    "explanationFr": "Rappelle-toi ton péché pour que ton cœur craigne, puis rappelle-toi la miséricorde d'Allah pour qu'il espère, et dis : « Ô Celui qui transforme les cœurs, affermis mon cœur dans Ta religion ».",
    "explanationEn": "Remember your sin so that your heart fears, then remember Allah's mercy so that it hopes, and say: “O Turner of hearts, make my heart firm upon Your religion.”",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 68,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_rida",
  "titleAr": "الرِّضَا",
  "titleEs": "Satisfacción con Allah",
  "titleFr": "Satisfaction envers Allah",
  "titleEn": "Contentment with Allah",
  "stage": "rida",
  "descAr": "طمأنينة القلب بقضاء الله وقدره وبما قسم له",
  "descEs": "La serenidad del corazón ante el decreto de Allah y lo que Él ha repartido",
  "descFr": "La sérénité du cœur face au décret d'Allah et à ce qu'Il a réparti",
  "descEn": "The serenity of the heart in the face of Allah's decree and what He has allotted",
  "duas": [
   [
    "munajat",
    "confianza"
   ],
   [
    "munajat",
    "guia"
   ],
   [
    "munajat",
    "final"
   ]
  ],
  "items": [
   {
    "sharhAr": "جَزَاءُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا، وَأَعْظَمُ مِنْ ذَلِكَ رِضَا اللَّهِ عَنْهُمْ وَرِضَاهُمْ عَنْهُ، وَذَلِكَ لِمَنْ خَشِيَ رَبَّهُ.",
    "sharhEs": "La recompensa de quienes creen y obran bien: jardines del Edén con ríos y morada eterna; y mayor aún, que Allah esté complacido con ellos y ellos con Él. Eso es para quien teme a su Señor.",
    "sharhFr": "La récompense de ceux qui croient et font le bien : des jardins d'Éden avec des rivières et une demeure éternelle ; et plus grand encore, qu'Allah soit satisfait d'eux et eux de Lui. Cela est pour celui qui craint son Seigneur.",
    "sharhEn": "The reward of those who believe and do good: gardens of Eden with rivers and an eternal abode; and greater still, that Allah is pleased with them and they with Him. That is for whoever fears his Lord.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿جَزَآؤُهُمۡ عِندَ رَبِّهِمۡ جَنَّٰتُ عَدۡنٖ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ خَٰلِدِينَ فِيهَآ أَبَدٗاۖ رَّضِيَ ٱللَّهُ عَنۡهُمۡ وَرَضُواْ عَنۡهُۚ ذَٰلِكَ لِمَنۡ خَشِيَ رَبَّهُۥ﴾",
    "explanationEs": "Ellos recibirán como recompensa de su Señor Jardines del Edén por donde corren ríos, en los que estarán eternamente. Dios estará complacido con ellos y ellos lo estarán con Él. Esto es lo que aguarda a quienes hayan tenido temor de Dios. (98:8) — Traducción de Isa García",
    "explanationEn": "Their reward with their Lord is Gardens of Eternity under which rivers flow, abiding therein forever. Allah is pleased with them and they are pleased with Him. This is for those who fear their Lord. (98:8) — Translation by Rowwad Translation Center",
    "explanationFr": "En récompense de leur foi, ils seront admis auprès de leur Seigneur dans les jardins d’Eden traversés de rivières, entièrement satisfaits d’Allah qui sera Lui-même satisfait d’eux. Voilà comment ceux qui craignent leur Seigneur seront récompensés pour l’éternité. (98:8) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَيِّنَةِ (98:8)",
    "noteEs": "Sura Al-Bayyina (98:8)",
    "noteFr": "Sourate Al-Bayyina (98:8)",
    "noteEn": "Surah Al-Bayyina (98:8)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/098008.mp3"
    ],
    "isAyah": true,
    "itemNumber": 69,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "يُنَادَى الْمُؤْمِنُ عِنْدَ مَوْتِهِ أَوْ يَوْمَ الْقِيَامَةِ: يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ، أَيِ السَّاكِنَةُ بِالْإِيمَانِ وَذِكْرِ اللَّهِ، ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً بِمَا أَعْطَاكِ مَرْضِيَّةً عِنْدَهُ، وَادْخُلِي فِي عِبَادِي وَادْخُلِي جَنَّتِي.",
    "sharhEs": "Al creyente se le llama al morir o el Día del Juicio: «¡Oh alma serena!», sosegada por la fe y el recuerdo de Allah, «vuelve a tu Señor complacida, y complacida a Su vista; entra entre Mis siervos y entra en Mi Paraíso».",
    "sharhFr": "Au croyant on dit à la mort ou le Jour du Jugement : « Ô âme apaisée ! », rassérénée par la foi et le rappel d'Allah, « retourne vers ton Seigneur, satisfaite et agréée ; entre parmi Mes serviteurs et entre dans Mon Paradis ».",
    "sharhEn": "To the believer it is said at death or on the Day of Judgement: “O tranquil soul!”, calmed by faith and the remembrance of Allah, “return to your Lord, well-pleased and pleasing; enter among My servants and enter My Paradise.”",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةٗ مَّرۡضِيَّةٗ﴾",
    "explanationEs": "[Le será dicho al creyente:] “¡Oh, alma que estás en paz con tu Señor! Vuelve a la vera de tu Señor complacida, porque Dios está complacido contigo, (89:27-28) — Traducción de Isa García",
    "explanationEn": "[It will be said to the believer,] “O tranquil soul! Return to your Lord, well pleased and pleasing [to Him]. (89:27-28) — Translation by Rowwad Translation Center",
    "explanationFr": "« Quant à toi, âme sereine et apaisée ! Retourne à ton Seigneur satisfaite et agréée ! (89:27-28) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْفَجْرِ (89:27-28)",
    "noteEs": "Sura Al-Fajr (89:27-28)",
    "noteFr": "Sourate Al-Fajr (89:27-28)",
    "noteEn": "Surah Al-Fajr (89:27-28)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/089027.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/089028.mp3"
    ],
    "isAyah": true,
    "itemNumber": 70
   },
   {
    "sharhAr": "يَقُولُ اللَّهُ يَوْمَ الْقِيَامَةِ: هَذَا يَوْمٌ يَنْفَعُ الصَّادِقِينَ صِدْقُهُمْ، لَهُمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا، رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ، ذَلِكَ الْفَوْزُ الْعَظِيمُ.",
    "sharhEs": "Allah dirá el Día del Juicio: este es el día en que su sinceridad beneficia a los sinceros; tendrán jardines con ríos donde permanecerán por siempre, Allah complacido con ellos y ellos con Él: ese es el gran triunfo.",
    "sharhFr": "Allah dira le Jour du Jugement : voici le jour où leur sincérité profite aux sincères ; ils auront des jardins avec des rivières où ils demeureront à jamais, Allah satisfait d'eux et eux de Lui : tel est le grand succès.",
    "sharhEn": "Allah will say on the Day of Judgement: this is the day when their sincerity benefits the sincere; they will have gardens with rivers wherein they will remain forever, Allah pleased with them and they with Him: that is the great success.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿قَالَ ٱللَّهُ هَٰذَا يَوۡمُ يَنفَعُ ٱلصَّٰدِقِينَ صِدۡقُهُمۡۚ لَهُمۡ جَنَّٰتٞ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ خَٰلِدِينَ فِيهَآ أَبَدٗاۖ رَّضِيَ ٱللَّهُ عَنۡهُمۡ وَرَضُواْ عَنۡهُۚ ذَٰلِكَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ﴾",
    "explanationEs": "Dios dirá [el Día del Juicio]: “Este es el día en que los sinceros disfrutarán su sinceridad. Tendrán jardines por donde corren ríos, en los que estarán por toda la eternidad. Dios estará complacido con ellos y ellos con Él. Esa será la bienaventuranza. (5:119) — Traducción de Isa García",
    "explanationEn": "Allah will say, “This is the Day when the truthfulness of the truthful will benefit them; they will have gardens under which rivers flow, abiding therein forever. Allah is pleased with them and they are pleased with Him. That is the supreme triumph.” (5:119) — Translation by Rowwad Translation Center",
    "explanationFr": "Allah dira : « Voici venu le Jour où les croyants sincères recueilleront les fruits de leur foi. » Ils seront admis dans des jardins traversés de rivières où ils demeureront à jamais, agréés par Allah et entièrement satisfaits de Lui. Voilà le bonheur suprême. (5:119) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْمَائِدَةِ (5:119)",
    "noteEs": "Sura Al-Maida (5:119)",
    "noteFr": "Sourate Al-Ma'ida (5:119)",
    "noteEn": "Surah Al-Ma'ida (5:119)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/005119.mp3"
    ],
    "isAyah": true,
    "itemNumber": 71
   },
   {
    "text": "ذَاقَ طَعْمَ الإِيمَانِ مَنْ رَضِيَ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ رَسُولاً",
    "explanationEs": "Ha probado el sabor de la fe quien se complace con Allah como Señor, con el Islam como religión y con Muhammad como Mensajero.",
    "explanationFr": "A goûté la saveur de la foi celui qui se satisfait d'Allah comme Seigneur, de l'islam comme religion et de Muhammad comme Messager.",
    "explanationEn": "He has tasted the flavour of faith who is content with Allah as Lord, with Islam as religion and with Muhammad as Messenger.",
    "note": "صحيح مسلم (34) · صحيح",
    "noteEs": "Sahih Muslim 34 · Sahih",
    "noteFr": "Sahih Muslim 34 · Sahih",
    "noteEn": "Sahih Muslim 34 · Sahih",
    "sharhAr": "الرِّضَا بِاللَّهِ رَبًّا يَعْنِي الِاكْتِفَاءَ بِهِ وَحْدَهُ وَالتَّسْلِيمَ لِحُكْمِهِ، وَبِالْإِسْلَامِ دِينًا يَعْنِي الِانْقِيَادَ لِشَرِيعَتِهِ، وَبِمُحَمَّدٍ ﷺ رَسُولًا يَعْنِي طَاعَتَهُ وَاتِّبَاعَهُ. وَمَنْ تَحَقَّقَتْ فِيهِ هَذِهِ الثَّلَاثَةُ ذَاقَ طَعْمَ الْإِيمَانِ، لِأَنَّ الْقَلْبَ إِذَا رَضِيَ سَكَنَ وَاطْمَأَنَّ وَوَجَدَ لَذَّةً فِي الطَّاعَةِ مَهْمَا كَانَتِ الْأَحْوَالُ.",
    "sharhEs": "Complacerse con Allah como Señor significa conformarse solo con Él y someterse a Su decreto; con el Islam como religión, acatar Su ley; con Muhammad ﷺ como Mensajero, obedecerlo y seguirlo. Quien reúne estas tres cosas prueba el sabor de la fe, pues el corazón que se complace se sosiega y encuentra gusto en la obediencia sean cuales sean las circunstancias.",
    "sharhFr": "Se satisfaire d'Allah comme Seigneur signifie se contenter de Lui seul et se soumettre à Son décret ; de l'islam comme religion, se conformer à Sa loi ; de Muhammad ﷺ comme Messager, lui obéir et le suivre. Celui qui réunit ces trois choses goûte la saveur de la foi, car le cœur qui se satisfait s'apaise et trouve du goût à l'obéissance quelles que soient les circonstances.",
    "sharhEn": "Being content with Allah as Lord means being satisfied with Him alone and submitting to His decree; with Islam as religion, conforming to His law; with Muhammad ﷺ as Messenger, obeying him and following him. Whoever combines these three tastes the flavour of faith, for the content heart finds calm and enjoyment in obedience whatever the circumstances.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 72,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "إِنَّ عِظَمَ الْجَزَاءِ مَعَ عِظَمِ الْبَلَاءِ وَإِنَّ اللَّهَ إِذَا أَحَبَّ قَوْمًا ابْتَلَاهُمْ فَمَنْ رَضِيَ فَلَهُ الرِّضَا وَمَنْ سَخِطَ فَلَهُ السَّخَطُ",
    "explanationEs": "La gran recompensa viene con la gran prueba; y cuando Allah ama a un pueblo, lo pone a prueba. Quien se complace, obtiene la complacencia; y quien se disgusta, obtiene el disgusto.",
    "explanationFr": "La grande récompense vient avec la grande épreuve ; et quand Allah aime un peuple, Il l'éprouve. Celui qui se satisfait obtient la satisfaction ; et celui qui se fâche obtient la colère.",
    "explanationEn": "Great reward comes with great trial; and when Allah loves a people, He tests them. Whoever is content obtains contentment; and whoever is displeased obtains displeasure.",
    "note": "الترمذي 2396 · حسن",
    "noteEs": "At-Tirmidhi 2396 · Hasan",
    "noteFr": "At-Tirmidhi 2396 · Hasan",
    "noteEn": "At-Tirmidhi 2396 · Hasan",
    "sharhAr": "يُبَيِّنُ الْحَدِيثُ سُنَّةً إِلَهِيَّةً: كُلَّمَا عَظُمَ الْبَلَاءُ عَظُمَ الْجَزَاءُ لِمَنْ صَبَرَ وَرَضِيَ، وَالِابْتِلَاءُ قَدْ يَكُونُ عَلَامَةَ مَحَبَّةِ اللَّهِ لِعَبْدِهِ لِيُطَهِّرَهُ وَيَرْفَعَ دَرَجَتَهُ. فَمَنْ رَضِيَ بِقَضَاءِ اللَّهِ فَلَهُ الرِّضَا وَالثَّوَابُ، وَمَنْ سَخِطَ فَلَهُ السَّخَطُ، وَلَا يَرُدُّ سَخَطُهُ الْقَدَرَ بَلْ يَحْرِمُهُ الْأَجْرَ.",
    "sharhEs": "El hadiz muestra una norma divina: cuanto mayor es la prueba, mayor la recompensa para quien es paciente y se complace; la prueba puede ser señal del amor de Allah, que así purifica al siervo y eleva su rango. Quien se complace con el decreto obtiene complacencia y recompensa; quien se disgusta obtiene disgusto, y su enojo no cambia el decreto sino que le priva de la recompensa.",
    "sharhFr": "Le hadith montre une règle divine : plus l'épreuve est grande, plus la récompense l'est pour celui qui est patient et se satisfait ; l'épreuve peut être un signe de l'amour d'Allah, qui purifie ainsi le serviteur et élève son rang. Celui qui se satisfait du décret obtient satisfaction et récompense ; celui qui se fâche obtient la colère, et son courroux ne change pas le décret mais le prive de la récompense.",
    "sharhEn": "The hadith shows a divine rule: the greater the trial, the greater the reward for one who is patient and content; the trial may be a sign of Allah's love, by which He purifies the servant and raises his rank. Whoever is content with the decree obtains contentment and reward; whoever is displeased obtains displeasure, and his anger does not change the decree but deprives him of the reward.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 73
   },
   {
    "text": "الرِّضَا سُكُونُ الْقَلْبِ تَحْتَ مَجَارِي الْأَقْدَارِ، وَهُوَ أَعْلَى مِنَ الصَّبْرِ؛ فَالصَّابِرُ يَكْرَهُ مَا نَزَلَ بِهِ وَيَثْبُتُ، وَالرَّاضِي تَطْمَئِنُّ نَفْسُهُ.",
    "explanationEs": "La satisfacción es la calma del corazón ante los decretos; va más allá de la paciencia: el paciente soporta lo que le disgusta, el satisfecho encuentra paz.",
    "explanationFr": "La satisfaction est le calme du cœur face aux décrets ; elle va au-delà de la patience : le patient supporte ce qui lui déplaît, le satisfait y trouve la paix.",
    "explanationEn": "Contentment is the calm of the heart in the face of decrees; it goes beyond patience: the patient bears what displeases him, the content finds peace in it.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 74,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "عِنْدَ أَوَّلِ مَا يُكَدِّرُكَ الْيَوْمَ قُلْ: «قَدَّرَ اللَّهُ وَمَا شَاءَ فَعَلَ» وَاسْأَلْهُ الرِّضَا.",
    "explanationEs": "Ante lo primero que te contrarie hoy, di «Qaddara Allāhu wa mā shāʾa faʿal» y pídele la satisfacción.",
    "explanationFr": "Face à la première chose qui te contrariera aujourd'hui, dis « Qaddara Allahu wa ma sha'a fa'al » et demande-Lui la satisfaction.",
    "explanationEn": "At the first thing that vexes you today, say “Qaddara Allahu wa ma sha'a fa'al” and ask Him for contentment.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 75,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_yaqin",
  "titleAr": "الْيَقِينُ",
  "titleEs": "Certeza",
  "titleFr": "Certitude",
  "titleEn": "Certainty",
  "stage": "yaqin",
  "descAr": "العلم الراسخ الذي لا يخالطه شك، فتطمئن به القلوب",
  "descEs": "El conocimiento firme sin sombra de duda, que da serenidad al corazón",
  "descFr": "La connaissance ferme sans ombre de doute, qui donne sérénité au cœur",
  "descEn": "Firm knowledge without a shadow of doubt, which gives serenity to the heart",
  "duas": [
   [
    "munajat",
    "guia"
   ],
   [
    "azkar",
    "sabah"
   ],
   [
    "azkar",
    "masaa"
   ]
  ],
  "items": [
   {
    "sharhAr": "فِي الْأَرْضِ وَفِي أَنْفُسِ النَّاسِ آيَاتٌ دَالَّةٌ عَلَى عَظَمَةِ اللَّهِ وَقُدْرَتِهِ، يَسْتَفِيدُ مِنْهَا الْمُوقِنُونَ الَّذِينَ تَأَمَّلُوا، فَيَزْدَادُ يَقِينُهُمْ؛ وَفِي خَلْقِ الْإِنْسَانِ نَفْسِهِ مَا يَدْعُو إِلَى النَّظَرِ وَالِاعْتِبَارِ.",
    "sharhEs": "En la tierra y en las propias personas hay signos que indican la grandeza y el poder de Allah, de los que se benefician los que tienen certeza y reflexionan, aumentando su convicción; en la creación del propio ser humano hay mucho que invita a observar y a meditar.",
    "sharhFr": "Sur la terre et dans les personnes elles-mêmes il y a des signes qui indiquent la grandeur et la puissance d'Allah, dont profitent ceux qui ont de la certitude et réfléchissent, accroissant leur conviction ; dans la création de l'être humain lui-même il y a beaucoup à observer et à méditer.",
    "sharhEn": "On the earth and in people themselves there are signs that indicate Allah's greatness and power, from which those with certainty benefit and reflect, increasing their conviction; in the creation of the human being himself there is much that invites observation and meditation.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَفِي ٱلۡأَرۡضِ ءَايَٰتٞ لِّلۡمُوقِنِينَ وَفِيٓ أَنفُسِكُمۡۚ أَفَلَا تُبۡصِرُونَ﴾",
    "explanationEs": "En la Tierra hay signos para quienes tienen certeza interior. También en ustedes mismos. ¿Es que no ven? (51:20-21) — Traducción de Isa García",
    "explanationEn": "On earth there are signs for those who are certain in faith, and also in your own selves. Do you not see? (51:20-21) — Translation by Rowwad Translation Center",
    "explanationFr": "Il est sur terre bien des signes pour ceux qui croient avec certitude, mais aussi en vous-mêmes. Ne voyez-vous donc pas ? (51:20-21) — Traduction de Rashid Maash",
    "note": "سُورَةُ الذَّارِيَاتِ (51:20-21)",
    "noteEs": "Sura Adh-Dhariyat (51:20-21)",
    "noteFr": "Sourate Adh-Dhariyat (51:20-21)",
    "noteEn": "Surah Adh-Dhariyat (51:20-21)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/051020.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/051021.mp3"
    ],
    "isAyah": true,
    "itemNumber": 76,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "جَعَلَ اللَّهُ مِنْ بَنِي إِسْرَائِيلَ أَئِمَّةً يَهْدُونَ بِأَمْرِهِ لَمَّا صَبَرُوا وَكَانُوا بِآيَاتِهِ يُوقِنُونَ، فَالصَّبْرُ وَالْيَقِينُ بِهِمَا تُنَالُ الْإِمَامَةُ فِي الدِّينِ.",
    "sharhEs": "Allah hizo de entre los hijos de Israel guías que orientan por Su orden cuando fueron pacientes y tuvieron certeza en Sus signos: con la paciencia y la certeza se alcanza el liderazgo en la religión.",
    "sharhFr": "Allah a fait parmi les fils d'Israël des guides qui orientent par Son ordre lorsqu'ils furent patients et eurent la certitude de Ses signes : par la patience et la certitude on atteint la direction dans la religion.",
    "sharhEn": "Allah made among the Children of Israel leaders guiding by His command when they were patient and had certainty in His signs: through patience and certainty, leadership in religion is attained.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَجَعَلۡنَا مِنۡهُمۡ أَئِمَّةٗ يَهۡدُونَ بِأَمۡرِنَا لَمَّا صَبَرُواْۖ وَكَانُواْ بِـَٔايَٰتِنَا يُوقِنُونَ﴾",
    "explanationEs": "Hice de algunos de ellos líderes ejemplares para guiar [a la gente] por Mi voluntad, por haber sido pacientes y tenido certeza en Mis signos. (32:24) — Traducción de Isa García",
    "explanationEn": "We made some of them leaders, guiding by Our command, because they observed patience and firmly believed in Our signs. (32:24) — Translation by Rowwad Translation Center",
    "explanationFr": "Nous avons suscité parmi eux des chefs spirituels qui, conformément à Nos commandements, appelèrent leurs fidèles à Notre culte tant qu’ils firent preuve de constance et crurent fermement en Nos signes. (32:24) — Traduction de Rashid Maash",
    "note": "سُورَةُ السَّجْدَةِ (32:24)",
    "noteEs": "Sura As-Sajda (32:24)",
    "noteFr": "Sourate As-Sajda (32:24)",
    "noteEn": "Surah As-Sajda (32:24)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/032024.mp3"
    ],
    "isAyah": true,
    "itemNumber": 77
   },
   {
    "sharhAr": "أَرَى اللَّهُ إِبْرَاهِيمَ مَلَكُوتَ السَّمَاوَاتِ وَالْأَرْضِ لِيَسْتَدِلَّ بِهَا عَلَى وَحْدَانِيَّةِ اللَّهِ وَيَكُونَ مِنَ الْمُوقِنِينَ، فَالنَّظَرُ فِي مَخْلُوقَاتِ اللَّهِ طَرِيقٌ إِلَى الْيَقِينِ.",
    "sharhEs": "Allah mostró a Ibrahim el reino de los cielos y la tierra para que dedujera la unicidad de Allah y fuera de los que tienen certeza: contemplar las criaturas de Allah es un camino hacia la certeza.",
    "sharhFr": "Allah montra à Ibrahim le royaume des cieux et de la terre afin qu'il en déduise l'unicité d'Allah et soit de ceux qui ont la certitude : contempler les créatures d'Allah est un chemin vers la certitude.",
    "sharhEn": "Allah showed Ibrahim the dominion of the heavens and the earth so that he would deduce the oneness of Allah and be among those with certainty: contemplating Allah's creatures is a path to certainty.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَكَذَٰلِكَ نُرِيٓ إِبۡرَٰهِيمَ مَلَكُوتَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَلِيَكُونَ مِنَ ٱلۡمُوقِنِينَ﴾",
    "explanationEs": "Así fue que le mostré a Abraham los milagros de los cielos y de la Tierra, para que fuera de los que creen con certeza. (6:75) — Traducción de Isa García",
    "explanationEn": "Thus We showed Abraham the dominion of the heavens and earth so that he would be of those who have certain faith. (6:75) — Translation by Rowwad Translation Center",
    "explanationFr": "C’est ainsi que Nous avons montré à Abraham l’immensité du royaume des cieux et de la terre afin de le raffermir dans sa foi. (6:75) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَنْعَامِ (6:75)",
    "noteEs": "Sura Al-Anam (6:75)",
    "noteFr": "Sourate Al-An'am (6:75)",
    "noteEn": "Surah Al-An'am (6:75)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/006075.mp3"
    ],
    "isAyah": true,
    "itemNumber": 78
   },
   {
    "text": "سَلُوا اللَّهَ الْعَفْوَ وَالْعَافِيَةَ فَإِنَّ أَحَدًا لَمْ يُعْطَ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْعَافِيَةِ",
    "explanationEs": "Pidan a Allah el perdón y el bienestar, pues a nadie se le ha dado, después de la certeza, nada mejor que el bienestar.",
    "explanationFr": "Demandez à Allah le pardon et le bien-être, car nul n'a reçu, après la certitude, rien de meilleur que le bien-être.",
    "explanationEn": "Ask Allah for forgiveness and well-being, for no one has been given, after certainty, anything better than well-being.",
    "note": "سنن الترمذي (3558) · حسن صحيح (الألباني)",
    "noteEs": "At-Tirmidhi 3558 · Hasan sahih",
    "noteFr": "At-Tirmidhi 3558 · Hasan sahih",
    "noteEn": "At-Tirmidhi 3558 · Hasan sahih",
    "sharhAr": "يُرْشِدُ النَّبِيُّ ﷺ إِلَى سُؤَالِ اللَّهِ الْعَفْوَ وَالْعَافِيَةَ، ثُمَّ يُبَيِّنُ أَنَّ أَفْضَلَ مَا يُعْطَاهُ الْعَبْدُ بَعْدَ الْيَقِينِ هُوَ الْعَافِيَةُ. وَالْيَقِينُ هُوَ الْإِيمَانُ الرَّاسِخُ الَّذِي لَا يَخَالِطُهُ شَكٌّ، وَهُوَ أَصْلُ كُلِّ خَيْرٍ فِي الْقَلْبِ، وَالْعَافِيَةُ تَشْمَلُ السَّلَامَةَ مِنَ الْأَسْقَامِ وَالْفِتَنِ فِي الدِّينِ وَالدُّنْيَا.",
    "sharhEs": "El Profeta ﷺ orienta a pedir a Allah perdón y bienestar, y explica que lo mejor que se concede al siervo después de la certeza es el bienestar. La certeza es la fe firme sin sombra de duda, raíz de todo bien en el corazón; el bienestar incluye la salud y la protección de las pruebas en la religión y en este mundo.",
    "sharhFr": "Le Prophète ﷺ oriente à demander à Allah pardon et bien-être, et explique que le meilleur qui soit accordé au serviteur après la certitude est le bien-être. La certitude est la foi ferme sans ombre de doute, racine de tout bien dans le cœur ; le bien-être inclut la santé et la protection des épreuves dans la religion et dans ce monde.",
    "sharhEn": "The Prophet ﷺ directs us to ask Allah for forgiveness and well-being, and explains that the best thing granted to the servant after certainty is well-being. Certainty is firm faith without a shadow of doubt, the root of all good in the heart; well-being includes health and protection from trials in religion and in this world.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 79,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "اذْهَبْ بِنَعْلَىَّ هَاتَيْنِ فَمَنْ لَقِيتَ مِنْ وَرَاءِ هَذَا الْحَائِطِ يَشْهَدُ أَنْ لَا إِلَهَ إِلاَّ اللَّهُ مُسْتَيْقِنًا بِهَا قَلْبُهُ فَبَشِّرْهُ بِالْجَنَّةِ",
    "explanationEs": "Ve con estas dos sandalias mías: a quien encuentres detrás de este muro atestiguando que no hay más dios que Allah con certeza en su corazón, anúnciale el Paraíso.",
    "explanationFr": "Va avec ces deux sandales à moi : celui que tu rencontreras derrière ce mur en témoignant qu'il n'y a de dieu qu'Allah avec certitude dans son cœur, annonce-lui le Paradis.",
    "explanationEn": "Go with these two sandals of mine: whoever you meet behind this wall testifying that there is no god but Allah with certainty in his heart, give him the glad tidings of Paradise.",
    "note": "صحيح مسلم (31) · صحيح",
    "noteEs": "Sahih Muslim 31 · Sahih",
    "noteFr": "Sahih Muslim 31 · Sahih",
    "noteEn": "Sahih Muslim 31 · Sahih",
    "sharhAr": "أَرْسَلَ النَّبِيُّ ﷺ أَبَا هُرَيْرَةَ بِنَعْلَيْهِ عَلَامَةً عَلَى صِدْقِهِ لِيُبَشِّرَ مَنْ لَقِيَهُ يَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ مُسْتَيْقِنًا بِهَا قَلْبُهُ بِالْجَنَّةِ. وَفِي الْحَدِيثِ أَنَّ الشَّهَادَةَ لَا تَنْفَعُ صَاحِبَهَا بِاللِّسَانِ فَقَطْ، بَلْ لَا بُدَّ مِنَ الْيَقِينِ وَالْإِخْلَاصِ وَالْعَمَلِ بِمُقْتَضَاهَا، وَهِيَ مِفْتَاحُ الْجَنَّةِ بِشُرُوطِهَا.",
    "sharhEs": "El Profeta ﷺ envió a Abu Hurayra con sus sandalias como señal de veracidad para anunciar el Paraíso a quien encontrara atestiguando que no hay más dios que Allah con certeza en su corazón. Muestra que la declaración no aprovecha solo con la lengua: hacen falta certeza, sinceridad y obrar conforme a ella; es la llave del Paraíso, con sus condiciones.",
    "sharhFr": "Le Prophète ﷺ envoya Abu Hurayra avec ses sandales comme signe de véracité pour annoncer le Paradis à celui qu'il rencontrerait en témoignant qu'il n'y a de dieu qu'Allah avec certitude dans son cœur. Cela montre que la déclaration ne profite pas seulement par la langue : il faut certitude, sincérité et agir en conséquence ; c'est la clé du Paradis, avec ses conditions.",
    "sharhEn": "The Prophet ﷺ sent Abu Hurayra with his sandals as a sign of truthfulness to announce Paradise to whoever he met testifying that there is no god but Allah with certainty in his heart. It shows that the declaration does not benefit through the tongue alone: certainty, sincerity and acting accordingly are needed; it is the key to Paradise, with its conditions.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 80
   },
   {
    "text": "مَا مِنْ أَحَدٍ يَشْهَدُ أَنْ لَا إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ صِدْقًا مِنْ قَلْبِهِ إِلاَّ حَرَّمَهُ اللَّهُ عَلَى النَّارِ",
    "explanationEs": "No hay nadie que atestigüe que no hay más dios que Allah y que Muhammad es el Mensajero de Allah, sinceramente desde su corazón, sin que Allah le prohíba el Fuego.",
    "explanationFr": "Nul ne témoigne qu'il n'y a de dieu qu'Allah et que Muhammad est le Messager d'Allah, sincèrement depuis son cœur, sans qu'Allah ne lui interdise le Feu.",
    "explanationEn": "No one testifies that there is no god but Allah and that Muhammad is the Messenger of Allah, sincerely from his heart, except that Allah forbids the Fire to him.",
    "note": "صحيح البخاري (128) · صحيح",
    "noteEs": "Sahih al-Bujari 128 · Sahih",
    "noteFr": "Sahih al-Bukhari 128 · Sahih",
    "noteEn": "Sahih al-Bukhari 128 · Sahih",
    "sharhAr": "يُبَيِّنُ النَّبِيُّ ﷺ أَنَّ مَنْ شَهِدَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ صَادِقًا مِنْ قَلْبِهِ حَرَّمَهُ اللَّهُ عَلَى النَّارِ، أَيْ حَرَّمَ عَلَيْهِ الْخُلُودَ فِيهَا. وَالصِّدْقُ يَقْتَضِي مُوَافَقَةَ الْقَلْبِ لِلِّسَانِ، وَيَتَحَقَّقُ بِالْعَمَلِ بِالْفَرَائِضِ وَتَرْكِ الْمَحَارِمِ، فَلَيْسَ الْمُرَادُ كَلِمَةً تُقَالُ دُونَ أَثَرٍ فِي الْحَيَاةِ.",
    "sharhEs": "El Profeta ﷺ explica que quien atestigua con sinceridad desde su corazón que no hay más dios que Allah y que Muhammad es Su Mensajero, Allah le prohíbe el Fuego, es decir, la permanencia eterna en él. La sinceridad exige que el corazón concuerde con la lengua y se cumple obrando lo obligatorio y evitando lo prohibido; no es una frase dicha sin efecto en la vida.",
    "sharhFr": "Le Prophète ﷺ explique que celui qui témoigne avec sincérité depuis son cœur qu'il n'y a de dieu qu'Allah et que Muhammad est Son Messager, Allah lui interdit le Feu, c'est-à-dire d'y demeurer éternellement. La sincérité exige que le cœur s'accorde avec la langue et s'accomplit en faisant l'obligatoire et en évitant l'interdit ; ce n'est pas une phrase dite sans effet sur la vie.",
    "sharhEn": "The Prophet ﷺ explains that whoever testifies with sincerity from his heart that there is no god but Allah and that Muhammad is His Messenger, Allah forbids the Fire to him, that is, abiding eternally in it. Sincerity requires that the heart agree with the tongue and is fulfilled by doing what is obligatory and avoiding what is forbidden; it is not a phrase said with no effect on life.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 81
   },
   {
    "text": "قَالَ ابْنُ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ: «الصَّبْرُ نِصْفُ الْإِيمَانِ، وَالْيَقِينُ الْإِيمَانُ كُلُّهُ».",
    "explanationEs": "Ibn Masud (que Allah esté complacido con él) dijo: «La paciencia es la mitad de la fe, y la certeza es la fe entera».",
    "explanationFr": "Ibn Mas'ud (qu'Allah soit satisfait de lui) a dit : « La patience est la moitié de la foi, et la certitude est la foi entière ».",
    "explanationEn": "Ibn Mas'ud (may Allah be pleased with him) said: “Patience is half of faith, and certainty is all of faith.”",
    "note": "أَثَرٌ عَنِ ابْنِ مَسْعُودٍ",
    "noteEs": "Dicho de Ibn Masud",
    "noteFr": "Parole d'Ibn Mas'ud",
    "noteEn": "Saying of Ibn Mas'ud",
    "itemNumber": 82,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "خُذْ دَقِيقَةً اللَّيْلَةَ وَاذْكُرْ مَوْقِفًا نَصَرَكَ اللَّهُ فِيهِ أَوْ لَطَفَ بِكَ، وَقُلْ: «رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ رَسُولًا».",
    "explanationEs": "Dedica un minuto esta noche a recordar una situación en la que Allah te ayudó o fue amable contigo, y di: «Me complazco con Allah como Señor, con el Islam como religión y con Muhammad como Mensajero».",
    "explanationFr": "Consacre une minute ce soir à te rappeler une situation où Allah t'a aidé ou a été bon envers toi, et dis : « Je me satisfais d'Allah comme Seigneur, de l'islam comme religion et de Muhammad comme Messager ».",
    "explanationEn": "Take a minute tonight to recall a situation in which Allah helped you or was kind to you, and say: “I am content with Allah as Lord, with Islam as religion and with Muhammad as Messenger.”",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 83,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_dhikr",
  "titleAr": "الذِّكْرُ",
  "titleEs": "Recuerdo de Allah",
  "titleFr": "Rappel d'Allah",
  "titleEn": "Remembrance of Allah",
  "stage": "dhikr",
  "descAr": "حياة القلب بدوام الاتصال بالله لسانًا وقلبًا",
  "descEs": "La vida del corazón: mantener el vínculo con Allah con la lengua y el corazón",
  "descFr": "La vie du cœur : maintenir le lien avec Allah par la langue et le cœur",
  "descEn": "The life of the heart: maintaining the bond with Allah through tongue and heart",
  "duas": [
   [
    "azkar",
    "sabah"
   ],
   [
    "azkar",
    "masaa"
   ],
   [
    "munajat",
    "alabanza"
   ]
  ],
  "items": [
   {
    "sharhAr": "بِذِكْرِ اللَّهِ تَسْكُنُ الْقُلُوبُ وَتَطْمَئِنُّ، فَالْقَلْبُ مَخْلُوقٌ لِيَعْرِفَ رَبَّهُ وَيَأْنَسَ بِهِ، وَلَا تَهْدَأُ الْقُلُوبُ إِلَّا بِهِ؛ وَالْمُرَادُ بِالذِّكْرِ ذِكْرُ اللِّسَانِ مَعَ حُضُورِ الْقَلْبِ وَتَدَبُّرُ الْقُرْآنِ.",
    "sharhEs": "Con el recuerdo de Allah los corazones se sosiegan y se tranquilizan: el corazón fue creado para conocer a su Señor y sentirse a gusto con Él, y solo en Él descansa. El recuerdo incluye el de la lengua con presencia del corazón y la reflexión sobre el Corán.",
    "sharhFr": "Par le rappel d'Allah les cœurs se rassérènent et s'apaisent : le cœur a été créé pour connaître son Seigneur et se sentir bien auprès de Lui, et ce n'est qu'en Lui qu'il se repose. Le rappel inclut celui de la langue avec présence du cœur et la réflexion sur le Coran.",
    "sharhEn": "Through the remembrance of Allah hearts find rest and calm: the heart was created to know its Lord and be at ease with Him, and only in Him does it rest. Remembrance includes that of the tongue with presence of heart and reflection on the Quran.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿ٱلَّذِينَ ءَامَنُواْ وَتَطۡمَئِنُّ قُلُوبُهُم بِذِكۡرِ ٱللَّهِۗ أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ﴾",
    "explanationEs": "Los corazones de los creyentes se sosiegan con el recuerdo de Dios. ¿Acaso no es con el recuerdo de Dios que se sosiegan los corazones? (13:28) — Traducción de Isa García",
    "explanationEn": "those who believe and whose hearts find tranquility in the remembrance of Allah, for indeed in the remembrance of Allah do hearts find tranquility. (13:28) — Translation by Rowwad Translation Center",
    "explanationFr": "ceux qui ont la foi et dont les cœurs s’apaisent à l’évocation d’Allah. C’est en effet dans l’évocation d’Allah que les cœurs trouvent véritablement la paix. (13:28) — Traduction de Rashid Maash",
    "note": "سُورَةُ الرَّعْدِ (13:28)",
    "noteEs": "Sura Ar-Raad (13:28)",
    "noteFr": "Sourate Ar-Ra'd (13:28)",
    "noteEn": "Surah Ar-Ra'd (13:28)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/013028.mp3"
    ],
    "isAyah": true,
    "itemNumber": 84,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "أَمَرَ اللَّهُ الْمُؤْمِنِينَ بِذِكْرِهِ كَثِيرًا وَبِتَسْبِيحِهِ بُكْرَةً وَأَصِيلًا، أَيْ فِي جَمِيعِ الْأَوْقَاتِ، وَوَعَدَهُمْ بِصَلَاةِ اللَّهِ وَمَلَائِكَتِهِ عَلَيْهِمْ لِيُخْرِجَهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ.",
    "sharhEs": "Allah ordena a los creyentes recordarLo mucho y glorificarLo mañana y tarde, es decir, en todo momento, y les promete que Él y Sus ángeles los bendecirán para sacarlos de las tinieblas a la luz.",
    "sharhFr": "Allah ordonne aux croyants de Le mentionner beaucoup et de Le glorifier matin et soir, c'est-à-dire en tout temps, et leur promet que Lui et Ses anges les béniront pour les faire sortir des ténèbres vers la lumière.",
    "sharhEn": "Allah commands the believers to remember Him often and glorify Him morning and evening, that is, at all times, and promises them that He and His angels will bless them to bring them out of darkness into light.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱذۡكُرُواْ ٱللَّهَ ذِكۡرٗا كَثِيرٗا وَسَبِّحُوهُ بُكۡرَةٗ وَأَصِيلًا﴾",
    "explanationEs": "¡Oh, creyentes! Tengan presente a Dios en todo momento, y glorifíquenlo por la mañana y por la tarde. (33:41-42) — Traducción de Isa García",
    "explanationEn": "O you who believe, remember Allah much, and glorify Him morning and evening. (33:41-42) — Translation by Rowwad Translation Center",
    "explanationFr": "Vous qui croyez ! Invoquez fréquemment le nom d’Allah. Célébrez Sa sainteté et Sa gloire matin et soir. (33:41-42) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَحْزَابِ (33:41-42)",
    "noteEs": "Sura Al-Ahzab (33:41-42)",
    "noteFr": "Sourate Al-Ahzab (33:41-42)",
    "noteEn": "Surah Al-Ahzab (33:41-42)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/033041.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/033042.mp3"
    ],
    "isAyah": true,
    "itemNumber": 85
   },
   {
    "sharhAr": "أُولُو الْأَلْبَابِ هُمُ الَّذِينَ يَذْكُرُونَ اللَّهَ فِي كُلِّ أَحْوَالِهِمْ، وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ فَيَقُولُونَ: رَبَّنَا مَا خَلَقْتَ هَذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ؛ فَالذِّكْرُ وَالْفِكْرُ طَرِيقَانِ لِمَعْرِفَةِ اللَّهِ.",
    "sharhEs": "Los de mente lúcida son quienes recuerdan a Allah en todo estado y reflexionan sobre la creación de los cielos y la tierra, y dicen: «Señor nuestro, no creaste esto en vano; glorificado seas, protégenos del castigo del Fuego». El recuerdo y la reflexión son dos caminos para conocer a Allah.",
    "sharhFr": "Les gens d'intelligence sont ceux qui évoquent Allah en tout état et réfléchissent à la création des cieux et de la terre, et disent : « Notre Seigneur, Tu n'as pas créé cela en vain ; gloire à Toi, protège-nous du châtiment du Feu ». Le rappel et la réflexion sont deux chemins pour connaître Allah.",
    "sharhEn": "The people of understanding are those who remember Allah in every state and reflect on the creation of the heavens and the earth, and say: “Our Lord, You did not create this in vain; glory be to You, protect us from the punishment of the Fire.” Remembrance and reflection are two paths to knowing Allah.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿ٱلَّذِينَ يَذۡكُرُونَ ٱللَّهَ قِيَٰمٗا وَقُعُودٗا وَعَلَىٰ جُنُوبِهِمۡ وَيَتَفَكَّرُونَ فِي خَلۡقِ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ رَبَّنَا مَا خَلَقۡتَ هَٰذَا بَٰطِلٗا سُبۡحَٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ﴾",
    "explanationEs": "que invocan a Dios de pie, sentados o recostados, que meditan en la creación de los cielos y la Tierra, y dicen: “¡Señor nuestro! No has creado todo esto sin un sentido. ¡Glorificado seas! Presérvanos del castigo del Fuego. (3:191) — Traducción de Isa García",
    "explanationEn": "those who remember Allah while standing, sitting, and lying on their sides, and reflect upon the creation of the heavens and earth [saying], “Our Lord, you have not created all this in vain. Glory be to You. Protect us from the punishment of the Fire. (3:191) — Translation by Rowwad Translation Center",
    "explanationFr": "qui, debout, assis ou allongés sur le côté, invoquent le nom d’Allah et méditent la création des cieux et de la terre, disant : « Tu n’as pas, Seigneur, créé tout ceci en vain. Gloire à Toi ! Préserve-nous des tourments de l’Enfer ! (3:191) — Traduction de Rashid Maash",
    "note": "سُورَةُ آلِ عِمْرَانَ (3:191)",
    "noteEs": "Sura Aal Imran (3:191)",
    "noteFr": "Sourate Al 'Imran (3:191)",
    "noteEn": "Surah Aal 'Imran (3:191)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/003191.mp3"
    ],
    "isAyah": true,
    "itemNumber": 86
   },
   {
    "text": "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ مَثَلُ الْحَىِّ وَالْمَيِّتِ",
    "explanationEs": "El ejemplo de quien recuerda a su Señor y de quien no Lo recuerda es como el del vivo y el muerto.",
    "explanationFr": "L'exemple de celui qui mentionne son Seigneur et de celui qui ne Le mentionne pas est comme celui du vivant et du mort.",
    "explanationEn": "The example of one who remembers his Lord and one who does not is like that of the living and the dead.",
    "note": "صحيح البخاري (6407) · صحيح",
    "noteEs": "Sahih al-Bujari 6407 · Sahih",
    "noteFr": "Sahih al-Bukhari 6407 · Sahih",
    "noteEn": "Sahih al-Bukhari 6407 · Sahih",
    "sharhAr": "شَبَّهَ النَّبِيُّ ﷺ الَّذِي يَذْكُرُ رَبَّهُ بِالْحَيِّ وَالَّذِي لَا يَذْكُرُهُ بِالْمَيِّتِ، لِأَنَّ الْقَلْبَ يَحْيَا بِذِكْرِ اللَّهِ وَيَمُوتُ بِالْغَفْلَةِ عَنْهُ. فَقَدْ يَكُونُ الْجَسَدُ يَتَحَرَّكُ وَيَأْكُلُ وَيَعْمَلُ وَلَكِنَّ الْقَلْبَ مَيِّتٌ لَا يَعْرِفُ رَبَّهُ وَلَا يَسْتَشْعِرُ عَظَمَتَهُ. وَفِي الْحَدِيثِ دَعْوَةٌ لِلْمُدَاوَمَةِ عَلَى الذِّكْرِ فِي كُلِّ حَالٍ لِيَبْقَى الْقَلْبُ حَيًّا.",
    "sharhEs": "El Profeta ﷺ comparó a quien recuerda a su Señor con el vivo y a quien no, con el muerto, porque el corazón vive con el recuerdo de Allah y muere con la distracción. El cuerpo puede moverse, comer y trabajar, pero el corazón está muerto, sin conocer a su Señor ni sentir Su grandeza. Es una invitación a mantener el recuerdo en todo estado para que el corazón siga vivo.",
    "sharhFr": "Le Prophète ﷺ a comparé celui qui mentionne son Seigneur au vivant et celui qui ne le fait pas au mort, car le cœur vit par le rappel d'Allah et meurt par l'inattention. Le corps peut bouger, manger et travailler, mais le cœur est mort, sans connaître son Seigneur ni sentir Sa grandeur. C'est une invitation à maintenir le rappel en tout état pour que le cœur reste vivant.",
    "sharhEn": "The Prophet ﷺ compared one who remembers his Lord to the living and one who does not to the dead, because the heart lives by the remembrance of Allah and dies by heedlessness. The body may move, eat and work, but the heart is dead, not knowing its Lord nor feeling His greatness. It is an invitation to maintain remembrance in every state so that the heart stays alive.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 87,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "لَا يَقْعُدُ قَوْمٌ يَذْكُرُونَ اللَّهَ عَزَّ وَجَلَّ إِلاَّ حَفَّتْهُمُ الْمَلَائِكَةُ وَغَشِيَتْهُمُ الرَّحْمَةُ وَنَزَلَتْ عَلَيْهِمُ السَّكِينَةُ وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ",
    "explanationEs": "No se sienta un grupo de personas a recordar a Allah, el Poderoso y Majestuoso, sin que los ángeles los rodeen, los cubra la misericordia, descienda sobre ellos la serenidad y Allah los mencione ante quienes están junto a Él.",
    "explanationFr": "Un groupe de gens ne s'assoit pas pour mentionner Allah, le Puissant et Majestueux, sans que les anges ne les entourent, que la miséricorde ne les couvre, que la sérénité ne descende sur eux et qu'Allah ne les mentionne devant ceux qui sont auprès de Lui.",
    "explanationEn": "A group of people do not sit to remember Allah, the Mighty and Majestic, except that the angels surround them, mercy covers them, tranquillity descends upon them and Allah mentions them to those who are with Him.",
    "note": "صحيح مسلم (2700) · صحيح",
    "noteEs": "Sahih Muslim 2700 · Sahih",
    "noteFr": "Sahih Muslim 2700 · Sahih",
    "noteEn": "Sahih Muslim 2700 · Sahih",
    "sharhAr": "فِي هَذَا الْحَدِيثِ فَضْلُ مَجَالِسِ الذِّكْرِ: فَإِنَّ الْقَوْمَ إِذَا اجْتَمَعُوا يَذْكُرُونَ اللَّهَ حَفَّتْهُمُ الْمَلَائِكَةُ، وَغَشِيَتْهُمُ الرَّحْمَةُ، وَنَزَلَتْ عَلَيْهِمُ السَّكِينَةُ، وَذَكَرَهُمُ اللَّهُ فِيمَنْ عِنْدَهُ مِنَ الْمَلَائِكَةِ. وَهَذَا غَايَةُ الشَّرَفِ لِلْعَبْدِ أَنْ يَذْكُرَهُ مَلِكُ الْمُلُوكِ بِالْخَيْرِ بَيْنَ مَلَائِكَتِهِ. وَفِيهِ حَثٌّ عَلَى مُجَالَسَةِ الصَّالِحِينَ وَالْحِرْصِ عَلَى مَجَالِسِ الْعِلْمِ وَالذِّكْرِ.",
    "sharhEs": "El hadiz muestra el mérito de las reuniones de recuerdo: cuando un grupo se reúne a recordar a Allah, los ángeles los rodean, la misericordia los cubre, desciende sobre ellos la serenidad y Allah los menciona ante quienes están junto a Él. Es el mayor honor para el siervo ser mencionado con bien por el Rey de reyes ante Sus ángeles. Anima a frecuentar a los justos y las reuniones de ciencia y recuerdo.",
    "sharhFr": "Le hadith montre le mérite des assemblées de rappel : lorsqu'un groupe se réunit pour mentionner Allah, les anges les entourent, la miséricorde les couvre, la sérénité descend sur eux et Allah les mentionne devant ceux qui sont auprès de Lui. C'est le plus grand honneur pour le serviteur d'être mentionné en bien par le Roi des rois devant Ses anges. Cela encourage à fréquenter les justes et les assemblées de science et de rappel.",
    "sharhEn": "The hadith shows the merit of gatherings of remembrance: when a group gathers to remember Allah, the angels surround them, mercy covers them, tranquillity descends upon them and Allah mentions them to those with Him. It is the greatest honour for the servant to be mentioned well by the King of kings before His angels. It encourages keeping company with the righteous and with gatherings of knowledge and remembrance.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 88
   },
   {
    "text": "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    "explanationEs": "Dos palabras ligeras para la lengua, pesadas en la balanza y amadas por el Misericordioso: «Subhan Allahi wa bihamdihi, Subhan Allahi-l-Azim».",
    "explanationFr": "Deux paroles légères sur la langue, lourdes dans la balance et aimées du Miséricordieux : « Subhan Allahi wa bihamdihi, Subhan Allahi-l-'Azim ».",
    "explanationEn": "Two words light on the tongue, heavy on the scale and beloved to the Most Merciful: “Subhan Allahi wa bihamdihi, Subhan Allahi-l-'Azim.”",
    "note": "صحيح البخاري (6406) · صحيح",
    "noteEs": "Sahih al-Bujari 6406 · Sahih",
    "noteFr": "Sahih al-Bukhari 6406 · Sahih",
    "noteEn": "Sahih al-Bukhari 6406 · Sahih",
    "sharhAr": "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ لَا تَكَلُّفَ فِي قَوْلِهِمَا، وَلَكِنَّهُمَا ثَقِيلَتَانِ فِي الْمِيزَانِ يَوْمَ الْقِيَامَةِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ، وَهُمَا: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ». وَفِيهِمَا تَنْزِيهٌ لِلَّهِ عَنِ النَّقَائِصِ وَثَنَاءٌ عَلَيْهِ بِالْكَمَالِ، وَفِي الْحَدِيثِ تَرْغِيبٌ فِي الذِّكْرِ الْيَسِيرِ الدَّائِمِ، فَلَا يَسْتَهِنْ بِهِ الْعَبْدُ.",
    "sharhEs": "Dos frases ligeras para la lengua, sin esfuerzo al decirlas, pero pesadas en la balanza del Día del Juicio y amadas por el Misericordioso: «Subhān Allāh wa bi-hamdih, Subhān Allāh al-ʿAẓīm». Contienen la exaltación de Allah por encima de toda carencia y Su alabanza por la perfección. El hadiz anima al recuerdo breve y constante, que el siervo no debe menospreciar.",
    "sharhFr": "Deux phrases légères sur la langue, sans effort à les dire, mais lourdes dans la balance du Jour du Jugement et aimées du Miséricordieux : « Subhan Allah wa bi-hamdih, Subhan Allah al-'Azim ». Elles contiennent l'exaltation d'Allah au-dessus de toute carence et Sa louange pour la perfection. Le hadith encourage le rappel bref et constant, que le serviteur ne doit pas mépriser.",
    "sharhEn": "Two phrases light on the tongue, effortless to say, but heavy on the scale on the Day of Judgement and beloved to the Most Merciful: “Subhan Allah wa bi-hamdih, Subhan Allah al-'Azim.” They contain the exaltation of Allah above all deficiency and His praise for perfection. The hadith encourages brief, constant remembrance, which the servant must not belittle.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 89
   },
   {
    "text": "قَالَ ابْنُ تَيْمِيَّةَ: «الذِّكْرُ لِلْقَلْبِ مِثْلُ الْمَاءِ لِلسَّمَكِ، فَكَيْفَ يَكُونُ حَالُ السَّمَكِ إِذَا فَارَقَ الْمَاءَ؟»",
    "explanationEs": "Ibn Taymiyya dijo: «El recuerdo de Allah es para el corazón como el agua para el pez; ¿cómo estará el pez si se aparta del agua?»",
    "explanationFr": "Ibn Taymiyya a dit : « Le rappel d'Allah est pour le cœur comme l'eau pour le poisson ; comment sera le poisson s'il s'écarte de l'eau ? »",
    "explanationEn": "Ibn Taymiyya said: “The remembrance of Allah is for the heart like water for the fish; what becomes of the fish if it leaves the water?”",
    "note": "الْوَابِلُ الصَّيِّبُ",
    "noteEs": "Al-Wabil as-Sayyib",
    "noteFr": "Al-Wabil as-Sayyib",
    "noteEn": "Al-Wabil as-Sayyib",
    "itemNumber": 90,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اخْتَرْ ذِكْرًا قَصِيرًا وَالْزَمْهُ ثَلَاثَةَ أَيَّامٍ بَعْدَ كُلِّ صَلَاةٍ، ثُمَّ زِدْ عَلَيْهِ شَيْئًا يَسِيرًا.",
    "explanationEs": "Elige un dhikr corto y mantenlo tres días después de cada oración; luego añade algo pequeño.",
    "explanationFr": "Choisis un dhikr court et maintiens-le trois jours après chaque prière ; puis ajoute quelque chose de petit.",
    "explanationEn": "Choose a short dhikr and keep it for three days after each prayer; then add something small.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 91,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_muraqaba",
  "titleAr": "الْمُرَاقَبَةُ",
  "titleEs": "Consciencia de Allah (muraqaba)",
  "titleFr": "Conscience d'Allah (muraqaba)",
  "titleEn": "Awareness of Allah (muraqaba)",
  "stage": "muraqaba",
  "descAr": "استحضار أن الله يراك ويعلم سرّك وعلانيتك",
  "descEs": "Tener presente que Allah te ve y conoce tu intimidad y lo que haces en público",
  "descFr": "Avoir présent qu'Allah te voit et connaît ton intimité et ce que tu fais en public",
  "descEn": "Keeping in mind that Allah sees you and knows your privacy and what you do in public",
  "duas": [
   [
    "munajat",
    "guia"
   ],
   [
    "munajat",
    "refugio"
   ],
   [
    "azkar",
    "masaa"
   ]
  ],
  "items": [
   {
    "sharhAr": "أَخْبَرَ اللَّهُ أَنَّهُ خَلَقَ الْإِنْسَانَ وَيَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ، وَأَنَّهُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ بِعِلْمِهِ وَإِحَاطَتِهِ؛ وَمَنْ عَلِمَ ذَلِكَ رَاقَبَ رَبَّهُ فِي خَلَوَاتِهِ.",
    "sharhEs": "Allah informa de que creó al ser humano y conoce lo que le susurra su alma, y que está más cerca de él que su vena yugular con Su conocimiento y Su dominio; quien lo sabe es consciente de la mirada de su Señor en la intimidad.",
    "sharhFr": "Allah informe qu'Il a créé l'être humain et connaît ce que lui susurre son âme, et qu'Il est plus proche de lui que sa veine jugulaire par Sa science et Sa maîtrise ; celui qui le sait est conscient du regard de son Seigneur dans l'intimité.",
    "sharhEn": "Allah informs that He created the human being and knows what his soul whispers to him, and that He is nearer to him than his jugular vein through His knowledge and dominion; whoever knows this is aware of his Lord's gaze in private.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَلَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ وَنَعۡلَمُ مَا تُوَسۡوِسُ بِهِۦ نَفۡسُهُۥۖ وَنَحۡنُ أَقۡرَبُ إِلَيۡهِ مِنۡ حَبۡلِ ٱلۡوَرِيدِ﴾",
    "explanationEs": "Creé al ser humano y sé lo que su ego le susurra. Estoy más cerca de él que su propia vena yugular. (50:16) — Traducción de Isa García",
    "explanationEn": "We have created man and know what his soul whispers within him, for We are closer to him than his jugular vein. (50:16) — Translation by Rowwad Translation Center",
    "explanationFr": "Ayant créé l’homme, Nous connaissons parfaitement les secrets de son âme. Nous sommes plus proche de lui que sa veine jugulaire, (50:16) — Traduction de Rashid Maash",
    "note": "سُورَةُ ق (50:16)",
    "noteEs": "Sura Qaf (50:16)",
    "noteFr": "Sourate Qaf (50:16)",
    "noteEn": "Surah Qaf (50:16)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/050016.mp3"
    ],
    "isAyah": true,
    "itemNumber": 92,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "هُوَ سُبْحَانَهُ مَعَ عِبَادِهِ بِعِلْمِهِ وَإِحَاطَتِهِ أَيْنَمَا كَانُوا، وَهُوَ بِمَا يَعْمَلُونَ بَصِيرٌ، وَهَذَا الْعِلْمُ يُورِثُ فِي الْقَلْبِ مُرَاقَبَةً وَحَيَاءً مِنَ اللَّهِ.",
    "sharhEs": "Allah está con Sus siervos con Su conocimiento y dominio dondequiera que estén, y ve lo que hacen; este saber produce en el corazón conciencia de Su vigilancia y pudor ante Él.",
    "sharhFr": "Allah est avec Ses serviteurs par Sa science et Sa maîtrise où qu'ils soient, et Il voit ce qu'ils font ; ce savoir produit dans le cœur la conscience de Sa surveillance et la pudeur devant Lui.",
    "sharhEn": "Allah is with His servants by His knowledge and dominion wherever they are, and He sees what they do; this knowledge produces in the heart awareness of His watchfulness and modesty before Him.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿هُوَ ٱلَّذِي خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ فِي سِتَّةِ أَيَّامٖ ثُمَّ ٱسۡتَوَىٰ عَلَى ٱلۡعَرۡشِۖ يَعۡلَمُ مَا يَلِجُ فِي ٱلۡأَرۡضِ وَمَا يَخۡرُجُ مِنۡهَا وَمَا يَنزِلُ مِنَ ٱلسَّمَآءِ وَمَا يَعۡرُجُ فِيهَاۖ وَهُوَ مَعَكُمۡ أَيۡنَ مَا كُنتُمۡۚ وَٱللَّهُ بِمَا تَعۡمَلُونَ بَصِيرٞ﴾",
    "explanationEs": "Él es Quien creó los cielos y la Tierra en seis eras. Luego, se elevó sobre el Trono. Sabe lo que ingresa en la tierra y cuanto sale de ella, lo que desciende del cielo y lo que asciende a él. Está con ustedes dondequiera que estén. Dios bien ve cuanto hacen. (57:4) — Traducción de Isa García",
    "explanationEn": "It is He Who created the heavens and earth in six days, and then rose over the Throne. He knows all that goes into the earth and all that comes out of it, and all that descends from the heaven and all that ascends to it. He is with you wherever you are, and Allah is All-Seeing of what you do. (57:4) — Translation by Rowwad Translation Center",
    "explanationFr": "C’est Lui qui a créé les cieux et la terre en six jours, puis s’est élevé sur le Trône. Il sait ce qui pénètre dans la terre et ce qui en sort, ce qui descend du ciel et ce qui y monte. Il est avec vous où que vous soyez. Allah voit parfaitement ce que vous faites. (57:4) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْحَدِيدِ (57:4)",
    "noteEs": "Sura Al-Hadid (57:4)",
    "noteFr": "Sourate Al-Hadid (57:4)",
    "noteEn": "Surah Al-Hadid (57:4)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/057004.mp3"
    ],
    "isAyah": true,
    "itemNumber": 93
   },
   {
    "sharhAr": "وَصَفَ اللَّهُ نَبِيَّهُ بِأَنَّ اللَّهَ يَرَاهُ حِينَ يَقُومُ لِلصَّلَاةِ وَتَقَلُّبَهُ فِي السَّاجِدِينَ، أَيْ فِي مُصَلَّاهُ مُنْفَرِدًا وَمَعَ الْجَمَاعَةِ، فَهُوَ سُبْحَانَهُ السَّمِيعُ الْعَلِيمُ، وَفِيهِ مَعْنَى الْمُرَاقَبَةِ.",
    "sharhEs": "Allah dice de Su Profeta que Él lo ve cuando se pone en pie para orar y en sus movimientos entre los que se prosternan, es decir, a solas y en comunidad; Él es el Oyente, el Conocedor, y hay en ello el sentido de la muraqaba.",
    "sharhFr": "Allah dit de Son Prophète qu'Il le voit lorsqu'il se lève pour prier et dans ses mouvements parmi ceux qui se prosternent, c'est-à-dire seul et en communauté ; Il est l'Audient, l'Omniscient, et il y a là le sens de la muraqaba.",
    "sharhEn": "Allah says of His Prophet that He sees him when he stands to pray and in his movements among those who prostrate, that is, alone and in congregation; He is the All-Hearing, the All-Knowing, and there is in it the meaning of muraqaba.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿ٱلَّذِي يَرَىٰكَ حِينَ تَقُومُ وَتَقَلُّبَكَ فِي ٱلسَّٰجِدِينَ﴾",
    "explanationEs": "El que te ve cuando te pones de pie [para orar en soledad], y cuando realizas tus movimientos entre los que se prosternan [durante la oración comunitaria]. (26:218-219) — Traducción de Isa García",
    "explanationEn": "Who sees you when you stand up [for prayer], and your movements among those who prostrate. (26:218-219) — Translation by Rowwad Translation Center",
    "explanationFr": "qui te voit quand tu te lèves pour prier, et tes mouvements au milieu des fidèles en prière. (26:218-219) — Traduction de Rashid Maash",
    "note": "سُورَةُ الشُّعَرَاءِ (26:218-219)",
    "noteEs": "Sura Ash-Shuara (26:218-219)",
    "noteFr": "Sourate Ash-Shu'ara' (26:218-219)",
    "noteEn": "Surah Ash-Shu'ara' (26:218-219)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/026218.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/026219.mp3"
    ],
    "isAyah": true,
    "itemNumber": 94
   },
   {
    "text": "أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ",
    "explanationEs": "[El ihsan es] que adores a Allah como si Lo vieras; y si tú no Lo ves, Él ciertamente te ve.",
    "explanationFr": "[L'ihsan est] que tu adores Allah comme si tu Le voyais ; et si tu ne Le vois pas, Lui assurément te voit.",
    "explanationEn": "[Ihsan is] to worship Allah as if you see Him; and if you do not see Him, He surely sees you.",
    "note": "صحيح مسلم (8) · صحيح",
    "noteEs": "Sahih Muslim 8 · Sahih",
    "noteFr": "Sahih Muslim 8 · Sahih",
    "noteEn": "Sahih Muslim 8 · Sahih",
    "sharhAr": "هَذَا هُوَ تَعْرِيفُ الْإِحْسَانِ فِي حَدِيثِ جِبْرِيلَ الطَّوِيلِ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَتَعْبُدَهُ عِبَادَةَ الْمُشْتَاقِ الْخَاشِعِ، فَإِنْ لَمْ تَبْلُغْ هَذِهِ الْمَرْتَبَةَ فَاعْلَمْ أَنَّهُ يَرَاكَ، فَتَعْبُدَهُ عِبَادَةَ الْخَائِفِ الْمُرَاقِبِ. وَهُوَ أَعْلَى مَرَاتِبِ الدِّينِ، وَأَصْلُ الْمُرَاقَبَةِ الَّتِي تَحْمِلُ الْعَبْدَ عَلَى إِتْقَانِ الْعَمَلِ فِي السِّرِّ وَالْعَلَنِ.",
    "sharhEs": "Es la definición del ihsan en el largo hadiz de Yibril: adorar a Allah como si Lo vieras, con la adoración de quien anhela y se humilla; y si no alcanzas ese grado, saber que Él te ve, con la adoración de quien teme y se sabe observado. Es el grado más alto de la religión y la base de la muraqaba, que lleva al siervo a perfeccionar sus obras en secreto y en público.",
    "sharhFr": "C'est la définition de l'ihsan dans le long hadith de Jibril : adorer Allah comme si tu Le voyais, de l'adoration de celui qui désire et s'humilie ; et si tu n'atteins pas ce degré, savoir qu'Il te voit, de l'adoration de celui qui craint et se sait observé. C'est le plus haut degré de la religion et la base de la muraqaba, qui mène le serviteur à parfaire ses œuvres en secret et en public.",
    "sharhEn": "This is the definition of ihsan in the long hadith of Jibril: worshipping Allah as if you see Him, with the worship of one who longs and humbles himself; and if you do not reach that degree, knowing that He sees you, with the worship of one who fears and knows he is observed. It is the highest degree of the religion and the basis of muraqaba, which leads the servant to perfect his deeds in secret and in public.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 95,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "يَا غُلَامُ إِنِّي أُعَلِّمُكَ كَلِمَاتٍ احْفَظِ اللَّهَ يَحْفَظْكَ احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ وَاعْلَمْ أَنَّ الأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ وَلَوِ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ بِشَيْءٍ لَمْ يَضُرُّوكَ إِلاَّ بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْكَ رُفِعَتِ الْأَقْلَامُ وَجَفَّتِ الصُّحُفُ",
    "explanationEs": "Muchacho, te enseñaré unas palabras: guarda a Allah y Él te guardará; guarda a Allah y Lo encontrarás ante ti. Si pides, pide a Allah; si buscas ayuda, busca la ayuda de Allah. Y sabe que si la comunidad entera se reuniera para beneficiarte con algo, solo te beneficiaría con lo que Allah ya escribió para ti; y si se reunieran para perjudicarte, solo te perjudicarían con lo que Allah ya escribió contra ti. Se levantaron las plumas y se secaron las páginas.",
    "explanationFr": "Mon garçon, je vais t'enseigner quelques paroles : garde Allah et Il te gardera ; garde Allah et tu Le trouveras devant toi. Si tu demandes, demande à Allah ; si tu cherches de l'aide, cherche l'aide d'Allah. Et sache que si la communauté entière se réunissait pour te procurer un bien, elle ne te procurerait que ce qu'Allah a déjà écrit pour toi ; et si elle se réunissait pour te nuire, elle ne te nuirait que de ce qu'Allah a déjà écrit contre toi. Les plumes ont été levées et les pages ont séché.",
    "explanationEn": "Young man, I will teach you some words: guard Allah and He will guard you; guard Allah and you will find Him before you. If you ask, ask Allah; if you seek help, seek Allah's help. And know that if the entire community gathered to benefit you with something, they would benefit you only with what Allah has already written for you; and if they gathered to harm you, they would harm you only with what Allah has already written against you. The pens have been lifted and the pages have dried.",
    "note": "سنن الترمذي (2516) · صحيح (الألباني)",
    "noteEs": "At-Tirmidhi 2516 · Sahih",
    "noteFr": "At-Tirmidhi 2516 · Sahih",
    "noteEn": "At-Tirmidhi 2516 · Sahih",
    "sharhAr": "هَذِهِ وَصِيَّةٌ جَامِعَةٌ أَوْصَى بِهَا النَّبِيُّ ﷺ ابْنَ عَبَّاسٍ وَكَانَ غُلَامًا: «احْفَظِ اللَّهَ يَحْفَظْكَ»، أَيْ احْفَظْ حُدُودَهُ وَأَوَامِرَهُ يَحْفَظْكَ فِي دِينِكَ وَدُنْيَاكَ. «احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ»، وَ«تَعَرَّفْ إِلَى اللَّهِ فِي الرَّخَاءِ يَعْرِفْكَ فِي الشِّدَّةِ»، وَإِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ وَإِذَا اسْتَعَنْتَ فَاسْتَعِنْ بِاللَّهِ، وَاعْلَمْ أَنَّ مَا أَصَابَكَ لَمْ يَكُنْ لِيُخْطِئَكَ.",
    "sharhEs": "Es un consejo amplio que el Profeta ﷺ dio a Ibn Abbas siendo muchacho: «Guarda a Allah y Él te guardará», es decir, guarda Sus límites y órdenes y Él te guardará en tu religión y tu vida; «guarda a Allah y Lo encontrarás ante ti»; «conoce a Allah en la bonanza y Él te conocerá en la dificultad»; si pides, pide a Allah, y si buscas ayuda, búscala en Allah; y sabe que lo que te alcanzó no podía pasarte de largo.",
    "sharhFr": "C'est un conseil ample que le Prophète ﷺ donna à Ibn 'Abbas lorsqu'il était enfant : « Garde Allah et Il te gardera », c'est-à-dire garde Ses limites et Ses ordres et Il te gardera dans ta religion et ta vie ; « garde Allah et tu Le trouveras devant toi » ; « connais Allah dans l'aisance et Il te connaîtra dans la difficulté » ; si tu demandes, demande à Allah, et si tu cherches de l'aide, cherche-la auprès d'Allah ; et sache que ce qui t'a atteint ne pouvait te manquer.",
    "sharhEn": "It is a broad piece of advice the Prophet ﷺ gave to Ibn 'Abbas when he was a boy: “Guard Allah and He will guard you,” that is, guard His limits and commands and He will guard you in your religion and life; “guard Allah and you will find Him before you”; “know Allah in ease and He will know you in hardship”; if you ask, ask Allah, and if you seek help, seek it in Allah; and know that what befell you could not have missed you.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 96
   },
   {
    "text": "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ",
    "explanationEs": "Teme a Allah dondequiera que estés, haz seguir a la mala acción una buena que la borre, y trata a la gente con buen carácter.",
    "explanationFr": "Crains Allah où que tu sois, fais suivre la mauvaise action d'une bonne qui l'efface, et traite les gens avec bon caractère.",
    "explanationEn": "Fear Allah wherever you are, follow a bad deed with a good one that erases it, and treat people with good character.",
    "note": "سنن الترمذي (1987) · حسن",
    "noteEs": "Sunan at-Tirmidhi 1987 · Hasan",
    "noteFr": "Sunan at-Tirmidhi 1987 · Hasan",
    "noteEn": "Sunan at-Tirmidhi 1987 · Hasan",
    "sharhAr": "أَوْصَى النَّبِيُّ ﷺ أَبَا ذَرٍّ بِثَلَاثِ وَصَايَا جَامِعَةٍ: تَقْوَى اللَّهِ فِي السِّرِّ وَالْعَلَنِ وَفِي كُلِّ مَكَانٍ وَزَمَانٍ، وَأَنْ يُتْبِعَ السَّيِّئَةَ الْحَسَنَةَ فَتَمْحُوهَا، وَأَنْ يُعَامِلَ النَّاسَ بِخُلُقٍ حَسَنٍ. فَجَمَعَتْ بَيْنَ حَقِّ اللَّهِ وَحَقِّ عِبَادِهِ، وَبَيْنَ الْخَوْفِ مِنَ الذُّنُوبِ وَبَابِ التَّوْبَةِ، وَهِيَ قَاعِدَةٌ لِصَلَاحِ الْعَبْدِ فِي دِينِهِ وَمُعَامَلَتِهِ.",
    "sharhEs": "El Profeta ﷺ dio a Abu Dharr tres consejos completos: temer a Allah en secreto y en público, en todo lugar y tiempo; hacer seguir la mala acción de una buena que la borre; y tratar a la gente con buen carácter. Reúnen el derecho de Allah y el de Sus siervos, el temor a los pecados y la puerta del arrepentimiento, y son una regla para el bien del siervo en su religión y en su trato.",
    "sharhFr": "Le Prophète ﷺ donna à Abu Dharr trois conseils complets : craindre Allah en secret et en public, en tout lieu et en tout temps ; faire suivre la mauvaise action d'une bonne qui l'efface ; et traiter les gens avec bon caractère. Ils réunissent le droit d'Allah et celui de Ses serviteurs, la crainte des péchés et la porte du repentir, et sont une règle pour le bien du serviteur dans sa religion et ses relations.",
    "sharhEn": "The Prophet ﷺ gave Abu Dharr three complete pieces of advice: fear Allah in secret and in public, in every place and time; follow a bad deed with a good one that erases it; and treat people with good character. They combine the right of Allah and that of His servants, fear of sins and the door of repentance, and are a rule for the servant's good in his religion and dealings.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 97
   },
   {
    "text": "قَالَ ابْنُ الْقَيِّمِ: الْمُرَاقَبَةُ «دَوَامُ عِلْمِ الْعَبْدِ وَتَيَقُّنُهُ بِاطِّلَاعِ الْحَقِّ سُبْحَانَهُ عَلَى ظَاهِرِهِ وَبَاطِنِهِ».",
    "explanationEs": "Ibn al-Qayyim dijo que la muraqaba es: «La constancia del siervo en saber y tener certeza de que Allah está al tanto de su exterior y su interior».",
    "explanationFr": "Ibn al-Qayyim a dit que la muraqaba est : « la constance du serviteur à savoir et avoir la certitude qu'Allah est au courant de son extérieur et de son intérieur ».",
    "explanationEn": "Ibn al-Qayyim said that muraqaba is: “the servant's constancy in knowing and being certain that Allah is aware of his outward and inward.”",
    "note": "مَدَارِجُ السَّالِكِينَ (٢/٦٥-٦٧)",
    "noteEs": "Madarij as-Salikin (2/65-67)",
    "noteFr": "Madarij as-Salikin (2/65-67)",
    "noteEn": "Madarij as-Salikin (2/65-67)",
    "itemNumber": 98,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "قَبْلَ أَنْ تَبْدَأَ عَمَلًا الْيَوْمَ قُلْ فِي نَفْسِكَ: «اللَّهُ يَرَانِي»، وَانْظُرْ كَيْفَ يَتَغَيَّرُ إِتْقَانُكَ لَهُ.",
    "explanationEs": "Antes de empezar una tarea hoy, di para ti: «Allah me ve», y observa cómo cambia tu esmero al hacerla.",
    "explanationFr": "Avant de commencer une tâche aujourd'hui, dis-toi : « Allah me voit », et observe comment ton application change en l'accomplissant.",
    "explanationEn": "Before beginning a task today, tell yourself: “Allah sees me,” and observe how your care changes as you do it.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 99,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_zuhd",
  "titleAr": "الزُّهْدُ",
  "titleEs": "Desapego del mundo (zuhd)",
  "titleFr": "Détachement du monde (zuhd)",
  "titleEn": "Detachment from the world (zuhd)",
  "stage": "zuhd",
  "descAr": "خروج حب الدنيا من القلب مع بقائها في اليد",
  "descEs": "Sacar el apego al mundo del corazón, aunque se tenga en la mano",
  "descFr": "Retirer l'attachement au monde du cœur, même si on l'a dans la main",
  "descEn": "Removing attachment to the world from the heart, even if one holds it in the hand",
  "duas": [
   [
    "munajat",
    "final"
   ],
   [
    "munajat",
    "sustento"
   ],
   [
    "munajat",
    "guia"
   ]
  ],
  "items": [
   {
    "sharhAr": "بَيَّنَ اللَّهُ حَقِيقَةَ الدُّنْيَا: لَعِبٌ وَلَهْوٌ وَزِينَةٌ وَتَفَاخُرٌ وَتَكَاثُرٌ فِي الْأَمْوَالِ وَالْأَوْلَادِ، كَالْمَطَرِ يُعْجِبُ النَّبَاتُ بِهِ ثُمَّ يَجِفُّ؛ وَفِي الْآخِرَةِ عَذَابٌ شَدِيدٌ وَمَغْفِرَةٌ وَرِضْوَانٌ، وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ.",
    "sharhEs": "Allah explica la realidad de este mundo: juego, diversión, adorno, jactancia y rivalidad en bienes e hijos, como la lluvia cuyas plantas alegran y luego se secan; y en la otra vida hay castigo severo o bien perdón y complacencia. La vida mundanal es solo un goce engañoso.",
    "sharhFr": "Allah explique la réalité de ce monde : jeu, divertissement, parure, vantardise et rivalité en biens et enfants, comme la pluie dont les plantes réjouissent puis se dessèchent ; et dans l'au-delà il y a un châtiment sévère ou bien pardon et agrément. La vie d'ici-bas n'est qu'une jouissance trompeuse.",
    "sharhEn": "Allah explains the reality of this world: play, amusement, adornment, boasting and rivalry in wealth and children, like rain whose plants delight and then dry up; and in the Hereafter there is severe punishment or else forgiveness and pleasure. Worldly life is only a deceptive enjoyment.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿ٱعۡلَمُوٓاْ أَنَّمَا ٱلۡحَيَوٰةُ ٱلدُّنۡيَا لَعِبٞ وَلَهۡوٞ وَزِينَةٞ وَتَفَاخُرُۢ بَيۡنَكُمۡ وَتَكَاثُرٞ فِي ٱلۡأَمۡوَٰلِ وَٱلۡأَوۡلَٰدِۖ كَمَثَلِ غَيۡثٍ أَعۡجَبَ ٱلۡكُفَّارَ نَبَاتُهُۥ ثُمَّ يَهِيجُ فَتَرَىٰهُ مُصۡفَرّٗا ثُمَّ يَكُونُ حُطَٰمٗاۖ وَفِي ٱلۡأٓخِرَةِ عَذَابٞ شَدِيدٞ وَمَغۡفِرَةٞ مِّنَ ٱللَّهِ وَرِضۡوَٰنٞۚ وَمَا ٱلۡحَيَوٰةُ ٱلدُّنۡيَآ إِلَّا مَتَٰعُ ٱلۡغُرُورِ﴾",
    "explanationEs": "Sepan que la vida mundanal es juego, diversión, encanto, ostentación y rivalidad en riqueza e hijos. Es como la lluvia que genera plantas que alegran a los sembradores con su verdor, pero luego se secan y las ven marchitarse hasta convertirse en paja. En la otra vida, ustedes recibirán un castigo severo o el perdón de Dios y Su complacencia. La vida mundanal no es más que un disfrute ilusorio. (57:20) — Traducción de Isa García",
    "explanationEn": "Know that the life of this world is no more than play, amusement, adornment, boasting among yourselves, and competition in wealth and children. It is like plants that flourish after rain, pleasing the sowers, then they wither and you see them turning yellow, and then they crumble. And in the Hereafter there will be severe punishment, or forgiveness from Allah and His pleasure. For the life of this world is no more than a fleeting enjoyment. (57:20) — Translation by Rowwad Translation Center",
    "explanationFr": "Sachez que cette vie n’est que jeu, divertissement, vaine parure, lutte de gloire et course effrénée aux richesses et aux enfants, à l’image d’une végétation arrosée par la pluie qui fait un instant l’admiration des cultivateurs, mais qui finit par se dessécher et que l’on voit jaunir et s’effriter. L’au-delà réserve aux hommes, soit un terrible châtiment, soit le pardon d’Allah et Son agrément. Cette vie n’est que plaisirs éphémères et jouissance illusoire. (57:20) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْحَدِيدِ (57:20)",
    "noteEs": "Sura Al-Hadid (57:20)",
    "noteFr": "Sourate Al-Hadid (57:20)",
    "noteEn": "Surah Al-Hadid (57:20)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/057020.mp3"
    ],
    "isAyah": true,
    "itemNumber": 100,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "أُمِرَ الْإِنْسَانُ بِأَنْ يَطْلُبَ بِمَا آتَاهُ اللَّهُ مِنَ الْمَالِ وَالصِّحَّةِ الدَّارَ الْآخِرَةَ، وَلَا يَنْسَى نَصِيبَهُ الْمُبَاحَ مِنَ الدُّنْيَا، وَأَنْ يُحْسِنَ إِلَى النَّاسِ كَمَا أَحْسَنَ اللَّهُ إِلَيْهِ، وَلَا يَبْغِيَ فِي الْأَرْضِ فَسَادًا.",
    "sharhEs": "Se ordena al ser humano buscar la otra vida con lo que Allah le dio de bienes y salud, sin olvidar su parte lícita de este mundo, y hacer el bien a la gente como Allah le hizo el bien a él, sin buscar corrupción en la tierra.",
    "sharhFr": "Il est ordonné à l'être humain de rechercher l'au-delà avec ce qu'Allah lui a donné en biens et en santé, sans oublier sa part licite de ce monde, et de faire du bien aux gens comme Allah lui a fait du bien, sans chercher la corruption sur terre.",
    "sharhEn": "The human being is commanded to seek the Hereafter with what Allah gave him of wealth and health, without forgetting his lawful share of this world, and to do good to people as Allah has done good to him, without seeking corruption on earth.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَٱبۡتَغِ فِيمَآ ءَاتَىٰكَ ٱللَّهُ ٱلدَّارَ ٱلۡأٓخِرَةَۖ وَلَا تَنسَ نَصِيبَكَ مِنَ ٱلدُّنۡيَاۖ وَأَحۡسِن كَمَآ أَحۡسَنَ ٱللَّهُ إِلَيۡكَۖ وَلَا تَبۡغِ ٱلۡفَسَادَ فِي ٱلۡأَرۡضِۖ إِنَّ ٱللَّهَ لَا يُحِبُّ ٱلۡمُفۡسِدِينَ﴾",
    "explanationEs": "Gánate el Paraíso con lo que Dios te ha concedido, y no te olvides que también puedes disfrutar de lo que Dios ha hecho lícito en esta vida. Sé generoso [con tu prójimo] como Dios lo es contigo, y no contamines la tierra; Dios no ama a los que contaminan [a sabiendas]”. (28:77) — Traducción de Isa García",
    "explanationEn": "Rather, seek with what Allah has given you the abode of the Hereafter, without forgetting your share of this world, and do good as Allah has done good to you, and do not seek to spread corruption in the land, for Allah does not like those who spread corruption.” (28:77) — Translation by Rowwad Translation Center",
    "explanationFr": "Cherche au contraire, par les richesses qu’Allah t’a accordées, à obtenir l’ultime demeure, sans pour autant renoncer à ta part des jouissances terrestres. Sois bon envers ton prochain, comme Allah l’a été envers toi. Ne cherche pas à commettre le mal sur terre, car Allah n’aime pas les êtres malfaisants. » (28:77) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْقَصَصِ (28:77)",
    "noteEs": "Sura Al-Qasas (28:77)",
    "noteFr": "Sourate Al-Qasas (28:77)",
    "noteEn": "Surah Al-Qasas (28:77)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/028077.mp3"
    ],
    "isAyah": true,
    "itemNumber": 101
   },
   {
    "sharhAr": "يُؤْثِرُ كَثِيرٌ مِنَ النَّاسِ الْحَيَاةَ الدُّنْيَا لِقُرْبِهَا وَحُضُورِ لَذَّاتِهَا، وَالْآخِرَةُ خَيْرٌ وَأَبْقَى؛ فَالْعَاقِلُ مَنْ لَا يَبِيعُ الْبَاقِيَ بِالْفَانِي.",
    "sharhEs": "Muchos prefieren la vida mundana por su cercanía y la presencia de sus placeres, pero la otra vida es mejor y más duradera; el sensato no cambia lo eterno por lo efímero.",
    "sharhFr": "Beaucoup préfèrent la vie d'ici-bas pour sa proximité et la présence de ses plaisirs, mais l'au-delà est meilleur et plus durable ; le sensé n'échange pas l'éternel contre l'éphémère.",
    "sharhEn": "Many prefer worldly life for its nearness and the presence of its pleasures, but the Hereafter is better and more lasting; the sensible person does not trade the eternal for the fleeting.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿بَلۡ تُؤۡثِرُونَ ٱلۡحَيَوٰةَ ٱلدُّنۡيَا وَٱلۡأٓخِرَةُ خَيۡرٞ وَأَبۡقَىٰٓ﴾",
    "explanationEs": "Pero [muchos] prefieren la vida mundanal, aunque deben saber que la vida del más allá es superior y eterna. (87:16-17) — Traducción de Isa García",
    "explanationEn": "But you prefer the life of this world, even though the Hereafter is better and more lasting. (87:16-17) — Translation by Rowwad Translation Center",
    "explanationFr": "Vous préférez pourtant à l’au-delà cette vie périssable alors que la vie future est bien meilleure et plus durable. (87:16-17) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَعْلَى (87:16-17)",
    "noteEs": "Sura Al-Ala (87:16-17)",
    "noteFr": "Sourate Al-A'la (87:16-17)",
    "noteEn": "Surah Al-A'la (87:16-17)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/087016.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/087017.mp3"
    ],
    "isAyah": true,
    "itemNumber": 102
   },
   {
    "text": "كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ",
    "explanationEs": "Sé en este mundo como si fueras un extraño o un viajero de paso.",
    "explanationFr": "Sois dans ce monde comme un étranger ou un voyageur de passage.",
    "explanationEn": "Be in this world as though you were a stranger or a traveller passing through.",
    "note": "صحيح البخاري (6416) · صحيح",
    "noteEs": "Sahih al-Bujari 6416 · Sahih",
    "noteFr": "Sahih al-Bukhari 6416 · Sahih",
    "noteEn": "Sahih al-Bukhari 6416 · Sahih",
    "sharhAr": "أَخَذَ النَّبِيُّ ﷺ بِمَنْكِبِ ابْنِ عُمَرَ وَقَالَ لَهُ: «كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ». فَالْغَرِيبُ لَا يَتَعَلَّقُ بِدِيَارِ الْغُرْبَةِ وَلَا يَتَّخِذُهَا مُسْتَقَرًّا، وَالْمُسَافِرُ يَأْخُذُ مِنَ الزَّادِ بِقَدْرِ حَاجَتِهِ. وَكَانَ ابْنُ عُمَرَ يَقُولُ: إِذَا أَمْسَيْتَ فَلَا تَنْتَظِرِ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلَا تَنْتَظِرِ الْمَسَاءَ، وَخُذْ مِنْ صِحَّتِكَ لِمَرَضِكَ وَمِنْ حَيَاتِكَ لِمَوْتِكَ.",
    "sharhEs": "El Profeta ﷺ tomó a Ibn Umar por el hombro y le dijo: «Sé en este mundo como si fueras un extraño o un viajero de paso». El extraño no se apega a la tierra ajena ni la toma por residencia, y el viajero lleva provisiones según su necesidad. Ibn Umar solía decir: cuando amanezcas no esperes la tarde, cuando anochezcas no esperes la mañana; aprovecha tu salud para tu enfermedad y tu vida para tu muerte.",
    "sharhFr": "Le Prophète ﷺ prit Ibn 'Umar par l'épaule et lui dit : « Sois dans ce monde comme un étranger ou un voyageur de passage ». L'étranger ne s'attache pas à la terre d'autrui ni ne la prend pour résidence, et le voyageur emporte des provisions selon son besoin. Ibn 'Umar disait : quand tu te lèves le matin, n'attends pas le soir ; quand tu arrives au soir, n'attends pas le matin ; profite de ta santé pour ta maladie et de ta vie pour ta mort.",
    "sharhEn": "The Prophet ﷺ took Ibn 'Umar by the shoulder and said: “Be in this world as though you were a stranger or a traveller passing through.” The stranger does not attach himself to foreign land nor take it as residence, and the traveller carries provisions according to his need. Ibn 'Umar used to say: when you rise in the morning do not expect the evening; when you reach the evening do not expect the morning; take from your health for your sickness and from your life for your death.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 103,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ",
    "explanationEs": "La riqueza no está en la abundancia de bienes; la verdadera riqueza es la riqueza del alma.",
    "explanationFr": "La richesse n'est pas dans l'abondance des biens ; la vraie richesse est la richesse de l'âme.",
    "explanationEn": "Wealth is not in abundance of possessions; true wealth is wealth of the soul.",
    "note": "صحيح البخاري (6446) · صحيح",
    "noteEs": "Sahih al-Bujari 6446 · Sahih",
    "noteFr": "Sahih al-Bukhari 6446 · Sahih",
    "noteEn": "Sahih al-Bukhari 6446 · Sahih",
    "sharhAr": "يُبَيِّنُ الْحَدِيثُ أَنَّ الْغِنَى الْحَقِيقِيَّ لَيْسَ بِكَثْرَةِ الْمَالِ وَالْمَتَاعِ، فَكَمْ مِنْ غَنِيٍّ فِي مَالِهِ فَقِيرُ النَّفْسِ لَا يَشْبَعُ، وَكَمْ مِنْ قَلِيلِ الْمَالِ غَنِيُّ الْقَلْبِ قَانِعٌ رَاضٍ. وَغِنَى النَّفْسِ هُوَ الْقَنَاعَةُ وَالرِّضَا بِمَا قَسَمَ اللَّهُ، وَبِهِ يَجِدُ الْإِنْسَانُ الرَّاحَةَ وَالطُّمَأْنِينَةَ، أَمَّا مَنْ لَا يَشْبَعُ فَهُوَ دَائِمُ الْفَقْرِ وَالْحِرْصِ.",
    "sharhEs": "El hadiz muestra que la verdadera riqueza no está en la abundancia de dinero y bienes: hay ricos en dinero que son pobres de alma y no se sacian, y hay quien tiene poco y es rico de corazón, contento y satisfecho. La riqueza del alma es el contentamiento con lo que Allah ha repartido, y con ella se encuentra descanso y serenidad; quien no se sacia vive en pobreza y codicia continuas.",
    "sharhFr": "Le hadith montre que la vraie richesse n'est pas dans l'abondance d'argent et de biens : il y a des riches en argent qui sont pauvres d'âme et ne se rassasient jamais, et il y a celui qui a peu et est riche de cœur, content et satisfait. La richesse de l'âme est le contentement de ce qu'Allah a réparti, et avec elle on trouve repos et sérénité ; celui qui ne se rassasie pas vit dans la pauvreté et la convoitise continuelles.",
    "sharhEn": "The hadith shows that true wealth is not in abundance of money and possessions: there are those rich in money who are poor in soul and never satisfied, and there is one who has little and is rich of heart, content and satisfied. Wealth of the soul is contentment with what Allah has allotted, and with it one finds rest and serenity; one who is never satisfied lives in continual poverty and greed.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 104
   },
   {
    "text": "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
    "explanationEs": "El mundo es la prisión del creyente y el paraíso del incrédulo.",
    "explanationFr": "Ce monde est la prison du croyant et le paradis du mécréant.",
    "explanationEn": "This world is the prison of the believer and the paradise of the disbeliever.",
    "note": "صحيح مسلم (2956) · صحيح",
    "noteEs": "Sahih Muslim 2956 · Sahih",
    "noteFr": "Sahih Muslim 2956 · Sahih",
    "noteEn": "Sahih Muslim 2956 · Sahih",
    "sharhAr": "الدُّنْيَا سِجْنُ الْمُؤْمِنِ لِأَنَّهُ مُقَيَّدٌ فِيهَا بِالتَّكَالِيفِ وَالْمَحَارِمِ مَهْمَا كَانَ نَعِيمُهُ فِيهَا مُقَارَنَةً بِمَا أَعَدَّ اللَّهُ لَهُ فِي الْآخِرَةِ مِنَ النَّعِيمِ الْمُقِيمِ، وَهِيَ جَنَّةُ الْكَافِرِ لِأَنَّ مَا يَتَمَتَّعُ بِهِ فِيهَا هُوَ كُلُّ نَصِيبِهِ مَهْمَا طَالَ، وَمَصِيرُهُ إِلَى الْعَذَابِ. وَالْحَدِيثُ يَدْعُو الْمُؤْمِنَ إِلَى عَدَمِ التَّعَلُّقِ بِالدُّنْيَا وَالصَّبْرِ عَلَى قُيُودِهَا طَلَبًا لِلْآخِرَةِ.",
    "sharhEs": "Este mundo es la prisión del creyente porque en él está sujeto a mandatos y prohibiciones, por mucho goce que tenga, comparado con la dicha eterna que Allah le ha preparado en la otra vida; y es el paraíso del incrédulo porque lo que disfruta aquí es todo su lote, por largo que sea, y su destino es el castigo. El hadiz llama al creyente a no apegarse a este mundo y a ser paciente con sus restricciones en busca de la otra vida.",
    "sharhFr": "Ce monde est la prison du croyant parce qu'il y est soumis à des ordres et à des interdits, quelle que soit sa jouissance, comparé au bonheur éternel qu'Allah lui a préparé dans l'au-delà ; et c'est le paradis du mécréant parce que ce dont il jouit ici est toute sa part, aussi longue soit-elle, et que sa destination est le châtiment. Le hadith appelle le croyant à ne pas s'attacher à ce monde et à être patient avec ses restrictions en vue de l'au-delà.",
    "sharhEn": "This world is the believer's prison because in it he is bound by commands and prohibitions, however much enjoyment he has, compared with the eternal bliss Allah has prepared for him in the Hereafter; and it is the disbeliever's paradise because what he enjoys here is all his share, however long, and his destination is punishment. The hadith calls the believer not to cling to this world and to be patient with its restrictions in pursuit of the Hereafter.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 105
   },
   {
    "text": "قَالَ ابْنُ تَيْمِيَّةَ: «الزُّهْدُ: تَرْكُ مَا لَا يَنْفَعُ فِي الْآخِرَةِ».",
    "explanationEs": "Ibn Taymiyya dijo: «El zuhd es abandonar lo que no beneficia en la otra vida».",
    "explanationFr": "Ibn Taymiyya a dit : « Le zuhd est abandonner ce qui ne profite pas dans l'au-delà ».",
    "explanationEn": "Ibn Taymiyya said: “Zuhd is abandoning what does not benefit in the Hereafter.”",
    "note": "مَجْمُوعُ الْفَتَاوَى",
    "noteEs": "Maymuʿ al-Fatāwā",
    "noteFr": "Majmu' al-Fatawa",
    "noteEn": "Majmu' al-Fatawa",
    "itemNumber": 106,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "تَصَدَّقْ بِشَيْءٍ تُحِبُّهُ، وَلَوْ يَسِيرًا، وَانْتَبِهْ لِمَا يَحْدُثُ فِي قَلْبِكَ.",
    "explanationEs": "Da en caridad algo que te guste, aunque sea poco, y observa lo que sucede en tu corazón.",
    "explanationFr": "Donne en aumône quelque chose qui te plaît, même peu, et observe ce qui se passe dans ton cœur.",
    "explanationEn": "Give in charity something you like, even if little, and observe what happens in your heart.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 107,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_haya",
  "titleAr": "الْحَيَاءُ",
  "titleEs": "Pudor (haya)",
  "titleFr": "Pudeur (haya')",
  "titleEn": "Modesty (haya')",
  "stage": "haya",
  "descAr": "خُلُق يمنع من القبيح ويبعث على الجميل",
  "descEs": "Un carácter que aparta de lo reprobable y mueve hacia lo bello",
  "descFr": "Un caractère qui éloigne de ce qui est blâmable et pousse vers ce qui est beau",
  "descEn": "A character trait that keeps away from what is blameworthy and moves toward what is beautiful",
  "duas": [
   [
    "munajat",
    "guia"
   ],
   [
    "munajat",
    "familia"
   ],
   [
    "azkar",
    "sabah"
   ]
  ],
  "items": [
   {
    "sharhAr": "اللَّهُ يَرَى الْإِنْسَانَ وَيَعْلَمُ مَا يَفْعَلُهُ، وَفِي ذَلِكَ زَجْرٌ لِمَنْ يَتَمَادَى فِي الْمَعْصِيَةِ، وَتَرْبِيَةٌ عَلَى الْحَيَاءِ مِنَ اللَّهِ فِي السِّرِّ وَالْعَلَنِ.",
    "sharhEs": "Allah ve al ser humano y sabe lo que hace; es una advertencia para quien persiste en el pecado y una educación en el pudor ante Allah en secreto y en público.",
    "sharhFr": "Allah voit l'être humain et sait ce qu'il fait ; c'est un avertissement pour celui qui persiste dans le péché et une éducation à la pudeur devant Allah en secret et en public.",
    "sharhEn": "Allah sees the human being and knows what he does; it is a warning for one who persists in sin and an education in modesty before Allah in secret and in public.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿أَلَمۡ يَعۡلَم بِأَنَّ ٱللَّهَ يَرَىٰ﴾",
    "explanationEs": "¿Acaso no sabe que Dios lo ve? (96:14) — Traducción de Isa García",
    "explanationEn": "Does he not know that Allah sees all? (96:14) — Translation by Rowwad Translation Center",
    "explanationFr": "Ne sait-il donc pas qu’Allah le voit ? (96:14) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْعَلَقِ (96:14)",
    "noteEs": "Sura Al-Alaq (96:14)",
    "noteFr": "Sourate Al-'Alaq (96:14)",
    "noteEn": "Surah Al-'Alaq (96:14)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/096014.mp3"
    ],
    "isAyah": true,
    "itemNumber": 108,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "لَمَّا سَقَى مُوسَى لِلْمَرْأَتَيْنِ جَاءَتْهُ إِحْدَاهُمَا تَمْشِي عَلَى اسْتِحْيَاءٍ، وَهَذَا مِنْ كَمَالِ الْحَيَاءِ وَالْعِفَّةِ فِي مِشْيَتِهَا وَكَلَامِهَا؛ وَالْحَيَاءُ خُلُقٌ شَرِيفٌ لِلنِّسَاءِ وَالرِّجَالِ، وَلَا يَمْنَعُ مِنْ قَوْلِ الْحَقِّ وَالْقِيَامِ بِالْحَاجَةِ.",
    "sharhEs": "Cuando Musa abrevó el ganado de las dos mujeres, una de ellas fue hacia él caminando con recato, muestra de pudor y decoro en su andar y su habla; el pudor es un rasgo noble de mujeres y hombres, y no impide decir la verdad ni atender una necesidad.",
    "sharhFr": "Lorsque Musa abreuva le troupeau des deux femmes, l'une d'elles vint à lui en marchant avec pudeur, signe de modestie et de bienséance dans sa démarche et sa parole ; la pudeur est un trait noble des femmes et des hommes, et elle n'empêche ni de dire la vérité ni de répondre à un besoin.",
    "sharhEn": "When Musa watered the flock of the two women, one of them came to him walking with modesty, a sign of modesty and decorum in her gait and speech; modesty is a noble trait of women and men, and it does not prevent speaking the truth or attending to a need.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿فَجَآءَتۡهُ إِحۡدَىٰهُمَا تَمۡشِي عَلَى ٱسۡتِحۡيَآءٖ قَالَتۡ إِنَّ أَبِي يَدۡعُوكَ لِيَجۡزِيَكَ أَجۡرَ مَا سَقَيۡتَ لَنَاۚ فَلَمَّا جَآءَهُۥ وَقَصَّ عَلَيۡهِ ٱلۡقَصَصَ قَالَ لَا تَخَفۡۖ نَجَوۡتَ مِنَ ٱلۡقَوۡمِ ٱلظَّٰلِمِينَ﴾",
    "explanationEs": "[Más tarde,] una de ellas regresó y acercándose a él con recato le dijo: “Mi padre te envía una invitación para retribuirte por haber abrevado nuestro rebaño”. Y cuando se presentó ante él, le relató su historia, y [el padre de las dos mujeres] le dijo: “No temas, [aquí] estás a salvo de los opresores”. (28:25) — Traducción de Isa García",
    "explanationEn": "Then one of the two women came to him, walking modestly. She said, “My father is inviting you so that he may reward you for watering [our flocks] for us.” When he came to him and told him the whole story, he said, “Have no fear. You are now safe from the wrongdoing people.” (28:25) — Translation by Rowwad Translation Center",
    "explanationFr": "Quelque temps après, l’une des deux femmes s’approcha pudiquement et lui dit : « Mon père te convie afin de te récompenser pour avoir abreuvé nos bêtes. » Lorsque Moïse se fut présenté au vieil homme et lui eut relaté son histoire, celui-ci le rassura : « Tu n’as plus rien à craindre. Tu es sauvé de ce peuple injuste. » (28:25) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْقَصَصِ (28:25)",
    "noteEs": "Sura Al-Qasas (28:25)",
    "noteFr": "Sourate Al-Qasas (28:25)",
    "noteEn": "Surah Al-Qasas (28:25)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/028025.mp3"
    ],
    "isAyah": true,
    "itemNumber": 109
   },
   {
    "sharhAr": "جَعَلَ اللَّهُ لِبَنِي آدَمَ لِبَاسًا يُوَارِي سَوْآتِهِمْ وَرِيشًا لِلزِّينَةِ وَالْجَمَالِ، وَلِبَاسُ التَّقْوَى خَيْرٌ مِنْهُ، فَاللِّبَاسُ الظَّاهِرُ نِعْمَةٌ، وَاللِّبَاسُ الْبَاطِنُ هُوَ الْخَشْيَةُ وَالْحَيَاءُ.",
    "sharhEs": "Allah dio a los hijos de Adán ropa para cubrir su desnudez y adorno para embellecerse; la vestidura de la piedad es mejor. La ropa exterior es una bendición, y la interior es el temor reverente y el pudor.",
    "sharhFr": "Allah a donné aux fils d'Adam des vêtements pour couvrir leur nudité et une parure pour s'embellir ; le vêtement de la piété est meilleur. Le vêtement extérieur est un bienfait, et l'intérieur est la crainte révérencielle et la pudeur.",
    "sharhEn": "Allah gave the children of Adam clothing to cover their nakedness and adornment to beautify themselves; the garment of piety is better. Outer clothing is a blessing, and the inner is reverent fear and modesty.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰبَنِيٓ ءَادَمَ قَدۡ أَنزَلۡنَا عَلَيۡكُمۡ لِبَاسٗا يُوَٰرِي سَوۡءَٰتِكُمۡ وَرِيشٗاۖ وَلِبَاسُ ٱلتَّقۡوَىٰ ذَٰلِكَ خَيۡرٞۚ ذَٰلِكَ مِنۡ ءَايَٰتِ ٱللَّهِ لَعَلَّهُمۡ يَذَّكَّرُونَ﴾",
    "explanationEs": "¡Oh, hijos de Adán! Los he provisto con vestimentas para que cubran sus vergüenzas y para que se vistan con elegancia. Pero vestirse con la piedad es la mejor [vestimenta]. Eso es un signo de Dios para que puedan recapacitar. (7:26) — Traducción de Isa García",
    "explanationEn": "O children of Adam, We have given you garments that cover your private parts and as an adornment. However, the garment of piety – that is best. That is one of the signs of Allah, so that they may take heed. (7:26) — Translation by Rowwad Translation Center",
    "explanationFr": "Fils d’Adam ! Nous vous avons pourvus de vêtements qui couvrent votre nudité et d’autres qui vous servent de parures. Mais rien ne vaut le vêtement de la piété. Ce sont là certains signes d’Allah qu’ils sauront peut-être méditer. (7:26) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْأَعْرَافِ (7:26)",
    "noteEs": "Sura Al-Araf (7:26)",
    "noteFr": "Sourate Al-A'raf (7:26)",
    "noteEn": "Surah Al-A'raf (7:26)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/007026.mp3"
    ],
    "isAyah": true,
    "itemNumber": 110
   },
   {
    "text": "دَعْهُ فَإِنَّ الْحَيَاءَ مِنَ الإِيمَانِ",
    "explanationEs": "Déjalo, pues el pudor forma parte de la fe.",
    "explanationFr": "Laisse-le, car la pudeur fait partie de la foi.",
    "explanationEn": "Leave him, for modesty is part of faith.",
    "note": "صحيح البخاري (24) · صحيح",
    "noteEs": "Sahih al-Bujari 24 · Sahih",
    "noteFr": "Sahih al-Bukhari 24 · Sahih",
    "noteEn": "Sahih al-Bukhari 24 · Sahih",
    "sharhAr": "مَرَّ النَّبِيُّ ﷺ بِرَجُلٍ مِنَ الْأَنْصَارِ وَهُوَ يَعِظُ أَخَاهُ فِي الْحَيَاءِ، يَقُولُ: إِنَّكَ تَسْتَحِي، كَأَنَّهُ يَقُولُ: قَدْ أَضَرَّ بِكَ. فَقَالَ ﷺ: «دَعْهُ، فَإِنَّ الْحَيَاءَ مِنَ الْإِيمَانِ». لِأَنَّ الْحَيَاءَ يَمْنَعُ صَاحِبَهُ مِنَ الْقَبَائِحِ وَيَحُثُّهُ عَلَى الْمَحَاسِنِ، وَهُوَ خُلُقٌ يَجْمَلُ بِالْمُسْلِمِ أَنْ يَتَحَلَّى بِهِ، وَلَا يَنْبَغِي أَنْ يَكُونَ سَبَبًا لِتَرْكِ الْحَقِّ.",
    "sharhEs": "El Profeta ﷺ pasó junto a un hombre de los Ansar que reprendía a su hermano por su pudor, diciéndole como si le perjudicara. El Profeta ﷺ dijo: «Déjalo, pues el pudor forma parte de la fe». El pudor frena de lo vergonzoso e impulsa a lo bello; es un rasgo que adorna al musulmán, aunque no debe ser pretexto para abandonar el derecho o la verdad.",
    "sharhFr": "Le Prophète ﷺ passa près d'un homme des Ansar qui réprimandait son frère pour sa pudeur, lui parlant comme si elle lui nuisait. Le Prophète ﷺ dit : « Laisse-le, car la pudeur fait partie de la foi ». La pudeur retient de ce qui est honteux et pousse vers ce qui est beau ; c'est un trait qui orne le musulman, bien qu'elle ne doive pas servir de prétexte pour abandonner le droit ou la vérité.",
    "sharhEn": "The Prophet ﷺ passed by a man of the Ansar who was rebuking his brother for his modesty, speaking as if it harmed him. The Prophet ﷺ said: “Leave him, for modesty is part of faith.” Modesty restrains from what is shameful and moves toward what is beautiful; it is a trait that adorns the Muslim, although it must not be a pretext to abandon one's right or the truth.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 111,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "الإِيمَانُ بِضْعٌ وَسَبْعُونَ شُعْبَةً وَالْحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ",
    "explanationEs": "La fe tiene más de setenta ramas, y el pudor es una rama de la fe.",
    "explanationFr": "La foi compte plus de soixante-dix branches, et la pudeur est une branche de la foi.",
    "explanationEn": "Faith has more than seventy branches, and modesty is a branch of faith.",
    "note": "صحيح مسلم (35) · صحيح",
    "noteEs": "Sahih Muslim 35 · Sahih",
    "noteFr": "Sahih Muslim 35 · Sahih",
    "noteEn": "Sahih Muslim 35 · Sahih",
    "sharhAr": "لِلْإِيمَانِ شُعَبٌ كَثِيرَةٌ، أَعْلَاهَا قَوْلُ «لَا إِلَهَ إِلَّا اللَّهُ» وَهِيَ أَصْلُ الدِّينِ، وَأَدْنَاهَا إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ، وَالْحَيَاءُ شُعْبَةٌ عَظِيمَةٌ مِنْهَا. وَفِي ذَلِكَ بَيَانُ أَنَّ الْإِيمَانَ اعْتِقَادٌ وَقَوْلٌ وَعَمَلٌ، وَأَنَّ الْأَعْمَالَ الصَّغِيرَةَ كَرَفْعِ الْأَذَى مِنْ إِيمَانِ الْعَبْدِ، وَأَنَّ الْحَيَاءَ يُحَرِّكُ الْقَلْبَ لِبَاقِي الشُّعَبِ.",
    "sharhEs": "La fe tiene muchas ramas: la más alta es decir «lā ilāha illā Allāh», base de la religión; la más baja, apartar un estorbo del camino; y el pudor es una de las más importantes. Muestra que la fe es creencia, palabra y obra, que incluso los actos pequeños, como quitar un estorbo, forman parte de la fe del siervo, y que el pudor mueve el corazón hacia las demás ramas.",
    "sharhFr": "La foi a beaucoup de branches : la plus haute est de dire « la ilaha illa Allah », base de la religion ; la plus basse, écarter un obstacle du chemin ; et la pudeur est l'une des plus importantes. Cela montre que la foi est croyance, parole et action, que même les petits actes, comme enlever un obstacle, font partie de la foi du serviteur, et que la pudeur meut le cœur vers les autres branches.",
    "sharhEn": "Faith has many branches: the highest is saying “la ilaha illa Allah,” the foundation of the religion; the lowest, removing a harmful thing from the road; and modesty is one of the most important. It shows that faith is belief, speech and action, that even small acts, like removing an obstacle, are part of the servant's faith, and that modesty moves the heart toward the other branches.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 112
   },
   {
    "text": "إِنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ الْأُولَى: إِذَا لَمْ تَسْتَحِ فَافْعَلْ مَا شِئْتَ",
    "explanationEs": "De lo que la gente ha recibido de las palabras de la profecía anterior: si no tienes pudor, haz lo que quieras.",
    "explanationFr": "Parmi ce que les gens ont reçu des paroles de la prophétie antérieure : si tu n'as pas de pudeur, fais ce que tu veux.",
    "explanationEn": "Among what people have received of the words of earlier prophecy: if you have no modesty, do as you wish.",
    "note": "صحيح البخاري (3483) · صحيح",
    "noteEs": "Sahih al-Bujari 3483 · Sahih",
    "noteFr": "Sahih al-Bukhari 3483 · Sahih",
    "noteEn": "Sahih al-Bukhari 3483 · Sahih",
    "sharhAr": "أَخْبَرَ النَّبِيُّ ﷺ أَنَّ مِمَّا بَلَغَ النَّاسَ مِنْ كَلَامِ النُّبُوَّاتِ الْأُولَى: «إِذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْتَ». وَلِلْعُلَمَاءِ فِي مَعْنَاهَا قَوْلَانِ: أَنَّهَا أَمْرُ تَهْدِيدٍ، أَيْ افْعَلْ مَا شِئْتَ فَسَتُحَاسَبُ، أَوْ أَنَّ مَنْ لَا حَيَاءَ لَهُ لَا يَرْدَعُهُ شَيْءٌ عَنِ الْقَبِيحِ فَيَفْعَلُ مَا يَشَاءُ. وَفِي كِلَا الْمَعْنَيَيْنِ بَيَانٌ لِمَنْزِلَةِ الْحَيَاءِ حَارِسًا لِلْخُلُقِ وَالدِّينِ.",
    "sharhEs": "El Profeta ﷺ informó de que entre lo que llegó a la gente de las palabras de las profecías anteriores está: «Si no tienes pudor, haz lo que quieras». Los sabios dieron dos explicaciones: que es una orden de advertencia (haz lo que quieras, que se te pedirán cuentas), o que quien carece de pudor no tiene nada que lo frene de lo feo y hace lo que quiere. En ambas se ve el lugar del pudor como guardián del carácter y de la religión.",
    "sharhFr": "Le Prophète ﷺ a informé que parmi ce qui est parvenu aux gens des paroles des prophéties antérieures figure : « Si tu n'as pas de pudeur, fais ce que tu veux ». Les savants ont donné deux explications : que c'est un ordre d'avertissement (fais ce que tu veux, on te demandera des comptes), ou que celui qui manque de pudeur n'a rien pour le retenir du laid et fait ce qu'il veut. Dans les deux, on voit la place de la pudeur comme gardienne du caractère et de la religion.",
    "sharhEn": "The Prophet ﷺ reported that among what reached people of the words of earlier prophecies is: “If you have no modesty, do as you wish.” Scholars gave two explanations: that it is a command of warning (do what you wish, you will be called to account), or that one who lacks modesty has nothing to restrain him from the ugly and does what he wants. In both, one sees the place of modesty as guardian of character and religion.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 113
   },
   {
    "text": "الْحَيَاءُ مِنْ حَيَاةِ الْقَلْبِ؛ فَكُلَّمَا كَانَ الْقَلْبُ أَحْيَا كَانَ الْحَيَاءُ أَتَمَّ.",
    "explanationEs": "El pudor nace de la vida del corazón: cuanto más vivo está, más completo es el pudor.",
    "explanationFr": "La pudeur naît de la vie du cœur : plus il est vivant, plus la pudeur est complète.",
    "explanationEn": "Modesty is born of the life of the heart: the more alive it is, the more complete the modesty.",
    "note": "تَأَمُّلٌ (صِيَاغَةٌ خَاصَّةٌ)",
    "noteEs": "Reflexión (redacción propia)",
    "noteFr": "Réflexion (rédaction propre)",
    "noteEn": "Reflection (own wording)",
    "itemNumber": 114,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اسْتَحِ مِنَ اللَّهِ أَنْ يَرَاكَ عَلَى مَا يَكْرَهُ، وَاتْرُكِ الْيَوْمَ كَلِمَةً أَوْ نَظْرَةً لَا تَلِيقُ.",
    "explanationEs": "Ten pudor ante Allah de que te vea en lo que Él detesta; hoy deja una palabra o una mirada que no corresponda.",
    "explanationFr": "Aie de la pudeur devant Allah qu'Il te voie dans ce qu'Il déteste ; aujourd'hui, laisse une parole ou un regard qui ne convient pas.",
    "explanationEn": "Have modesty before Allah that He sees you in what He dislikes; today, give up a word or a glance that is not fitting.",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 115,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 },
 {
  "id": "qalb_husn",
  "titleAr": "حُسْنُ الظَّنِّ بِاللَّهِ",
  "titleEs": "Buena opinión de Allah",
  "titleFr": "Bonne opinion d'Allah",
  "titleEn": "Good opinion of Allah",
  "stage": "husn",
  "descAr": "أن تنتظر من ربك الخير والرحمة مع حسن العمل",
  "descEs": "Esperar de tu Señor el bien y la misericordia, acompañado de buenas obras",
  "descFr": "Attendre de ton Seigneur le bien et la miséricorde, accompagnés de bonnes œuvres",
  "descEn": "Expecting good and mercy from your Lord, accompanied by good deeds",
  "duas": [
   [
    "munajat",
    "esperanza"
   ],
   [
    "munajat",
    "confianza"
   ],
   [
    "adya",
    "adya_tawba_maghfirah"
   ]
  ],
  "items": [
   {
    "sharhAr": "قَالَ يَعْقُوبُ لِبَنِيهِ وَهُوَ فِي شِدَّةِ الْحُزْنِ: اذْهَبُوا فَتَحَسَّسُوا مِنْ يُوسُفَ وَأَخِيهِ وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ، فَالْيَأْسُ مِنْ رَحْمَتِهِ مِنْ صِفَاتِ الْكَافِرِينَ، وَالْمُؤْمِنُ يَبْقَى رَاجِيًا مُحْسِنًا الظَّنَّ بِرَبِّهِ مَهْمَا طَالَ الْبَلَاءُ.",
    "sharhEs": "Yaqub dijo a sus hijos en medio de su gran tristeza: «Vayan a indagar sobre Yusuf y su hermano, y no desesperen de la bondad de Allah»; desesperar de Su misericordia es propio de los incrédulos, y el creyente sigue esperando y pensando bien de su Señor por larga que sea la prueba.",
    "sharhFr": "Yaqub dit à ses fils au milieu de sa grande tristesse : « Allez vous renseigner sur Yusuf et son frère, et ne désespérez pas de la bonté d'Allah » ; désespérer de Sa miséricorde est propre aux mécréants, et le croyant continue d'espérer et de penser du bien de son Seigneur, aussi longue que soit l'épreuve.",
    "sharhEn": "Yaqub said to his sons in the midst of his great sorrow: “Go and inquire about Yusuf and his brother, and do not despair of Allah's relief”; despairing of His mercy is characteristic of the disbelievers, and the believer keeps hoping and thinking well of his Lord, however long the trial.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿يَٰبَنِيَّ ٱذۡهَبُواْ فَتَحَسَّسُواْ مِن يُوسُفَ وَأَخِيهِ وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ إِنَّهُۥ لَا يَاْيۡـَٔسُ مِن رَّوۡحِ ٱللَّهِ إِلَّا ٱلۡقَوۡمُ ٱلۡكَٰفِرُونَ﴾",
    "explanationEs": "¡Hijos míos! Vuelvan [a Egipto], averigüen sobre José y su hermano, y no desesperen de la bondad de Dios, pues no desesperan de la bondad de Dios sino los incrédulos”. (12:87) — Traducción de Isa García",
    "explanationEn": "O my sons, go and find out about Joseph and his brother, and do not despair of Allah’s mercy. Indeed, no one despairs of Allah’s mercy except the disbelieving people.” (12:87) — Translation by Rowwad Translation Center",
    "explanationFr": "Mes fils ! Allez donc vous enquérir du sort de Joseph et de son frère, sans jamais désespérer de la miséricorde d’Allah. Seuls les impies désespèrent de la miséricorde du Seigneur. » (12:87) — Traduction de Rashid Maash",
    "note": "سُورَةُ يُوسُفَ (12:87)",
    "noteEs": "Sura Yusuf (12:87)",
    "noteFr": "Sourate Yusuf (12:87)",
    "noteEn": "Surah Yusuf (12:87)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/012087.mp3"
    ],
    "isAyah": true,
    "itemNumber": 116,
    "subtitleAr": "آيَاتٌ",
    "subtitleEs": "Ayat",
    "subtitleFr": "Versets",
    "subtitleEn": "Verses"
   },
   {
    "sharhAr": "اللَّهُ قَرِيبٌ مِنْ عِبَادِهِ يُجِيبُ دُعَاءَ الدَّاعِي إِذَا دَعَاهُ، وَأَمَرَهُمْ بِالِاسْتِجَابَةِ لَهُ وَالْإِيمَانِ بِهِ لَعَلَّهُمْ يَرْشُدُونَ؛ فَالْقُرْبُ هُنَا قُرْبُ الْإِجَابَةِ وَالْعِلْمِ، وَالْآيَةُ وَسَطَ أَحْكَامِ الصِّيَامِ إِشَارَةٌ إِلَى فَضْلِ الدُّعَاءِ فِيهِ.",
    "sharhEs": "Allah está cerca de Sus siervos y responde la súplica de quien Lo invoca, y les ordena obedecerLo y creer en Él para que se encaminen; es cercanía de respuesta y de conocimiento. La aleya, situada entre las normas del ayuno, apunta al mérito de suplicar en él.",
    "sharhFr": "Allah est proche de Ses serviteurs et répond à l'invocation de celui qui L'invoque, et leur ordonne de L'obéir et de croire en Lui afin d'être bien guidés ; c'est une proximité de réponse et de science. Le verset, situé parmi les règles du jeûne, indique le mérite d'invoquer pendant celui-ci.",
    "sharhEn": "Allah is near to His servants and answers the supplication of whoever calls upon Him, and commands them to obey Him and believe in Him so that they may be guided; it is nearness of response and of knowledge. The verse, placed among the rules of fasting, points to the merit of supplicating during it.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ فَلۡيَسۡتَجِيبُواْ لِي وَلۡيُؤۡمِنُواْ بِي لَعَلَّهُمۡ يَرۡشُدُونَ﴾",
    "explanationEs": "Y cuando Mis siervos te pregunten por Mí [¡Oh, Mujámmad!, diles] que estoy cerca de ellos. Respondo la súplica de quien Me invoca. [Entonces] que me obedezcan y crean en Mí, que así se encaminarán. (2:186) — Traducción de Isa García",
    "explanationEn": "When My slaves ask you concerning Me, I am indeed near. I respond to the call of the supplicant when he calls upon Me; so they should respond to Me and believe in Me, so that they may be guided. (2:186) — Translation by Rowwad Translation Center",
    "explanationFr": "Que ceux de Mes serviteurs qui t’interrogent sur Moi sachent que Je suis tout proche et que J’exauce quiconque M’invoque sincèrement. Qu’ils suivent donc la voie du salut en se soumettant à Mes commandements et en croyant en Moi. (2:186) — Traduction de Rashid Maash",
    "note": "سُورَةُ الْبَقَرَةِ (2:186)",
    "noteEs": "Sura Al-Baqara (2:186)",
    "noteFr": "Sourate Al-Baqara (2:186)",
    "noteEn": "Surah Al-Baqara (2:186)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002186.mp3"
    ],
    "isAyah": true,
    "itemNumber": 117
   },
   {
    "sharhAr": "اللَّهُ لَمْ يَتْرُكْ نَبِيَّهُ ﷺ وَلَمْ يُبْغِضْهُ، وَالْآخِرَةُ خَيْرٌ لَهُ مِنَ الدُّنْيَا، وَلَسَوْفَ يُعْطِيهِ رَبُّهُ حَتَّى يَرْضَى؛ وَفِي ذَلِكَ تَسْلِيَةٌ لِلْمُؤْمِنِ إِذَا انْقَطَعَ عَنْهُ شَيْءٌ، فَاللَّهُ لَا يَنْسَى عَبْدَهُ وَيُعْطِيهِ مَا يُرْضِيهِ.",
    "sharhEs": "Allah no abandonó ni aborreció a Su Profeta ﷺ, la otra vida es mejor para él que esta, y su Señor le dará hasta que quede complacido. Consuela al creyente cuando algo se le ha cortado: Allah no olvida a Su siervo y le concede lo que lo complace.",
    "sharhFr": "Allah n'a pas abandonné ni haï Son Prophète ﷺ, l'au-delà est meilleur pour lui que celle-ci, et son Seigneur lui donnera jusqu'à ce qu'il soit satisfait. Cela console le croyant lorsque quelque chose lui a été coupé : Allah n'oublie pas Son serviteur et lui accorde ce qui le satisfait.",
    "sharhEn": "Allah did not abandon or hate His Prophet ﷺ, the Hereafter is better for him than this life, and his Lord will give him until he is satisfied. It consoles the believer when something has been cut off from him: Allah does not forget His servant and grants him what pleases him.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "text": "﴿مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ وَلَلۡأٓخِرَةُ خَيۡرٞ لَّكَ مِنَ ٱلۡأُولَىٰ وَلَسَوۡفَ يُعۡطِيكَ رَبُّكَ فَتَرۡضَىٰٓ﴾",
    "explanationEs": "que tu Señor no te ha abandonado ni aborrecido [¡Oh, Mujámmad!]. La vida del más allá será mejor para ti que esta. Tu Señor te agraciará y te complacerás. (93:3-5) — Traducción de Isa García",
    "explanationEn": "your Lord has neither forsaken you [O Prophet] nor hated you; the Hereafter is better for you than the present life; and your Lord will certainly give you so much that you will be well pleased. (93:3-5) — Translation by Rowwad Translation Center",
    "explanationFr": "Ton Seigneur ne t’a ni abandonné, ni détesté. L’au-delà te réserve une plus grande félicité. Ton Seigneur t’accordera de quoi te combler. (93:3-5) — Traduction de Rashid Maash",
    "note": "سُورَةُ الضُّحَى (93:3-5)",
    "noteEs": "Sura Ad-Duha (93:3-5)",
    "noteFr": "Sourate Ad-Duha (93:3-5)",
    "noteEn": "Surah Ad-Duha (93:3-5)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/093003.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/093004.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/093005.mp3"
    ],
    "isAyah": true,
    "itemNumber": 118
   },
   {
    "text": "لَا يَمُوتَنَّ أَحَدُكُمْ إِلاَّ وَهُوَ يُحْسِنُ الظَّنَّ بِاللَّهِ عَزَّ وَجَلَّ",
    "explanationEs": "Que ninguno de ustedes muera sin tener buena opinión de Allah, Poderoso y Majestuoso.",
    "explanationFr": "Que nul d'entre vous ne meure sans avoir bonne opinion d'Allah, le Puissant et Majestueux.",
    "explanationEn": "Let none of you die except that he has good thoughts of Allah, the Mighty and Majestic.",
    "note": "صحيح مسلم (2877) · صحيح",
    "noteEs": "Sahih Muslim 2877 · Sahih",
    "noteFr": "Sahih Muslim 2877 · Sahih",
    "noteEn": "Sahih Muslim 2877 · Sahih",
    "sharhAr": "يَنْهَى النَّبِيُّ ﷺ عَنْ أَنْ يَمُوتَ أَحَدٌ إِلَّا وَهُوَ يُحْسِنُ الظَّنَّ بِاللَّهِ، قَالَهُ قَبْلَ وَفَاتِهِ بِثَلَاثٍ. وَالْمُرَادُ أَنْ يَغْلِبَ عَلَى الْعَبْدِ رَجَاءُ رَحْمَةِ اللَّهِ وَمَغْفِرَتِهِ عِنْدَ الْمَوْتِ، وَأَنْ يَقْتَرِنَ ذَلِكَ بِحُسْنِ الْعَمَلِ قَبْلَهُ، فَلَا يَكُونُ رَجَاءَ تَسْوِيفٍ وَتَمَنٍّ. وَفِي ذَلِكَ تَسْلِيَةٌ لِلْمُحْتَضَرِ وَتَأْكِيدٌ عَلَى حُسْنِ الظَّنِّ بِالْكَرِيمِ.",
    "sharhEs": "El Profeta ﷺ prohíbe que alguien muera sin tener buena opinión de Allah; lo dijo tres días antes de su muerte. Significa que predomine en el siervo la esperanza en la misericordia y el perdón de Allah al morir, unida a las buenas obras anteriores, para que no sea una esperanza de dilación y deseo vacío. Consuela al moribundo y refuerza la buena opinión del Generoso.",
    "sharhFr": "Le Prophète ﷺ interdit que quelqu'un meure sans avoir bonne opinion d'Allah ; il le dit trois jours avant sa mort. Cela signifie que l'espérance en la miséricorde et le pardon d'Allah prédomine chez le serviteur à sa mort, jointe aux bonnes œuvres antérieures, afin que ce ne soit pas une espérance de procrastination et de vain désir. Il console le mourant et renforce la bonne opinion du Généreux.",
    "sharhEn": "The Prophet ﷺ forbids anyone from dying without having good opinion of Allah; he said it three days before his death. It means that hope in Allah's mercy and forgiveness should prevail in the servant at death, joined with prior good deeds, so that it is not a hope of procrastination and empty wishing. It consoles the dying and strengthens good opinion of the Generous.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 119,
    "subtitleAr": "أَحَادِيثُ",
    "subtitleEs": "Hadices",
    "subtitleFr": "Hadiths",
    "subtitleEn": "Hadiths"
   },
   {
    "text": "قَالَ اللَّهُ يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلَا أُبَالِي يَا ابْنَ آدَمَ لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ وَلَا أُبَالِي يَا ابْنَ آدَمَ إِنَّكَ لَوْ أَتَيْتَنِي بِقُرَابِ الْأَرْضِ خَطَايَا ثُمَّ لَقِيتَنِي لَا تُشْرِكُ بِي شَيْئًا لِأَتَيْتُكَ بِقُرَابِهَا مَغْفِرَةً",
    "explanationEs": "Allah dijo: «¡Hijo de Adán! Mientras Me invoques y esperes en Mí, te perdonaré lo que haya en ti sin importarme. ¡Hijo de Adán! Aunque tus pecados alcanzaran las nubes del cielo y Me pidieras perdón, te perdonaría sin importarme. ¡Hijo de Adán! Si vinieras a Mí con pecados casi del tamaño de la tierra y Me encontraras sin asociarme nada, te traería un perdón casi del tamaño de ella.»",
    "explanationFr": "Allah a dit : « Ô fils d'Adam ! Tant que tu M'invoques et que tu espères en Moi, Je te pardonne ce qui est en toi sans Me soucier. Ô fils d'Adam ! Même si tes péchés atteignaient les nuages du ciel et que tu Me demandais pardon, Je te pardonnerais sans Me soucier. Ô fils d'Adam ! Si tu venais à Moi avec des péchés presque de la taille de la terre et que tu Me rencontrais sans rien M'associer, Je t'apporterais un pardon presque de sa taille. »",
    "explanationEn": "Allah said: “O son of Adam! As long as you call upon Me and hope in Me, I will forgive what is in you without concern. O son of Adam! Even if your sins reached the clouds of the sky and you asked Me for forgiveness, I would forgive you without concern. O son of Adam! If you came to Me with sins nearly the size of the earth and met Me associating nothing with Me, I would bring you forgiveness nearly its size.”",
    "note": "الترمذي 3540 · حسن",
    "noteEs": "At-Tirmidhi 3540 · Hasan",
    "noteFr": "At-Tirmidhi 3540 · Hasan",
    "noteEn": "At-Tirmidhi 3540 · Hasan",
    "sharhAr": "هَذَا حَدِيثٌ قُدُسِيٌّ يَرْوِيهِ النَّبِيُّ ﷺ عَنْ رَبِّهِ: «يَا ابْنَ آدَمَ، إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ مِنْكَ وَلَا أُبَالِي». فَمَا دَامَ الْعَبْدُ يَدْعُو اللَّهَ وَيَرْجُوهُ غَفَرَ لَهُ عَلَى كَثْرَةِ ذُنُوبِهِ، وَلَوْ بَلَغَتْ عَنَانَ السَّمَاءِ، وَلَوْ لَقِيَهُ بِقُرَابِ الْأَرْضِ خَطَايَا ثُمَّ لَقِيَهُ لَا يُشْرِكُ بِهِ شَيْئًا لَقِيَهُ بِمِثْلِهَا مَغْفِرَةً. فَلَا يَقْنَطُ أَحَدٌ مِنْ رَحْمَةِ اللَّهِ.",
    "sharhEs": "Es un hadiz qudsi que el Profeta ﷺ transmite de su Señor: «Hijo de Adán, mientras Me invoques y esperes en Mí, te perdonaré lo que haya en ti sin importarme». Mientras el siervo invoque a Allah y espere en Él, le perdona por muchos que sean sus pecados, aunque llegaran a las nubes; y si Lo encuentra sin asociarle nada con una tierra llena de faltas, Allah lo recibe con una tierra llena de perdón. Nadie debe perder la esperanza en Su misericordia.",
    "sharhFr": "C'est un hadith qudsi que le Prophète ﷺ rapporte de son Seigneur : « Fils d'Adam, tant que tu M'invoques et que tu espères en Moi, Je te pardonne ce qui est en toi sans Me soucier ». Tant que le serviteur invoque Allah et espère en Lui, Il lui pardonne quelque nombreux que soient ses péchés, même s'ils atteignaient les nuages ; et s'Il le rencontre sans rien Lui associer avec une terre pleine de fautes, Allah le reçoit avec une terre pleine de pardon. Nul ne doit perdre l'espoir en Sa miséricorde.",
    "sharhEn": "It is a hadith qudsi that the Prophet ﷺ relates from his Lord: “O son of Adam, as long as you call upon Me and hope in Me, I will forgive what is in you without concern.” As long as the servant calls upon Allah and hopes in Him, He forgives him however many his sins, even if they reached the clouds; and if he meets Him associating nothing with Him with an earth full of faults, Allah receives him with an earth full of forgiveness. No one should lose hope in His mercy.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 120
   },
   {
    "text": "رُوِيَ عَنِ الْحَسَنِ الْبَصْرِيِّ قَوْلُهُ: «إِنَّ الْمُؤْمِنَ أَحْسَنَ الظَّنَّ بِرَبِّهِ فَأَحْسَنَ الْعَمَلَ، وَإِنَّ الْمُنَافِقَ أَسَاءَ الظَّنَّ بِرَبِّهِ فَأَسَاءَ الْعَمَلَ».",
    "explanationEs": "Se transmite de al-Hasan al-Basri: «El creyente tuvo buena opinión de su Señor y obró bien; el hipócrita tuvo mala opinión de su Señor y obró mal».",
    "explanationFr": "On rapporte d'al-Hasan al-Basri : « Le croyant a eu bonne opinion de son Seigneur et a bien agi ; l'hypocrite a eu mauvaise opinion de son Seigneur et a mal agi ».",
    "explanationEn": "It is transmitted from al-Hasan al-Basri: “The believer thought well of his Lord and did good; the hypocrite thought ill of his Lord and did evil.”",
    "note": "أَثَرٌ عَنِ الْحَسَنِ",
    "noteEs": "Dicho de al-Hasan",
    "noteFr": "Parole d'al-Hasan",
    "noteEn": "Saying of al-Hasan",
    "itemNumber": 121,
    "subtitleAr": "تَأَمُّلَاتٌ",
    "subtitleEs": "Reflexiones",
    "subtitleFr": "Réflexions",
    "subtitleEn": "Reflections"
   },
   {
    "text": "اكْتُبْ أَمْرًا يُقْلِقُكَ وَاكْتُبْ تَحْتَهُ: «اللَّهُمَّ إِنِّي أُحْسِنُ الظَّنَّ بِكَ فَأَحْسِنْ لِي».",
    "explanationEs": "Escribe algo que te preocupe y debajo escribe: «Oh Allah, tengo buena opinión de Ti; haz lo mejor para mí».",
    "explanationFr": "Écris quelque chose qui te préoccupe et en dessous écris : « Ô Allah, j'ai bonne opinion de Toi ; fais le meilleur pour moi ».",
    "explanationEn": "Write down something that worries you and beneath it write: “O Allah, I think well of You; do what is best for me.”",
    "note": "ذَكِّرْ نَفْسَكَ بِهَذَا الْيَوْمَ",
    "noteEs": "Recuérdatelo hoy",
    "noteFr": "Rappelle-toi aujourd'hui",
    "noteEn": "Remind yourself today",
    "itemNumber": 122,
    "subtitleAr": "تَطْبِيقٌ عَمَلِيٌّ",
    "subtitleEs": "Para practicar",
    "subtitleFr": "À pratiquer",
    "subtitleEn": "To practise"
   }
  ]
 }
];
const QALB_LABELS = {"1": "ay", "2": "ay", "3": "ay", "4": "hd", "5": "hd", "6": "hd", "7": "rf", "8": "rf", "9": "pr", "10": "ay", "11": "ay", "12": "ay", "13": "hd", "14": "hd", "15": "hd", "16": "rf", "17": "rf", "18": "pr", "19": "ay", "20": "ay", "21": "ay", "22": "hd", "23": "hd", "24": "hd", "25": "rf", "26": "rf", "27": "pr", "28": "ay", "29": "ay", "30": "ay", "31": "hd", "32": "hd", "33": "hd", "34": "rf", "35": "pr", "36": "ay", "37": "ay", "38": "ay", "39": "hd", "40": "hd", "41": "rf", "42": "pr", "43": "ay", "44": "ay", "45": "ay", "46": "hd", "47": "hd", "48": "hd", "49": "rf", "50": "rf", "51": "pr", "52": "ay", "53": "ay", "54": "ay", "55": "hd", "56": "hd", "57": "hd", "58": "hd", "59": "rf", "60": "pr", "61": "ay", "62": "ay", "63": "ay", "64": "hd", "65": "hd", "66": "hd", "67": "rf", "68": "pr", "69": "ay", "70": "ay", "71": "ay", "72": "hd", "73": "hd", "74": "rf", "75": "pr", "76": "ay", "77": "ay", "78": "ay", "79": "hd", "80": "hd", "81": "hd", "82": "rf", "83": "pr", "84": "ay", "85": "ay", "86": "ay", "87": "hd", "88": "hd", "89": "hd", "90": "rf", "91": "pr", "92": "ay", "93": "ay", "94": "ay", "95": "hd", "96": "hd", "97": "hd", "98": "rf", "99": "pr", "100": "ay", "101": "ay", "102": "ay", "103": "hd", "104": "hd", "105": "hd", "106": "rf", "107": "pr", "108": "ay", "109": "ay", "110": "ay", "111": "hd", "112": "hd", "113": "hd", "114": "rf", "115": "pr", "116": "ay", "117": "ay", "118": "ay", "119": "hd", "120": "hd", "121": "rf", "122": "pr"};

(function (global) {
  const groups = qalbData;
  const sectionModule = {
    id: 'qalb',
    getGroups: function () { return groups; },
    findGroup: function (groupId) { return groups.find(function (g) { return g.id === groupId; }) || null; },
    getTitle: function () { return (typeof currentLang !== 'undefined' && currentLang === 'es') ? 'El viaje del corazón' : 'رِحْلَةُ الْقَلْبِ'; },
    isDevotional: true,
    isQuranItem: function (item) { return !!(item && item.isAyah); },
    getCountUnit: function (isEs) { return isEs ? 'elementos' : 'عناصر'; },
    getItemLabel: function (isEs, n) {
      var k = QALB_LABELS[n];
      var ar = { ay: 'آية', hd: 'حديث', rf: 'تأمل', pr: 'تطبيق' }, es = { ay: 'Aya', hd: 'Hadiz', rf: 'Reflexión', pr: 'Práctica' };
      return isEs ? (es[k] || 'Elemento') : (ar[k] || 'عنصر');
    },
    open: function (skipPushState) { if (typeof global.showSection === 'function') global.showSection('qalb', !!skipPushState); }
  };
  global.ZadSectionModules = global.ZadSectionModules || {};
  global.ZadSectionModules['qalb'] = sectionModule;
  global.openQalbSection = function (s) { if (!true) return; sectionModule.open(!!s); };

  /* Al final de cada etapa: súplicas relacionadas (con audio) y paso a la etapa siguiente. */
  function isEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
  function mk(tag, text, css) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (css) e.style.cssText = css; return e; }
  function modGroup(sec, id) { try { var m = global.getSectionModule(sec); return m && m.findGroup ? m.findGroup(id) : null; } catch (e) { return null; } }
  var DKEY = 'zad_rihla_done_v1';
  function loadDone() { try { return JSON.parse(localStorage.getItem(DKEY) || '{}') || {}; } catch (e) { return {}; } }
  function isDone(id) { return !!loadDone()[id]; }
  function setDone(id, v) { try { var d = loadDone(); if (v) d[id] = 1; else delete d[id]; localStorage.setItem(DKEY, JSON.stringify(d)); } catch (e) {} }
  var origGrid = global.renderButtonsGrid;
  if (typeof origGrid === 'function') {
    global.renderButtonsGrid = function () {
      var r = origGrid.apply(this, arguments);
      try {
        var old = document.getElementById('qalbProgress'); if (old) old.remove();
        if (typeof currentSection === 'undefined' || currentSection !== 'qalb') return r;
        var grid = document.getElementById('buttonsGrid'); if (!grid) return r;
        var es = isEs(), st = groups.filter(function (g) { return g.stage; }), d = loadDone();
        var n = st.filter(function (g) { return d[g.id]; }).length, pct = Math.round(n * 100 / st.length);
        var box = mk('div', null, 'margin-bottom:.8rem;padding:.9rem 1rem;border-radius:1rem;border:1px solid rgba(52,211,153,.35);background:rgba(5,150,105,.12);');
        box.id = 'qalbProgress';
        var top = mk('div', null, 'display:flex;justify-content:space-between;align-items:center;font-weight:800;margin-bottom:.5rem');
        top.appendChild(mk('span', es ? 'Tu avance en el viaje' : 'تَقَدُّمُكَ فِي الرِّحْلَةِ'));
        top.appendChild(mk('span', pct + '%  (' + n + '/' + st.length + ')'));
        var bar = mk('div', null, 'height:.6rem;border-radius:1rem;background:rgba(255,255,255,.15);overflow:hidden');
        bar.appendChild(mk('div', null, 'height:100%;width:' + pct + '%;background:linear-gradient(90deg,#34d399,#059669);transition:width .3s'));
        box.appendChild(top); box.appendChild(bar);
        var pn = st.filter(function (g) { return practiceDone(g.stage); }).length;
        box.appendChild(mk('div', ps('count') + pn + '/' + st.length, 'margin-top:.45rem;font-size:.85rem;opacity:.85'));
        grid.parentNode.insertBefore(box, grid);
        Array.prototype.forEach.call(grid.children, function (b, i) {
          var g = groups[i]; if (!g || !g.stage || !d[g.id]) return;
          var h = b.querySelector('h3'); if (h) h.textContent = '✓ ' + h.textContent;
          b.style.boxShadow = '0 0 0 2px #fbbf24 inset';
        });
      } catch (e) {}
      return r;
    };
  }
  /* ── Para practicar: ejercicios guiados (solo sección qalb) ──
     Respuestas y estado en localStorage 'zad_qalb_practice_v1' = { [etapa]: { a:{sN:valor}, dr:{…borrador}, k:{sN:1}, done:true } }.
     Independiente de 'zad_rihla_done_v1' (etapa completada): guardar o marcar la práctica NO completa la etapa. */
  var PKEY = 'zad_qalb_practice_v1';
  function pLoad() { try { return JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch (e) { return {}; } }
  function pRec(st) { return pLoad()[st] || {}; }
  function pSet(st, fn) {
    try {
      var d = pLoad(), r = d[st] || {}; fn(r);
      ['a', 'dr', 'k'].forEach(function (k) { if (r[k] && !Object.keys(r[k]).length) delete r[k]; });
      if (!r.done) delete r.done;
      if (Object.keys(r).length) d[st] = r; else delete d[st];
      localStorage.setItem(PKEY, JSON.stringify(d));
    } catch (e) {}
  }
  function practiceDone(st) { return !!pRec(st).done; }
  function filled(v) { return Array.isArray(v) ? v.some(function (x) { return String(x || '').trim(); }) : (typeof v === 'number' ? v >= 0 : !!String(v || '').trim()); }
  function hasAnswers(a) { return !!a && Object.keys(a).some(function (k) { return filled(a[k]); }); }
  function clean(v) { var o = {}; Object.keys(v || {}).forEach(function (k) { if (filled(v[k])) o[k] = v[k]; }); return o; }

  var PS = {
    title: ['تَمْرِينٌ مُوَجَّهٌ', 'Ejercicio guiado'],
    note: ['اخْتِيَارِيٌّ، وَإِجَابَاتُكَ تُحْفَظُ فِي جِهَازِكَ فَقَطْ.', 'Opcional. Tus respuestas se guardan solo en este dispositivo.'],
    pend: ['التَّطْبِيقُ: لَمْ يَتِمَّ بَعْدُ', 'Práctica: pendiente'], done: ['التَّطْبِيقُ: تَمَّ ✓', 'Práctica: hecha ✓'],
    save: ['حِفْظٌ', 'Guardar'], edit: ['تَعْدِيلٌ', 'Editar'], cancel: ['إِلْغَاءٌ', 'Cancelar'], del: ['حَذْفُ الْإِجَابَةِ', 'Borrar respuesta'],
    sure: ['هَلْ تَحْذِفُ إِجَابَاتِكَ فِي هَذَا التَّطْبِيقِ؟', '¿Borrar tus respuestas de esta práctica?'], yes: ['نَعَمْ، احْذِفْ', 'Sí, borrar'],
    mark: ['تَمَّ هَذَا التَّطْبِيقُ', 'Marcar práctica como hecha'], unmark: ['✓ تَمَّ · إِلْغَاءُ التَّعْلِيمِ', '✓ Hecha · Desmarcar'],
    saved: ['تَمَّ الْحِفْظُ ✓', 'Guardado ✓'], draft: ['مُسَوَّدَةٌ غَيْرُ مَحْفُوظَةٍ', 'Borrador sin guardar'], none: ['لَا إِجَابَةَ', 'Sin respuesta'],
    pickEmpty: ['اكْتُبْ أَوَّلًا ثُمَّ اخْتَرْ', 'Escribe primero y luego elige'], nothing: ['لَا شَيْءَ لِلْحِفْظِ', 'No hay nada que guardar'], deleted: ['تَمَّ الْحَذْفُ', 'Respuestas borradas'],
    stage: ['تَطْبِيقُ هَذِهِ الْمَحَطَّةِ: ', 'Práctica de esta etapa: '], stDone: ['تَمَّ ✓', 'terminada ✓'], stPend: ['لَمْ يَتِمَّ بَعْدُ', 'pendiente'],
    count: ['التَّطْبِيقَاتُ الَّتِي تَمَّتْ: ', 'Prácticas hechas: ']
  };
  function ps(k) { return PS[k][isEs() ? 1 : 0]; }
  // Tipos de paso: list (n campos), pick (elegir una de un paso «list»), text, do (casilla de acción)
  function T(ar, es) { return { t: 'text', ar: ar, es: es }; }
  function D(ar, es) { return { t: 'do', ar: ar, es: es }; }
  var PRACTICE = {
    shukr: [{ t: 'list', n: 3, ar: 'اكْتُبْ ثَلَاثَ نِعَمٍ لَمْ تَشْكُرْهَا بَعْدُ', es: 'Escribe tres bendiciones que aún no has agradecido' },
      { t: 'pick', from: 0, ar: 'اخْتَرْ وَاحِدَةً مِنْهَا', es: 'Elige una de ellas' },
      T('مَا الْعَمَلُ الصَّالِحُ الَّذِي سَتَفْعَلُهُ الْيَوْمَ شُكْرًا لِلَّهِ عَلَيْهَا؟', '¿Qué buena obra harás hoy para agradecérsela a Allah?'),
      D('شَكَرْتُ اللَّهَ بِلِسَانِي', 'He dado las gracias a Allah con mi lengua')],
    sabr: [D('قُلْتُ: «إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» عِنْدَ الضِّيقِ', 'Dije «Innā lillāhi wa innā ilayhi rāŷiʿūn» al sentir agobio o enfado'),
      D('أَمْسَكْتُ لِسَانِي دَقِيقَةً', 'Contuve la lengua un minuto'),
      T('مَا الَّذِي ضَايَقَكَ الْيَوْمَ؟ وَكَيْفَ كَانَ شُعُورُكَ بَعْدَ أَنْ صَبَرْتَ؟', '¿Qué te contrarió hoy? ¿Cómo te sentiste después de contenerte?')],
    tawba: [T('اكْتُبْ ذَنْبًا تُرِيدُ تَرْكَهُ (يَبْقَى فِي جِهَازِكَ فَقَطْ)', 'Anota un pecado que quieras dejar (se queda solo en tu dispositivo)'),
      D('اسْتَغْفَرْتُ اللَّهَ مِنْهُ مِائَةَ مَرَّةٍ', 'He pedido perdón a Allah por ello cien veces'),
      T('مَا الَّذِي سَتَفْعَلُهُ حَتَّى لَا تَعُودَ إِلَيْهِ؟', '¿Qué harás concretamente para no volver a él?')],
    tawakkul: [T('اخْتَرْ أَمْرًا يَشْغَلُكَ', 'Elige un asunto que te ocupe'),
      T('مَا الَّذِي تَسْتَطِيعُ أَنْ تَفْعَلَهُ فِيهِ؟', '¿Qué puedes hacer tú al respecto?'),
      D('قُلْتُ: «حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» وَسَلَّمْتُهُ لِلَّهِ', 'Dije «Hasbunā Allāh wa niʿma-l-wakīl» y se lo entregué a Allah')],
    ikhlas: [T('مَا الْعَمَلُ الصَّالِحُ الَّذِي سَتَعْمَلُهُ فِي السِّرِّ الْيَوْمَ؟', '¿Qué buena obra harás hoy en secreto?'),
      D('جَدَّدْتُ النِّيَّةَ قَبْلَ الْعَمَلِ', 'Renové la intención antes de hacerla'),
      D('عَمِلْتُهُ لِلَّهِ وَحْدَهُ دُونَ أَنْ يَعْلَمَ أَحَدٌ', 'La hice solo para Allah, sin que nadie lo supiera')],
    mahabba: [D('أَكْثَرْتُ مِنَ الصَّلَاةِ عَلَى النَّبِيِّ ﷺ', 'He multiplicado las bendiciones sobre el Profeta ﷺ'),
      D('صَلَّيْتُ رَكْعَتَيْنِ نَافِلَةً قُرْبَةً لِلَّهِ', 'He rezado dos rak‘as voluntarias para acercarme a Allah'),
      T('مَاذَا وَجَدْتَ فِي قَلْبِكَ بَعْدَ ذَلِكَ؟', '¿Qué notaste en tu corazón después?')],
    rasul: [D('صَلَّيْتُ عَلَيْهِ ﷺ مِائَةَ مَرَّةٍ', 'Lo he bendecido ﷺ cien veces'),
      D('قَرَأْتُ صَفْحَةً مِنْ سِيرَتِهِ', 'He leído una página de su biografía'),
      T('مَا الَّذِي أَعْجَبَكَ أَوْ تَعَلَّمْتَهُ مِنْهَا؟', '¿Qué te llamó la atención o aprendiste de ella?')],
    khawf: [D('ذَكَرْتُ ذَنْبِي فَخَافَ قَلْبِي', 'Recordé mi pecado y mi corazón sintió temor'),
      D('ذَكَرْتُ رَحْمَةَ اللَّهِ فَرَجَا قَلْبِي', 'Recordé la misericordia de Allah y mi corazón sintió esperanza'),
      D('قُلْتُ: «يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ»', 'Dije: «Oh Transformador de los corazones, afirma mi corazón en Tu religión»'),
      T('مَاذَا تَغَيَّرَ فِي قَلْبِكَ؟', '¿Qué cambió en tu corazón?')],
    rida: [T('مَا أَوَّلُ شَيْءٍ كَدَّرَكَ الْيَوْمَ؟', '¿Qué fue lo primero que te contrarió hoy?'),
      D('قُلْتُ: «قَدَّرَ اللَّهُ وَمَا شَاءَ فَعَلَ»', 'Dije «Qaddara Allāhu wa mā shāʾa faʿal»'),
      D('سَأَلْتُ اللَّهَ الرِّضَا', 'Le pedí a Allah la satisfacción')],
    yaqin: [T('اذْكُرْ مَوْقِفًا نَصَرَكَ اللَّهُ فِيهِ أَوْ لَطَفَ بِكَ', 'Recuerda una situación en la que Allah te ayudó o fue amable contigo'),
      D('قُلْتُ: «رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ رَسُولًا»', 'Dije: «Me complazco con Allah como Señor, con el Islam como religión y con Muhammad como Mensajero»')],
    dhikr: [T('أَيَّ ذِكْرٍ قَصِيرٍ اخْتَرْتَ؟', '¿Qué dhikr corto eliges?'),
      D('الْيَوْمُ الْأَوَّلُ: بَعْدَ كُلِّ صَلَاةٍ', 'Día 1: después de cada oración'),
      D('الْيَوْمُ الثَّانِي: بَعْدَ كُلِّ صَلَاةٍ', 'Día 2: después de cada oración'),
      D('الْيَوْمُ الثَّالِثُ: بَعْدَ كُلِّ صَلَاةٍ', 'Día 3: después de cada oración'),
      T('مَا الشَّيْءُ الْيَسِيرُ الَّذِي سَتَزِيدُهُ؟', '¿Qué pequeña cosa añadirás después?')],
    muraqaba: [T('أَيَّ عَمَلٍ سَتَبْدَؤُهُ الْيَوْمَ؟', '¿Qué tarea vas a empezar hoy?'),
      D('قُلْتُ فِي نَفْسِي: «اللَّهُ يَرَانِي» قَبْلَ أَنْ أَبْدَأَ', 'Me dije «Allah me ve» antes de empezar'),
      T('كَيْفَ تَغَيَّرَ إِتْقَانُكَ لِلْعَمَلِ؟', '¿Cómo cambió tu esmero al hacerla?')],
    zuhd: [T('مَا الشَّيْءُ الَّذِي تُحِبُّهُ وَسَتَتَصَدَّقُ بِهِ؟', '¿Qué cosa que te guste darás en caridad?'),
      D('تَصَدَّقْتُ بِهِ', 'Lo he dado en caridad'),
      T('مَاذَا لَاحَظْتَ فِي قَلْبِكَ؟', '¿Qué notaste en tu corazón?')],
    haya: [T('مَا الْكَلِمَةُ أَوِ النَّظْرَةُ الَّتِي سَتَتْرُكُهَا الْيَوْمَ؟', '¿Qué palabra o mirada dejarás hoy?'),
      D('تَرَكْتُهَا حَيَاءً مِنَ اللَّهِ', 'La dejé por pudor ante Allah'),
      T('كَيْفَ كَانَ شُعُورُكَ؟', '¿Cómo te sentiste?')],
    husn: [T('اكْتُبْ أَمْرًا يُقْلِقُكَ', 'Escribe algo que te preocupe'),
      D('كَتَبْتُ تَحْتَهُ: «اللَّهُمَّ إِنِّي أُحْسِنُ الظَّنَّ بِكَ فَأَحْسِنْ لِي»', 'Escribí debajo: «Oh Allah, tengo buena opinión de Ti; haz lo mejor para mí»'),
      T('هَلْ تَذْكُرُ مَوْقِفًا مُشَابِهًا أَحْسَنَ اللَّهُ فِيهِ إِلَيْكَ؟', '¿Recuerdas una situación parecida en la que Allah fue bueno contigo?')]
  };
  var INPUT_CSS = 'width:100%;box-sizing:border-box;padding:.65rem .8rem;border-radius:.8rem;border:1px solid rgba(52,211,153,.6);background:transparent;color:inherit;font:inherit;font-size:1rem;line-height:1.7';
  var BTN_CSS = 'min-height:44px;padding:.55rem 1rem;border-radius:.9rem;font-weight:800;font-size:.95rem;cursor:pointer;border:2px solid #34d399;font-family:inherit;';

  function buildPractice(stage, steps) {
    var root = mk('div', null, 'border:1px solid rgba(5,150,105,.4);border-radius:1rem;background:rgba(5,150,105,.07);padding:.9rem;display:flex;flex-direction:column;gap:.8rem');
    root.className = 'qalb-practice'; root.setAttribute('data-no-share', '');
    var ui = { edit: null, msg: '', ask: false }, vals = {}, timer = null;
    function flush() { if (timer) { clearTimeout(timer); timer = null; pSet(stage, function (r) { var c = clean(vals); if (Object.keys(c).length) r.dr = c; else delete r.dr; }); } }
    function draft() { if (timer) clearTimeout(timer); timer = setTimeout(function () { timer = null; pSet(stage, function (r) { var c = clean(vals); if (Object.keys(c).length) r.dr = c; else delete r.dr; }); }, 400); }
    function btn(label, primary, fn) {
      var b = mk('button', label, BTN_CSS + (primary ? 'background:linear-gradient(135deg,#059669,#115e59);color:#fff' : 'background:transparent;color:#34d399'));
      b.type = 'button'; b.onclick = fn; return b;
    }
    function stageStat() { var el = document.querySelector('.qalb-pstat'); if (el) el.textContent = ps('stage') + (practiceDone(stage) ? ps('stDone') : ps('stPend')); }
    function draw() {
      root.textContent = '';
      var es = isEs(), rec = pRec(stage), saved = rec.a || {}, has = hasAnswers(saved);
      var editing = ui.edit === null ? !has : ui.edit;
      if (editing) { if (!ui.inited) { vals = JSON.parse(JSON.stringify(rec.dr || saved || {})); ui.inited = true; } } else { ui.inited = false; vals = saved; }
      root.setAttribute('dir', es ? 'ltr' : 'rtl');
      var head = mk('div', null, 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.4rem');
      head.appendChild(mk('strong', ps('title'), 'font-size:1.05rem'));
      var chip = mk('span', rec.done ? ps('done') : ps('pend'), 'padding:.2rem .7rem;border-radius:2rem;font-weight:800;font-size:.8rem;border:1px solid ' + (rec.done ? '#059669;background:rgba(5,150,105,.25)' : 'rgba(251,191,36,.7);background:rgba(251,191,36,.12)'));
      head.appendChild(chip); root.appendChild(head);
      root.appendChild(mk('div', ps('note'), 'font-size:.82rem;opacity:.8'));
      var pickAreas = [], qn = 0;
      steps.forEach(function (s, i) {
        var id = 's' + i, label = es ? s.es : s.ar;
        var row = mk('div', null, 'display:flex;flex-direction:column;gap:.4rem');
        if (s.t === 'do') {
          var lb = mk('label', null, 'display:flex;align-items:center;gap:.65rem;min-height:44px;cursor:pointer;font-weight:700;line-height:1.7');
          var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!(rec.k && rec.k[id]);
          cb.style.cssText = 'width:1.35rem;height:1.35rem;flex:none;accent-color:#059669';
          cb.onchange = function () { pSet(stage, function (r) { r.k = r.k || {}; if (cb.checked) r.k[id] = 1; else delete r.k[id]; }); };
          lb.appendChild(cb); lb.appendChild(mk('span', label)); row.appendChild(lb); root.appendChild(row); return;
        }
        var q = mk('div', null, 'display:flex;gap:.5rem;align-items:flex-start;font-weight:800;line-height:1.7');
        q.appendChild(mk('span', String(++qn), 'flex:none;width:1.6rem;height:1.6rem;border-radius:50%;background:#059669;color:#fff;font-size:.8rem;display:flex;align-items:center;justify-content:center;margin-top:.15rem'));
        var qt = mk('span', label); qt.id = 'qp-' + stage + '-' + i; q.appendChild(qt); row.appendChild(q);
        if (s.t === 'list') {
          var arr = Array.isArray(vals[id]) ? vals[id].slice() : [];
          for (var j = 0; j < s.n; j++) (function (j) {
            if (editing) {
              var inp = document.createElement('input'); inp.type = 'text'; inp.value = arr[j] || ''; inp.style.cssText = INPUT_CSS; inp.setAttribute('dir', 'auto');
              inp.setAttribute('aria-labelledby', qt.id); inp.setAttribute('aria-label', label + ' ' + (j + 1)); inp.maxLength = 200;
              inp.oninput = function () { var a = Array.isArray(vals[id]) ? vals[id].slice() : []; while (a.length < s.n) a.push(''); a[j] = inp.value; vals[id] = a; draft(); pickAreas.forEach(function (p) { if (p.from === i) p.fill(); }); };
              row.appendChild(inp);
            } else if (String(arr[j] || '').trim()) row.appendChild(mk('div', (j + 1) + '. ' + arr[j], 'padding:.2rem .4rem;line-height:1.7;white-space:pre-wrap'));
          })(j);
          if (!editing && !filled(arr)) row.appendChild(mk('div', ps('none'), 'opacity:.6;font-style:italic;padding:.2rem .4rem'));
        } else if (s.t === 'pick') {
          var area = mk('div', null, 'display:flex;flex-direction:column;gap:.35rem'), name = 'qp-' + stage + '-' + i;
          var src = 's' + s.from;
          var fill = function () {
            area.textContent = '';
            var list = Array.isArray(vals[src]) ? vals[src] : [], any = false;
            list.forEach(function (txt, k) {
              if (!String(txt || '').trim()) return; any = true;
              if (editing) {
                var lb = mk('label', null, 'display:flex;align-items:center;gap:.6rem;min-height:44px;cursor:pointer;line-height:1.6');
                var rd = document.createElement('input'); rd.type = 'radio'; rd.name = name; rd.checked = vals[id] === k; rd.style.cssText = 'width:1.25rem;height:1.25rem;flex:none;accent-color:#059669';
                rd.onchange = function () { vals[id] = k; draft(); };
                lb.appendChild(rd); lb.appendChild(mk('span', txt)); area.appendChild(lb);
              } else if (vals[id] === k) area.appendChild(mk('div', '✓ ' + txt, 'padding:.2rem .4rem;font-weight:700;line-height:1.7'));
            });
            if (!any || (!editing && typeof vals[id] !== 'number')) area.appendChild(mk('div', editing ? ps('pickEmpty') : ps('none'), 'opacity:.6;font-style:italic;padding:.2rem .4rem'));
          };
          pickAreas.push({ from: s.from, fill: fill }); fill(); row.appendChild(area);
        } else {
          if (editing) {
            var ta = document.createElement('textarea'); ta.rows = 3; ta.value = vals[id] || ''; ta.style.cssText = INPUT_CSS + ';resize:vertical;min-height:5rem';
            ta.setAttribute('dir', 'auto'); ta.setAttribute('aria-labelledby', qt.id); ta.maxLength = 2000;
            ta.oninput = function () { vals[id] = ta.value; draft(); };
            row.appendChild(ta);
          } else row.appendChild(mk('div', String(vals[id] || '').trim() || ps('none'), 'padding:.2rem .4rem;line-height:1.8;white-space:pre-wrap;' + (String(vals[id] || '').trim() ? '' : 'opacity:.6;font-style:italic')));
        }
        root.appendChild(row);
      });
      var st = mk('div', ui.msg || '', 'min-height:1.2rem;font-size:.85rem;font-weight:700;color:#34d399'); st.setAttribute('role', 'status'); st.setAttribute('aria-live', 'polite');
      if (editing && !ui.msg && rec.dr) st.textContent = ps('draft'), st.style.color = '#fbbf24';
      root.appendChild(st); ui.msg = '';
      var bar = mk('div', null, 'display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center');
      if (ui.ask) {
        bar.appendChild(mk('div', ps('sure'), 'width:100%;text-align:center;font-weight:700'));
        bar.appendChild(btn(ps('yes'), true, function () { if (timer) { clearTimeout(timer); timer = null; } pSet(stage, function (r) { delete r.a; delete r.dr; delete r.k; }); ui.ask = false; ui.edit = null; ui.inited = false; vals = {}; ui.msg = ps('deleted'); draw(); }));
        bar.appendChild(btn(ps('cancel'), false, function () { ui.ask = false; draw(); }));
      } else {
        if (editing) {
          bar.appendChild(btn(ps('save'), true, function () {
            var c = clean(vals); if (timer) { clearTimeout(timer); timer = null; }
            pSet(stage, function (r) { if (Object.keys(c).length) r.a = c; else delete r.a; delete r.dr; });
            ui.msg = Object.keys(c).length ? ps('saved') : ps('nothing'); ui.edit = Object.keys(c).length ? false : null; ui.inited = false; draw();
          }));
          if (has) bar.appendChild(btn(ps('cancel'), false, function () { if (timer) { clearTimeout(timer); timer = null; } pSet(stage, function (r) { delete r.dr; }); ui.edit = false; ui.inited = false; draw(); }));
        } else bar.appendChild(btn(ps('edit'), false, function () { ui.edit = true; ui.inited = false; draw(); }));
        if (has || rec.dr || (rec.k && Object.keys(rec.k).length)) bar.appendChild(btn(ps('del'), false, function () { flush(); ui.ask = true; draw(); }));
        bar.appendChild(btn(rec.done ? ps('unmark') : ps('mark'), !rec.done, function () { flush(); pSet(stage, function (r) { r.done = !r.done; }); ui.inited = editing; draw(); stageStat(); }));
      }
      root.appendChild(bar);
    }
    draw();
    return root;
  }

  var orig = global.renderGroupItems;
  if (typeof orig === 'function') {
    global.renderGroupItems = function () {
      var r = orig.apply(this, arguments);
      try {
        var cg = (typeof currentGroup !== 'undefined') ? currentGroup : null;
        var box = document.getElementById('itemsContainer');
        if (!box || !cg || (typeof currentSection === 'undefined' || currentSection !== 'qalb')) return r;
        Array.prototype.forEach.call(box.querySelectorAll('[id^="zikr-card-"]'), function (c) {
          var h = c.firstElementChild;
          if (h && h.classList.contains('justify-between')) { h.style.flexDirection = 'column'; h.style.alignItems = 'center'; h.style.justifyContent = 'center'; h.style.gap = '.45rem'; h.style.textAlign = 'center'; }
        });
        Array.prototype.forEach.call(box.querySelectorAll('[id^="zikr-card-"]'), function (c) {
          if (c.querySelector('.qalb-sharh')) return;
          var ix = parseInt(c.id.replace('zikr-card-', ''), 10), it = cg.items[ix];
          if (!it || !it.sharhAr) return;
          var esx = isEs(), d = document.createElement('details');
          d.className = 'qalb-sharh'; d.setAttribute('data-no-share', '');
          d.style.cssText = 'border:1px solid rgba(5,150,105,.35);border-radius:1rem;background:rgba(5,150,105,.07);padding:.2rem .9rem';
          var sm = mk('summary', esx ? it.sharhLabEs : it.sharhLabAr, 'cursor:pointer;font-weight:800;padding:.65rem 0;text-align:center;list-style:none');
          d.appendChild(sm);
          var p = mk('div', esx ? it.sharhEs : it.sharhAr, 'line-height:1.9;padding:.2rem 0 .8rem;text-align:' + (esx ? 'left' : 'center') + ';font-size:' + (esx ? '.95rem' : '1.08rem'));
          p.setAttribute('dir', esx ? 'ltr' : 'rtl');
          d.appendChild(p);

          var anchor = c.querySelector('[data-no-share]');
          if (anchor) c.insertBefore(d, anchor); else c.appendChild(d);
        });
        if (cg.stage && PRACTICE[cg.stage]) {
          var pit = cg.items.findIndex(function (x) { return (x.__es ? x.__es.subtitleEs : x.subtitleEs) === 'Para practicar'; });
          var pc = pit >= 0 && document.getElementById('zikr-card-' + pit);
          if (pc && !pc.querySelector('.qalb-practice')) {
            var pnl = buildPractice(cg.stage, PRACTICE[cg.stage]), pa = pc.querySelector('[data-no-share]:not(.qalb-practice)');
            if (pa) pc.insertBefore(pnl, pa); else pc.appendChild(pnl);
          }
        }
        var old = box.querySelector('.qalb-extra'); if (old) old.remove();
        var es = isEs(), wrap = mk('div', null, 'display:flex;flex-direction:column;gap:.6rem;margin-top:.6rem');
        wrap.className = 'qalb-extra';
        var sub = mk('div', es ? 'Súplicas relacionadas' : 'أَدْعِيَةٌ مُنَاسِبَةٌ', 'text-align:center;font-weight:800;font-size:1.1rem;padding:.8rem 1rem;border-radius:1rem;border:1px solid #a7f3d0;background:rgba(255,255,255,.9);color:#065f46');
        wrap.appendChild(sub);
        (cg.duas || []).forEach(function (p) {
          var g = modGroup(p[0], p[1]); if (!g) return;
          var b = mk('button', null, 'width:100%;display:flex;justify-content:space-between;align-items:center;gap:.6rem;padding:.9rem 1rem;border-radius:1rem;border:1px solid rgba(255,255,255,.12);background:linear-gradient(135deg,#0d9488,#065f46);color:#fff;font-weight:700;cursor:pointer;text-align:start;font-family:inherit');
          b.type = 'button';
          var l = mk('div'); l.appendChild(mk('div', es ? (g.titleEs || g.titleAr) : g.titleAr));
          l.appendChild(mk('small', (g.items ? g.items.length : 0) + (es ? ' elementos' : ' عناصر'), 'display:block;font-weight:500;opacity:.8;font-size:.72rem;margin-top:.12rem'));
          b.appendChild(l); b.appendChild(mk('span', es ? '→' : '←'));
          b.onclick = function () { global.openGroup(p[1], false, p[0]); };
          wrap.appendChild(b);
        });
        if (cg.stage && PRACTICE[cg.stage]) {
          var pst = mk('div', ps('stage') + (practiceDone(cg.stage) ? ps('stDone') : ps('stPend')), 'text-align:center;font-weight:700;font-size:.9rem;padding:.4rem;opacity:.9');
          pst.className = 'qalb-pstat'; wrap.appendChild(pst);
        }
        if (cg.stage) {
          var dn = isDone(cg.id);
          var tb = mk('button', null, 'width:100%;margin-top:.4rem;padding:.95rem;border-radius:1rem;font-weight:800;font-size:1rem;cursor:pointer;border:2px solid #34d399;');
          tb.type = 'button';
          var paint = function () {
            var d = isDone(cg.id);
            tb.textContent = d ? (es ? '✓ Etapa completada' : '✓ تَمَّتْ هَذِهِ الْمَحَطَّةُ') : (es ? 'Marcar esta etapa como completada' : 'تَمَّتْ هَذِهِ الْمَحَطَّةُ');
            tb.style.background = d ? 'linear-gradient(135deg,#059669,#115e59)' : 'transparent';
            tb.style.color = d ? '#fff' : '#34d399';
          };
          paint();
          tb.onclick = function () { setDone(cg.id, !isDone(cg.id)); paint(); };
          wrap.appendChild(tb);
        }
        var i = groups.indexOf(cg), nx = groups[i + 1];
        if (nx) {
          var nb = mk('button', (es ? 'Siguiente etapa: ' : 'المحطة التالية: ') + (es ? nx.titleEs : nx.titleAr), 'width:100%;margin-top:.4rem;padding:.95rem;border-radius:1rem;border:0;background:linear-gradient(135deg,#0284c7,#0c4a6e);color:#fff;font-weight:800;cursor:pointer;font-family:inherit');
          nb.type = 'button';
          nb.onclick = function () { global.openGroup(nx.id, false, 'qalb'); window.scrollTo({ top: 0, behavior: 'instant' }); };
          wrap.appendChild(nb);
        }
        box.appendChild(wrap);
      } catch (e) {}
      return r;
    };
  }
})(window);
