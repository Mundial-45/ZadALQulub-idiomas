// Textos de interfaz fr/en que quedaban en español (nombres numerados, etapas del viaje, estados de ánimo, evidencias, etc.).
(function () {
  var A0 = window.ZAD_I18N_ADD, P = window.ZAD_I18N_PAT; if (!A0 || !P) return;
  var H = window.ZAD_I18N_HAS || function () { return false; };
  function A(a, f, e) { if (!H(a)) A0(a, f, e); }
  // Patrones con número o texto variable
  P(/^Azkar · (\d+) elementos$/, 'Adhkar · $1 éléments', 'Adhkar · $1 items');
  P(/^Súplicas · (\d+) elementos$/, 'Invocations · $1 éléments', 'Supplications · $1 items');
  P(/^Munajat · (\d+) elementos$/, 'Munajat · $1 éléments', 'Munajat · $1 items');
  P(/^Ruqya · (\d+) elementos$/, 'Roqya · $1 éléments', 'Ruqyah · $1 items');
  P(/^Nombres de Allah · (\d+) elementos$/, 'Noms d’Allah · $1 éléments', 'Names of Allah · $1 items');
  P(/^Glosario · (\d+) elementos$/, 'Glossaire · $1 éléments', 'Glossary · $1 items');
  P(/^Viaje del corazón · (\d+) elementos$/, 'Voyage du cœur · $1 éléments', 'Journey of the heart · $1 items');
  P(/^Nombre n\.º (\d+)$/, 'Nom n° $1', 'Name no. $1');
  P(/^Término n\.º (\d+)$/, 'Terme n° $1', 'Term no. $1');
  P(/^(\d+) elementos$/, '$1 éléments', '$1 items');
  P(/^(\d+) términos$/, '$1 termes', '$1 terms');
  P(/^Siguiente etapa: (.+)$/, 'Étape suivante : $1', 'Next stage: $1');
  P(/^Prácticas hechas: (.+)$/, 'Pratiques réalisées : $1', 'Practices done: $1');
  P(/^Práctica de esta etapa: pendiente$/, 'Pratique de cette étape : en attente', 'Practice for this stage: pending');
  P(/^Práctica de esta etapa: terminada ✓$/, 'Pratique de cette étape : terminée ✓', 'Practice for this stage: completed ✓');
  P(/^Práctica: pendiente$/, 'Pratique : en attente', 'Practice: pending');
  P(/^Práctica: hecha ✓$/, 'Pratique : faite ✓', 'Practice: done ✓');
  P(/^Contar en el rosario ›$/, 'Compter au chapelet ›', 'Count on the tasbih ›');
  P(/^Contar en el rosario \((\d+)\) ›$/, 'Compter au chapelet ($1) ›', 'Count on the tasbih ($1) ›');
  P(/^✏️ Editar$/, '✏️ Modifier', '✏️ Edit');
  P(/^Sin resultados para «(.*)»$/, 'Aucun résultat pour « $1 »', 'No results for “$1”');
  P(/^Mostrar más \((\d+)\)$/, 'Afficher plus ($1)', 'Show more ($1)');
  A('Evidencia en el Corán', 'Preuve dans le Coran', 'Evidence from the Quran');
  A('Evidencia en la Sunna', 'Preuve dans la Sunna', 'Evidence from the Sunnah');
  A('Tu avance en el viaje', 'Ta progression dans le voyage', 'Your progress on the journey');
  A('Práctica', 'Pratique', 'Practice');
  A('Reflexión', 'Réflexion', 'Reflection');
  A('pendiente', 'en attente', 'pending');
  A('terminada ✓', 'terminée ✓', 'completed ✓');
  A('Marcar esta etapa como completada', 'Marquer cette étape comme terminée', 'Mark this stage as completed');
  A('✓ Etapa completada', '✓ Étape terminée', '✓ Stage completed');
  A('Súplicas relacionadas', 'Invocations associées', 'Related supplications');
  A('Súplicas relacionadas (con sus fuentes y audios):', 'Invocations associées (avec leurs sources et audios) :', 'Related supplications (with sources and audio):');
  A('Elige cómo te sientes y verás las súplicas relacionadas', 'Choisis comment tu te sens et tu verras les invocations associées', 'Choose how you feel and you will see the related supplications');
  A('Reiniciar', 'Réinitialiser', 'Reset');
  A('Editar', 'Modifier', 'Edit');
  A('Ejercicio guiado', 'Exercice guidé', 'Guided exercise');
  A('Opcional. Tus respuestas se guardan solo en este dispositivo.', 'Facultatif. Tes réponses sont enregistrées uniquement sur cet appareil.', 'Optional. Your answers are saved only on this device.');
  A('Guardar', 'Enregistrer', 'Save'); A('Cancelar', 'Annuler', 'Cancel'); A('Borrar respuesta', 'Supprimer la réponse', 'Delete answer');
  A('¿Borrar tus respuestas de esta práctica?', 'Supprimer tes réponses de cette pratique ?', 'Delete your answers for this practice?'); A('Sí, borrar', 'Oui, supprimer', 'Yes, delete');
  A('Marcar práctica como hecha', 'Marquer la pratique comme faite', 'Mark practice as done'); A('✓ Hecha · Desmarcar', '✓ Faite · Décocher', '✓ Done · Unmark');
  A('Guardado ✓', 'Enregistré ✓', 'Saved ✓'); A('Borrador sin guardar', 'Brouillon non enregistré', 'Unsaved draft'); A('Sin respuesta', 'Sans réponse', 'No answer');
  A('Escribe primero y luego elige', 'Écris d’abord, puis choisis', 'Write first, then choose'); A('No hay nada que guardar', 'Rien à enregistrer', 'Nothing to save'); A('Respuestas borradas', 'Réponses supprimées', 'Answers deleted');
  A('Estoy preocupado', 'Je suis inquiet', 'I am worried'); A('Tengo miedo', 'J’ai peur', 'I am afraid'); A('Estoy enfermo', 'Je suis malade', 'I am ill');
  A('Necesito paciencia', 'J’ai besoin de patience', 'I need patience'); A('Busco sustento', 'Je cherche ma subsistance', 'I am seeking provision');
  A('Quiero arrepentirme', 'Je veux me repentir', 'I want to repent'); A('Necesito protección', 'J’ai besoin de protection', 'I need protection');
  A('Estoy triste o de luto', 'Je suis triste ou en deuil', 'I am sad or grieving'); A('Estoy enfadado', 'Je suis en colère', 'I am angry');
  A('Voy de viaje', 'Je pars en voyage', 'I am travelling'); A('Deudas y apuros económicos', 'Dettes et difficultés financières', 'Debts and financial hardship');
  A('Estudio y conocimiento', 'Étude et savoir', 'Study and knowledge'); A('Sufro una injusticia', 'Je subis une injustice', 'I am suffering an injustice');
  A('Sección añadida a favoritos', 'Section ajoutée aux favoris', 'Section added to favourites'); A('Sección quitada de favoritos', 'Section retirée des favoris', 'Section removed from favourites');
  A('Quitar sección de favoritos', 'Retirer la section des favoris', 'Remove section from favourites'); A('Guardar esta sección en favoritos', 'Enregistrer cette section dans les favoris', 'Save this section to favourites');
  A('Preparando la búsqueda…', 'Préparation de la recherche…', 'Preparing the search…'); A('Buscar súplica, dhikr, aleya o tema…', 'Chercher une invocation, un dhikr, un verset ou un thème…', 'Search a supplication, dhikr, verse or topic…');
  A('Todo', 'Tout', 'All'); A('Viaje del corazón', 'Voyage du cœur', 'Journey of the heart'); A('Súplica', 'Invocation', 'Supplication');
  A('Instalar Zad Al-Qulub', 'Installer Zad Al-Qulub', 'Install Zad Al-Qulub');
  A('n.º', 'n°', 'no.');
  A('Súplicas', 'Invocations', 'Supplications'); A('Nombres de Allah', 'Noms d’Allah', 'Names of Allah'); A('Glosario', 'Glossaire', 'Glossary');
  A('Munayat', 'Munajat', 'Munajat'); A('Adhkar', 'Adhkar', 'Adhkar'); A('Ruqya', 'Roqya', 'Ruqyah');
  A('Sura Al-Baqara', 'Sourate Al-Baqara', 'Surah Al-Baqarah');
  // Puente: textos de contenido (diccionarios de azkar/glosario/etc.) también para el traductor del DOM (etiquetas de enlaces «Ver en…»).
  var T = (window.ZAD_AZKAR_I18N && window.ZAD_AZKAR_I18N.T) || {};
  for (var k in T) { if (T[k] && T[k].fr && T[k].en && k.length < 160 && k.indexOf('\n') < 0) A(k, T[k].fr, T[k].en); }
})();
