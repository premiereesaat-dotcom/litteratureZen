/* Module 10 — La contraction de texte (écrit, sur 10 points). */
window.MODULES = window.MODULES || {};
window.MODULES['contraction'] = {
  intro: 'La contraction, c\'est réduire un texte d\'environ 750 mots au quart de sa longueur, sans le trahir. C\'est l\'exercice le plus « technique » du bac : avec une méthode, on peut y avoir une très bonne note. Elle compte pour 10 points, l\'essai pour les 10 autres.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'regles', type: 'lecon', titre: 'Les règles du jeu',
      consigne: 'Six règles à connaître par cœur.',
      blocs: [
        { titre: '1. La longueur', texte: 'Le quart du texte, avec une marge de 10 % en plus ou en moins. Le sujet indique le nombre de mots du texte.', exemple: 'Texte de 760 mots → 190 mots visés, entre 171 et 209 mots.' },
        { titre: '2. Le nombre de mots', texte: 'Tu indiques à la fin de ta contraction le nombre de mots utilisés. Mieux : note-le aussi tous les 50 mots dans la marge, pour que le correcteur s\'y retrouve.' },
        { titre: '3. L\'énonciation', texte: 'Tu écris à la place de l\'auteur : s\'il dit « je », tu dis « je ». Pas de « l\'auteur pense que… ».' },
        { titre: '4. L\'ordre', texte: 'Tu respectes l\'ordre des idées du texte.' },
        { titre: '5. La reformulation', texte: 'Tu reformules avec tes mots. Pas de citation, pas de phrases recopiées (sauf les mots-clés impossibles à remplacer).' },
        { titre: '6. La neutralité', texte: 'Tu n\'ajoutes ni commentaire ni avis personnel. Ton avis, ce sera pour l\'essai.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'vrai-faux', type: 'qcm', titre: 'Vrai ou faux : les règles',
      consigne: 'Six questions.',
      questions: [
        { q: 'Je peux écrire « Selon l\'auteur… » au début de ma contraction.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Tu parles à la place de l\'auteur, avec son « je » ou son « nous ».' },
        { q: 'Je peux changer l\'ordre des idées pour être plus clair.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Il faut respecter l\'ordre du texte.' },
        { q: 'Je dois indiquer le nombre de mots à la fin.', choix: ['Vrai', 'Faux'], ok: 0, pourquoi: 'C\'est obligatoire.' },
        { q: 'Je peux donner mon avis à la fin de la contraction.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Aucun commentaire personnel : garde-le pour l\'essai.' },
        { q: 'Un texte de 800 mots donne une contraction entre 180 et 220 mots.', choix: ['Vrai', 'Faux'], ok: 0, pourquoi: '800 ÷ 4 = 200, plus ou moins 10 % (20 mots) : entre 180 et 220.' },
        { q: 'Je peux recopier les phrases les plus importantes.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'On reformule. Seuls quelques mots-clés irremplaçables peuvent être gardés.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'methode', type: 'lecon', titre: 'La méthode en cinq étapes',
      consigne: 'Compte environ 1 h 10 pour la contraction, recopie comprise.',
      blocs: [
        { titre: '1. Lire et comprendre', texte: 'Lis le texte deux fois. Formule en une phrase le thème (de quoi ça parle) et la thèse (ce que l\'auteur pense).' },
        { titre: '2. Repérer la structure', texte: 'Surligne les connecteurs logiques (mais, pourtant, donc, en effet…) et délimite les grandes étapes du raisonnement. Donne un titre à chaque étape dans la marge.' },
        { titre: '3. Trier', texte: 'Garde les idées et les arguments. Supprime les répétitions, les exemples secondaires, les détails. Si un exemple est essentiel, résume-le en quelques mots.' },
        { titre: '4. Reformuler', texte: 'Pour chaque étape, écris une ou deux phrases avec tes mots. Utilise des mots qui regroupent (« les objets du quotidien » au lieu de la liste chaise, tasse, poignée…). Garde les connecteurs : ils montrent la logique.' },
        { titre: '5. Compter et ajuster', texte: 'Compte, puis enlève ou ajoute des mots pour entrer dans la fourchette. Recopie en notant le compte tous les 50 mots.' }
      ] },
    /* 4 ------------------------------------------------------------------ */
    { id: 'structure', type: 'surligneur', titre: 'Repère la structure',
      consigne: 'Surligne les connecteurs qui montrent les étapes du raisonnement.',
      manches: [
        { cherche: 'Surligne les trois connecteurs logiques qui font tourner le raisonnement.', source: 'Texte d\'entraînement écrit pour Encre',
          texte: 'Nous vivons entourés d\'objets que nous ne regardons plus. Tout cela nous semble aller de soi. [[Pourtant,]] chacun de ces objets a été pensé, dessiné, corrigé par quelqu\'un. Faut-il [[pour autant]] s\'émerveiller devant une cuillère ? Certains jugeront l\'idée ridicule. Je crois [[au contraire]] que prêter attention aux objets ordinaires change notre rapport au monde.',
          bravo: '« Pourtant » oppose l\'habitude au travail caché ; « pour autant » introduit une objection ; « au contraire » donne la thèse de l\'auteur. Trois étapes, trois phrases de contraction.' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'reformuler', type: 'qcm', titre: 'Choisis la meilleure reformulation',
      consigne: 'Pour chaque phrase, choisis la version la plus courte qui garde l\'idée.',
      questions: [
        { q: '« La chaise sur laquelle nous sommes assis, la tasse que nous tenons chaque matin, la poignée de la porte : tout cela nous semble aller de soi. »', choix: ['Nous trouvons normaux les objets du quotidien.', 'La chaise, la tasse et la poignée semblent aller de soi.', 'L\'auteur dit que les objets sont normaux.'], ok: 0, pourquoi: 'Un mot qui regroupe (« objets du quotidien ») remplace la liste. La 3e réponse brise l\'énonciation.' },
        { q: '« Celui qui comprend comment une chose est faite cesse de la consommer sans y penser : il apprend à la respecter, à la réparer, à la garder plus longtemps. »', choix: ['Comprendre un objet apprend à le respecter et le faire durer.', 'Celui qui comprend une chose cesse de la consommer sans y penser.', 'Il faut tout réparer.'], ok: 0, pourquoi: 'L\'idée entière, en peu de mots et avec un vocabulaire nouveau.' },
        { q: '« Il ne fait aucun doute, à mes yeux, qu\'il est absolument nécessaire de protéger la planète. »', choix: ['Je crois qu\'il faut protéger la planète.', 'Il ne fait aucun doute qu\'il est nécessaire de protéger la planète.', 'La planète, c\'est important selon moi, sans aucun doute.'], ok: 0, pourquoi: 'On garde le « je » et l\'idée, on supprime les insistances.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'compter', type: 'lecon', titre: 'Compter ses mots sans stress',
      consigne: 'La règle habituelle, utilisée par la plupart des professeurs. Vérifie avec le tien s\'il a une consigne particulière.',
      blocs: [
        { titre: 'Un mot, c\'est…', texte: 'Tout ce qui est séparé par un espace ou une apostrophe.', liste: ['« l\'école » = 2 mots', '« c\'est » = 2 mots', '« aujourd\'hui » = 1 mot', 'Un nombre, une date, un sigle = 1 mot'] },
        { titre: 'L\'astuce', texte: 'Écris ta contraction au brouillon en sautant une ligne et compte les mots par ligne. Sur la copie, mets un petit trait tous les 50 mots, avec le nombre dans la marge.' },
        { titre: 'L\'outil d\'Encre', texte: 'Dans l\'atelier suivant, un compteur te donne ton nombre de mots en direct, selon la règle habituelle.' }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : contracte ce texte',
      consigne: 'Ce texte fait 129 mots. Réduis-le au quart : entre 29 et 36 mots. Garde le « je » de l\'auteur.',
      texte: 'Nous vivons entourés d\'objets que nous ne regardons plus. La chaise sur laquelle nous sommes assis, la tasse que nous tenons chaque matin, la poignée de la porte : tout cela nous semble aller de soi. Pourtant, chacun de ces objets a été pensé, dessiné, essayé, corrigé par quelqu\'un. Derrière la simplicité apparente se cachent des heures de travail et des choix précis. Faut-il pour autant s\'émerveiller devant une cuillère ? Certains jugeront l\'idée ridicule. Je crois au contraire que prêter attention aux objets ordinaires change notre rapport au monde. Celui qui comprend comment une chose est faite cesse de la consommer sans y penser : il apprend à la respecter, à la réparer, à la garder plus longtemps. Regarder vraiment, c\'est déjà commencer à mieux vivre.',
      source: 'Texte d\'entraînement écrit pour Encre (129 mots)',
      aide: ['Étape 1 : nous ne voyons plus les objets.', 'Étape 2 : pourtant, ils ont été longuement conçus.', 'Étape 3 : objection, puis thèse : leur prêter attention change notre rapport au monde.', 'Étape 4 : comprendre un objet, c\'est le respecter et le faire durer.'],
      question: 'Ma contraction',
      lignes: 5,
      mots: [29, 36],
      modele: 'Nous ne regardons plus les objets ordinaires, pourtant longuement conçus. Contrairement à certains, je crois que leur prêter attention nous apprend à les respecter, à les réparer, à les garder : regarder, c\'est mieux vivre. (35 mots)',
      apres: 'Le « je » est gardé, l\'ordre aussi, les exemples (chaise, tasse, cuillère) ont disparu.' },
    /* 8 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : la contraction',
      consigne: 'Tout sur une page.',
      sections: [
        { titre: 'Les règles', lignes: [['Longueur', 'le quart, ± 10 %'], ['Compte', 'à indiquer à la fin'], ['Énonciation', 'celle de l\'auteur'], ['Ordre', 'celui du texte'], ['Interdit', 'citations, avis personnel']] },
        { titre: 'La méthode', lignes: [['1', 'lire, trouver thème et thèse'], ['2', 'repérer les étapes'], ['3', 'trier'], ['4', 'reformuler'], ['5', 'compter, ajuster']] },
        { titre: 'Compter', lignes: [['l\'école', '2 mots'], ['aujourd\'hui', '1 mot'], ['1789', '1 mot'], ['Repère', 'tous les 50 mots']] },
        { titre: 'Calcul rapide', lignes: [['700 mots', '158 à 192'], ['750 mots', '169 à 206'], ['800 mots', '180 à 220']] }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Huit questions. 70 % pour valider.',
      questions: [
        { q: 'La contraction réduit le texte…', choix: ['de moitié', 'au quart', 'au dixième'], ok: 1, pourquoi: 'Au quart, avec 10 % de marge.' },
        { q: 'Texte de 720 mots : la contraction fait…', choix: ['entre 162 et 198 mots', 'environ 360 mots', 'exactement 180 mots'], ok: 0, pourquoi: '720 ÷ 4 = 180, ± 18 mots.' },
        { q: 'Si l\'auteur écrit « je », j\'écris…', choix: ['« l\'auteur »', '« je »', '« il »'], ok: 1, pourquoi: 'On garde l\'énonciation.' },
        { q: 'Je supprime en priorité…', choix: ['la thèse', 'les exemples secondaires et les répétitions', 'les connecteurs logiques'], ok: 1, pourquoi: 'Les connecteurs, eux, montrent la logique : garde-les.' },
        { q: '« L\'école » compte pour…', choix: ['1 mot', '2 mots'], ok: 1, pourquoi: 'L\'apostrophe sépare deux mots.' },
        { q: 'Mon avis personnel…', choix: ['va à la fin de la contraction', 'n\'a pas sa place dans la contraction', 'remplace la conclusion'], ok: 1, pourquoi: 'Il ira dans l\'essai.' },
        { q: 'L\'ordre des idées…', choix: ['se respecte', 'peut changer librement'], ok: 0, pourquoi: 'On suit l\'ordre du texte.' },
        { q: 'La contraction compte pour…', choix: ['10 points sur 20', '5 points sur 20', '20 points'], ok: 0, pourquoi: 'Contraction 10, essai 10.' }
      ] }
  ]
};
