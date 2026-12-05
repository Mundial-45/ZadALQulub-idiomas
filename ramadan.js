// ramadan.js — «رمضان · Ramadán». Sección completa (solo modo admin en la web).
// Aleyas: texto uzmaní (Quran API) y traducción de Isa García. Hadices: texto de las colecciones con fuente y grado.
// Traducciones de hadices, explicaciones y apartados informativos: redacción propia (sentido), pendientes de revisión.
const ramadanData = [
 {
  "id": "ram_intro",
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
    "text": "رَمَضَانُ: شَهْرُ الْقُرْآنِ وَالْمَغْفِرَةِ",
    "explanationAr": "• رَمَضَانُ هُوَ الشَّهْرُ التَّاسِعُ مِنَ السَّنَةِ الْهِجْرِيَّةِ، فُرِضَ صِيَامُهُ فِي السَّنَةِ الثَّانِيَةِ لِلْهِجْرَةِ، وَفِيهِ أُنْزِلَ الْقُرْآنُ.\n• هَذِهِ الْمَجْمُوعَةُ مُرَتَّبَةٌ لِتَقْرَأَهَا قَبْلَ الشَّهْرِ وَفِي أَثْنَائِهِ: الْفَرْضِيَّةُ، الْفَضَائِلُ، الْأَحْكَامُ، الْآدَابُ، الْقِيَامُ، لَيْلَةُ الْقَدْرِ، الْعَشْرُ، الْقُرْآنُ، الصَّدَقَةُ، زَكَاةُ الْفِطْرِ، الْعِيدُ، ثُمَّ الْأَدْعِيَةُ وَالْأَسْئِلَةُ وَالْمُتَابَعَةُ.\n• الْأَحَادِيثُ مِنْ كُتُبِ السُّنَّةِ مَعَ ذِكْرِ الْمَصْدَرِ وَالدَّرَجَةِ، وَالشُّرُوحُ بِصِيَاغَةٍ خَاصَّةٍ، وَفِي الْمَسَائِلِ الْفِقْهِيَّةِ الدَّقِيقَةِ يُسْأَلُ أَهْلُ الْعِلْمِ فِي بَلَدِكَ.",
    "explanationEs": "Ramadán: el mes del Corán y del perdón\n• Ramadán es el noveno mes del calendario hijri; su ayuno se prescribió en el año 2 de la Hégira y en él descendió el Corán.\n• Esta sección está ordenada para leerla antes del mes y durante él: obligatoriedad, virtudes, normas, etiqueta, oración nocturna, Noche del Decreto, últimos diez días, Corán, caridad, zakat al-fitr, Eid, y al final súplicas, preguntas frecuentes y seguimiento.\n• Los hadices proceden de las colecciones clásicas con fuente y grado; las explicaciones son de redacción propia. En cuestiones jurídicas delicadas, consulta a un sabio de tu lugar.",
    "explanationFr": "Ramadan : le mois du Coran et du pardon\n• Le Ramadan est le neuvième mois du calendrier hégirien ; son jeûne a été prescrit en l’an 2 de l’Hégire et c’est en lui que le Coran a été révélé.\n• Cette section est organisée pour être lue avant le mois et pendant celui-ci : caractère obligatoire, mérites, règles, bonnes manières, prière nocturne, Nuit du Destin, dix derniers jours, Coran, charité, zakat al-fitr, Aïd, puis, à la fin, invocations, questions fréquentes et suivi.\n• Les hadiths proviennent des recueils classiques, avec leur source et leur degré ; les explications sont de rédaction propre. Pour les questions juridiques délicates, consulte un savant de ton pays.",
    "explanationEn": "Ramadan: the month of the Quran and of forgiveness\n• Ramadan is the ninth month of the Hijri calendar; its fast was prescribed in the 2nd year of the Hijra, and the Quran was revealed in it.\n• This section is arranged to be read before the month and during it: obligation, virtues, rules, etiquette, night prayer, the Night of Decree, the last ten days, the Quran, charity, zakat al-fitr, Eid, and at the end supplications, frequently asked questions and a tracker.\n• The hadiths come from the classical collections with their source and grading; the explanations are our own wording. For delicate legal questions, consult a scholar in your area."
   }
  ]
 },
 {
  "id": "ram_fard",
  "titleAr": "فَرْضِيَّةُ الصِّيَامِ وَحِكْمَتُهُ",
  "titleEs": "El ayuno obligatorio y su sabiduría",
  "titleFr": "Le jeûne obligatoire et sa sagesse",
  "titleEn": "The obligatory fast and its wisdom",
  "descAr": "مَنْ كَتَبَ اللَّهُ الصِّيَامَ، وَلِمَاذَا؟",
  "descEs": "Por qué se prescribió el ayuno y cuál es su finalidad",
  "descFr": "Pourquoi le jeûne a été prescrit et quelle est sa finalité",
  "descEn": "Why fasting was prescribed and what its purpose is",
  "duas": [],
  "items": [
   {
    "text": "﴿يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ كُتِبَ عَلَيۡكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبۡلِكُمۡ لَعَلَّكُمۡ تَتَّقُونَ﴾",
    "explanationEs": "¡Oh, creyentes! Se les prescribe el ayuno al igual que les fue prescrito a quienes los precedieron, para que alcancen la piedad. (2:183) — Traducción de Isa García",
    "explanationFr": "Vous qui croyez ! Le jeûne vous est prescrit - de même qu’il fut prescrit aux nations qui vous ont précédés - afin de vous préserver du péché. (2:183) — Traduction de Rashid Maash",
    "explanationEn": "O you who believe, fasting is prescribed upon you as it was prescribed upon those who were before you, so that you may become righteous. (2:183) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:183)",
    "noteEs": "Sura Al-Baqara (2:183)",
    "noteFr": "Sourate Al-Baqara (2:183)",
    "noteEn": "Surah Al-Baqarah (2:183)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002183.mp3"
    ],
    "isAyah": true,
    "sharhAr": "غَايَةُ الصِّيَامِ هِيَ التَّقْوَى: أَنْ يَجْعَلَ الْعَبْدُ بَيْنَهُ وَبَيْنَ مَا يَكْرَهُ اللَّهُ وِقَايَةً. وَالنِّدَاءُ بِـ«يَا أَيُّهَا الَّذِينَ آمَنُوا» تَشْرِيفٌ وَتَحْفِيزٌ، وَقَوْلُهُ «كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ» يُؤْنِسُ الْقَلْبَ: فَالْعِبَادَةُ مَعْرُوفَةٌ عِنْدَ الْأُمَمِ قَبْلَنَا، وَهِيَ مَدْرَسَةٌ لِتَرْبِيَةِ النَّفْسِ عَلَى الصَّبْرِ وَضَبْطِ الشَّهَوَاتِ.",
    "sharhEs": "La meta del ayuno es la conciencia de Allah (taqwa): poner una barrera entre uno mismo y lo que Allah desaprueba. La llamada «¡Oh, creyentes!» honra y anima, y recordar que se prescribió a las comunidades anteriores consuela: es una escuela conocida de educación del alma en la paciencia y el dominio de los deseos.",
    "sharhFr": "Le but du jeûne est la conscience d’Allah (taqwa) : placer une barrière entre soi et ce qu’Allah désapprouve. L’appel « Ô croyants ! » honore et encourage, et se rappeler qu’il a été prescrit aux communautés précédentes console : c’est une école bien connue d’éducation de l’âme à la patience et à la maîtrise des désirs.",
    "sharhEn": "The aim of fasting is God-consciousness (taqwa): placing a barrier between oneself and what Allah dislikes. The address “O believers!” honours and encourages, and remembering that it was prescribed for previous communities is comforting: it is a well-known school for training the soul in patience and mastery of desires.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 1
   },
   {
    "text": "﴿شَهۡرُ رَمَضَانَ ٱلَّذِيٓ أُنزِلَ فِيهِ ٱلۡقُرۡءَانُ هُدٗى لِّلنَّاسِ وَبَيِّنَٰتٖ مِّنَ ٱلۡهُدَىٰ وَٱلۡفُرۡقَانِۚ فَمَن شَهِدَ مِنكُمُ ٱلشَّهۡرَ فَلۡيَصُمۡهُۖ وَمَن كَانَ مَرِيضًا عَلَىٰ سَفَرٖ فَعِدَّةٞ مِّنۡ أَيَّامٍ أُخَرَۗ يُرِيدُ ٱللَّهُ بِكُمُ ٱلۡيُسۡرَ وَلَا يُرِيدُ بِكُمُ ٱلۡعُسۡرَ وَلِتُكۡمِلُواْ ٱلۡعِدَّةَ وَلِتُكَبِّرُواْ ٱللَّهَ عَلَىٰ مَا هَدَىٰكُمۡ وَلَعَلَّكُمۡ تَشۡكُرُونَ﴾",
    "explanationEs": "En el mes de Ramadán fue revelado el Corán como guía para la humanidad y evidencia de la guía y el criterio. Quien presencie la llegada de [la Luna nueva de] el mes deberá ayunar, pero quien esté enfermo o de viaje [y no ayune] deberá reponer posteriormente los días no ayunados y así completar el mes. Dios desea facilitarles las cosas y no dificultárselas; alaben y agradezcan a Dios por haberlos guiado. (2:185) — Traducción de Isa García",
    "explanationFr": "C’est au mois de Ramadan que fut révélé le Coran dont les enseignements indiquent clairement aux hommes la voie du salut en leur permettant de discerner le vrai du faux. Quiconque parmi vous est présent en ce mois devra donc le jeûner. Quant à celui qui est malade ou en voyage, il devra jeûner un nombre équivalent de jours. Allah veut vous faciliter les choses, non les rendre malaisées, et vous permettre de jeûner le mois en entier et de célébrer, en signe de reconnaissance, Sa grandeur pour vous avoir guidés. (2:185) — Traduction de Rashid Maash",
    "explanationEn": "Ramadān is a month in which the Qur’an was sent down as a guidance for mankind and as clear signs that show the right way and distinguish between right and wrong. So whoever of you witnesses this month, should fast. But if anyone is ill or on a journey, he should make up for those days. Allah wants ease for you and does not want hardship for you, so that you may complete the prescribed number of days, and proclaim the greatness of Allah for having guided you, and so that you may be grateful. (2:185) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:185)",
    "noteEs": "Sura Al-Baqara (2:185)",
    "noteFr": "Sourate Al-Baqara (2:185)",
    "noteEn": "Surah Al-Baqarah (2:185)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002185.mp3"
    ],
    "isAyah": true,
    "sharhAr": "فِي الْآيَةِ ثَلَاثُ رَسَائِلَ: شَرَفُ الشَّهْرِ بِنُزُولِ الْقُرْآنِ فِيهِ، وَوُجُوبُ الصَّوْمِ عَلَى مَنْ شَهِدَهُ، وَالتَّيْسِيرُ: «يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ». وَخِتَامُهَا بِإِكْمَالِ الْعِدَّةِ وَالتَّكْبِيرِ وَالشُّكْرِ، فَالصِّيَامُ يَنْتَهِي بِذِكْرٍ وَشُكْرٍ لَا بِفَرَحٍ غَافِلٍ.",
    "sharhEs": "La aleya trae tres mensajes: la nobleza del mes por haberse revelado en él el Corán, la obligación de ayunar para quien lo alcanza, y la facilidad («Allah desea para ustedes lo fácil»). Concluye con completar el número de días, glorificar y agradecer: el ayuno termina en recuerdo y gratitud, no en una alegría distraída.",
    "sharhFr": "Le verset apporte trois messages : la noblesse du mois puisque le Coran y a été révélé, l’obligation de jeûner pour celui qui l’atteint, et la facilité (« Allah veut pour vous la facilité »). Il conclut par l’accomplissement du nombre de jours, la glorification et la gratitude : le jeûne s’achève dans le souvenir et la reconnaissance, non dans une joie distraite.",
    "sharhEn": "The verse brings three messages: the nobility of the month because the Quran was revealed in it, the obligation to fast for whoever reaches it, and ease (“Allah intends ease for you”). It concludes with completing the number of days, glorifying and giving thanks: the fast ends in remembrance and gratitude, not in heedless joy.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 2
   },
   {
    "text": "بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ",
    "explanationEs": "El Islam está construido sobre cinco pilares: el testimonio de que no hay más dios que Allah y que Muhammad es Su mensajero, establecer la oración, pagar el zakat, la peregrinación a la Casa y el ayuno de Ramadán.",
    "explanationFr": "L’islam est bâti sur cinq piliers : le témoignage qu’il n’y a de divinité qu’Allah et que Muhammad est Son messager, l’accomplissement de la prière, le versement de la zakat, le pèlerinage à la Maison et le jeûne du Ramadan.",
    "explanationEn": "Islam is built upon five pillars: the testimony that there is no god but Allah and that Muhammad is His messenger, establishing the prayer, paying zakat, the pilgrimage to the House, and fasting Ramadan.",
    "note": "صَحِيحُ الْبُخَارِيِّ (8) · صحيح",
    "noteEs": "Sahih al-Bujari 8 · Sahih",
    "noteFr": "Sahih al-Boukhari 8 · Sahih",
    "noteEn": "Sahih al-Bukhari 8 · Sahih",
    "sharhAr": "رَمَضَانُ رُكْنٌ مِنْ أَرْكَانِ الْإِسْلَامِ، لَا عَادَةٌ مَوْسِمِيَّةٌ. وَالْبِنَاءُ لَا يَقُومُ إِذَا سَقَطَ أَحَدُ أَعْمِدَتِهِ؛ فَمَنْ صَامَ فَقَدْ شَيَّدَ جُزْءًا مِنْ دِينِهِ، وَمَنْ فَرَّطَ فَقَدْ أَضْعَفَ بُنْيَانَهُ.",
    "sharhEs": "Ramadán es un pilar del Islam, no una costumbre de temporada. Un edificio no se sostiene si cae una de sus columnas: quien ayuna levanta una parte de su religión y quien lo descuida debilita su construcción.",
    "sharhFr": "Le Ramadan est un pilier de l’islam, non une habitude saisonnière. Un édifice ne tient pas si l’une de ses colonnes tombe : celui qui jeûne élève une partie de sa religion et celui qui le néglige affaiblit sa construction.",
    "sharhEn": "Ramadan is a pillar of Islam, not a seasonal custom. A building does not stand if one of its columns falls: whoever fasts raises a part of his religion, and whoever neglects it weakens his structure.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 3
   }
  ]
 },
 {
  "id": "ram_fadl",
  "titleAr": "فَضَائِلُ رَمَضَانَ وَالصِّيَامِ",
  "titleEs": "Virtudes de Ramadán y del ayuno",
  "titleFr": "Les mérites du Ramadan et du jeûne",
  "titleEn": "The virtues of Ramadan and of fasting",
  "descAr": "أَبْوَابُ الْجَنَّةِ، وَالرَّيَّانُ، وَالْمَغْفِرَةُ",
  "descEs": "Las puertas del Paraíso, el Rayyán y el perdón",
  "descFr": "Les portes du Paradis, le Rayyan et le pardon",
  "descEn": "The gates of Paradise, ar-Rayyan and forgiveness",
  "duas": [],
  "items": [
   {
    "text": "إِذَا دَخَلَ شَهْرُ رَمَضَانَ فُتِّحَتْ أَبْوَابُ السَّمَاءِ، وَغُلِّقَتْ أَبْوَابُ جَهَنَّمَ، وَسُلْسِلَتِ الشَّيَاطِينُ",
    "explanationEs": "Cuando entra el mes de Ramadán se abren las puertas del cielo, se cierran las puertas del Infierno y los demonios son encadenados.",
    "explanationFr": "Lorsque le mois de Ramadan commence, les portes du ciel sont ouvertes, les portes de l’Enfer sont fermées et les démons sont enchaînés.",
    "explanationEn": "When the month of Ramadan begins, the gates of heaven are opened, the gates of Hell are closed, and the devils are chained.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1899) · صحيح",
    "noteEs": "Sahih al-Bujari 1899 · Sahih",
    "noteFr": "Sahih al-Boukhari 1899 · Sahih",
    "noteEn": "Sahih al-Bukhari 1899 · Sahih",
    "sharhAr": "الشَّهْرُ مَوْسِمُ فَتْحٍ: تَتَيَسَّرُ الطَّاعَةُ، وَتَقِلُّ دَوَاعِي الشَّرِّ. فَمَنْ لَمْ يَتَحَرَّكْ قَلْبُهُ فِي هَذَا الْجَوِّ فَلْيَتَّهِمْ نَفْسَهُ لَا الشَّيْطَانَ؛ فَالْعَوَائِقُ الْخَارِجِيَّةُ تَخِفُّ وَيَبْقَى مَا فِي النَّفْسِ.",
    "sharhEs": "El mes es una temporada de apertura: la obediencia se facilita y los incentivos al mal disminuyen. Si el corazón no se mueve en este ambiente, conviene culparse a uno mismo y no al demonio: los obstáculos externos se aligeran y queda lo que hay dentro del alma.",
    "sharhFr": "Le mois est une saison d’ouverture : l’obéissance devient facile et les incitations au mal diminuent. Si le cœur ne bouge pas dans cette atmosphère, mieux vaut se blâmer soi-même et non le démon : les obstacles extérieurs s’allègent et il ne reste que ce qu’il y a à l’intérieur de l’âme.",
    "sharhEn": "The month is a season of opening: obedience becomes easier and the incitements to evil lessen. If the heart is not moved in this atmosphere, it is better to blame oneself and not the devil: the outward obstacles are lightened and what remains is what is within the soul.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 4
   },
   {
    "text": "قَالَ اللَّهُ كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلَّا الصِّيَامَ، فَإِنَّهُ لِي، وَأَنَا أَجْزِي بِهِ. وَالصِّيَامُ جُنَّةٌ، وَإِذَا كَانَ يَوْمُ صَوْمِ أَحَدِكُمْ، فَلَا يَرْفُثْ وَلَا يَصْخَبْ، فَإِنْ سَابَّهُ أَحَدٌ، أَوْ قَاتَلَهُ فَلْيَقُلْ إِنِّي امْرُؤٌ صَائِمٌ. وَالَّذِي نَفْسُ مُحَمَّدٍ بِيَدِهِ لَخُلُوفُ فَمِ الصَّائِمِ أَطْيَبُ عِنْدَ اللَّهِ مِنْ رِيحِ الْمِسْكِ، لِلصَّائِمِ فَرْحَتَانِ يَفْرَحُهُمَا إِذَا أَفْطَرَ فَرِحَ، وَإِذَا لَقِيَ رَبَّهُ فَرِحَ بِصَوْمِهِ",
    "explanationEs": "Allah dice: «Toda obra del hijo de Adán es para él, salvo el ayuno: es para Mí y Yo lo recompenso». El ayuno es un escudo. Cuando uno de ustedes ayune, que no diga obscenidades ni levante la voz; si alguien lo insulta o lo ataca, que diga: «Estoy ayunando». Por Aquel en cuya mano está el alma de Muhammad, el aliento del que ayuna es más agradable ante Allah que el aroma del almizcle. El que ayuna tiene dos alegrías: cuando rompe el ayuno se alegra, y cuando se encuentre con su Señor se alegrará por su ayuno.",
    "explanationFr": "Allah dit : « Toute œuvre du fils d’Adam lui appartient, sauf le jeûne : il est pour Moi et c’est Moi qui en donne la récompense. » Le jeûne est un bouclier. Lorsque l’un de vous jeûne, qu’il ne tienne pas de propos obscènes et qu’il n’élève pas la voix ; si quelqu’un l’insulte ou le provoque, qu’il dise : « Je jeûne. » Par Celui qui tient l’âme de Muhammad dans Sa main, l’haleine de celui qui jeûne est plus agréable auprès d’Allah que le parfum du musc. Celui qui jeûne a deux joies : il se réjouit lorsqu’il rompt son jeûne, et il se réjouira de son jeûne lorsqu’il rencontrera son Seigneur.",
    "explanationEn": "Allah says: “Every deed of the son of Adam is for him, except fasting: it is for Me and I reward it.” Fasting is a shield. When one of you is fasting, let him not speak obscenely or raise his voice; if someone insults him or attacks him, let him say: “I am fasting.” By Him in whose hand is the soul of Muhammad, the breath of the one who fasts is more pleasant to Allah than the scent of musk. The one who fasts has two joys: he rejoices when he breaks his fast, and he will rejoice in his fast when he meets his Lord.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1904) · صحيح",
    "noteEs": "Sahih al-Bujari 1904 · Sahih",
    "noteFr": "Sahih al-Boukhari 1904 · Sahih",
    "noteEn": "Sahih al-Bukhari 1904 · Sahih",
    "sharhAr": "الصِّيَامُ سِرٌّ بَيْنَ الْعَبْدِ وَرَبِّهِ، وَلِذَلِكَ اخْتَصَّهُ اللَّهُ بِجَزَائِهِ. وَهُوَ دِرْعٌ يَحْمِي مِنَ الْمَعْصِيَةِ وَمِنَ النَّارِ. وَمِنْ كَمَالِهِ أَنْ يَصُونَ الصَّائِمُ لِسَانَهُ وَيَتَجَاوَزَ عَنِ الْمُسِيءِ. وَفَرْحَةُ الْإِفْطَارِ لِلنِّعْمَةِ، وَفَرْحَةُ لِقَاءِ اللَّهِ لِلثَّوَابِ.",
    "sharhEs": "El ayuno es un secreto entre el siervo y su Señor, por eso Allah se reserva su recompensa. Es una coraza contra el pecado y contra el Fuego. Parte de su perfección es cuidar la lengua y pasar por alto la ofensa. La alegría de romper el ayuno es por la bendición recibida; la de encontrarse con Allah, por la recompensa.",
    "sharhFr": "Le jeûne est un secret entre le serviteur et son Seigneur, c’est pourquoi Allah Se réserve sa récompense. C’est une cuirasse contre le péché et contre le Feu. Une part de sa perfection est de garder sa langue et de passer sur l’offense. La joie de rompre le jeûne vient du bienfait reçu ; celle de rencontrer Allah, de la récompense.",
    "sharhEn": "Fasting is a secret between the servant and his Lord, which is why Allah reserves its reward for Himself. It is a coat of armour against sin and against the Fire. Part of its perfection is guarding the tongue and overlooking offence. The joy of breaking the fast is for the blessing received; the joy of meeting Allah is for the reward.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 5
   },
   {
    "text": "إِنَّ فِي الْجَنَّةِ بَابًا يُقَالُ لَهُ الرَّيَّانُ، يَدْخُلُ مِنْهُ الصَّائِمُونَ يَوْمَ الْقِيَامَةِ، لَا يَدْخُلُ مِنْهُ أَحَدٌ غَيْرُهُمْ يُقَالُ أَيْنَ الصَّائِمُونَ فَيَقُومُونَ، لَا يَدْخُلُ مِنْهُ أَحَدٌ غَيْرُهُمْ، فَإِذَا دَخَلُوا أُغْلِقَ، فَلَمْ يَدْخُلْ مِنْهُ أَحَدٌ",
    "explanationEs": "En el Paraíso hay una puerta llamada ar-Rayyán por la que entrarán los que ayunan el Día de la Resurrección; nadie más entrará por ella. Se dirá: «¿Dónde están los que ayunaban?». Se levantarán y entrarán por ella; cuando hayan entrado, se cerrará y nadie más entrará.",
    "explanationFr": "Au Paradis il y a une porte appelée ar-Rayyan par laquelle entreront ceux qui jeûnent le Jour de la Résurrection ; nul autre n’y entrera. On dira : « Où sont ceux qui jeûnaient ? » Ils se lèveront et y entreront ; une fois qu’ils seront entrés, elle sera fermée et nul autre n’y entrera.",
    "explanationEn": "In Paradise there is a gate called ar-Rayyan, through which those who fast will enter on the Day of Resurrection; no one else will enter through it. It will be said: “Where are those who used to fast?” They will rise and enter through it; once they have entered, it will be closed and no one else will enter.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1896) · صحيح",
    "noteEs": "Sahih al-Bujari 1896 · Sahih",
    "noteFr": "Sahih al-Boukhari 1896 · Sahih",
    "noteEn": "Sahih al-Bukhari 1896 · Sahih",
    "sharhAr": "اسْمُ «الرَّيَّانِ» مِنَ الرِّيِّ، جَزَاءٌ مُنَاسِبٌ لِمَنْ تَحَمَّلَ الظَّمَأَ لِلَّهِ. وَالنِّدَاءُ بِاسْمِ الصَّائِمِينَ تَكْرِيمٌ عَلَنِيٌّ لِعِبَادَةٍ كَانَتْ خَفِيَّةً فِي الدُّنْيَا.",
    "sharhEs": "El nombre ar-Rayyán viene de «saciar la sed»: una recompensa a la medida de quien soportó la sed por Allah. Ser llamado por el nombre de «los que ayunan» es un honor público para una adoración que en la vida del mundo fue discreta.",
    "sharhFr": "Le nom ar-Rayyan vient de « étancher la soif » : une récompense à la mesure de celui qui a supporté la soif pour Allah. Être appelé du nom de « ceux qui jeûnent » est un honneur public pour une adoration qui fut discrète dans la vie de ce monde.",
    "sharhEn": "The name ar-Rayyan comes from “quenching thirst”: a reward fitting for the one who endured thirst for Allah. Being called by the name “those who fast” is a public honour for an act of worship that was discreet in the life of this world.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 6
   },
   {
    "text": "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
    "explanationEs": "A quien ayune Ramadán con fe y esperando la recompensa de Allah se le perdonan sus pecados anteriores.",
    "explanationFr": "À celui qui jeûne le Ramadan avec foi et en espérant la récompense d’Allah, ses péchés passés sont pardonnés.",
    "explanationEn": "Whoever fasts Ramadan with faith and seeking the reward of Allah will have his previous sins forgiven.",
    "note": "صَحِيحُ الْبُخَارِيِّ (38) · صحيح",
    "noteEs": "Sahih al-Bujari 38 · Sahih",
    "noteFr": "Sahih al-Boukhari 38 · Sahih",
    "noteEn": "Sahih al-Bukhari 38 · Sahih",
    "sharhAr": "شَرْطَا الْقَبُولِ: «إِيمَانًا» أَيْ تَصْدِيقًا بِفَرْضِيَّتِهِ، وَ«احْتِسَابًا» أَيْ طَلَبًا لِوَجْهِ اللَّهِ لَا عَادَةً وَلَا مُجَارَاةً لِلنَّاسِ. وَيَرْجُو الْعُلَمَاءُ أَنْ يَشْمَلَ الْمَغْفِرَةَ الصَّغَائِرَ، وَأَنْ تُخَفَّفَ الْكَبَائِرُ بِالتَّوْبَةِ.",
    "sharhEs": "Dos condiciones: «con fe» (creer en su obligatoriedad) y «esperando recompensa» (por Allah, no por costumbre ni por acompañar a la gente). Los sabios esperan que alcance los pecados menores y que los mayores se alivien con el arrepentimiento sincero.",
    "sharhFr": "Deux conditions : « avec foi » (croire à son caractère obligatoire) et « en espérant la récompense » (pour Allah, non par habitude ni pour accompagner les gens). Les savants espèrent que cela atteigne les péchés mineurs et que les péchés majeurs soient allégés par un repentir sincère.",
    "sharhEn": "Two conditions: “with faith” (believing in its obligation) and “seeking reward” (for Allah, not out of habit or to keep people company). The scholars hope it covers minor sins and that major sins are lightened by sincere repentance.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 7
   },
   {
    "text": "فَإِذَا كَانَ رَمَضَانُ اعْتَمِرِي فِيهِ فَإِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ",
    "explanationEs": "(El Profeta ﷺ dijo a una mujer de los Ansar:) «Cuando llegue Ramadán, haz la umra en él, pues una umra en Ramadán equivale a una peregrinación».",
    "explanationFr": "(Le Prophète ﷺ dit à une femme des Ansar :) « Lorsque viendra le Ramadan, accomplis la ʿumra pendant celui-ci, car une ʿumra pendant le Ramadan équivaut à un pèlerinage. »",
    "explanationEn": "(The Prophet ﷺ said to a woman of the Ansar:) “When Ramadan comes, perform ʿumrah in it, for an ʿumrah in Ramadan is equal to a pilgrimage.”",
    "note": "صَحِيحُ الْبُخَارِيِّ (1782) · صحيح",
    "noteEs": "Sahih al-Bujari 1782 · Sahih",
    "noteFr": "Sahih al-Boukhari 1782 · Sahih",
    "noteEn": "Sahih al-Bukhari 1782 · Sahih",
    "sharhAr": "الْحَدِيثُ يُبَيِّنُ عِظَمَ أَجْرِ الْعَمَلِ فِي رَمَضَانَ، وَقَدْ فَهِمَ الْعُلَمَاءُ أَنَّ الْعُمْرَةَ فِيهِ تُعَادِلُ الْحَجَّةَ فِي الثَّوَابِ لَا فِي إِسْقَاطِ فَرِيضَةِ الْحَجِّ. فَالزَّمَانُ الشَّرِيفُ يُضَاعِفُ الْعَمَلَ.",
    "sharhEs": "Muestra cuánto se multiplica la recompensa de las obras en Ramadán. Los sabios entienden que equivale en recompensa a una peregrinación, no que sustituya la obligación del hach. El tiempo noble multiplica la obra.",
    "sharhFr": "Cela montre combien la récompense des œuvres est multipliée pendant le Ramadan. Les savants comprennent qu’elle équivaut en récompense à un pèlerinage, non qu’elle remplace l’obligation du hajj. Le temps noble multiplie l’œuvre.",
    "sharhEn": "It shows how much the reward of deeds is multiplied in Ramadan. The scholars understand that it equals a pilgrimage in reward, not that it replaces the obligation of hajj. Noble time multiplies the deed.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 8
   }
  ]
 },
 {
  "id": "ram_ahkam",
  "titleAr": "أَحْكَامٌ مُيَسَّرَةٌ",
  "titleEs": "Normas básicas, explicadas con sencillez",
  "titleFr": "Les règles de base, expliquées simplement",
  "titleEn": "The basic rules, explained simply",
  "descAr": "النِّيَّةُ، وَالْأَعْذَارُ، وَالْمُفَطِّرَاتُ",
  "descEs": "La intención, las excepciones y lo que rompe el ayuno",
  "descFr": "L’intention, les exceptions et ce qui annule le jeûne",
  "descEn": "The intention, the exemptions and what breaks the fast",
  "duas": [],
  "items": [
   {
    "text": "﴿أُحِلَّ لَكُمۡ لَيۡلَةَ ٱلصِّيَامِ ٱلرَّفَثُ إِلَىٰ نِسَآئِكُمۡۚ هُنَّ لِبَاسٞ لَّكُمۡ وَأَنتُمۡ لِبَاسٞ لَّهُنَّۗ عَلِمَ ٱللَّهُ أَنَّكُمۡ كُنتُمۡ تَخۡتَانُونَ أَنفُسَكُمۡ فَتَابَ عَلَيۡكُمۡ وَعَفَا عَنكُمۡۖ فَٱلۡـَٰٔنَ بَٰشِرُوهُنَّ وَٱبۡتَغُواْ مَا كَتَبَ ٱللَّهُ لَكُمۡۚ وَكُلُواْ وَٱشۡرَبُواْ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلۡخَيۡطُ ٱلۡأَبۡيَضُ مِنَ ٱلۡخَيۡطِ ٱلۡأَسۡوَدِ مِنَ ٱلۡفَجۡرِۖ ثُمَّ أَتِمُّواْ ٱلصِّيَامَ إِلَى ٱلَّيۡلِۚ وَلَا تُبَٰشِرُوهُنَّ وَأَنتُمۡ عَٰكِفُونَ فِي ٱلۡمَسَٰجِدِۗ تِلۡكَ حُدُودُ ٱللَّهِ فَلَا تَقۡرَبُوهَاۗ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ ءَايَٰتِهِۦ لِلنَّاسِ لَعَلَّهُمۡ يَتَّقُونَ﴾",
    "explanationEs": "Durante las noches del mes de ayuno les es lícito mantener relaciones [maritales] con sus mujeres. Ellas son su vestimenta, y ustedes la vestimenta de ellas. Dios sabe que se engañaban a sí mismos, por eso los perdonó y les hizo esta concesión. Ahora pueden mantener relaciones con ellas y aprovechar lo que Dios les ha prescrito. Coman y beban hasta que se distinga el hilo blanco [la luz del alba] del hilo negro [la oscuridad de la noche], y luego completen el ayuno hasta la noche, y no mantengan relaciones con ellas si están haciendo el retiro espiritual en las mezquitas. Éstos son los límites de Dios, no los transgredan. Así aclara Dios Sus signos a la gente para que alcancen la piedad. (2:187) — Traducción de Isa García",
    "explanationFr": "Il vous est dorénavant permis, les nuits de Ramadan, d’avoir des rapports avec vos épouses qui sont pour vous un vêtement, de même que vous êtes pour elles un vêtement. Allah savait que vous trichiez parfois avec vous-mêmes. Il a donc accepté votre repentir, allégé vos obligations et vous a pardonné. Vous pouvez désormais avoir des relations avec elles en espérant obtenir ce qu’Allah vous a prédestiné. Mangez et buvez jusqu’au moment où se distingueront clairement les premières lueurs de l’aube dans l’obscurité de la nuit, puis jeûnez jusqu’à la tombée du jour. Mais évitez tout rapport avec elles lors de vos retraites dans les mosquées. Telles sont les limites qu’Allah vous a imposées, gardez-vous donc de vous en approcher. C’est ainsi qu’Allah expose clairement Ses enseignements aux hommes afin de les préserver du péché. (2:187) — Traduction de Rashid Maash",
    "explanationEn": "It has been made permissible for you to be intimate with your wives on the nights of the fast. They are a garment for you just as you are a garment for them. Allah knows that you used to deceive yourselves, so He accepted your repentance and pardoned you. So now you may have intimacy with them and seek what Allah has destined for you. And eat and drink until you see the light of dawn distinct from the darkness of night, then complete the fast until nightfall. However, should you be in a devotional retreat in the mosques then do not be intimate with them. These are the limits set by Allah, so do not even come near to them. This is how Allah makes His verses clear to people, so that they may become righteous. (2:187) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:187)",
    "noteEs": "Sura Al-Baqara (2:187)",
    "noteFr": "Sourate Al-Baqara (2:187)",
    "noteEn": "Surah Al-Baqarah (2:187)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002187.mp3"
    ],
    "isAyah": true,
    "sharhAr": "تَحْدِيدُ وَقْتِ الصِّيَامِ بِالْفَجْرِ وَاللَّيْلِ بَيَانٌ لِلْحُدُودِ بِرِفْقٍ: يَحِلُّ الْأَكْلُ وَالشُّرْبُ إِلَى أَنْ يَتَبَيَّنَ الْفَجْرُ، ثُمَّ يُتَمُّ الصِّيَامُ إِلَى اللَّيْلِ. وَفِيهَا ذِكْرُ الِاعْتِكَافِ فِي الْمَسَاجِدِ وَتَحْذِيرٌ مِنْ تَعَدِّي الْحُدُودِ.",
    "sharhEs": "La aleya fija con suavidad los límites: se puede comer y beber hasta que se distingue el alba, y se completa el ayuno hasta la noche. Menciona también el retiro (itikaf) en las mezquitas y advierte de no sobrepasar los límites de Allah.",
    "sharhFr": "Le verset fixe avec douceur les limites : on peut manger et boire jusqu’à ce que l’aube se distingue, et le jeûne se poursuit jusqu’à la nuit. Il mentionne aussi la retraite (itikaf) dans les mosquées et avertit de ne pas dépasser les limites d’Allah.",
    "sharhEn": "The verse gently sets the limits: one may eat and drink until dawn becomes distinct, and the fast is completed until night. It also mentions retreat (i‘tikaf) in the mosques and warns against transgressing the limits of Allah.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 9
   },
   {
    "text": "﴿أَيَّامٗا مَّعۡدُودَٰتٖۚ فَمَن كَانَ مِنكُم مَّرِيضًا عَلَىٰ سَفَرٖ فَعِدَّةٞ مِّنۡ أَيَّامٍ أُخَرَۚ وَعَلَى ٱلَّذِينَ يُطِيقُونَهُۥ فِدۡيَةٞ طَعَامُ مِسۡكِينٖۖ فَمَن تَطَوَّعَ خَيۡرٗا فَهُوَ خَيۡرٞ لَّهُۥۚ وَأَن تَصُومُواْ خَيۡرٞ لَّكُمۡ إِن كُنتُمۡ تَعۡلَمُونَ﴾",
    "explanationEs": "Son días contados [el mes de Ramadán]. Quien esté enfermo o de viaje y no ayune, deberá reponer posteriormente los días no ayunados. Quienes puedan [pero con mucha dificultad por la vejez] y no lo hagan, deberán alimentar a un pobre [por cada día no ayunado]. Pero quien voluntariamente alimente a más de un pobre, será más beneficioso para él. Y ayunar es mejor para ustedes, ¡si supieran! (2:184) — Traducción de Isa García",
    "explanationFr": "Il vous est prescrit de jeûner un nombre limité de jours. Quiconque parmi vous est malade ou en voyage est dispensé de jeûne, mais devra le compenser par un nombre équivalent de jours. Quant à ceux qui, pouvant le supporter, préfèrent s’en dispenser, ils devront en compensation nourrir un nécessiteux. Quiconque se montre plus généreux le sera pour son plus grand bien. Jeûner est néanmoins préférable pour vous, si vous saviez ! (2:184) — Traduction de Rashid Maash",
    "explanationEn": "[Fasting is for] a specific number of days; but if anyone of you is ill or on a journey, he should make up for those days. As for those who can only fast with hardship, compensation can be made by feeding a needy person [for each day]. But if anyone volunteers to give more, it is better for him. Yet fasting is better for you, if only you knew. (2:184) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:184)",
    "noteEs": "Sura Al-Baqara (2:184)",
    "noteFr": "Sourate Al-Baqara (2:184)",
    "noteEn": "Surah Al-Baqarah (2:184)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002184.mp3"
    ],
    "isAyah": true,
    "sharhAr": "الرُّخْصَةُ لِلْمَرِيضِ وَالْمُسَافِرِ بِالْقَضَاءِ دَلِيلٌ عَلَى رَحْمَةِ الشَّرِيعَةِ. وَالْفِدْيَةُ لِمَنْ لَا يَسْتَطِيعُ الصَّوْمَ اسْتِطَاعَةً دَائِمَةً كَالشَّيْخِ الْكَبِيرِ. وَمَنْ تَطَوَّعَ بِالزِّيَادَةِ فَهُوَ خَيْرٌ لَهُ.",
    "sharhEs": "La facilidad para el enfermo y el viajero (recuperar los días) muestra la misericordia de la ley. La compensación con alimento (fidya) es para quien no puede ayunar de forma permanente, como el anciano. Quien añade de más por iniciativa propia, obtiene un bien mayor.",
    "sharhFr": "La facilité accordée au malade et au voyageur (rattraper les jours) montre la miséricorde de la loi. La compensation par la nourriture (fidya) concerne celui qui ne peut pas jeûner de façon permanente, comme le vieillard. Celui qui ajoute de lui-même obtient un bien plus grand.",
    "sharhEn": "The ease granted to the sick and the traveller (making up the days) shows the mercy of the law. Compensation with food (fidyah) is for whoever cannot fast permanently, such as the elderly. Whoever adds more of his own accord obtains a greater good.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 10
   },
   {
    "text": "صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُبِّيَ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلَاثِينَ",
    "explanationEs": "Ayunen al ver la luna nueva y rompan el ayuno al verla; y si el cielo está nublado, completen Shaabán en treinta días.",
    "explanationFr": "Jeûnez à la vue de la nouvelle lune et cessez de jeûner à sa vue ; et si le ciel est couvert, complétez Chaabane à trente jours.",
    "explanationEn": "Fast when you see the new moon and stop fasting when you see it; and if the sky is overcast, complete Shaʿban as thirty days.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1909) · صحيح",
    "noteEs": "Sahih al-Bujari 1909 · Sahih",
    "noteFr": "Sahih al-Boukhari 1909 · Sahih",
    "noteEn": "Sahih al-Bukhari 1909 · Sahih",
    "sharhAr": "بِدَايَةُ الشَّهْرِ وَنِهَايَتُهُ تَتَعَلَّقَانِ بِالرُّؤْيَةِ أَوْ بِإِكْمَالِ الْعِدَّةِ. وَتَخْتَلِفُ الْبُلْدَانُ وَالْمَجَامِعُ الْفِقْهِيَّةُ فِي تَفَاصِيلِ الْحِسَابِ وَاخْتِلَافِ الْمَطَالِعِ، فَالْمُسْلِمُ يَتْبَعُ مَا تُعْلِنُهُ الْجِهَةُ الشَّرْعِيَّةُ فِي بَلَدِهِ.",
    "sharhEs": "El inicio y el fin del mes dependen de la visión de la luna o de completar el mes. Los países y los consejos jurídicos difieren en los detalles del cálculo y de las regiones de visibilidad; lo prudente es seguir lo que anuncie la autoridad religiosa de tu lugar.",
    "sharhFr": "Le début et la fin du mois dépendent de l’observation de la lune ou de l’achèvement du mois. Les pays et les avis juridiques diffèrent sur les détails du calcul et sur les régions de visibilité ; le plus prudent est de suivre ce qu’annonce l’autorité religieuse de ton pays.",
    "sharhEn": "The beginning and end of the month depend on sighting the moon or completing the month. Countries and legal opinions differ on the details of calculation and the regions of visibility; the prudent course is to follow what the religious authority in your area announces.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 11
   },
   {
    "text": "لَا يَتَقَدَّمَنَّ أَحَدُكُمْ رَمَضَانَ بِصَوْمِ يَوْمٍ أَوْ يَوْمَيْنِ، إِلَّا أَنْ يَكُونَ رَجُلٌ كَانَ يَصُومُ صَوْمَهُ فَلْيَصُمْ ذَلِكَ الْيَوْمَ",
    "explanationEs": "Que ninguno de ustedes se anticipe a Ramadán ayunando un día o dos antes, salvo quien tenga la costumbre de ayunar ciertos días: que ayune ese día.",
    "explanationFr": "Que nul parmi vous ne devance le Ramadan en jeûnant un jour ou deux avant, sauf celui qui a l’habitude de jeûner certains jours : qu’il jeûne ce jour-là.",
    "explanationEn": "Let none of you precede Ramadan by fasting a day or two before it, except a man who is used to fasting certain days: let him fast that day.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1914) · صحيح",
    "noteEs": "Sahih al-Bujari 1914 · Sahih",
    "noteFr": "Sahih al-Boukhari 1914 · Sahih",
    "noteEn": "Sahih al-Bukhari 1914 · Sahih",
    "sharhAr": "النَّهْيُ لِئَلَّا يُخْلَطَ بَيْنَ النَّفْلِ وَالْفَرْضِ، وَلِيَكُونَ الدُّخُولُ فِي الشَّهْرِ عَنْ يَقِينٍ. وَالِاسْتِثْنَاءُ لِمَنْ لَهُ عَادَةٌ مُعْتَادَةٌ كَصَوْمِ الِاثْنَيْنِ وَالْخَمِيسِ.",
    "sharhEs": "La prohibición evita mezclar lo voluntario con lo obligatorio y entrar al mes con certeza. Se exceptúa a quien tiene una costumbre establecida, como ayunar lunes y jueves.",
    "sharhFr": "L’interdiction évite de mélanger le surérogatoire avec l’obligatoire et d’entrer dans le mois avec certitude. Est excepté celui qui a une habitude établie, comme jeûner le lundi et le jeudi.",
    "sharhEn": "The prohibition avoids mixing the voluntary with the obligatory and enters the month with certainty. Excepted is whoever has an established habit, such as fasting on Mondays and Thursdays.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 12
   },
   {
    "text": "مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ",
    "explanationEs": "Quien olvide que está ayunando y coma o beba, que complete su ayuno: Allah le dio de comer y de beber.",
    "explanationFr": "Celui qui oublie qu’il jeûne et mange ou boit, qu’il poursuive son jeûne : c’est Allah qui lui a donné à manger et à boire.",
    "explanationEn": "Whoever forgets that he is fasting and eats or drinks, let him complete his fast: it was Allah who fed him and gave him drink.",
    "note": "صَحِيحُ مُسْلِمٍ (1155) · صحيح",
    "noteEs": "Sahih Muslim 1155 · Sahih",
    "noteFr": "Sahih Muslim 1155 · Sahih",
    "noteEn": "Sahih Muslim 1155 · Sahih",
    "sharhAr": "مِنْ سَمَاحَةِ الشَّرِيعَةِ أَنَّ النِّسْيَانَ لَا يُفْسِدُ الصِّيَامَ. وَإِذَا تَذَكَّرَ الصَّائِمُ فَلْيُمْسِكْ عَنِ الْأَكْلِ فَوْرًا وَيُتِمَّ يَوْمَهُ، وَلَا قَضَاءَ عَلَيْهِ عِنْدَ الْجُمْهُورِ.",
    "sharhEs": "Parte de la indulgencia de la ley es que el olvido no anula el ayuno. Al recordarlo, se deja de comer de inmediato y se completa el día; según la mayoría de los sabios no hay que recuperarlo.",
    "sharhFr": "Une part de l’indulgence de la loi est que l’oubli n’annule pas le jeûne. Dès qu’on s’en souvient, on cesse de manger immédiatement et on achève la journée ; selon la majorité des savants, il n’y a pas à le rattraper.",
    "sharhEn": "Part of the leniency of the law is that forgetfulness does not invalidate the fast. When one remembers, one stops eating immediately and completes the day; according to the majority of scholars there is no need to make it up.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 13
   },
   {
    "isInfo": true,
    "text": "الْفَرْقُ بَيْنَ الصَّوْمِ الصَّحِيحِ وَالْفَاسِدِ",
    "explanationAr": "• يَجِبُ الصَّوْمُ عَلَى الْمُسْلِمِ الْبَالِغِ الْعَاقِلِ الْمُقِيمِ الْقَادِرِ، وَتُشْتَرَطُ النِّيَّةُ قَبْلَ الْفَجْرِ فِي الْفَرْضِ عِنْدَ الْجُمْهُورِ، وَتَكْفِي نِيَّةٌ لِلشَّهْرِ كُلِّهِ عِنْدَ بَعْضِ الْفُقَهَاءِ مَا لَمْ يَنْقَطِعِ الصَّوْمُ بِعُذْرٍ.\n• الْمُفَطِّرَاتُ الْمُتَّفَقُ عَلَيْهَا: الْأَكْلُ وَالشُّرْبُ عَمْدًا، وَالْجِمَاعُ، وَالْقَيْءُ الْمُتَعَمَّدُ، وَدَمُ الْحَيْضِ وَالنِّفَاسِ.\n• مَنْ أَفْطَرَ لِعُذْرٍ (مَرَضٌ، سَفَرٌ، حَيْضٌ) قَضَى بِعَدَدِ الْأَيَّامِ. وَمَنْ عَجَزَ عَجْزًا دَائِمًا أَطْعَمَ عَنْ كُلِّ يَوْمٍ مِسْكِينًا.\n• مَنْ جَامَعَ فِي نَهَارِ رَمَضَانَ عَمْدًا فَعَلَيْهِ الْقَضَاءُ وَالْكَفَّارَةُ الْمُغَلَّظَةُ: عِتْقُ رَقَبَةٍ، فَإِنْ لَمْ يَجِدْ فَصِيَامُ شَهْرَيْنِ مُتَتَابِعَيْنِ، فَإِنْ لَمْ يَسْتَطِعْ فَإِطْعَامُ سِتِّينَ مِسْكِينًا (حَدِيثُ الْبُخَارِيِّ 1936).\n• مَسَائِلُ كَالْحُقْنَةِ وَالتَّحَالِيلِ وَالْحَامِلِ وَالْمُرْضِعِ فِيهَا خِلَافٌ بَيْنَ الْعُلَمَاءِ؛ فَاسْأَلْ عَالِمًا ثِقَةً فِي بَلَدِكَ.",
    "explanationEs": "Lo esencial: qué se necesita y qué lo rompe\n• Debe ayunar el musulmán adulto, cuerdo, residente y capaz. La intención se hace antes del alba en el ayuno obligatorio según la mayoría; algunos juristas admiten una sola intención para todo el mes mientras no se interrumpa por una excusa.\n• Rompen el ayuno, por consenso: comer y beber a propósito, la relación conyugal, el vómito provocado y la sangre de la menstruación o del posparto.\n• Quien rompe por una excusa (enfermedad, viaje, menstruación) recupera los mismos días. Quien no puede ayunar de forma permanente da de comer a un pobre por cada día.\n• Quien tiene relaciones a propósito durante el día de Ramadán debe recuperar el día y cumplir la expiación mayor: liberar un esclavo; si no puede, ayunar dos meses seguidos; si no puede, dar de comer a sesenta pobres (hadiz de al-Bujari 1936).\n• Casos como inyecciones, análisis de sangre, embarazo o lactancia tienen diferencias entre los sabios; consulta a un sabio de confianza de tu lugar.",
    "explanationFr": "L’essentiel : ce qu’il faut et ce qui l’annule\n• Doit jeûner le musulman adulte, sain d’esprit, résident et capable. Pour le jeûne obligatoire, l’intention se fait avant l’aube selon la majorité ; certains juristes admettent une seule intention pour tout le mois tant qu’il n’est pas interrompu par une excuse.\n• Annulent le jeûne, par consensus : manger et boire volontairement, les rapports conjugaux, le vomissement provoqué et le sang des règles ou des suites de couches.\n• Celui qui rompt son jeûne pour une excuse (maladie, voyage, règles) rattrape les mêmes jours. Celui qui ne peut pas jeûner de façon permanente nourrit un pauvre pour chaque jour.\n• Celui qui a des rapports volontairement pendant le jour du Ramadan doit rattraper le jour et accomplir la grande expiation : affranchir un esclave ; s’il ne le peut pas, jeûner deux mois consécutifs ; s’il ne le peut pas, nourrir soixante pauvres (hadith d’al-Boukhari 1936).\n• Des cas comme les injections, les prises de sang, la grossesse ou l’allaitement donnent lieu à des divergences entre les savants ; consulte un savant de confiance de ton pays.",
    "explanationEn": "The essentials: what is required and what breaks the fast\n• The adult, sane, resident and able Muslim must fast. For the obligatory fast, the intention is made before dawn according to the majority; some jurists allow a single intention for the whole month as long as it is not interrupted by an excuse.\n• By consensus, the following break the fast: eating and drinking deliberately, marital relations, induced vomiting, and menstrual or postpartum blood.\n• Whoever breaks the fast because of an excuse (illness, travel, menstruation) makes up the same number of days. Whoever is permanently unable to fast feeds a poor person for each day.\n• Whoever has intercourse deliberately during a day of Ramadan must make up the day and perform the major expiation: freeing a slave; if he cannot, fasting two consecutive months; if he cannot, feeding sixty poor people (hadith of al-Bukhari 1936).\n• Cases such as injections, blood tests, pregnancy or breastfeeding involve differences among the scholars; consult a trusted scholar in your area."
   }
  ]
 },
 {
  "id": "ram_adab",
  "titleAr": "آدَابُ الصَّائِمِ",
  "titleEs": "Etiqueta del que ayuna",
  "titleFr": "Les bonnes manières de celui qui jeûne",
  "titleEn": "Etiquette of the one who fasts",
  "descAr": "السُّحُورُ، وَالْإِفْطَارُ، وَحِفْظُ اللِّسَانِ",
  "descEs": "El suhur, el iftar y el cuidado de la lengua",
  "descFr": "Le suhur, l’iftar et la garde de la langue",
  "descEn": "Suhur, iftar and guarding the tongue",
  "duas": [],
  "items": [
   {
    "text": "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً",
    "explanationEs": "Tomen el suhur (comida antes del alba), pues en el suhur hay bendición.",
    "explanationFr": "Prenez le suhur (le repas avant l’aube), car dans le suhur il y a une bénédiction.",
    "explanationEn": "Eat suhur (the meal before dawn), for in suhur there is blessing.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1923) · صحيح",
    "noteEs": "Sahih al-Bujari 1923 · Sahih",
    "noteFr": "Sahih al-Boukhari 1923 · Sahih",
    "noteEn": "Sahih al-Bukhari 1923 · Sahih",
    "sharhAr": "الْبَرَكَةُ فِي السَّحُورِ تَشْمَلُ الْقُوَّةَ عَلَى الصِّيَامِ، وَاتِّبَاعَ السُّنَّةِ، وَمُخَالَفَةَ أَهْلِ الْكِتَابِ، وَقِيَامَ الْعَبْدِ فِي وَقْتِ السَّحَرِ لِلذِّكْرِ وَالدُّعَاءِ. وَيَحْصُلُ أَصْلُهُ وَلَوْ بِتَمْرَةٍ أَوْ جُرْعَةِ مَاءٍ.",
    "sharhEs": "La bendición del suhur incluye fuerza para ayunar, seguir la sunna, distinguirse de la gente del Libro y aprovechar el tiempo previo al alba para recordar a Allah y suplicar. Se cumple aunque sea con un dátil o un trago de agua.",
    "sharhFr": "La bénédiction du suhur comprend la force de jeûner, le suivi de la sunna, la distinction d’avec les gens du Livre et l’occasion de mettre à profit le temps précédant l’aube pour se souvenir d’Allah et L’invoquer. Elle est atteinte même avec une datte ou une gorgée d’eau.",
    "sharhEn": "The blessing of suhur includes strength to fast, following the sunnah, distinguishing oneself from the People of the Book, and using the time before dawn to remember Allah and supplicate. It is attained even with a date or a sip of water.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 14
   },
   {
    "text": "لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ",
    "explanationEs": "La gente seguirá en el bien mientras se apresure a romper el ayuno.",
    "explanationFr": "Les gens resteront dans le bien tant qu’ils se hâteront de rompre le jeûne.",
    "explanationEn": "People will remain in goodness as long as they hasten to break the fast.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1957) · صحيح",
    "noteEs": "Sahih al-Bujari 1957 · Sahih",
    "noteFr": "Sahih al-Boukhari 1957 · Sahih",
    "noteEn": "Sahih al-Bukhari 1957 · Sahih",
    "sharhAr": "تَعْجِيلُ الْفِطْرِ بَعْدَ تَحَقُّقِ الْغُرُوبِ مِنْ سُنَنِ الصِّيَامِ، وَفِيهِ قُبُولُ الرُّخْصَةِ وَتَرْكُ الْغُلُوِّ. وَعَلَامَةُ الْخَيْرِ فِي الْأُمَّةِ أَنْ تَتْبَعَ السُّنَّةَ وَلَا تُشَدِّدَ عَلَى نَفْسِهَا.",
    "sharhEs": "Apresurarse a romper el ayuno una vez confirmado el ocaso es una sunna del ayuno; implica aceptar la facilidad y evitar el exceso. Una señal de bien en la comunidad es seguir la sunna sin endurecerse.",
    "sharhFr": "Se hâter de rompre le jeûne une fois le coucher du soleil confirmé est une sunna du jeûne ; cela implique d’accepter la facilité et d’éviter l’excès. Un signe de bien dans la communauté est de suivre la sunna sans se durcir.",
    "sharhEn": "Hastening to break the fast once sunset is confirmed is a sunnah of fasting; it means accepting ease and avoiding excess. A sign of goodness in the community is to follow the sunnah without becoming rigid.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 15
   },
   {
    "text": "إِذَا أَقْبَلَ اللَّيْلُ مِنْ هَا هُنَا، وَأَدْبَرَ النَّهَارُ مِنْ هَا هُنَا، وَغَرَبَتِ الشَّمْسُ، فَقَدْ أَفْطَرَ الصَّائِمُ",
    "explanationEs": "Cuando la noche llega por aquí, el día se va por allá y se pone el sol, el que ayuna ya puede romper el ayuno.",
    "explanationFr": "Lorsque la nuit vient de ce côté, que le jour s’en va de celui-là et que le soleil se couche, celui qui jeûne peut rompre son jeûne.",
    "explanationEn": "When night comes from this side, day departs from that side and the sun has set, the one who fasts may break his fast.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1954) · صحيح",
    "noteEs": "Sahih al-Bujari 1954 · Sahih",
    "noteFr": "Sahih al-Boukhari 1954 · Sahih",
    "noteEn": "Sahih al-Bukhari 1954 · Sahih",
    "sharhAr": "وَقْتُ الْإِفْطَارِ يَدْخُلُ بِغُرُوبِ الشَّمْسِ تَحَقُّقًا لَا اجْتِهَادًا مُتَسَرِّعًا؛ وَالْمَعْنَى أَنَّ الصَّوْمَ يَنْتَهِي بِدُخُولِ اللَّيْلِ فَلَا يَجُوزُ وَصْلُهُ بِلَا سَبَبٍ.",
    "sharhEs": "La hora de romper el ayuno llega con la puesta del sol, comprobada y no supuesta. Significa que el ayuno termina con la entrada de la noche y no debe prolongarse sin motivo.",
    "sharhFr": "L’heure de rompre le jeûne arrive avec le coucher du soleil, vérifié et non supposé. Cela signifie que le jeûne se termine à l’entrée de la nuit et ne doit pas être prolongé sans raison.",
    "sharhEn": "The time to break the fast arrives with sunset, verified and not assumed. It means the fast ends with the coming of night and should not be prolonged without reason.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 16
   },
   {
    "text": "كَانَ رَسُولُ اللَّهِ ﷺ يُفْطِرُ عَلَى رُطَبَاتٍ قَبْلَ أَنْ يُصَلِّيَ فَإِنْ لَمْ تَكُنْ رُطَبَاتٌ فَعَلَى تَمَرَاتٍ فَإِنْ لَمْ تَكُنْ حَسَا حَسَوَاتٍ مِنْ مَاءٍ .",
    "explanationEs": "(Anas ibn Malik dijo:) El Profeta ﷺ solía romper el ayuno antes de rezar con unos dátiles frescos; si no había, con dátiles secos; y si no, con unos tragos de agua.",
    "explanationFr": "(Anas ibn Malik dit :) Le Prophète ﷺ rompait son jeûne avant de prier avec quelques dattes fraîches ; s’il n’y en avait pas, avec des dattes sèches ; et sinon, avec quelques gorgées d’eau.",
    "explanationEn": "(Anas ibn Malik said:) The Prophet ﷺ used to break his fast before praying with a few fresh dates; if there were none, with dry dates; and if not, with a few sips of water.",
    "note": "سُنَنُ أَبِي دَاوُدَ (2356) · حَسَنٌ",
    "noteEs": "Sunan Abu Dawud 2356 · Hasan",
    "noteFr": "Sunan Abou Dawoud 2356 · Hasan",
    "noteEn": "Sunan Abi Dawud 2356 · Hasan",
    "sharhAr": "الْإِفْطَارُ عَلَى التَّمْرِ أَوِ الْمَاءِ سُنَّةٌ ثَابِتَةٌ، وَفِيهِ تَدَرُّجٌ يُرَاعِي الْمُتَاحَ: رُطَبٌ، ثُمَّ تَمْرٌ، ثُمَّ مَاءٌ. وَتَقْدِيمُ الْفِطْرِ عَلَى الصَّلَاةِ تَأْكِيدٌ لِمُبَادَرَتِهِ إِلَى الرُّخْصَةِ.",
    "sharhEs": "Romper el ayuno con dátiles o agua es una sunna confirmada, con una gradación que respeta lo disponible: dátiles frescos, dátiles secos y agua. Hacerlo antes de la oración subraya la prontitud en aceptar la facilidad.",
    "sharhFr": "Rompre le jeûne avec des dattes ou de l’eau est une sunna établie, avec une gradation qui respecte ce qui est disponible : dattes fraîches, dattes sèches et eau. Le faire avant la prière souligne la promptitude à accepter la facilité.",
    "sharhEn": "Breaking the fast with dates or water is an established sunnah, with a gradation that respects what is available: fresh dates, dry dates and water. Doing so before the prayer highlights promptness in accepting ease.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 17
   },
   {
    "text": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    "explanationEs": "(Ibn Umar dijo:) Cuando el Profeta ﷺ rompía el ayuno, decía: «Se fue la sed, se humedecieron las venas y se confirmó la recompensa, si Allah quiere».",
    "explanationFr": "(Ibn ʿUmar dit :) Lorsque le Prophète ﷺ rompait son jeûne, il disait : « La soif est partie, les veines sont humidifiées et la récompense est confirmée, si Allah le veut. »",
    "explanationEn": "(Ibn ʿUmar said:) When the Prophet ﷺ broke his fast, he would say: “The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.”",
    "note": "سُنَنُ أَبِي دَاوُدَ (2357) · حَسَنٌ",
    "noteEs": "Sunan Abu Dawud 2357 · Hasan",
    "noteFr": "Sunan Abou Dawoud 2357 · Hasan",
    "noteEn": "Sunan Abi Dawud 2357 · Hasan",
    "sharhAr": "دُعَاءٌ قَصِيرٌ يَجْمَعُ شُكْرَ النِّعْمَةِ وَرَجَاءَ الْأَجْرِ. وَهُوَ أَصَحُّ مَا وَرَدَ فِي ذِكْرِ الْإِفْطَارِ؛ أَمَّا «اللَّهُمَّ لَكَ صُمْتُ…» فَضَعَّفَهُ الْمُحَدِّثُونَ، وَلَا حَرَجَ فِي الدُّعَاءِ بِمَا شِئْتَ عِنْدَ الْفِطْرِ.",
    "sharhEs": "Una súplica breve que reúne gratitud y esperanza en la recompensa. Es lo más sólido transmitido para el iftar; la fórmula «Allahumma laka sumtu…» fue considerada débil por los expertos en hadiz, y no hay inconveniente en suplicar libremente al romper el ayuno.",
    "sharhFr": "Une invocation brève qui réunit gratitude et espérance de la récompense. C’est ce qu’il y a de plus solide rapporté pour l’iftar ; la formule « Allahumma laka sumtu… » a été jugée faible par les spécialistes du hadith, et il n’y a pas d’inconvénient à invoquer librement en rompant le jeûne.",
    "sharhEn": "A short supplication that combines gratitude and hope for the reward. It is the soundest report for iftar; the formula “Allahumma laka sumtu…” was considered weak by the hadith experts, and there is no harm in supplicating freely when breaking the fast.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 18
   },
   {
    "text": "مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ",
    "explanationEs": "A quien no abandone el falso testimonio y el obrar según él, Allah no necesita que deje su comida y su bebida.",
    "explanationFr": "Celui qui n’abandonne pas le faux témoignage et d’agir selon lui, Allah n’a pas besoin qu’il renonce à sa nourriture et à sa boisson.",
    "explanationEn": "Whoever does not give up false speech and acting upon it, Allah has no need of him giving up his food and drink.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1903) · صحيح",
    "noteEs": "Sahih al-Bujari 1903 · Sahih",
    "noteFr": "Sahih al-Boukhari 1903 · Sahih",
    "noteEn": "Sahih al-Bukhari 1903 · Sahih",
    "sharhAr": "مَقْصُودُ الصَّوْمِ تَهْذِيبُ السُّلُوكِ لَا الْجُوعُ وَحْدَهُ. فَالْغِيبَةُ وَالْكَذِبُ وَالْأَذَى تُنْقِصُ ثَوَابَ الصَّائِمِ وَإِنْ صَحَّ صَوْمُهُ ظَاهِرًا. فَلْيَكُنْ لِلسَّانِ وَالْعَيْنِ وَالْأُذُنِ صِيَامٌ كَصِيَامِ الْمَعِدَةِ.",
    "sharhEs": "El fin del ayuno es refinar la conducta, no solo el hambre. La difamación, la mentira y el daño restan recompensa aunque el ayuno sea válido en apariencia. Que la lengua, los ojos y los oídos también ayunen.",
    "sharhFr": "Le but du jeûne est d’affiner la conduite, non seulement la faim. La médisance, le mensonge et le tort enlèvent de la récompense même si le jeûne est valide en apparence. Que la langue, les yeux et les oreilles jeûnent aussi.",
    "sharhEn": "The aim of the fast is to refine conduct, not merely hunger. Backbiting, lying and harm reduce the reward even if the fast is apparently valid. Let the tongue, the eyes and the ears fast as well.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 19
   },
   {
    "isInfo": true,
    "text": "رُوتِينُ يَوْمٍ مُبَارَكٍ",
    "explanationAr": "• قَبْلَ الْفَجْرِ: قِيَامٌ يَسِيرٌ، سُحُورٌ، اسْتِغْفَارٌ، نِيَّةُ الصِّيَامِ.\n• الصُّبْحُ: أَذْكَارُ الصَّبَاحِ وَوِرْدٌ مِنَ الْقُرْآنِ.\n• أَثْنَاءَ النَّهَارِ: الْعَمَلُ بِإِتْقَانٍ، حِفْظُ اللِّسَانِ، وَصَدَقَةٌ وَلَوْ يَسِيرَةٌ، وَقَيْلُولَةٌ لِلتَّقَوِّي عَلَى الْقِيَامِ.\n• قُبَيْلَ الْمَغْرِبِ: دُعَاءٌ، فَإِنَّ لِلصَّائِمِ دَعْوَةً مَرْجُوَّةَ الْإِجَابَةِ.\n• الْإِفْطَارُ: تَمْرٌ وَمَاءٌ بِاعْتِدَالٍ، ثُمَّ الصَّلَاةُ، ثُمَّ الْعَشَاءُ الْخَفِيفُ.\n• اللَّيْلُ: الْعِشَاءُ وَالتَّرَاوِيحُ وَالْوِتْرُ، وَنَوْمٌ مُبَكِّرٌ.",
    "explanationEs": "Una jornada tipo de Ramadán\n• Antes del alba: un poco de oración nocturna, suhur, istigfar y la intención de ayunar.\n• Mañana: adhkar de la mañana y una porción de Corán.\n• Durante el día: trabajar con esmero, cuidar la lengua, dar alguna sadaqa aunque sea pequeña y echar una siesta para tener fuerzas por la noche.\n• Poco antes del ocaso: súplica; el que ayuna tiene una súplica con esperanza de ser aceptada.\n• Iftar: dátiles y agua con moderación, luego la oración y una cena ligera.\n• Noche: isha, tarawih y witr, y acostarse temprano.",
    "explanationFr": "Une journée type de Ramadan\n• Avant l’aube : un peu de prière nocturne, suhur, istighfar et l’intention de jeûner.\n• Matin : adhkar du matin et une portion de Coran.\n• Pendant la journée : travailler avec soin, garder sa langue, donner une sadaqa, même petite, et faire une sieste pour avoir des forces la nuit.\n• Peu avant le coucher du soleil : invocation ; celui qui jeûne a une invocation qui a l’espoir d’être exaucée.\n• Iftar : dattes et eau avec modération, puis la prière et un dîner léger.\n• Nuit : ʿicha, tarawih et witr, puis se coucher tôt.",
    "explanationEn": "A typical day in Ramadan\n• Before dawn: a little night prayer, suhur, istighfar and the intention to fast.\n• Morning: morning adhkar and a portion of the Quran.\n• During the day: work diligently, guard the tongue, give some charity however small, and take a nap to have strength at night.\n• Shortly before sunset: supplication; the one who fasts has a supplication that is hoped to be accepted.\n• Iftar: dates and water in moderation, then the prayer and a light dinner.\n• Night: isha, tarawih and witr, and go to bed early."
   }
  ]
 },
 {
  "id": "ram_qiyam",
  "titleAr": "قِيَامُ رَمَضَانَ وَالتَّرَاوِيحُ",
  "titleEs": "Oración nocturna y tarawih",
  "titleFr": "La prière nocturne et le tarawih",
  "titleEn": "The night prayer and tarawih",
  "descAr": "أَجْرُ الْقِيَامِ وَكَيْفِيَّتُهُ",
  "descEs": "Su recompensa y su forma",
  "descFr": "Sa récompense et sa forme",
  "descEn": "Its reward and its form",
  "duas": [],
  "items": [
   {
    "text": "مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
    "explanationEs": "A quien pase las noches de Ramadán en oración con fe y esperando la recompensa de Allah se le perdonan sus pecados anteriores.",
    "explanationFr": "À celui qui passe les nuits de Ramadan en prière avec foi et en espérant la récompense d’Allah, ses péchés passés sont pardonnés.",
    "explanationEn": "Whoever spends the nights of Ramadan in prayer with faith and seeking the reward of Allah will have his previous sins forgiven.",
    "note": "صَحِيحُ الْبُخَارِيِّ (37) · صحيح",
    "noteEs": "Sahih al-Bujari 37 · Sahih",
    "noteFr": "Sahih al-Boukhari 37 · Sahih",
    "noteEn": "Sahih al-Bukhari 37 · Sahih",
    "sharhAr": "الْقِيَامُ يَشْمَلُ التَّرَاوِيحَ وَالتَّهَجُّدَ. وَالْإِيمَانُ وَالِاحْتِسَابُ شَرْطَانِ كَمَا فِي الصِّيَامِ: أَنْ يَقُومَ الْعَبْدُ مُوقِنًا بِالْفَضْلِ طَالِبًا الْأَجْرَ لَا مُجَرَّدَ تَقْلِيدٍ.",
    "sharhEs": "La oración nocturna incluye tarawih y tahayyud. Como en el ayuno, hay dos condiciones: fe y esperanza de la recompensa, no una mera imitación.",
    "sharhFr": "La prière nocturne comprend le tarawih et le tahajjud. Comme pour le jeûne, il y a deux conditions : la foi et l’espérance de la récompense, non une simple imitation.",
    "sharhEn": "The night prayer includes tarawih and tahajjud. As with fasting, there are two conditions: faith and hope for the reward, not mere imitation.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 20
   },
   {
    "text": "إِنَّهُ مَنْ قَامَ مَعَ الْإِمَامِ حَتَّى يَنْصَرِفَ كُتِبَ لَهُ قِيَامُ لَيْلَةٍ",
    "explanationEs": "(Dijo el Profeta ﷺ:) Quien reza de pie con el imam hasta que termine, se le registra como si hubiera rezado toda la noche.",
    "explanationFr": "(Le Prophète ﷺ dit :) Celui qui prie debout avec l’imam jusqu’à ce qu’il termine, il lui est inscrit comme s’il avait prié toute la nuit.",
    "explanationEn": "(The Prophet ﷺ said:) Whoever prays standing with the imam until he finishes, it is recorded for him as if he had prayed the whole night.",
    "note": "سُنَنُ التِّرْمِذِيِّ (806) · صَحِيحٌ",
    "noteEs": "Sunan at-Tirmidhi 806 · Sahih",
    "noteFr": "Sunan at-Tirmidhi 806 · Sahih",
    "noteEn": "Jami‘ at-Tirmidhi 806 · Sahih",
    "sharhAr": "رَحْمَةٌ عَظِيمَةٌ لِمَنْ لَا يَسْتَطِيعُ طُولَ الْقِيَامِ: فَالصَّلَاةُ مَعَ الْجَمَاعَةِ إِلَى آخِرِهَا، وَمِنْهَا الْوِتْرُ، تُكْتَبُ لَهُ قِيَامَ لَيْلَةٍ. فَلَا تَنْصَرِفْ قَبْلَ انْصِرَافِ الْإِمَامِ.",
    "sharhEs": "Una gran misericordia para quien no puede alargar la oración: rezar con la congregación hasta el final, incluido el witr, se le anota como la noche entera. No te marches antes que el imam.",
    "sharhFr": "Une grande miséricorde pour celui qui ne peut pas allonger la prière : prier avec la congrégation jusqu’à la fin, witr compris, lui est compté comme la nuit entière. Ne pars pas avant l’imam.",
    "sharhEn": "A great mercy for whoever cannot prolong the prayer: praying with the congregation to the end, including witr, is recorded for him as the entire night. Do not leave before the imam.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 21
   },
   {
    "text": "مَا كَانَ رَسُولُ اللَّهِ ﷺ يَزِيدُ فِي رَمَضَانَ وَلَا فِي غَيْرِهِ عَلَى إِحْدَى عَشْرَةَ رَكْعَةً، يُصَلِّي أَرْبَعًا فَلَا تَسَلْ عَنْ حُسْنِهِنَّ وَطُولِهِنَّ، ثُمَّ يُصَلِّي أَرْبَعًا فَلَا تَسَلْ عَنْ حُسْنِهِنَّ وَطُولِهِنَّ، ثُمَّ يُصَلِّي ثَلَاثًا، قَالَتْ عَائِشَةُ فَقُلْتُ يَا رَسُولَ اللَّهِ أَتَنَامُ قَبْلَ أَنْ تُوتِرَ. فَقَالَ «يَا عَائِشَةُ، إِنَّ عَيْنَيَّ تَنَامَانِ وَلَا يَنَامُ قَلْبِي»",
    "explanationEs": "(Preguntaron a Aisha cómo era la oración del Profeta ﷺ en Ramadán. Dijo:) No pasaba de once rakaas ni en Ramadán ni fuera de él: rezaba cuatro, ¡no preguntes por su belleza y su duración!, luego otras cuatro igual, y después tres. Le dije: «¿Duermes antes de hacer el witr?». Dijo: «Aisha, mis ojos duermen pero mi corazón no duerme».",
    "explanationFr": "(On demanda à ʿAïcha comment était la prière du Prophète ﷺ pendant le Ramadan. Elle dit :) Il ne dépassait pas onze rakʿas, ni pendant le Ramadan ni en dehors : il en priait quatre — ne demande pas leur beauté ni leur durée ! —, puis quatre autres de même, puis trois. Je lui dis : « Dors-tu avant de faire le witr ? » Il dit : « ʿAïcha, mes yeux dorment mais mon cœur ne dort pas. »",
    "explanationEn": "(ʿAishah was asked how the prayer of the Prophet ﷺ was in Ramadan. She said:) He would not exceed eleven rakʿahs, neither in Ramadan nor outside it: he would pray four — do not ask about their beauty and length! — then another four likewise, and then three. I said: “Do you sleep before performing witr?” He said: “ʿAishah, my eyes sleep but my heart does not sleep.”",
    "note": "صَحِيحُ الْبُخَارِيِّ (1147) · صحيح",
    "noteEs": "Sahih al-Bujari 1147 · Sahih",
    "noteFr": "Sahih al-Boukhari 1147 · Sahih",
    "noteEn": "Sahih al-Bukhari 1147 · Sahih",
    "sharhAr": "يُسْتَفَادُ مِنْهُ جَمَالُ الصَّلَاةِ وَطُولُهَا وَطُمَأْنِينَتُهَا. وَالْعُلَمَاءُ يُجِيزُونَ الزِّيَادَةَ عَلَى إِحْدَى عَشْرَةَ، فَالْأَمْرُ وَاسِعٌ، وَالْمُهِمُّ الْخُشُوعُ وَالْمُدَاوَمَةُ، وَأَنْ تُصَلِّيَ مَا تُطِيقُ بِإِتْقَانٍ.",
    "sharhEs": "Enseña la belleza, la calma y la duración de la oración del Profeta. Los sabios admiten que se rece más de once rakaas, así que el asunto es amplio; lo importante es el recogimiento, la constancia y rezar lo que puedas con esmero.",
    "sharhFr": "Enseigne la beauté, le calme et la durée de la prière du Prophète. Les savants admettent que l’on prie plus de onze rakʿas, donc la question est large ; l’important est le recueillement, la constance et prier ce que tu peux avec soin.",
    "sharhEn": "It teaches the beauty, calm and length of the Prophet’s prayer. Scholars allow praying more than eleven rakʿahs, so the matter is broad; what matters is humility, consistency and praying what you can with care.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 22
   }
  ]
 },
 {
  "id": "ram_qadr",
  "titleAr": "لَيْلَةُ الْقَدْرِ",
  "titleEs": "La Noche del Decreto (Laylat al-Qadr)",
  "titleFr": "La Nuit du Destin (Laylat al-Qadr)",
  "titleEn": "The Night of Decree (Laylat al-Qadr)",
  "descAr": "خَيْرٌ مِنْ أَلْفِ شَهْرٍ",
  "descEs": "Mejor que mil meses",
  "descFr": "Meilleure que mille mois",
  "descEn": "Better than a thousand months",
  "duas": [],
  "items": [
   {
    "text": "﴿إِنَّآ أَنزَلۡنَٰهُ فِي لَيۡلَةِ ٱلۡقَدۡرِ وَمَآ أَدۡرَىٰكَ مَا لَيۡلَةُ ٱلۡقَدۡرِ لَيۡلَةُ ٱلۡقَدۡرِ خَيۡرٞ مِّنۡ أَلۡفِ شَهۡرٖ تَنَزَّلُ ٱلۡمَلَٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذۡنِ رَبِّهِم مِّن كُلِّ أَمۡرٖ سَلَٰمٌ هِيَ حَتَّىٰ مَطۡلَعِ ٱلۡفَجۡرِ﴾",
    "explanationEs": "Comencé la revelación [del Corán] en la noche de la predestinación. ¿Y qué te hará comprender la importancia de la noche de la predestinación? [Adorar a Dios] la noche de la predestinación es superior en recompensa a hacerlo durante mil meses. Esta noche descienden los ángeles y el espíritu [el ángel Gabriel] con órdenes de su Señor para todos los asuntos. Es una noche de paz y seguridad hasta el comienzo del alba. (97:1-5) — Traducción de Isa García",
    "explanationFr": "Nous l’avons révélé au cours de la Nuit des décrets divins. Mais qui pourrait t’indiquer ce qu’est la Nuit des décrets divins ? La Nuit des décrets divins est plus bénie que mille mois réunis. Porteurs de tous les arrêts divins, les anges et l’Esprit descendent sur ordre de leur Seigneur au cours de cette nuit. C’est une nuit remplie de paix et de bénédiction jusqu’à l’apparition de l’aube. (97:1-5) — Traduction de Rashid Maash",
    "explanationEn": "Indeed, We sent this [Qur’an] down on the Night of Decree. How do you know what the Night of Decree is? The Night of Decree is better than a thousand months. On that night the angels and the Spirit [i.e., Gabriel] descend by their Lord’s permission with all decrees. It is all peace until the break of dawn. (97:1-5) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْقَدْرِ (97:1-5)",
    "noteEs": "Sura Al-Qadr (97:1-5)",
    "noteFr": "Sourate Al-Qadr (97:1-5)",
    "noteEn": "Surah Al-Qadr (97:1-5)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/097001.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/097002.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/097003.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/097004.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/097005.mp3"
    ],
    "isAyah": true,
    "sharhAr": "السُّورَةُ كُلُّهَا فِي بَيَانِ شَرَفِ اللَّيْلَةِ: نُزُولُ الْقُرْآنِ فِيهَا، وَأَنَّهَا خَيْرٌ مِنْ أَلْفِ شَهْرٍ، وَتَنَزُّلُ الْمَلَائِكَةِ وَالرُّوحِ بِأَمْرِ اللَّهِ، وَأَنَّهَا سَلَامٌ حَتَّى مَطْلَعِ الْفَجْرِ. فَقِيَامُهَا بِإِخْلَاصٍ يَعْدِلُ عُمُرًا مِنَ الْعِبَادَةِ.",
    "sharhEs": "La sura entera trata de la nobleza de esa noche: en ella descendió el Corán, es mejor que mil meses, descienden los ángeles y el Espíritu por orden de Allah, y es paz hasta el amanecer. Vivirla con sinceridad equivale a toda una vida de adoración.",
    "sharhFr": "La sourate entière traite de la noblesse de cette nuit : le Coran y a été révélé, elle est meilleure que mille mois, les anges et l’Esprit y descendent par ordre d’Allah, et elle est paix jusqu’à l’aube. La vivre avec sincérité équivaut à toute une vie d’adoration.",
    "sharhEn": "The whole surah deals with the nobility of that night: the Quran was revealed in it, it is better than a thousand months, the angels and the Spirit descend by Allah’s command, and it is peace until dawn. Living it sincerely equals a whole lifetime of worship.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 23
   },
   {
    "text": "﴿إِنَّآ أَنزَلۡنَٰهُ فِي لَيۡلَةٖ مُّبَٰرَكَةٍۚ إِنَّا كُنَّا مُنذِرِينَ فِيهَا يُفۡرَقُ كُلُّ أَمۡرٍ حَكِيمٍ﴾",
    "explanationEs": "que he revelado en una noche bendita: ¡Les he advertido! En ella se decreta sabiamente cada asunto. (44:3-4) — Traducción de Isa García",
    "explanationFr": "Nous l’avons fait descendre par une nuit bénie - Nous n’avons eu de cesse d’avertir les hommes -, nuit où toute décision est arrêtée (44:3-4) — Traduction de Rashid Maash",
    "explanationEn": "Indeed, We sent it down on a blessed night. We have always sent warners. On that night, every matter of wisdom is determined (44:3-4) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الدُّخَانِ (44:3-4)",
    "noteEs": "Sura Ad-Dujan (44:3-4)",
    "noteFr": "Sourate Ad-Dukhân (44:3-4)",
    "noteEn": "Surah Ad-Dukhan (44:3-4)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/044003.mp3",
     "https://everyayah.com/data/Alafasy_128kbps/044004.mp3"
    ],
    "isAyah": true,
    "sharhAr": "اللَّيْلَةُ الْمُبَارَكَةُ فِيهَا يُفَصَّلُ مَا يَكُونُ فِي السَّنَةِ مِنَ الْأَقْدَارِ بِحِكْمَةِ اللَّهِ. فَاللَّيْلَةُ فُرْصَةٌ لِطَلَبِ الْخَيْرِ وَالْعَافِيَةِ وَحُسْنِ الْخَاتِمَةِ.",
    "sharhEs": "En esa noche bendita se detalla con sabiduría lo decretado para el año. Es una oportunidad para pedir bien, bienestar y un buen final.",
    "sharhFr": "En cette nuit bénie est réglé avec sagesse ce qui est décrété pour l’année. C’est une occasion de demander le bien, le bien-être et une belle fin.",
    "sharhEn": "In that blessed night what is decreed for the year is determined with wisdom. It is an opportunity to ask for good, wellbeing and a good ending.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 24
   },
   {
    "text": "مَنْ يَقُمْ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
    "explanationEs": "A quien pase la Noche del Decreto en oración con fe y esperando la recompensa de Allah se le perdonan sus pecados anteriores.",
    "explanationFr": "À celui qui passe la Nuit du Destin en prière avec foi et en espérant la récompense d’Allah, ses péchés passés sont pardonnés.",
    "explanationEn": "Whoever spends the Night of Decree in prayer with faith and seeking the reward of Allah will have his previous sins forgiven.",
    "note": "صَحِيحُ الْبُخَارِيِّ (35) · صحيح",
    "noteEs": "Sahih al-Bujari 35 · Sahih",
    "noteFr": "Sahih al-Boukhari 35 · Sahih",
    "noteEn": "Sahih al-Bukhari 35 · Sahih",
    "sharhAr": "قِيَامُ لَيْلَةٍ وَاحِدَةٍ بِإِيمَانٍ وَاحْتِسَابٍ سَبَبٌ لِلْمَغْفِرَةِ. وَلِأَنَّ اللَّيْلَةَ مُبْهَمَةٌ فَالْأَحْوَطُ إِحْيَاءُ اللَّيَالِي الْوِتْرِيَّةِ كُلِّهَا، بَلْ لَيَالِي الْعَشْرِ جَمِيعًا.",
    "sharhEs": "Una sola noche vivida con fe y esperanza es causa de perdón. Como su fecha es incierta, lo más prudente es dar vida a todas las noches impares, e incluso a todas las de los últimos diez días.",
    "sharhFr": "Une seule nuit vécue avec foi et espérance est cause de pardon. Comme sa date est incertaine, le plus prudent est de faire vivre toutes les nuits impaires, et même toutes celles des dix derniers jours.",
    "sharhEn": "A single night lived with faith and hope is a cause of forgiveness. Since its date is uncertain, the most prudent course is to bring to life all the odd nights, and even all the nights of the last ten days.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 25
   },
   {
    "text": "تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الْأَوَاخِرِ مِنْ رَمَضَانَ",
    "explanationEs": "(Dijo el Profeta ﷺ:) Busquen la Noche del Decreto en las noches impares de los últimos diez días de Ramadán.",
    "explanationFr": "(Le Prophète ﷺ dit :) Cherchez la Nuit du Destin dans les nuits impaires des dix derniers jours du Ramadan.",
    "explanationEn": "(The Prophet ﷺ said:) Seek the Night of Decree in the odd nights of the last ten days of Ramadan.",
    "note": "صَحِيحُ الْبُخَارِيِّ (2017) · صحيح",
    "noteEs": "Sahih al-Bujari 2017 · Sahih",
    "noteFr": "Sahih al-Boukhari 2017 · Sahih",
    "noteEn": "Sahih al-Bukhari 2017 · Sahih",
    "sharhAr": "خَفَاءُ اللَّيْلَةِ حِكْمَةٌ: لِيَجْتَهِدَ الْعَبْدُ فِي الْعَشْرِ كُلِّهَا. فَاللَّيْلَةُ الْحَادِيَةُ وَالْعِشْرُونَ وَالثَّالِثَةُ وَالْعِشْرُونَ وَالْخَامِسَةُ وَالسَّابِعَةُ وَالتَّاسِعَةُ وَالْعِشْرُونَ أَوْلَى بِالتَّحَرِّي.",
    "sharhEs": "Que la fecha sea oculta es una sabiduría: para que el siervo se esfuerce en toda la decena. Las noches 21, 23, 25, 27 y 29 son las más indicadas para buscarla.",
    "sharhFr": "Que la date soit cachée est une sagesse : pour que le serviteur s’efforce pendant toute la décade. Les nuits des 21, 23, 25, 27 et 29 sont les plus indiquées pour la chercher.",
    "sharhEn": "That the date is hidden is a wisdom: so that the servant strives throughout the whole ten days. The nights of the 21st, 23rd, 25th, 27th and 29th are the most suitable for seeking it.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 26
   },
   {
    "text": "قُولِي اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    "explanationEs": "(Aisha preguntó: «Si supiera cuál es la Noche del Decreto, ¿qué diría en ella?». Dijo:) «Di: Allahumma innaka afuwwun karímun tuhibbu l-afwa fa-fu anni (Oh Allah, Tú eres Perdonador, generoso, amas el perdón; perdóname)».",
    "explanationFr": "(ʿAïcha demanda : « Si je savais quelle est la Nuit du Destin, que dirais-je en elle ? » Il dit :) « Dis : Allahumma innaka ʿafuwwun karîmun tuhibbu l-ʿafwa faʿfu ʿannî (Ô Allah, Tu es Pardonneur, généreux, Tu aimes le pardon ; pardonne-moi). »",
    "explanationEn": "(ʿAishah asked: “If I knew which night is the Night of Decree, what should I say in it?” He said:) “Say: Allahumma innaka ʿafuwwun karīmun tuḥibbu l-ʿafwa faʿfu ʿannī (O Allah, You are Pardoning, generous, You love pardon; so pardon me).”",
    "note": "سُنَنُ التِّرْمِذِيِّ (3513) · صَحِيحٌ",
    "noteEs": "Sunan at-Tirmidhi 3513 · Sahih",
    "noteFr": "Sunan at-Tirmidhi 3513 · Sahih",
    "noteEn": "Jami‘ at-Tirmidhi 3513 · Sahih",
    "sharhAr": "أَجْمَلُ مَا يُقَالُ فِي لَيْلَةِ الْقَدْرِ. وَالْعَفْوُ أَعَمُّ مِنَ الْمَغْفِرَةِ: هُوَ مَحْوُ الذَّنْبِ كَأَنْ لَمْ يَكُنْ. فَأَكْثِرْ مِنْهُ فِي سُجُودِكَ وَسَحَرِكَ.",
    "sharhEs": "Lo más hermoso que decir en esa noche. «Afw» (indulgencia) es más amplio que el perdón: borrar el pecado como si nunca hubiera existido. Repítelo en tu postración y al amanecer.",
    "sharhFr": "Ce qu’il y a de plus beau à dire en cette nuit. Le « ʿafw » (clémence) est plus large que le pardon : effacer le péché comme s’il n’avait jamais existé. Répète-le dans ta prosternation et à l’aube.",
    "sharhEn": "The most beautiful thing to say on that night. “ʿAfw” (pardon) is broader than forgiveness: erasing the sin as if it had never existed. Repeat it in your prostration and at dawn.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 27
   }
  ]
 },
 {
  "id": "ram_ashr",
  "titleAr": "الْعَشْرُ الْأَوَاخِرُ وَالِاعْتِكَافُ",
  "titleEs": "Los últimos diez días y el itikaf",
  "titleFr": "Les dix derniers jours et l’itikaf",
  "titleEn": "The last ten days and i‘tikaf",
  "descAr": "اجْتِهَادٌ يَزِيدُ",
  "descEs": "Un esfuerzo que aumenta",
  "descFr": "Un effort qui s’intensifie",
  "descEn": "An effort that grows",
  "duas": [],
  "items": [
   {
    "text": "كَانَ النَّبِيُّ ﷺ إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ، وَأَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ.",
    "explanationEs": "(Aisha dijo:) Cuando entraban los últimos diez días, el Profeta ﷺ se ceñía el ropaje, pasaba la noche en vela y despertaba a su familia.",
    "explanationFr": "(ʿAïcha dit :) Lorsque les dix derniers jours commençaient, le Prophète ﷺ resserrait son izar, passait la nuit en veille et réveillait sa famille.",
    "explanationEn": "(ʿAishah said:) When the last ten days began, the Prophet ﷺ would tighten his waist wrapper, spend the night awake and wake his family.",
    "note": "صَحِيحُ الْبُخَارِيِّ (2024) · صحيح",
    "noteEs": "Sahih al-Bujari 2024 · Sahih",
    "noteFr": "Sahih al-Boukhari 2024 · Sahih",
    "noteEn": "Sahih al-Bukhari 2024 · Sahih",
    "sharhAr": "«شَدَّ مِئْزَرَهُ» كِنَايَةٌ عَنِ الْجِدِّ وَالتَّفَرُّغِ لِلْعِبَادَةِ. وَإِيقَاظُ الْأَهْلِ يُعَلِّمُنَا أَنَّ الْخَيْرَ يُشَارَكُ بِهِ الْقَرِيبُونَ، فَلَا يَقْتَصِرُ الِاجْتِهَادُ عَلَى النَّفْسِ.",
    "sharhEs": "«Ceñirse el ropaje» expresa seriedad y dedicación total a la adoración. Despertar a la familia enseña a compartir el bien con los cercanos, sin limitarse al esfuerzo individual.",
    "sharhFr": "« Resserrer son izar » exprime le sérieux et le dévouement total à l’adoration. Réveiller sa famille enseigne à partager le bien avec les proches, sans se limiter à l’effort individuel.",
    "sharhEn": "“Tightening the waist wrapper” expresses seriousness and total devotion to worship. Waking the family teaches sharing goodness with those close to us, without limiting oneself to individual effort.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 28
   },
   {
    "text": "كَانَ رَسُولُ اللَّهِ ﷺ يَعْتَكِفُ الْعَشْرَ الْأَوَاخِرَ مِنْ رَمَضَانَ.",
    "explanationEs": "(Ibn Umar dijo:) El Mensajero de Allah ﷺ solía hacer itikaf (retiro en la mezquita) los últimos diez días de Ramadán.",
    "explanationFr": "(Ibn ʿUmar dit :) Le Messager d’Allah ﷺ faisait l’itikaf (retraite à la mosquée) pendant les dix derniers jours du Ramadan.",
    "explanationEn": "(Ibn ʿUmar said:) The Messenger of Allah ﷺ used to observe i‘tikaf (retreat in the mosque) during the last ten days of Ramadan.",
    "note": "صَحِيحُ الْبُخَارِيِّ (2025) · صحيح",
    "noteEs": "Sahih al-Bujari 2025 · Sahih",
    "noteFr": "Sahih al-Boukhari 2025 · Sahih",
    "noteEn": "Sahih al-Bukhari 2025 · Sahih",
    "sharhAr": "الِاعْتِكَافُ سُنَّةٌ مُؤَكَّدَةٌ: لُزُومُ الْمَسْجِدِ بِنِيَّةِ التَّقَرُّبِ، لِلصَّلَاةِ وَالذِّكْرِ وَالْقُرْآنِ، وَقَطْعُ الْعَلَائِقِ لِيَصْفُوَ الْقَلْبُ. وَمَنْ ضَاقَ وَقْتُهُ فَلَهُ اعْتِكَافُ سَاعَاتٍ أَوْ لَيْلَةٍ عِنْدَ مَنْ يُجِيزُ ذَلِكَ.",
    "sharhEs": "El itikaf es una sunna confirmada: permanecer en la mezquita con intención de acercarse a Allah, para rezar, recordarle y leer el Corán, cortando las distracciones para que el corazón se aclare. Quien tiene poco tiempo puede hacer unas horas o una noche, según quienes lo permiten.",
    "sharhFr": "L’itikaf est une sunna établie : rester à la mosquée avec l’intention de se rapprocher d’Allah, pour prier, Le mentionner et lire le Coran, en coupant les distractions pour que le cœur s’éclaircisse. Celui qui a peu de temps peut faire quelques heures ou une nuit, selon ceux qui le permettent.",
    "sharhEn": "I‘tikaf is an established sunnah: staying in the mosque with the intention of drawing closer to Allah, to pray, remember Him and read the Quran, cutting off distractions so that the heart becomes clear. Whoever has little time may do a few hours or a night, according to those who permit it.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 29
   },
   {
    "isInfo": true,
    "text": "كَيْفَ أَسْتَثْمِرُ الْعَشْرَ؟",
    "explanationAr": "• خَصِّصْ لَيَالِيَ الْوِتْرِ لِلْقِيَامِ الطَّوِيلِ وَالدُّعَاءِ، وَأَكْثِرْ مِنْ «اللَّهُمَّ إِنَّكَ عَفُوٌّ…».\n• اجْعَلْ لَكَ خَتْمَةً أَوْ مُرَاجَعَةً لِمَا حَفِظْتَ.\n• تَصَدَّقْ بِمَا تَقْدِرُ، وَأَصْلِحْ ذَاتَ الْبَيْنِ.\n• قَلِّلْ مِنَ الْوَسَائِلِ الْمُشَتِّتَةِ، وَأَوْصِ أَهْلَكَ بِالْمُشَارَكَةِ.\n• لِلْمُعْتَكِفِ: تَرْتِيبُ أُمُورِ الْعَمَلِ وَالْأُسْرَةِ، وَنِيَّةٌ خَالِصَةٌ، وَمَسْجِدٌ تُقَامُ فِيهِ الْجَمَاعَةُ.",
    "explanationEs": "Cómo aprovechar los diez últimos días\n• Reserva las noches impares para una oración larga y para suplicar; repite «Allahumma innaka afuwwun…».\n• Marca una lectura completa del Corán o repasa lo que memorizaste.\n• Da lo que puedas en sadaqa y reconcilia a quienes están enemistados.\n• Reduce las distracciones y anima a tu familia a participar.\n• Si haces itikaf: organiza antes tu trabajo y tu familia, intención sincera y una mezquita donde se haga la oración en congregación.",
    "explanationFr": "Comment tirer profit des dix derniers jours\n• Réserve les nuits impaires à une longue prière et à l’invocation ; répète « Allahumma innaka ʿafuwwun… ».\n• Fixe-toi une lecture complète du Coran ou révise ce que tu as mémorisé.\n• Donne ce que tu peux en sadaqa et réconcilie ceux qui sont brouillés.\n• Réduis les distractions et encourage ta famille à participer.\n• Si tu fais l’itikaf : organise d’abord ton travail et ta famille, avec une intention sincère et dans une mosquée où la prière en congrégation est accomplie.",
    "explanationEn": "How to make the most of the last ten days\n• Set aside the odd nights for a long prayer and for supplication; repeat “Allahumma innaka ʿafuwwun…”.\n• Plan a complete reading of the Quran or review what you have memorized.\n• Give what you can in charity and reconcile those who are at odds.\n• Reduce distractions and encourage your family to take part.\n• If you observe i‘tikaf: arrange your work and family beforehand, with a sincere intention and in a mosque where the congregational prayer is held."
   }
  ]
 },
 {
  "id": "ram_quran",
  "titleAr": "الْقُرْآنُ فِي رَمَضَانَ",
  "titleEs": "El Corán en Ramadán",
  "titleFr": "Le Coran pendant le Ramadan",
  "titleEn": "The Quran in Ramadan",
  "descAr": "تِلَاوَةٌ وَتَدَبُّرٌ وَمُدَارَسَةٌ",
  "descEs": "Recitación, reflexión y estudio compartido",
  "descFr": "Récitation, réflexion et étude en commun",
  "descEn": "Recitation, reflection and shared study",
  "duas": [],
  "items": [
   {
    "text": "﴿زِدۡ عَلَيۡهِ وَرَتِّلِ ٱلۡقُرۡءَانَ تَرۡتِيلًا﴾",
    "explanationEs": "o un poco más, y recita el Corán claramente y meditando en su significado. (73:4) — Traducción de Isa García",
    "explanationFr": "ou un peu plus, en récitant le Coran posément. (73:4) — Traduction de Rashid Maash",
    "explanationEn": "or a little more, and recite the Qur’an at a measured pace. (73:4) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْمُزَّمِّلِ (73:4)",
    "noteEs": "Sura Al-Muzzammil (73:4)",
    "noteFr": "Sourate Al-Muzzammil (73:4)",
    "noteEn": "Surah Al-Muzzammil (73:4)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/073004.mp3"
    ],
    "isAyah": true,
    "sharhAr": "أَمْرٌ بِالتَّرْتِيلِ: الْقِرَاءَةُ الْمُتَأَنِّيَةُ الَّتِي تَفْهَمُ وَتَتَأَمَّلُ، لَا السُّرْعَةُ الَّتِي تُضَيِّعُ الْمَعْنَى. وَالْخَتْمَةُ الْقَصِيرَةُ لَا تَمْنَعُ مِنْ مُرَاجَعَةٍ أَبْطَأَ لِلتَّدَبُّرِ.",
    "sharhEs": "Es una orden de recitar pausadamente, comprendiendo y meditando, no con una prisa que pierde el sentido. Una lectura completa rápida no impide repasar más despacio para reflexionar.",
    "sharhFr": "C’est un ordre de réciter posément, en comprenant et en méditant, et non avec une hâte qui fait perdre le sens. Une lecture complète rapide n’empêche pas de réviser plus lentement pour réfléchir.",
    "sharhEn": "It is a command to recite slowly, understanding and reflecting, not with a haste that loses the meaning. A quick complete reading does not prevent reviewing more slowly in order to reflect.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 30
   },
   {
    "text": "﴿كِتَٰبٌ أَنزَلۡنَٰهُ إِلَيۡكَ مُبَٰرَكٞ لِّيَدَّبَّرُوٓاْ ءَايَٰتِهِۦ وَلِيَتَذَكَّرَ أُوْلُواْ ٱلۡأَلۡبَٰبِ﴾",
    "explanationEs": "Este Libro que te revelo [¡Oh, Mujámmad!] encierra grandes bendiciones, para que mediten sobre sus signos y reflexionen los dotados de intelecto. (38:29) — Traducción de Isa García",
    "explanationFr": "Voici un livre béni que Nous t’avons révélé afin que les hommes en méditent les enseignements et que ceux qui sont doués de raison en tirent des leçons. (38:29) — Traduction de Rashid Maash",
    "explanationEn": "This is a blessed Book that We have sent down to you [O Prophet] so that they may reflect upon its verses, and so that people of understanding may take heed. (38:29) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ ص (38:29)",
    "noteEs": "Sura Sad (38:29)",
    "noteFr": "Sourate Sâd (38:29)",
    "noteEn": "Surah Sad (38:29)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/038029.mp3"
    ],
    "isAyah": true,
    "sharhAr": "الْمَقْصُودُ مِنَ الْإِنْزَالِ التَّدَبُّرُ وَالتَّذَكُّرُ، فَالْقُرْآنُ كِتَابُ حَيَاةٍ لَا كِتَابُ بَرَكَةٍ فَقَطْ. وَمَنْ قَرَأَ بِتَدَبُّرٍ ثَبَتَ الْأَثَرُ فِي قَلْبِهِ بَعْدَ رَمَضَانَ.",
    "sharhEs": "El propósito de la revelación es meditar y recordar: el Corán es un libro para vivir, no solo para obtener bendición. Quien lo lee con reflexión conserva su huella en el corazón después de Ramadán.",
    "sharhFr": "Le but de la révélation est de méditer et de se souvenir : le Coran est un livre pour vivre, non seulement pour obtenir une bénédiction. Celui qui le lit en réfléchissant en garde l’empreinte dans son cœur après le Ramadan.",
    "sharhEn": "The purpose of the revelation is to reflect and to remember: the Quran is a book to live by, not merely to gain blessing. Whoever reads it with reflection keeps its imprint in his heart after Ramadan.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 31
   },
   {
    "text": "كَانَ رَسُولُ اللَّهِ ﷺ أَجْوَدَ النَّاسِ، وَكَانَ أَجْوَدُ مَا يَكُونُ فِي رَمَضَانَ حِينَ يَلْقَاهُ جِبْرِيلُ، وَكَانَ يَلْقَاهُ فِي كُلِّ لَيْلَةٍ مِنْ رَمَضَانَ فَيُدَارِسُهُ الْقُرْآنَ، فَلَرَسُولُ اللَّهِ ﷺ أَجْوَدُ بِالْخَيْرِ مِنَ الرِّيحِ الْمُرْسَلَةِ.",
    "explanationEs": "(Ibn Abbás dijo:) El Mensajero de Allah ﷺ era el más generoso de la gente, y era más generoso aún en Ramadán cuando se encontraba con Yibril; Yibril lo encontraba cada noche de Ramadán y repasaban juntos el Corán. Y el Mensajero de Allah ﷺ era más generoso en el bien que el viento enviado.",
    "explanationFr": "(Ibn ʿAbbas dit :) Le Messager d’Allah ﷺ était le plus généreux des gens, et il était plus généreux encore pendant le Ramadan lorsqu’il rencontrait Jibril ; Jibril le rencontrait chaque nuit de Ramadan et ils révisaient ensemble le Coran. Et le Messager d’Allah ﷺ était plus généreux dans le bien que le vent envoyé.",
    "explanationEn": "(Ibn ʿAbbas said:) The Messenger of Allah ﷺ was the most generous of people, and he was even more generous in Ramadan when Jibril met him; Jibril would meet him every night of Ramadan and they would review the Quran together. And the Messenger of Allah ﷺ was more generous in goodness than the blowing wind.",
    "note": "صَحِيحُ الْبُخَارِيِّ (6) · صحيح",
    "noteEs": "Sahih al-Bujari 6 · Sahih",
    "noteFr": "Sahih al-Boukhari 6 · Sahih",
    "noteEn": "Sahih al-Bukhari 6 · Sahih",
    "sharhAr": "جَمَعَ الْحَدِيثُ بَيْنَ الْقُرْآنِ وَالْجُودِ، وَبَيْنَ مُدَارَسَةِ الْوَحْيِ وَسَخَاءِ الْيَدِ. وَمِنْهُ يُسْتَحَبُّ تَدَارُسُ الْقُرْآنِ مَعَ صَاحِبٍ أَوْ حَلْقَةٍ، وَمُرَاجَعَتُهُ فِي لَيَالِي الشَّهْرِ.",
    "sharhEs": "El hadiz une el Corán y la generosidad, el estudio de la revelación y la mano abierta. De él se recomienda estudiar el Corán con un compañero o en un círculo, y repasarlo durante las noches del mes.",
    "sharhFr": "Le hadith unit le Coran et la générosité, l’étude de la révélation et la main ouverte. On en déduit qu’il est recommandé d’étudier le Coran avec un compagnon ou dans un cercle, et de le réviser pendant les nuits du mois.",
    "sharhEn": "The hadith joins the Quran and generosity, the study of revelation and the open hand. From it, it is recommended to study the Quran with a companion or in a circle, and to review it during the nights of the month.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 32
   },
   {
    "isInfo": true,
    "text": "خُطَّةُ خَتْمَةٍ فِي الشَّهْرِ",
    "explanationAr": "• الْمُصْحَفُ الْمَدَنِيُّ 604 صَفْحَةً؛ فَلِلْخَتْمَةِ فِي ثَلَاثِينَ يَوْمًا اقْرَأْ جُزْءًا (نَحْوَ 20 صَفْحَةً) كُلَّ يَوْمٍ.\n• بِتَوْزِيعِ الْجُزْءِ عَلَى الصَّلَوَاتِ الْخَمْسِ: أَرْبَعُ صَفَحَاتٍ بَعْدَ كُلِّ صَلَاةٍ.\n• لِخَتْمَتَيْنِ: جُزْءَانِ يَوْمِيًّا؛ وَلِمَنْ يَقْرَأُ تَدَبُّرًا: رُبْعُ جُزْءٍ بِتَمَهُّلٍ خَيْرٌ مِنْ جُزْءٍ بِعَجَلَةٍ.\n• يُمْكِنُ مَتَابَعَةُ ذَلِكَ فِي «مُتَابَعَةِ رَمَضَانَ» أَدْنَاهُ.",
    "explanationEs": "Un plan para completar el Corán en el mes\n• El Mushaf de Medina tiene 604 páginas; para completarlo en 30 días lee un yuz (unas 20 páginas) al día.\n• Repartido en las cinco oraciones: cuatro páginas después de cada una.\n• Para dos lecturas completas: dos yuz al día. Si lees para reflexionar, un cuarto de yuz con calma vale más que uno con prisa.\n• Puedes llevar el control en «Seguimiento de Ramadán», más abajo.",
    "explanationFr": "Un plan pour terminer le Coran dans le mois\n• Le Mushaf de Médine compte 604 pages ; pour le terminer en 30 jours, lis un juz’ (environ 20 pages) par jour.\n• Réparti sur les cinq prières : quatre pages après chacune.\n• Pour deux lectures complètes : deux juz’ par jour. Si tu lis pour méditer, un quart de juz’ lu posément vaut mieux qu’un lu à la hâte.\n• Tu peux suivre ton avancement dans « Suivi du Ramadan », plus bas.",
    "explanationEn": "A plan to complete the Quran in the month\n• The Madinah Mushaf has 604 pages; to complete it in 30 days, read one juz’ (about 20 pages) a day.\n• Spread over the five prayers: four pages after each.\n• For two complete readings: two juz’ a day. If you read in order to reflect, a quarter of a juz’ read calmly is worth more than one read in a hurry.\n• You can keep track in “Ramadan tracker”, further below."
   }
  ]
 },
 {
  "id": "ram_jud",
  "titleAr": "الْجُودُ وَالْإِطْعَامُ",
  "titleEs": "Generosidad y dar de comer",
  "titleFr": "Générosité et nourrir autrui",
  "titleEn": "Generosity and feeding others",
  "descAr": "صَدَقَةُ رَمَضَانَ وَتَفْطِيرُ الصَّائِمِ",
  "descEs": "La sadaqa de Ramadán y dar de comer al que ayuna",
  "descFr": "La sadaqa du Ramadan et nourrir celui qui jeûne",
  "descEn": "Ramadan charity and feeding the one who fasts",
  "duas": [],
  "items": [
   {
    "text": "﴿مَّثَلُ ٱلَّذِينَ يُنفِقُونَ أَمۡوَٰلَهُمۡ فِي سَبِيلِ ٱللَّهِ كَمَثَلِ حَبَّةٍ أَنۢبَتَتۡ سَبۡعَ سَنَابِلَ فِي كُلِّ سُنۢبُلَةٖ مِّاْئَةُ حَبَّةٖۗ وَٱللَّهُ يُضَٰعِفُ لِمَن يَشَآءُۚ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ﴾",
    "explanationEs": "El ejemplo de quienes contribuyen con su dinero por la causa de Dios es como el de un grano que produce siete espigas, cada espiga contiene cien granos. Así Dios multiplica [la recompensa] de quien Él quiere. Dios es el Más Generoso, todo lo sabe. (2:261) — Traducción de Isa García",
    "explanationFr": "Les œuvres de ceux qui offrent leurs biens par obéissance à Allah sont à l’image d’une graine qui produit sept épis portant chacun cent grains. Allah, dont les faveurs et la science sont infinies, multiplie la récompense de qui Il veut. (2:261) — Traduction de Rashid Maash",
    "explanationEn": "The likeness of those who spend their wealth in the way of Allah is like a grain that sprouts seven ears, each ear bearing a hundred grains. And Allah gives multiple [rewards] for whom He wills. And Allah is All-Encompassing, All-Knowing. (2:261) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:261)",
    "noteEs": "Sura Al-Baqara (2:261)",
    "noteFr": "Sourate Al-Baqara (2:261)",
    "noteEn": "Surah Al-Baqarah (2:261)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002261.mp3"
    ],
    "isAyah": true,
    "sharhAr": "صُورَةٌ حَيَّةٌ لِمُضَاعَفَةِ الْأَجْرِ: حَبَّةٌ تُنْبِتُ سَبْعَ سَنَابِلَ، فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ. وَالْإِنْفَاقُ فِي رَمَضَانَ أَعْظَمُ لِأَنَّ الزَّمَانَ يُضَاعِفُ.",
    "sharhEs": "Una imagen viva de la multiplicación de la recompensa: un grano que da siete espigas, con cien granos en cada una. Gastar en Ramadán tiene más valor porque el tiempo mismo multiplica.",
    "sharhFr": "Une image vivante de la multiplication de la récompense : un grain qui donne sept épis, avec cent grains dans chacun. Dépenser pendant le Ramadan a plus de valeur parce que le temps lui-même multiplie.",
    "sharhEn": "A vivid image of the multiplication of reward: a grain that yields seven ears, with a hundred grains in each. Spending in Ramadan has more value because time itself multiplies.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 33
   },
   {
    "text": "مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ غَيْرَ أَنَّهُ لَا يَنْقُصُ مِنْ أَجْرِ الصَّائِمِ شَيْئًا",
    "explanationEs": "Quien dé de comer a un ayunante para romper el ayuno obtendrá una recompensa igual a la suya, sin que se reduzca en nada la recompensa del ayunante.",
    "explanationFr": "Celui qui nourrit une personne qui jeûne pour qu’elle rompe son jeûne aura une récompense égale à la sienne, sans que la récompense de celui qui jeûne soit diminuée en rien.",
    "explanationEn": "Whoever feeds a fasting person to break his fast will have a reward equal to his, without anything being reduced from the reward of the one who fasts.",
    "note": "سُنَنُ التِّرْمِذِيِّ (807) · صَحِيحٌ",
    "noteEs": "Sunan at-Tirmidhi 807 · Sahih",
    "noteFr": "Sunan at-Tirmidhi 807 · Sahih",
    "noteEn": "Jami‘ at-Tirmidhi 807 · Sahih",
    "sharhAr": "الْأَجْرُ يَحْصُلُ بِتَمْرَةٍ أَوْ شَرْبَةِ مَاءٍ، فَلَا يُشْتَرَطُ وَلِيمَةٌ. وَفِيهِ تَشْجِيعٌ عَلَى الْمُوَاسَاةِ وَاجْتِمَاعِ الْقُلُوبِ، وَالنَّظَرُ إِلَى الْجَارِ وَالْمُحْتَاجِ قَبْلَ الْمَائِدَةِ الْعَامِرَةِ.",
    "sharhEs": "La recompensa se obtiene con un dátil o un trago de agua; no hace falta un banquete. Anima a la solidaridad y a unir los corazones, mirando primero al vecino necesitado antes que a la mesa abundante.",
    "sharhFr": "La récompense s’obtient avec une datte ou une gorgée d’eau ; il n’est pas nécessaire d’offrir un banquet. Cela encourage la solidarité et l’union des cœurs, en regardant d’abord le voisin dans le besoin avant la table abondante.",
    "sharhEn": "The reward is obtained with a date or a sip of water; a banquet is not needed. It encourages solidarity and the uniting of hearts, looking first to the neighbour in need before the abundant table.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 34
   },
   {
    "isInfo": true,
    "text": "أَفْكَارٌ لِلصَّدَقَةِ",
    "explanationAr": "• مَبْلَغٌ يَوْمِيٌّ ثَابِتٌ وَلَوْ صَغِيرًا فِي صُنْدُوقٍ لِلصَّدَقَةِ.\n• تَفْطِيرُ جَارٍ أَوْ طَالِبٍ أَوْ عَامِلٍ أَوْ مَرِيضٍ.\n• سَدَادُ دَيْنِ مُعْسِرٍ، أَوْ كَفَالَةُ يَتِيمٍ.\n• صَدَقَةٌ جَارِيَةٌ: بِئْرٌ، أَوْ مُصْحَفٌ، أَوْ مُسَاهَمَةٌ فِي مَسْجِدٍ.\n• اجْعَلِ الصَّدَقَةَ مِنْ طَيِّبِ مَالِكَ، وَاخْتَرِ الْمُسْتَحِقَّ الثِّقَةَ أَوْ جَمْعِيَّةً مَوْثُوقَةً.",
    "explanationEs": "Ideas concretas para dar\n• Una cantidad diaria fija, aunque sea pequeña, en una hucha de sadaqa.\n• Dar de comer a un vecino, estudiante, trabajador o enfermo.\n• Saldar la deuda de un necesitado o apadrinar a un huérfano.\n• Sadaqa continua: un pozo, un ejemplar del Corán o contribuir a una mezquita.\n• Da de lo lícito y elige a un beneficiario o una entidad de confianza.",
    "explanationFr": "Idées concrètes pour donner\n• Un montant quotidien fixe, même petit, dans une tirelire de sadaqa.\n• Nourrir un voisin, un étudiant, un travailleur ou un malade.\n• Régler la dette d’un nécessiteux ou parrainer un orphelin.\n• Sadaqa continue : un puits, un exemplaire du Coran ou une contribution à une mosquée.\n• Donne de ce qui est licite et choisis un bénéficiaire ou une organisation de confiance.",
    "explanationEn": "Concrete ideas for giving\n• A fixed daily amount, however small, in a charity box.\n• Feeding a neighbour, a student, a worker or a sick person.\n• Paying off the debt of someone in need or sponsoring an orphan.\n• Ongoing charity: a well, a copy of the Quran or a contribution to a mosque.\n• Give from what is lawful and choose a trustworthy beneficiary or organization."
   }
  ]
 },
 {
  "id": "ram_fitr",
  "titleAr": "زَكَاةُ الْفِطْرِ",
  "titleEs": "Zakat al-Fitr",
  "titleFr": "Zakat al-Fitr",
  "titleEn": "Zakat al-Fitr",
  "descAr": "طُهْرَةٌ لِلصَّائِمِ وَطُعْمَةٌ لِلْمَسَاكِينِ",
  "descEs": "Purificación del que ayuna y sustento de los pobres",
  "descFr": "Purification de celui qui jeûne et subsistance des pauvres",
  "descEn": "Purification of the one who fasts and sustenance for the poor",
  "duas": [],
  "items": [
   {
    "text": "فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ عَلَى الْعَبْدِ وَالْحُرِّ، وَالذَّكَرِ وَالْأُنْثَى، وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ، وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلَاةِ.",
    "explanationEs": "(Ibn Umar dijo:) El Mensajero de Allah ﷺ prescribió el zakat al-fitr: un sa de dátiles o un sa de cebada, sobre el esclavo y el libre, el hombre y la mujer, el pequeño y el mayor de los musulmanes; y ordenó que se entregue antes de que la gente salga a la oración.",
    "explanationFr": "(Ibn ʿUmar dit :) Le Messager d’Allah ﷺ a prescrit la zakat al-fitr : un sa’ de dattes ou un sa’ d’orge, pour l’esclave et le libre, l’homme et la femme, le petit et le grand parmi les musulmans ; et il ordonna qu’elle soit remise avant que les gens ne sortent pour la prière.",
    "explanationEn": "(Ibn ʿUmar said:) The Messenger of Allah ﷺ prescribed zakat al-fitr: one sāʿ of dates or one sāʿ of barley, upon the slave and the free, the male and the female, the young and the old among the Muslims; and he ordered that it be given before the people go out to the prayer.",
    "note": "صَحِيحُ الْبُخَارِيِّ (1503) · صحيح",
    "noteEs": "Sahih al-Bujari 1503 · Sahih",
    "noteFr": "Sahih al-Boukhari 1503 · Sahih",
    "noteEn": "Sahih al-Bukhari 1503 · Sahih",
    "sharhAr": "الْعِلَّةُ مَذْكُورَةٌ فِي حَدِيثٍ آخَرَ: طُهْرَةٌ لِلصَّائِمِ مِنَ اللَّغْوِ وَالرَّفَثِ، وَطُعْمَةٌ لِلْمَسَاكِينِ. وَهِيَ عَلَى كُلِّ فَرْدٍ يَمْلِكُ فَضْلًا عَنْ قُوتِ يَوْمِهِ، يُخْرِجُهَا عَنْ نَفْسِهِ وَمَنْ يَعُولُ. وَالْأَفْضَلُ إِخْرَاجُهَا قَبْلَ صَلَاةِ الْعِيدِ، وَيَجُوزُ تَقْدِيمُهَا بِيَوْمٍ أَوْ يَوْمَيْنِ (يُنْظَرُ الْبُخَارِيُّ 1511).",
    "sharhEs": "La razón se indica en otro hadiz: purificar al que ayuna de la futilidad y la obscenidad y alimentar a los pobres. Obliga a quien tiene un excedente sobre su sustento del día; la paga por sí mismo y por sus dependientes. Lo mejor es entregarla antes de la oración de Eid y se permite adelantarla uno o dos días (ver al-Bujari 1511).",
    "sharhFr": "La raison est indiquée dans un autre hadith : purifier celui qui jeûne de la futilité et de l’obscénité et nourrir les pauvres. Elle est obligatoire pour celui qui a un excédent par rapport à sa subsistance du jour ; il la verse pour lui-même et pour les personnes à sa charge. Le mieux est de la remettre avant la prière de l’Aïd, et il est permis de l’avancer d’un ou deux jours (voir al-Boukhari 1511).",
    "sharhEn": "The reason is given in another hadith: to purify the one who fasts from idle and obscene talk and to feed the poor. It is obligatory upon whoever has a surplus beyond his food for the day; he pays it for himself and for his dependents. It is best to give it before the Eid prayer, and it is permitted to give it a day or two early (see al-Bukhari 1511).",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 35
   },
   {
    "isInfo": true,
    "text": "الْمِقْدَارُ وَوَقْتُهَا",
    "explanationAr": "• الْمِقْدَارُ: صَاعٌ مِنْ قُوتِ الْبَلَدِ (نَحْوُ 2.5 إِلَى 3 كِيلُوغْرَامَاتٍ تَقْرِيبًا بِحَسَبِ نَوْعِ الطَّعَامِ).\n• يُجِيزُ كَثِيرٌ مِنَ الْفُقَهَاءِ إِخْرَاجَهَا طَعَامًا، وَبَعْضُهُمْ يُجِيزُ الْقِيمَةَ؛ فَاتَّبِعْ مَا يُفْتِي بِهِ عُلَمَاءُ بَلَدِكَ.\n• تَجِبُ بِغُرُوبِ شَمْسِ آخِرِ يَوْمٍ، وَتُؤَدَّى قَبْلَ صَلَاةِ الْعِيدِ؛ وَمَنْ أَخَّرَهَا بَعْدَهَا فَهِيَ صَدَقَةٌ مِنَ الصَّدَقَاتِ وَعَلَيْهِ إِثْمُ التَّأْخِيرِ بِلَا عُذْرٍ.",
    "explanationEs": "Cantidad y momento\n• Cantidad: un sa de la comida básica del lugar (aproximadamente entre 2,5 y 3 kg, según el alimento).\n• Muchos juristas exigen darla en alimento y algunos permiten su valor en dinero; sigue lo que dicen los sabios de tu lugar.\n• Se hace obligatoria con la puesta del sol del último día; se entrega antes de la oración de Eid. Si se retrasa hasta después de la oración, cuenta como una sadaqa común y se incurre en falta si no hubo excusa.",
    "explanationFr": "Quantité et moment\n• Quantité : un sa’ de l’aliment de base du pays (environ 2,5 à 3 kg, selon l’aliment).\n• Beaucoup de juristes exigent de la donner en nourriture et certains en permettent la valeur en argent ; suis ce que disent les savants de ton pays.\n• Elle devient obligatoire au coucher du soleil du dernier jour ; elle est remise avant la prière de l’Aïd. Si elle est retardée après la prière, elle compte comme une sadaqa ordinaire et il y a faute s’il n’y avait pas d’excuse.",
    "explanationEn": "Amount and timing\n• Amount: one sāʿ of the staple food of the place (approximately 2.5 to 3 kg, depending on the food).\n• Many jurists require it to be given as food and some allow its value in money; follow what the scholars of your area say.\n• It becomes obligatory at sunset on the last day; it is given before the Eid prayer. If it is delayed until after the prayer, it counts as an ordinary charity and there is fault if there was no excuse."
   }
  ]
 },
 {
  "id": "ram_eid",
  "titleAr": "الْعِيدُ وَسِتٌّ مِنْ شَوَّالٍ",
  "titleEs": "El Eid y los seis días de Shawwal",
  "titleFr": "L’Aïd et les six jours de Chawwal",
  "titleEn": "Eid and the six days of Shawwal",
  "descAr": "تَكْبِيرٌ وَشُكْرٌ وَدَوَامُ الطَّاعَةِ",
  "descEs": "Takbir, gratitud y constancia en la obediencia",
  "descFr": "Takbir, gratitude et constance dans l’obéissance",
  "descEn": "Takbir, gratitude and steadfastness in obedience",
  "duas": [],
  "items": [
   {
    "text": "كَانَ رَسُولُ اللَّهِ ﷺ لَا يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ",
    "explanationEs": "(Anas dijo:) El Profeta ﷺ no salía el día del Fitr hasta haber comido unos dátiles (en otra transmisión se añade que los comía en número impar).",
    "explanationFr": "(Anas dit :) Le Prophète ﷺ ne sortait pas le jour du Fitr avant d’avoir mangé quelques dattes (dans une autre transmission il est ajouté qu’il les mangeait en nombre impair).",
    "explanationEn": "(Anas said:) The Prophet ﷺ would not go out on the day of Fitr until he had eaten some dates (another narration adds that he would eat them in an odd number).",
    "note": "صَحِيحُ الْبُخَارِيِّ (953) · صحيح",
    "noteEs": "Sahih al-Bujari 953 · Sahih",
    "noteFr": "Sahih al-Boukhari 953 · Sahih",
    "noteEn": "Sahih al-Bukhari 953 · Sahih",
    "sharhAr": "سُنَّةُ عِيدِ الْفِطْرِ أَنْ يَأْكُلَ قَبْلَ الصَّلَاةِ لِيُبَيِّنَ أَنَّ الصَّوْمَ قَدِ انْتَهَى. وَالْوِتْرُ فِي عَدَدِ التَّمَرَاتِ: ثَلَاثٌ أَوْ خَمْسٌ أَوْ سَبْعٌ.",
    "sharhEs": "La sunna del Eid al-Fitr es comer algo antes de la oración para señalar que el ayuno terminó. Los dátiles se comen en número impar: tres, cinco o siete.",
    "sharhFr": "La sunna de l’Aïd al-Fitr est de manger quelque chose avant la prière pour signaler que le jeûne est terminé. Les dattes se mangent en nombre impair : trois, cinq ou sept.",
    "sharhEn": "The sunnah of Eid al-Fitr is to eat something before the prayer to signal that the fast has ended. Dates are eaten in an odd number: three, five or seven.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 36
   },
   {
    "text": "مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ",
    "explanationEs": "Quien ayune Ramadán y le siga con seis días de Shawwal es como quien ayuna toda la vida.",
    "explanationFr": "Celui qui jeûne le Ramadan puis le fait suivre de six jours de Chawwal est comme celui qui jeûne toute l’année.",
    "explanationEn": "Whoever fasts Ramadan and follows it with six days of Shawwal is like one who fasts for a lifetime.",
    "note": "صَحِيحُ مُسْلِمٍ (1164) · صحيح",
    "noteEs": "Sahih Muslim 1164 · Sahih",
    "noteFr": "Sahih Muslim 1164 · Sahih",
    "noteEn": "Sahih Muslim 1164 · Sahih",
    "sharhAr": "الْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا: شَهْرٌ بِعَشَرَةِ أَشْهُرٍ، وَسِتَّةُ أَيَّامٍ بِشَهْرَيْنِ، فَالْمَجْمُوعُ سَنَةٌ. وَالسِّتَّةُ تُصَامُ مُتَتَابِعَةً أَوْ مُتَفَرِّقَةً فِي شَوَّالٍ، وَتَدُلُّ عَلَى مُدَاوَمَةِ الطَّاعَةِ بَعْدَ الشَّهْرِ.",
    "sharhEs": "Cada buena obra se multiplica por diez: un mes equivale a diez meses y seis días a dos, es decir, un año. Los seis días se ayunan seguidos o separados dentro de Shawwal, y muestran continuidad en la obediencia después de Ramadán.",
    "sharhFr": "Chaque bonne œuvre est multipliée par dix : un mois équivaut à dix mois et six jours à deux, soit une année. Les six jours se jeûnent de suite ou séparément durant Chawwal, et montrent la continuité dans l’obéissance après le Ramadan.",
    "sharhEn": "Every good deed is multiplied by ten: a month equals ten months and six days equal two, that is, a year. The six days are fasted consecutively or separately within Shawwal, and show continuity in obedience after Ramadan.",
    "sharhLabAr": "شَرْحُ الْحَدِيثِ",
    "sharhLabEs": "Explicación del hadiz",
    "sharhLabFr": "Explication du hadith",
    "sharhLabEn": "Explanation of the hadith",
    "itemNumber": 37
   },
   {
    "isInfo": true,
    "text": "أَدَبُ الْعِيدِ",
    "explanationAr": "• التَّكْبِيرُ مِنْ غُرُوبِ آخِرِ لَيْلَةٍ حَتَّى صَلَاةِ الْعِيدِ، وَمِنْ صِيَغِهِ الْمَشْهُورَةِ: «اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ».\n• الِاغْتِسَالُ وَالتَّطَيُّبُ وَلُبْسُ أَحْسَنِ الثِّيَابِ، وَالْخُرُوجُ إِلَى الْمُصَلَّى وَيُسْتَحَبُّ مُخَالَفَةُ الطَّرِيقِ.\n• التَّهْنِئَةُ بِقَوْلِ: «تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ»، وَقَدْ وَرَدَ نَحْوُهُ عَنِ الصَّحَابَةِ.\n• صِلَةُ الرَّحِمِ وَإِدْخَالُ السُّرُورِ عَلَى الْأَيْتَامِ وَالْمَحْرُومِينَ، وَالْحَذَرُ مِنَ الْإِسْرَافِ وَالْمَعَاصِي.",
    "explanationEs": "Etiqueta del Eid\n• Takbir desde la puesta del sol de la última noche hasta la oración del Eid; una fórmula conocida: «Allahu akbar, Allahu akbar, la ilaha illa Allah, wa Allahu akbar, Allahu akbar wa lillahi l-hamd».\n• Baño completo, perfume y la mejor ropa; salir al lugar de oración, y se recomienda volver por otro camino.\n• Felicitar con «Taqabbala Allahu minna wa minkum» (Allah acepte de nosotros y de ustedes), frase transmitida de los compañeros.\n• Visitar a los parientes y alegrar a huérfanos y necesitados; evitar el derroche y los pecados.",
    "explanationFr": "Bonnes manières de l’Aïd\n• Takbir depuis le coucher du soleil de la dernière nuit jusqu’à la prière de l’Aïd ; une formule connue : « Allahu akbar, Allahu akbar, la ilaha illa Allah, wa Allahu akbar, Allahu akbar wa lillahi l-hamd ».\n• Grande ablution, parfum et les plus beaux vêtements ; se rendre au lieu de prière, et il est recommandé de revenir par un autre chemin.\n• Féliciter avec « Taqabbala Allahu minna wa minkum » (Qu’Allah accepte de nous et de vous), formule rapportée des Compagnons.\n• Rendre visite aux proches et réjouir orphelins et nécessiteux ; éviter le gaspillage et les péchés.",
    "explanationEn": "Eid etiquette\n• Takbir from sunset on the last night until the Eid prayer; a well-known formula: “Allahu akbar, Allahu akbar, la ilaha illa Allah, wa Allahu akbar, Allahu akbar wa lillahi l-hamd”.\n• A full bath, perfume and one’s best clothes; going out to the prayer place, and it is recommended to return by a different route.\n• Congratulating with “Taqabbala Allahu minna wa minkum” (May Allah accept from us and from you), a phrase reported from the Companions.\n• Visiting relatives and bringing joy to orphans and the needy; avoiding extravagance and sins."
   }
  ]
 },
 {
  "id": "ram_duas",
  "titleAr": "أَدْعِيَةٌ لِرَمَضَانَ",
  "titleEs": "Súplicas para Ramadán",
  "titleFr": "Invocations pour le Ramadan",
  "titleEn": "Supplications for Ramadan",
  "descAr": "اللَّهُ قَرِيبٌ يُجِيبُ",
  "descEs": "Allah está cerca y responde",
  "descFr": "Allah est proche et répond",
  "descEn": "Allah is near and answers",
  "duas": [],
  "items": [
   {
    "text": "﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ فَلۡيَسۡتَجِيبُواْ لِي وَلۡيُؤۡمِنُواْ بِي لَعَلَّهُمۡ يَرۡشُدُونَ﴾",
    "explanationEs": "Y cuando Mis siervos te pregunten por Mí [¡Oh, Mujámmad!, diles] que estoy cerca de ellos. Respondo la súplica de quien Me invoca. [Entonces] que me obedezcan y crean en Mí, que así se encaminarán. (2:186) — Traducción de Isa García",
    "explanationFr": "Que ceux de Mes serviteurs qui t’interrogent sur Moi sachent que Je suis tout proche et que J’exauce quiconque M’invoque sincèrement. Qu’ils suivent donc la voie du salut en se soumettant à Mes commandements et en croyant en Moi. (2:186) — Traduction de Rashid Maash",
    "explanationEn": "When My slaves ask you concerning Me, I am indeed near. I respond to the call of the supplicant when he calls upon Me; so they should respond to Me and believe in Me, so that they may be guided. (2:186) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:186)",
    "noteEs": "Sura Al-Baqara (2:186)",
    "noteFr": "Sourate Al-Baqara (2:186)",
    "noteEn": "Surah Al-Baqarah (2:186)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002186.mp3"
    ],
    "isAyah": true,
    "sharhAr": "الْآيَةُ جَاءَتْ فِي وَسَطِ آيَاتِ الصِّيَامِ لِتَقُولَ إِنَّ الصَّائِمَ قَرِيبٌ مِنْ رَبِّهِ. وَجَوَابُ السُّؤَالِ بِلَا «قُلْ» يَدُلُّ عَلَى شِدَّةِ الْقُرْبِ: لَا وَاسِطَةَ بَيْنَ الْعَبْدِ وَرَبِّهِ.",
    "sharhEs": "La aleya aparece en medio de las del ayuno para decir que quien ayuna está cerca de su Señor. Que la respuesta no lleve «di» indica la proximidad: no hay intermediario entre el siervo y su Señor.",
    "sharhFr": "Le verset apparaît au milieu de ceux du jeûne pour dire que celui qui jeûne est proche de son Seigneur. Que la réponse ne comporte pas « dis » indique la proximité : il n’y a pas d’intermédiaire entre le serviteur et son Seigneur.",
    "sharhEn": "The verse appears in the middle of those about fasting to say that the one who fasts is near to his Lord. That the answer does not include “say” indicates nearness: there is no intermediary between the servant and his Lord.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 38
   },
   {
    "text": "﴿وَإِذۡ يَرۡفَعُ إِبۡرَٰهِـۧمُ ٱلۡقَوَاعِدَ مِنَ ٱلۡبَيۡتِ وَإِسۡمَٰعِيلُ رَبَّنَا تَقَبَّلۡ مِنَّآۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلۡعَلِيمُ﴾",
    "explanationEs": "¡Señor nuestro! Acepta nuestra obra. Tú eres el que todo lo oye, todo lo sabe. (2:127) — Traducción de Isa García",
    "explanationFr": "Veuille, Seigneur, accepter cette œuvre de notre part ! Tu es, en vérité, Celui qui entends tout et sais tout. (2:127) — Traduction de Rashid Maash",
    "explanationEn": "Our Lord, accept this from us, for You are the All-Hearing, the All-Knowing. (2:127) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:127)",
    "noteEs": "Sura Al-Baqara (2:127)",
    "noteFr": "Sourate Al-Baqara (2:127)",
    "noteEn": "Surah Al-Baqarah (2:127)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002127.mp3"
    ],
    "isAyah": true,
    "sharhAr": "دُعَاءُ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَهُمَا يَبْنِيَانِ الْبَيْتَ: عَمَلٌ كَبِيرٌ ثُمَّ خَوْفٌ مِنْ عَدَمِ الْقَبُولِ. فَهَكَذَا يَصْنَعُ الْمُؤْمِنُ فِي نِهَايَةِ رَمَضَانَ: يَجْتَهِدُ ثُمَّ يَسْأَلُ الْقَبُولَ.",
    "sharhEs": "Súplica de Ibrahim e Ismail mientras levantaban la Casa: una gran obra y luego el temor de que no sea aceptada. Así hace el creyente al final de Ramadán: se esfuerza y después pide aceptación.",
    "sharhFr": "Invocation d’Ibrahim et d’Ismaïl pendant qu’ils élevaient la Maison : une grande œuvre, puis la crainte qu’elle ne soit pas acceptée. Ainsi fait le croyant à la fin du Ramadan : il s’efforce, puis demande l’acceptation.",
    "sharhEn": "Supplication of Ibrahim and Ismail while they raised the House: a great work, then the fear that it might not be accepted. So does the believer at the end of Ramadan: he strives, then asks for acceptance.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 39
   },
   {
    "text": "﴿وَمِنۡهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ﴾",
    "explanationEs": "¡Señor nuestro! Danos bienestar en esta vida y en la otra, y presérvanos del tormento del Fuego. (2:201) — Traducción de Isa García",
    "explanationFr": "Seigneur ! Accorde-nous bonheur ici-bas et félicité dans l’au-delà, et préserve-nous du châtiment de l’Enfer ! (2:201) — Traduction de Rashid Maash",
    "explanationEn": "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire. (2:201) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْبَقَرَةِ (2:201)",
    "noteEs": "Sura Al-Baqara (2:201)",
    "noteFr": "Sourate Al-Baqara (2:201)",
    "noteEn": "Surah Al-Baqarah (2:201)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/002201.mp3"
    ],
    "isAyah": true,
    "sharhAr": "أَجْمَعُ دُعَاءٍ لِلدُّنْيَا وَالْآخِرَةِ، وَكَانَ النَّبِيُّ ﷺ يُكْثِرُ مِنْهُ. تُنَاسِبُ كُلَّ مَقَامٍ وَكُلَّ حَاجَةٍ.",
    "sharhEs": "La súplica más completa para este mundo y el otro; el Profeta ﷺ la repetía mucho. Sirve para cualquier situación y necesidad.",
    "sharhFr": "L’invocation la plus complète pour ce monde et l’autre ; le Prophète ﷺ la répétait beaucoup. Elle convient à toute situation et à tout besoin.",
    "sharhEn": "The most complete supplication for this world and the next; the Prophet ﷺ repeated it often. It suits any situation and need.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 40
   },
   {
    "text": "﴿رَّبَّنَآ إِنَّنَا سَمِعۡنَا مُنَادِيٗا يُنَادِي لِلۡإِيمَٰنِ أَنۡ ءَامِنُواْ بِرَبِّكُمۡ فَـَٔامَنَّاۚ رَبَّنَا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَكَفِّرۡ عَنَّا سَيِّـَٔاتِنَا وَتَوَفَّنَا مَعَ ٱلۡأَبۡرَارِ﴾",
    "explanationEs": "¡Señor nuestro! Perdona nuestros pecados, borra nuestras malas acciones y, al morir, reúnenos con los piadosos. (3:193) — Traducción de Isa García",
    "explanationFr": "Veuille, Seigneur, pardonner nos péchés, effacer nos fautes et nous faire rejoindre, à notre mort, les pieux croyants. (3:193) — Traduction de Rashid Maash",
    "explanationEn": "Our Lord, forgive us our sins, expiate our misdeeds, and cause us to die among the righteous. (3:193) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ آلِ عِمْرَانَ (3:193)",
    "noteEs": "Sura Aal Imran (3:193)",
    "noteFr": "Sourate Âl ʿImrân (3:193)",
    "noteEn": "Surah Aal Imran (3:193)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/003193.mp3"
    ],
    "isAyah": true,
    "sharhAr": "سُؤَالُ الْمَغْفِرَةِ وَتَكْفِيرِ السَّيِّئَاتِ وَحُسْنِ الْخَاتِمَةِ مَعَ الْأَبْرَارِ. يَنْبَغِي أَنْ يَسْأَلَهُ الصَّائِمُ فِي سَحَرِهِ.",
    "sharhEs": "Pide perdón, que se borren las faltas y un buen final con los justos. Conviene que el que ayuna lo pida en la hora previa al alba.",
    "sharhFr": "Demande le pardon, l’effacement des fautes et une belle fin avec les vertueux. Il convient que celui qui jeûne la demande à l’heure précédant l’aube.",
    "sharhEn": "It asks for forgiveness, the erasing of faults and a good ending with the righteous. It is fitting for the one who fasts to ask it in the hour before dawn.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 41
   },
   {
    "text": "﴿قَالَا رَبَّنَا ظَلَمۡنَآ أَنفُسَنَا وَإِن لَّمۡ تَغۡفِرۡ لَنَا وَتَرۡحَمۡنَا لَنَكُونَنَّ مِنَ ٱلۡخَٰسِرِينَ﴾",
    "explanationEs": "¡Señor nuestro! Hemos sido injustos con nosotros mismos; si no nos perdonas y no nos tienes misericordia, seremos de los perdidos. (7:23) — Traducción de Isa García",
    "explanationFr": "Seigneur ! Nous avons été injustes envers nous-mêmes. Si Tu nous refuses Ton pardon et nous prives de Ta miséricorde, nous serons à jamais perdus. (7:23) — Traduction de Rashid Maash",
    "explanationEn": "Our Lord, we have wronged ourselves; if You do not forgive us and have mercy upon us, we will surely be among the losers. (7:23) — Translation by Rowwad Translation Center",
    "note": "سُورَةُ الْأَعْرَافِ (7:23)",
    "noteEs": "Sura Al-Araf (7:23)",
    "noteFr": "Sourate Al-Aʿrâf (7:23)",
    "noteEn": "Surah Al-A‘raf (7:23)",
    "audioUrls": [
     "https://everyayah.com/data/Alafasy_128kbps/007023.mp3"
    ],
    "isAyah": true,
    "sharhAr": "دُعَاءُ آدَمَ وَحَوَّاءَ بَعْدَ الْخَطِيئَةِ: اعْتِرَافٌ بِالظُّلْمِ وَطَلَبٌ لِلْمَغْفِرَةِ، وَهُوَ بَابُ التَّوْبَةِ. وَالتَّوْبَةُ مِنْ أَجَلِّ مَا يَنْبَغِي فِي رَمَضَانَ.",
    "sharhEs": "Súplica de Adán y Hawwa tras su falta: reconocer el error y pedir perdón, la puerta del arrepentimiento. Arrepentirse es de lo más valioso que hacer en Ramadán.",
    "sharhFr": "Invocation d’Adam et de Hawwa après leur faute : reconnaître l’erreur et demander pardon, la porte du repentir. Se repentir fait partie de ce qu’il y a de plus précieux à faire pendant le Ramadan.",
    "sharhEn": "Supplication of Adam and Hawwa after their fault: acknowledging the error and asking forgiveness, the door of repentance. Repentance is among the most valuable things to do in Ramadan.",
    "sharhLabAr": "هِدَايَاتُ الْآيَةِ",
    "sharhLabEs": "Lecciones de la aleya",
    "sharhLabFr": "Leçons du verset",
    "sharhLabEn": "Lessons from the verse",
    "itemNumber": 42
   }
  ]
 },
 {
  "id": "ram_faq",
  "titleAr": "أَسْئِلَةٌ شَائِعَةٌ",
  "titleEs": "Preguntas frecuentes",
  "titleFr": "Questions fréquentes",
  "titleEn": "Frequently asked questions",
  "descAr": "بِإِيجَازٍ وَتَحَرٍّ",
  "descEs": "Respuestas breves y prudentes",
  "descFr": "Réponses brèves et prudentes",
  "descEn": "Short, prudent answers",
  "duas": [],
  "items": [
   {
    "isInfo": true,
    "text": "هَلْ يُفْطِرُ الْمُسْتَاكُ وَمَنْ ابْتَلَعَ رِيقَهُ؟",
    "explanationAr": "• السِّوَاكُ سُنَّةٌ فِي كُلِّ وَقْتٍ، وَالنَّبِيُّ ﷺ قَالَ: «لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ» (الْبُخَارِيُّ 7240).\n• اسْتِعْمَالُ مَعْجُونِ الْأَسْنَانِ مَعَ الْحَذَرِ مِنْ ابْتِلَاعِ شَيْءٍ جَائِزٌ عِنْدَ الْجُمْهُورِ، وَبَعْضُهُمْ يَكْرَهُهُ.\n• ابْتِلَاعُ الرِّيقِ الْمُعْتَادِ لَا يُفْسِدُ الصَّوْمَ.\n• الْمَضْمَضَةُ وَالِاسْتِنْشَاقُ جَائِزَانِ مَعَ تَجَنُّبِ الْمُبَالَغَةِ.",
    "explanationEs": "Siwak, cepillado y saliva\n• El siwak es sunna en todo momento; el Profeta ﷺ dijo: «Si no fuera por la carga que supondría para mi comunidad, les habría ordenado el siwak» (al-Bujari 7240).\n• Usar pasta dental con cuidado de no tragar es admitido por la mayoría; algunos lo desaconsejan.\n• Tragar la saliva habitual no rompe el ayuno.\n• Enjuagarse y aspirar agua es lícito, evitando exagerar.",
    "explanationFr": "Siwak, brossage des dents et salive\n• Le siwak est une sunna en tout temps ; le Prophète ﷺ a dit : « N’eût été la charge que cela représenterait pour ma communauté, je leur aurais ordonné le siwak » (al-Boukhari 7240).\n• Utiliser du dentifrice en prenant soin de ne pas l’avaler est admis par la majorité ; certains le déconseillent.\n• Avaler sa salive habituelle n’annule pas le jeûne.\n• Se rincer la bouche et aspirer de l’eau par le nez est permis, en évitant d’exagérer.",
    "explanationEn": "Siwak, brushing and saliva\n• The siwak is a sunnah at all times; the Prophet ﷺ said: “Were it not for the hardship it would cause my community, I would have ordered them to use the siwak” (al-Bukhari 7240).\n• Using toothpaste while taking care not to swallow it is permitted by the majority; some discourage it.\n• Swallowing one’s usual saliva does not break the fast.\n• Rinsing the mouth and sniffing water is permitted, avoiding exaggeration."
   },
   {
    "isInfo": true,
    "text": "الْمَرِيضُ وَالْمُسَافِرُ وَالْحَائِضُ",
    "explanationAr": "• الْمَرِيضُ الَّذِي يَشُقُّ عَلَيْهِ الصَّوْمُ أَوْ يَضُرُّهُ يُفْطِرُ وَيَقْضِي (الْبَقَرَةِ 184).\n• الْمُسَافِرُ لَهُ الْفِطْرُ وَالصَّوْمُ، وَيَخْتَارُ الْأَيْسَرَ.\n• الْحَائِضُ وَالنُّفَسَاءُ لَا تَصُومَانِ وَتَقْضِيَانِ الصَّوْمَ دُونَ الصَّلَاةِ.\n• الْحَامِلُ وَالْمُرْضِعُ إِنْ خَافَتَا عَلَى نَفْسَيْهِمَا أَوْ وَلَدَيْهِمَا أَفْطَرَتَا، وَفِي الْقَضَاءِ وَالْفِدْيَةِ تَفْصِيلٌ؛ فَاسْتَفْتِ أَهْلَ الْعِلْمِ.",
    "explanationEs": "Enfermos, viajeros y menstruación\n• El enfermo al que el ayuno le perjudica o le resulta penoso rompe el ayuno y lo recupera (Corán 2:184).\n• El viajero puede ayunar o no; elige lo más fácil.\n• La mujer con menstruación o posparto no ayuna y recupera los días, pero no las oraciones.\n• Embarazadas y lactantes que temen por sí mismas o por su bebé pueden romper el ayuno; hay detalle sobre si recuperar o dar fidya, así que consulta a un sabio.",
    "explanationFr": "Malades, voyageurs et règles\n• Le malade pour qui le jeûne est nuisible ou pénible rompt son jeûne et le rattrape (Coran 2:184).\n• Le voyageur peut jeûner ou non ; il choisit ce qui est le plus facile.\n• La femme qui a ses règles ou ses suites de couches ne jeûne pas et rattrape les jours, mais pas les prières.\n• Les femmes enceintes et allaitantes qui craignent pour elles-mêmes ou pour leur bébé peuvent rompre le jeûne ; il y a des détails quant à savoir s’il faut rattraper ou donner la fidya, consulte donc un savant.",
    "explanationEn": "The sick, travellers and menstruation\n• The sick person for whom fasting is harmful or burdensome breaks the fast and makes it up (Quran 2:184).\n• The traveller may fast or not; he chooses what is easiest.\n• A woman in menstruation or postpartum bleeding does not fast and makes up the days, but not the prayers.\n• Pregnant and breastfeeding women who fear for themselves or their baby may break the fast; there are details as to whether to make up the days or give fidyah, so consult a scholar."
   },
   {
    "isInfo": true,
    "text": "مَنْ فَاتَهُ رَمَضَانُ بِعُذْرٍ",
    "explanationAr": "• الْقَضَاءُ عَلَى التَّرَاخِي إِلَى شَعْبَانَ التَّالِي، وَالتَّعْجِيلُ أَفْضَلُ.\n• لَا يُشْتَرَطُ التَّتَابُعُ فِي الْقَضَاءِ.\n• مَنْ مَاتَ وَعَلَيْهِ صَوْمٌ لِعُذْرٍ لَمْ يَتَمَكَّنْ مِنْ قَضَائِهِ فَلَا إِثْمَ عَلَيْهِ.",
    "explanationEs": "Recuperar días pendientes\n• Se pueden recuperar hasta el siguiente Shaabán, aunque es mejor hacerlo pronto.\n• No hace falta que sean días seguidos.\n• Quien muere con días pendientes por una excusa que le impidió recuperarlos, no tiene falta.",
    "explanationFr": "Rattraper les jours en retard\n• On peut les rattraper jusqu’au Chaabane suivant, mais il est préférable de le faire tôt.\n• Il n’est pas nécessaire que ce soient des jours consécutifs.\n• Celui qui meurt avec des jours en retard à cause d’une excuse qui l’a empêché de les rattraper n’est pas fautif.",
    "explanationEn": "Making up missed days\n• They may be made up until the following Shaʿban, although it is better to do so early.\n• They do not have to be consecutive days.\n• Whoever dies with days still owed because of an excuse that prevented him from making them up is not at fault."
   }
  ]
 },
 {
  "id": "ram_tracker",
  "titleAr": "مُتَابَعَةُ رَمَضَانَ",
  "titleEs": "Seguimiento de Ramadán",
  "titleFr": "Suivi du Ramadan",
  "titleEn": "Ramadan tracker",
  "descAr": "صِيَامُكَ وَقِيَامُكَ وَوِرْدُكَ وَصَدَقَتُكَ",
  "descEs": "Tu ayuno, tu oración, tu Corán y tu sadaqa, día a día",
  "descFr": "Ton jeûne, ta prière, ton Coran et ta sadaqa, jour après jour",
  "descEn": "Your fast, your prayer, your Quran and your charity, day by day",
  "duas": [],
  "items": [
   {
    "isInfo": true,
    "text": "مُتَابَعَةُ رَمَضَانَ",
    "explanationAr": "• عَلِّمْ كُلَّ يَوْمٍ مَا أَنْجَزْتَهُ: الصِّيَامَ وَالْقِيَامَ وَوِرْدَ الْقُرْآنِ وَالصَّدَقَةَ وَالْأَذْكَارَ.\n• الْبَيَانَاتُ تُحْفَظُ فِي جِهَازِكَ فَقَطْ.\n• التَّقْوِيمُ الْمَعْرُوضُ هُوَ التَّقْوِيمُ الْهِجْرِيُّ (أُمُّ الْقُرَى)، وَقَدْ يَخْتَلِفُ عَنْ إِعْلَانِ بَلَدِكَ بِيَوْمٍ.",
    "explanationEs": "Seguimiento de Ramadán\n• Marca cada día lo que lograste: ayuno, oración nocturna, Corán, sadaqa y adhkar.\n• Los datos se guardan solo en tu dispositivo.\n• La fecha mostrada usa el calendario hijri (Umm al-Qura) y puede diferir un día del anuncio oficial de tu país.",
    "explanationFr": "Suivi du Ramadan\n• Note chaque jour ce que tu as accompli : jeûne, prière nocturne, Coran, sadaqa et adhkar.\n• Les données sont enregistrées uniquement sur ton appareil.\n• La date affichée utilise le calendrier hégirien (Umm al-Qura) et peut différer d’un jour de l’annonce officielle de ton pays.",
    "explanationEn": "Ramadan tracker\n• Mark each day what you achieved: fasting, night prayer, Quran, charity and adhkar.\n• The data is saved only on your device.\n• The date shown uses the Hijri calendar (Umm al-Qura) and may differ by a day from the official announcement in your country."
   }
  ]
 }
];
const RAM_LABELS = {"1": "ay", "2": "ay", "3": "hd", "4": "hd", "5": "hd", "6": "hd", "7": "hd", "8": "hd", "9": "ay", "10": "ay", "11": "hd", "12": "hd", "13": "hd", "14": "hd", "15": "hd", "16": "hd", "17": "hd", "18": "hd", "19": "hd", "20": "hd", "21": "hd", "22": "hd", "23": "ay", "24": "ay", "25": "hd", "26": "hd", "27": "hd", "28": "hd", "29": "hd", "30": "ay", "31": "ay", "32": "hd", "33": "ay", "34": "hd", "35": "hd", "36": "hd", "37": "hd", "38": "ay", "39": "ay", "40": "ay", "41": "ay", "42": "ay"};

