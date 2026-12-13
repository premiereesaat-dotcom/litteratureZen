/* Module 12 — Le jour J sans panique : planning, gestion du temps et du stress, listes à cocher. */
window.MODULES = window.MODULES || {};
window.MODULES['jour-j'] = {
  intro: 'Le stress, c\'est normal : c\'est même de l\'énergie. Ce module t\'aide à le transformer en préparation : un planning jusqu\'en juin, une gestion du temps le jour J, des techniques simples pour garder la tête froide, et des listes pour ne rien oublier.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'planning', type: 'lecon', titre: 'Mon planning jusqu\'en juin',
      consigne: 'Pas besoin de réviser des heures : 20 minutes par jour, régulièrement, valent mieux qu\'un week-end entier en juin.',
      blocs: [
        { titre: 'Décembre et janvier : les bases', liste: ['Les modules « Les outils du lecteur » et « La question de grammaire ».', 'Choisis tes œuvres dans « Mon parcours ».', 'Commence à lire l\'œuvre de littérature d\'idées en entier.'] },
        { titre: 'Février et mars : les œuvres', liste: ['Les modules d\'œuvres, au rythme des cours.', 'Après chaque explication faite en classe, refais-la seul en 10 minutes, à voix haute.', 'Choisis l\'œuvre de la partie 2 de l\'oral et remplis son carnet.'] },
        { titre: 'Avril : les méthodes de l\'écrit', liste: ['Décide : commentaire ou contraction et essai ? Entraîne-toi surtout sur ton choix, mais garde l\'autre en roue de secours.', 'Fais au moins un sujet complet en 4 heures, chronométré.'] },
        { titre: 'Mai : l\'entraînement', liste: ['Bac blanc, fiches mémo, sujets d\'entraînement.', 'Un texte du récapitulatif par jour, lu à voix haute et expliqué.', 'Fais-toi interroger par un proche sur ton œuvre choisie.'] },
        { titre: 'Juin : on allège', liste: ['Relis tes fiches, pas de nouvelles notions.', 'Dors, bouge, mange normalement.', 'La veille : prépare ton sac, puis repos.'] }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'temps-ecrit', type: 'lecon', titre: 'Gérer les 4 heures de l\'écrit',
      consigne: 'Deux emplois du temps indicatifs. Mets ta montre sur la table et note les heures limites sur ton brouillon dès le début.',
      blocs: [
        { titre: 'Les 10 premières minutes', texte: 'Lis les deux sujets en entier, calmement, avant de choisir. Choisis celui où tu as le plus d\'idées, pas celui qui « fait » le plus facile.' },
        { titre: 'Si tu choisis le commentaire', liste: ['8 h 00 – 8 h 30 : lire, relire, annoter.', '8 h 30 – 9 h 45 : brouillon (relevés, axes, plan, introduction).', '9 h 45 – 11 h 30 : rédaction.', '11 h 30 – 12 h 00 : conclusion et relecture.'] },
        { titre: 'Si tu choisis la contraction et l\'essai', liste: ['8 h 00 – 8 h 20 : lire et comprendre le texte.', '8 h 20 – 9 h 15 : contraction au brouillon, compter, ajuster.', '9 h 15 – 9 h 30 : recopier la contraction.', '9 h 30 – 10 h 00 : brouillon de l\'essai.', '10 h 00 – 11 h 40 : rédaction de l\'essai.', '11 h 40 – 12 h 00 : relecture des deux exercices.'] },
        { titre: 'Si tu prends du retard', texte: 'Ne sacrifie jamais la conclusion ni la relecture. Mieux vaut une partie un peu plus courte qu\'une copie sans fin.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'ordre-ecrit', type: 'ordre', titre: 'Remets la matinée de l\'écrit dans l\'ordre',
      consigne: 'Tu es dans la salle à 8 h. Que fais-tu, dans l\'ordre ?',
      etapes: ['Je lis les deux sujets en entier', 'Je choisis mon sujet', 'Je note mes heures limites sur le brouillon', 'Je fais mon brouillon', 'Je rédige au propre', 'Je relis en traquant les fautes'],
      bravo: 'Avec cette routine, plus de page blanche.' },
    /* 4 ------------------------------------------------------------------ */
    { id: 'stress', type: 'lecon', titre: 'Apprivoiser le stress',
      consigne: 'Des techniques simples, à tester dès maintenant pour qu\'elles soient automatiques le jour J.',
      blocs: [
        { titre: 'Respirer', texte: 'Inspire par le nez 4 secondes, souffle lentement par la bouche 6 secondes, six fois. Le bouton « Respirer », en haut de l\'appli, te guide. Ça marche aussi en salle d\'examen, discrètement.' },
        { titre: 'Se parler gentiment', texte: 'Remplace « je vais rater » par « je connais la méthode, je fais une étape après l\'autre ». Le cerveau croit ce qu\'on lui répète.' },
        { titre: 'Bouger et dormir', texte: 'Une marche de 20 minutes fait baisser le stress. Le sommeil fixe ce que tu as appris : la nuit avant l\'épreuve compte plus que deux heures de révision tardive.' },
        { titre: 'Le trou noir', texte: 'Si tout s\'efface : pose ton stylo, respire trois fois, relis la consigne lentement et écris n\'importe quelle idée au brouillon. Les idées reviennent en écrivant.' },
        { titre: 'Devant l\'examinateur', texte: 'Il n\'est pas là pour te piéger. Il évalue ce que tu sais, pas ce que tu ignores. Tu as le droit de prendre une seconde pour réfléchir, et de demander de reformuler une question.' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'idees-recues', type: 'qcm', titre: 'Vrai ou faux : les idées reçues',
      consigne: 'Six idées qui circulent entre élèves.',
      questions: [
        { q: 'Réviser toute la nuit avant l\'épreuve, c\'est efficace.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Le sommeil sert à mémoriser. Une nuit blanche fait perdre des moyens.' },
        { q: 'Avoir le trac est mauvais signe.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Le trac montre que l\'épreuve compte pour toi. Il donne de l\'énergie, si tu respires.' },
        { q: 'L\'examinateur de l\'oral cherche à te piéger.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Il pose des questions ouvertes pour te faire parler et valoriser ce que tu sais.' },
        { q: 'Il faut tout savoir par cœur.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Il faut surtout maîtriser les méthodes et bien connaître tes textes. Le par-cœur ne remplace pas la compréhension.' },
        { q: 'Relire sa copie, c\'est du temps perdu.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'La langue compte sur toute la copie : 15 minutes de relecture rapportent des points.' },
        { q: 'Lire un texte à voix haute chaque jour améliore la note de lecture.', choix: ['Vrai', 'Faux'], ok: 0, pourquoi: 'La fluidité, ça s\'entraîne comme un instrument.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'listes', type: 'fiche', titre: 'Les listes à cocher',
      consigne: 'Imprime-les ou prends-les en photo. Prépare ton sac la veille.',
      sections: [
        { titre: 'Pour l\'écrit', lignes: [['Convocation', 'et pièce d\'identité'], ['Stylos', 'bleu ou noir, plus des rechanges'], ['Surligneurs', 'pour le brouillon'], ['Montre', 'non connectée'], ['Eau, en-cas', 'pour tenir 4 heures'], ['Téléphone', 'éteint, rangé dans le sac']] },
        { titre: 'Pour l\'oral', lignes: [['Convocation', 'et pièce d\'identité'], ['Récapitulatif', 'selon les consignes de ton professeur'], ['Œuvre choisie', 'ton exemplaire, peu annoté'], ['Stylos', 'et quelques feuilles'], ['Eau', 'pour la voix']] },
        { titre: 'La veille', lignes: [['Fiches', 'une dernière lecture légère'], ['Trajet', 'vérifié, avec de la marge'], ['Sac', 'prêt'], ['Écran', 'éteint tôt'], ['Sommeil', 'priorité']] },
        { titre: 'Le matin', lignes: [['Petit-déjeuner', 'même si tu n\'as pas faim'], ['Arrivée', '30 minutes en avance'], ['Respiration', 'six cycles avant d\'entrer']] }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : mon contrat de révision',
      consigne: 'Écris ton propre engagement : quand, combien de temps, quoi. Un engagement écrit est beaucoup plus souvent tenu.',
      aide: ['Quels jours et à quelle heure je révise ?', 'Combien de temps (même 20 minutes) ?', 'Par quels modules je commence ?', 'Qui peut m\'interroger ?', 'Comment je me récompense ?'],
      question: 'Mon contrat',
      lignes: 8,
      modele: 'Je révise le français le lundi, le mercredi et le samedi, 25 minutes, juste après le goûter. Je commence par la grammaire et par mon œuvre de théâtre. Chaque soir, je lis un texte du récapitulatif à voix haute. Le dimanche, ma sœur m\'interroge sur mon œuvre choisie. Si je tiens ma semaine, je m\'offre une séance de cinéma.',
      apres: 'Exemple écrit pour l\'entraînement : ton contrat doit coller à ta vie, à tes horaires et à tes envies.' },
    /* 8 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Six questions. 70 % pour valider. Et ensuite : respire, tout est prêt.',
      questions: [
        { q: 'Pour réviser efficacement…', choix: ['20 minutes régulières valent mieux qu\'un marathon', 'tout faire la dernière semaine', 'ne réviser que l\'oral'], ok: 0, pourquoi: 'La régularité fixe les connaissances.' },
        { q: 'Les 10 premières minutes de l\'écrit servent à…', choix: ['écrire l\'introduction', 'lire les deux sujets et choisir', 'relire'], ok: 1, pourquoi: 'Un bon choix vaut de l\'or.' },
        { q: 'Si je prends du retard, je sacrifie…', choix: ['la conclusion et la relecture', 'un peu de longueur dans une partie', 'l\'introduction'], ok: 1, pourquoi: 'Ne jamais sacrifier la conclusion ni la relecture.' },
        { q: 'Pour la respiration anti-stress, je…', choix: ['respire vite et fort', 'inspire 4 secondes, souffle 6 secondes', 'retiens mon souffle'], ok: 1, pourquoi: 'L\'expiration longue calme le cœur.' },
        { q: 'En cas de trou noir…', choix: ['je quitte la salle', 'je respire, relis la consigne et écris une idée au brouillon', 'je regarde la copie du voisin'], ok: 1, pourquoi: 'Les idées reviennent en écrivant.' },
        { q: 'La veille de l\'épreuve…', choix: ['je révise jusqu\'à 2 h du matin', 'je relis légèrement mes fiches et je dors', 'j\'apprends un nouveau chapitre'], ok: 1, pourquoi: 'Le sommeil, priorité.' }
      ] }
  ]
};
