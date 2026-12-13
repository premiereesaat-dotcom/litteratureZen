/* Module 8 — Présenter son œuvre et réussir l'entretien (partie 2 de l'oral). */
window.MODULES = window.MODULES || {};
window.MODULES['entretien'] = {
  intro: 'La partie 2 de l\'oral dure 8 minutes et vaut 8 points. Tu présentes une œuvre que tu as choisie, puis tu en parles avec l\'examinateur. Ce n\'est pas un interrogatoire : c\'est une conversation sur un livre que tu connais. Ici, on prépare tout ça à l\'avance.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'principe', type: 'lecon', titre: 'Comment se passe la partie 2',
      consigne: 'Lis tranquillement : cette partie se prépare pendant l\'année, pas la veille.',
      blocs: [
        { titre: 'Le principe', liste: [
          'Tu choisis une œuvre parmi celles étudiées en classe ou parmi les lectures cursives proposées par ton professeur. Elle figure sur ton récapitulatif.',
          'Tu la présentes brièvement et tu expliques les raisons de ton choix.',
          'L\'examinateur te pose ensuite des questions ouvertes pour te faire parler. Il ne revient pas sur la partie 1.'] },
        { titre: 'Ce qui est évalué', liste: ['Ta capacité à présenter clairement l\'œuvre.', 'Ta lecture personnelle : ce que tu en penses, et pourquoi.', 'Ta capacité à dialoguer, à développer, à justifier tes avis.', 'La qualité de ton expression orale.'] },
        { titre: 'Bon à savoir', texte: 'Tu peux apporter ton exemplaire de l\'œuvre. Les surlignages et quelques annotations sont tolérés. Vérifie les consignes exactes avec ton professeur.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'choisir', type: 'lecon', titre: 'Choisir son œuvre et préparer son carnet',
      consigne: 'Choisis une œuvre que tu as aimée, ou au moins qui t\'a fait réagir. On parle mieux de ce qui nous touche.',
      blocs: [
        { titre: 'Les questions pour choisir', liste: ['Laquelle des œuvres de l\'année m\'a le plus marqué, en bien ou en mal ?', 'Est-ce que je peux en parler 3 minutes sans notes ?', 'Est-ce que je me souviens d\'un passage précis ?'] },
        { titre: 'Mon carnet de l\'œuvre (une page)', liste: [
          'L\'identité : titre, auteur, date, genre, objet d\'étude, parcours.',
          'Le résumé en 5 phrases maximum.',
          'Les personnages ou les idées principales.',
          'Trois passages que j\'aime, avec la page et une citation courte.',
          'Deux ou trois thèmes.',
          'Mon avis, avec des raisons.',
          'Un lien avec autre chose : un film, une œuvre d\'art, une adaptation, un objet de design, l\'actualité.'] },
        { titre: 'L\'atout des élèves d\'arts appliqués', texte: 'Tu peux parler de la couverture que tu imaginerais, de la mise en scène que tu rêverais, d\'une affiche, d\'une illustration. Un regard de créateur sur l\'œuvre est une vraie lecture personnelle, très appréciée.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'ordre-pres', type: 'ordre', titre: 'Remets ta présentation dans l\'ordre',
      consigne: 'Une présentation de 2 à 3 minutes, en six étapes.',
      etapes: ['Je présente l\'œuvre : titre, auteur, date, genre', 'Je la résume en quelques phrases', 'J\'explique pourquoi je l\'ai choisie', 'Je présente un passage qui m\'a marqué', 'Je fais le lien avec le parcours étudié en classe', 'Je termine par ce que l\'œuvre m\'a apporté'],
      bravo: 'Avec ce fil, tu ne te perdras pas. Puis l\'entretien commence.' },
    /* 4 ------------------------------------------------------------------ */
    { id: 'questions', type: 'cartes', titre: 'Les questions que l\'examinateur peut poser',
      consigne: 'Retourne chaque carte : la question est au recto, une piste de réponse au verso. Entraîne-toi à répondre à voix haute.',
      items: [
        { recto: 'Pourquoi avez-vous choisi cette œuvre ?', svg: 'dialogue', verso: 'Donne deux raisons précises, pas seulement « elle m\'a plu ».', ex: '« Le personnage de Zilia m\'a touchée parce qu\'elle ose penser seule… »' },
        { recto: 'Quel passage vous a le plus marqué ?', svg: 'livre', verso: 'Situe-le, résume-le, dis ce qu\'il produit sur toi et pourquoi.', ex: '« La scène où Rosette entend les aveux… »' },
        { recto: 'Quel personnage préférez-vous ?', svg: 'masque', verso: 'Justifie avec ses actes et ses paroles. Tu peux aussi parler d\'un personnage que tu détestes.' },
        { recto: 'Qu\'est-ce qui vous a gêné ou surpris ?', svg: 'loupe', verso: 'Une réserve est permise si elle est argumentée. Montre que tu as réfléchi.', ex: '« La langue est difficile au début, mais… »' },
        { recto: 'Quel lien avec le parcours ?', svg: 'balance', verso: 'Reprends le titre du parcours et montre comment l\'œuvre l\'illustre.' },
        { recto: 'Cette œuvre est-elle encore actuelle ?', svg: 'calendrier', verso: 'Fais un pont avec aujourd\'hui : réseaux sociaux, place des femmes, écologie, liberté…' },
        { recto: 'Comment la mettriez-vous en scène ou l\'illustreriez-vous ?', svg: 'surligneur', verso: 'Ton terrain ! Couleurs, décor, typographie, matières : parle en créateur.' },
        { recto: 'Conseilleriez-vous ce livre ? À qui ?', svg: 'dialogue', verso: 'Imagine un lecteur précis et dis pourquoi il l\'aimerait.' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'attitudes', type: 'qcm', titre: 'La bonne attitude',
      consigne: 'Choisis la meilleure réaction.',
      questions: [
        { q: 'L\'examinateur pose une question que tu ne comprends pas.', choix: ['Je réponds n\'importe quoi', 'Je demande poliment de reformuler', 'Je reste silencieux'], ok: 1, pourquoi: 'C\'est tout à fait permis, et c\'est une preuve d\'écoute.' },
        { q: 'Tu n\'as pas aimé l\'œuvre que tu présentes.', choix: ['Je fais semblant d\'avoir adoré', 'Je le dis, en expliquant pourquoi et en montrant ce que j\'ai quand même compris', 'Je change de sujet'], ok: 1, pourquoi: 'Un avis argumenté vaut mieux qu\'un enthousiasme creux.' },
        { q: 'Tu réponds à une question…', choix: ['par oui ou non', 'en développant avec un exemple précis', 'en récitant ton résumé'], ok: 1, pourquoi: 'Développe : affirme, justifie, illustre.' },
        { q: 'Tu as un trou de mémoire sur un nom de personnage.', choix: ['Je panique', 'Je le dis simplement et je décris le personnage', 'Je l\'invente'], ok: 1, pourquoi: 'Ce qui compte, c\'est ta compréhension, pas une liste de noms.' },
        { q: 'Ta présentation dure…', choix: ['30 secondes', '2 à 3 minutes', '8 minutes'], ok: 1, pourquoi: 'Elle doit laisser du temps pour l\'entretien.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : écris ta présentation',
      consigne: 'Écris ta présentation de l\'œuvre que tu choisis. 180 à 350 mots, c\'est environ 1 min 30 à 3 minutes à l\'oral. Ensuite, entraîne-toi à la dire sans la lire.',
      aide: ['Titre, auteur, date, genre.', 'Résumé en quelques phrases.', 'Pourquoi je l\'ai choisie : deux raisons.', 'Un passage marquant.', 'Le lien avec le parcours.', 'Ce que l\'œuvre m\'a apporté.'],
      question: 'Ma présentation',
      lignes: 12,
      mots: [180, 350],
      modele: 'J\'ai choisi de présenter Lettres d\'une Péruvienne, un roman épistolaire de Françoise de Graffigny publié en 1747, que nous avons étudié dans le parcours « Un nouvel univers s\'est offert à mes yeux ».\nZilia, une princesse inca, est enlevée par les Espagnols le jour de son mariage, puis emmenée en France par un officier, Déterville. Elle écrit à son fiancé Aza et raconte ce qu\'elle découvre.\nJ\'ai choisi cette œuvre pour deux raisons. D\'abord, le regard de Zilia m\'a fait voir autrement des choses que je trouvais normales, comme l\'importance donnée aux apparences. Ensuite, j\'admire sa liberté : à la fin, elle refuse de se marier et choisit de vivre selon ses propres règles.\nLe passage qui m\'a le plus marqué est celui où elle critique l\'éducation des filles, élevées pour plaire et non pour penser. Cela m\'a fait réfléchir à aujourd\'hui.\nCe roman illustre bien le parcours : tout est nouveau pour Zilia, et elle transforme cette découverte en réflexion. Il m\'a appris qu\'un regard étranger peut être une force.',
      apres: 'Exemple écrit pour l\'entraînement. Ta présentation doit être la tienne, avec tes vraies raisons.' },
    /* 7 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : la partie 2',
      consigne: 'À relire avant l\'oral.',
      sections: [
        { titre: 'Le cadre', lignes: [['Durée', '8 minutes'], ['Note', '8 points'], ['Œuvre', 'étudiée en classe ou lecture cursive']] },
        { titre: 'Ma présentation', lignes: [['1', 'identité de l\'œuvre'], ['2', 'résumé'], ['3', 'pourquoi je l\'ai choisie'], ['4', 'un passage marquant'], ['5', 'lien avec le parcours'], ['6', 'ce qu\'elle m\'a apporté']] },
        { titre: 'Pendant l\'entretien', lignes: [['Écouter', 'la question en entier'], ['Développer', 'affirmer, justifier, illustrer'], ['Oser', 'un avis personnel argumenté'], ['Demander', 'de reformuler si besoin']] },
        { titre: 'Mon atout', lignes: [['Regard de créateur', 'mise en scène, illustration, couverture, affiche']] }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Six questions. 70 % pour valider.',
      questions: [
        { q: 'La partie 2 vaut…', choix: ['2 points', '8 points', '12 points'], ok: 1, pourquoi: '8 points, en 8 minutes.' },
        { q: 'L\'œuvre présentée est choisie…', choix: ['par l\'examinateur', 'par toi, parmi les œuvres de l\'année et les lectures cursives', 'au hasard'], ok: 1, pourquoi: 'C\'est ton choix.' },
        { q: 'L\'examinateur peut revenir sur l\'explication de la partie 1.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'La partie 2 porte uniquement sur l\'œuvre choisie.' },
        { q: 'Une bonne réponse à l\'entretien…', choix: ['tient en un mot', 'affirme, justifie, illustre', 'est récitée par cœur'], ok: 1, pourquoi: 'Développe toujours.' },
        { q: 'Dire qu\'on n\'a pas aimé l\'œuvre…', choix: ['est interdit', 'est possible si c\'est argumenté', 'fait perdre tous les points'], ok: 1, pourquoi: 'C\'est une lecture personnelle.' },
        { q: 'La présentation dure environ…', choix: ['2 à 3 minutes', '10 minutes', '20 secondes'], ok: 0, pourquoi: 'Pour laisser place à l\'échange.' }
      ] }
  ]
};