(function (global) {
  const groups = ramadanData;
  function adminOk() { return typeof isRamadanVisible === 'function' && isRamadanVisible(); }
  function isEs() { return typeof currentLang !== 'undefined' && currentLang === 'es'; }
  function U(es, fr, en) { var l = typeof appLang !== 'undefined' ? appLang : 'es'; return l === 'fr' ? fr : (l === 'en' ? en : es); }
  function mk(tag, text, css) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (css) e.style.cssText = css; return e; }
  const sectionModule = {
    id: 'ramadan',
    getGroups: function () { return groups; },
    findGroup: function (groupId) { return groups.find(function (g) { return g.id === groupId; }) || null; },
    getTitle: function () { return isEs() ? U('Ramadán', 'Ramadan', 'Ramadan') : 'رَمَضَانُ'; },
    isDevotional: true,
    isQuranItem: function (item) { return !!(item && item.isAyah); },
    getCountUnit: function (es) { return es ? U('elementos', 'éléments', 'items') : 'عناصر'; },
    getItemLabel: function (es, n) {
      var k = RAM_LABELS[n];
      var ar = { ay: 'آية', hd: 'حديث' }, esl = { ay: U('Aya', 'Verset', 'Verse'), hd: U('Hadiz', 'Hadith', 'Hadith') };
      return es ? (esl[k] || U('Elemento', 'Élément', 'Item')) : (ar[k] || 'عنصر');
    },
    open: function (skipPushState) { if (!adminOk()) return; if (typeof global.showSection === 'function') global.showSection('ramadan', !!skipPushState); }
  };
  global.ZadSectionModules = global.ZadSectionModules || {};
  global.ZadSectionModules['ramadan'] = sectionModule;
  global.openRamadanSection = function (s) { sectionModule.open(!!s); };

  /* ───────── Calendario hijri (Umm al-Qura) ───────── */
  function hijri(d) {
    try {
      var p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d), o = {};
      p.forEach(function (x) { o[x.type] = parseInt(x.value, 10); });
      return o.day ? o : null;
    } catch (e) { return null; }
  }
  function ramadanInfo() {
    var now = new Date(), h = hijri(now);
    if (!h) return null;
    if (h.month === 9) return { inside: true, day: h.day, year: h.year };
    for (var i = 1; i < 400; i++) {
      var d = new Date(now.getTime() + i * 86400000), x = hijri(d);
      if (x && x.month === 9 && x.day === 1) return { inside: false, left: i, year: x.year };
    }
    return null;
  }

  /* ───────── Seguimiento ───────── */
  var KEY = 'zad_ramadan_v1';
  var COLS = [
    { k: 's', ar: 'صِيَام', es: 'Ayuno', fr: 'Jeûne', en: 'Fast' }, { k: 't', ar: 'قِيَام', es: 'Tarawih', fr: 'Tarawih', en: 'Tarawih' }, { k: 'q', ar: 'وِرْد', es: 'Corán', fr: 'Coran', en: 'Quran' }, { k: 'd', ar: 'صَدَقَة', es: 'Sadaqa', fr: 'Sadaqa', en: 'Charity' }, { k: 'a', ar: 'أَذْكَار', es: 'Adhkar', fr: 'Adhkar', en: 'Adhkar' }
  ];
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  function renderTracker(box) {
    var old = box.querySelector('.ram-track'); if (old) old.remove();
    var es = isEs(), info = ramadanInfo(), yr = info ? info.year : 'x', data = load(), cur = data[yr] || (data[yr] = {});
    var wrap = mk('div', null, 'margin-top:.8rem;display:flex;flex-direction:column;gap:.7rem'); wrap.className = 'ram-track';
    var head = mk('div', null, 'padding:1rem;border-radius:1rem;border:1px solid rgba(251,191,36,.45);background:rgba(251,191,36,.08);text-align:center;font-weight:800;line-height:1.7');
    if (info && info.inside) head.textContent = es ? U('Hoy es el día ' + info.day + ' de Ramadán de ' + info.year + ' H', 'Nous sommes au jour ' + info.day + ' du Ramadan ' + info.year + ' H', 'Today is day ' + info.day + ' of Ramadan ' + info.year + ' AH') : ('الْيَوْمُ ' + info.day + ' مِنْ رَمَضَانَ ' + info.year + ' هـ');
    else if (info) head.textContent = es ? U('Faltan unos ' + info.left + ' días para Ramadán ' + info.year + ' H (según el calendario Umm al-Qura; depende de la luna)', 'Il reste environ ' + info.left + ' jours avant le Ramadan ' + info.year + ' H (selon le calendrier Umm al-Qura ; cela dépend de la lune)', 'About ' + info.left + ' days until Ramadan ' + info.year + ' AH (according to the Umm al-Qura calendar; it depends on the moon)') : ('بَقِيَ نَحْوُ ' + info.left + ' يَوْمًا عَلَى رَمَضَانَ ' + info.year + ' هـ (بِحَسَبِ التَّقْوِيمِ، وَالْعِبْرَةُ بِالرُّؤْيَةِ)');
    else head.textContent = es ? U('Seguimiento de Ramadán', 'Suivi du Ramadan', 'Ramadan tracker') : 'مُتَابَعَةُ رَمَضَانَ';
    wrap.appendChild(head);

    var tot = {}; COLS.forEach(function (c) { tot[c.k] = 0; });
    Object.keys(cur).forEach(function (d) { COLS.forEach(function (c) { if (cur[d][c.k]) tot[c.k]++; }); });
    var sum = mk('div', null, 'display:grid;grid-template-columns:repeat(5,1fr);gap:.4rem');
    COLS.forEach(function (c) {
      var b = mk('div', null, 'padding:.5rem .2rem;border-radius:.8rem;background:rgba(5,150,105,.12);border:1px solid rgba(52,211,153,.3);text-align:center;font-size:.72rem;font-weight:700');
      b.appendChild(mk('div', tot[c.k] + '/30', 'font-size:1.05rem;font-weight:800'));
      b.appendChild(mk('div', es ? U(c.es, c.fr, c.en) : c.ar));
      sum.appendChild(b);
    });
    wrap.appendChild(sum);

    var grid = mk('div', null, 'display:flex;flex-direction:column;gap:.35rem');
    var hd = mk('div', null, 'display:grid;grid-template-columns:2.4rem repeat(5,1fr);gap:.3rem;font-size:.7rem;font-weight:800;text-align:center;opacity:.8');
    hd.appendChild(mk('div', es ? U('Día', 'Jour', 'Day') : 'يَوْم')); COLS.forEach(function (c) { hd.appendChild(mk('div', es ? U(c.es, c.fr, c.en) : c.ar)); });
    grid.appendChild(hd);
    for (var day = 1; day <= 30; day++) (function (day) {
      var isToday = info && info.inside && info.day === day;
      var row = mk('div', null, 'display:grid;grid-template-columns:2.4rem repeat(5,1fr);gap:.3rem;align-items:center;padding:.2rem;border-radius:.7rem;' + (isToday ? 'background:rgba(251,191,36,.18);box-shadow:0 0 0 2px #fbbf24 inset' : ''));
      row.appendChild(mk('div', String(day), 'text-align:center;font-weight:800'));
      COLS.forEach(function (c) {
        var on = !!(cur[day] && cur[day][c.k]);
        var b = mk('button', on ? '✓' : '', 'height:2rem;border-radius:.6rem;border:1px solid rgba(52,211,153,.4);font-weight:800;cursor:pointer;font-family:inherit;color:#fff;background:' + (on ? 'linear-gradient(135deg,#059669,#115e59)' : 'transparent'));
        b.type = 'button'; b.setAttribute('aria-label', (es ? U(c.es, c.fr, c.en) : c.ar) + ' ' + day);
        b.onclick = function () {
          var all = load(), y = all[yr] || (all[yr] = {}), r = y[day] || (y[day] = {});
          if (r[c.k]) delete r[c.k]; else r[c.k] = 1;
          if (!Object.keys(r).length) delete y[day];
          save(all); renderTracker(box);
        };
        row.appendChild(b);
      });
      grid.appendChild(row);
    })(day);
    wrap.appendChild(grid);

    var rs = mk('button', es ? U('Reiniciar este seguimiento', 'Réinitialiser ce suivi', 'Reset this tracker') : 'مَسْحُ الْمُتَابَعَةِ', 'margin-top:.4rem;padding:.7rem;border-radius:.9rem;border:1px solid rgba(248,113,113,.5);background:transparent;color:#f87171;font-weight:700;cursor:pointer;font-family:inherit');
    rs.type = 'button';
    rs.onclick = function () {
      if (!confirm(es ? U('¿Borrar todo el seguimiento de este Ramadán?', 'Effacer tout le suivi de ce Ramadan ?', 'Delete all tracking for this Ramadan?') : 'هَلْ تَمْسَحُ مُتَابَعَةَ هَذَا الشَّهْرِ؟')) return;
      var all = load(); delete all[yr]; save(all); renderTracker(box);
    };
    wrap.appendChild(rs);
    box.appendChild(wrap);
  }

  var orig = global.renderGroupItems;
  if (typeof orig === 'function') {
    global.renderGroupItems = function () {
      var r = orig.apply(this, arguments);
      try {
        var cg = (typeof currentGroup !== 'undefined') ? currentGroup : null;
        var box = document.getElementById('itemsContainer');
        if (!box || !cg || typeof currentSection === 'undefined' || currentSection !== 'ramadan') return r;
        Array.prototype.forEach.call(box.querySelectorAll('[id^="zikr-card-"]'), function (c) {
          var h = c.firstElementChild;
          if (h && h.classList.contains('justify-between')) { h.style.flexDirection = 'column'; h.style.alignItems = 'center'; h.style.justifyContent = 'center'; h.style.gap = '.45rem'; h.style.textAlign = 'center'; }
          if (c.querySelector('.ram-sharh')) return;
          var ix = parseInt(c.id.replace('zikr-card-', ''), 10), it = cg.items[ix];
          if (!it || !it.sharhAr) return;
          var esx = isEs(), d = document.createElement('details');
          d.className = 'ram-sharh'; d.setAttribute('data-no-share', '');
          d.style.cssText = 'border:1px solid rgba(5,150,105,.35);border-radius:1rem;background:rgba(5,150,105,.07);padding:.2rem .9rem';
          d.appendChild(mk('summary', esx ? it.sharhLabEs : it.sharhLabAr, 'cursor:pointer;font-weight:800;padding:.65rem 0;text-align:center;list-style:none'));
          var p = mk('div', esx ? it.sharhEs : it.sharhAr, 'line-height:1.9;padding:.2rem 0 .8rem;text-align:' + (esx ? 'left' : 'center') + ';font-size:' + (esx ? '.95rem' : '1.08rem'));
          p.setAttribute('dir', esx ? 'ltr' : 'rtl'); d.appendChild(p);
          var anchor = c.querySelector('[data-no-share]');
          if (anchor) c.insertBefore(d, anchor); else c.appendChild(d);
        });
        if (cg.id === 'ram_tracker') renderTracker(box);
        var old = box.querySelector('.ram-next'); if (old) old.remove();
        var i = groups.indexOf(cg), nx = groups[i + 1];
        if (nx) {
          var nb = mk('button', (isEs() ? U('Siguiente: ', 'Suivant : ', 'Next: ') : 'التَّالِي: ') + (isEs() ? nx.titleEs : nx.titleAr), 'width:100%;margin-top:.8rem;padding:.95rem;border-radius:1rem;border:0;background:linear-gradient(135deg,#0284c7,#0c4a6e);color:#fff;font-weight:800;cursor:pointer;font-family:inherit');
          nb.type = 'button'; nb.className = 'ram-next';
          nb.onclick = function () { global.openGroup(nx.id, false, 'ramadan'); window.scrollTo({ top: 0, behavior: 'instant' }); };
          box.appendChild(nb);
        }
      } catch (e) {}
      return r;
    };
  }
})(window);
