/* Module 9 — Le commentaire de texte (écrit). */
window.MODULES = window.MODULES || {};
window.MODULES['commentaire'] = {
  intro: 'Le commentaire, c\'est l\'explication linéaire… mais écrite et organisée en grandes idées. Si tu sais expliquer un texte à l\'oral, tu sais déjà presque tout. Ici, on apprend à construire la copie, étape par étape.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'principe', type: 'lecon', titre: 'Le commentaire en voie technologique',
      consigne: 'Bonne nouvelle : le sujet te guide.',
      blocs: [
        { titre: 'Le sujet', texte: 'Un texte littéraire (roman, théâtre ou poésie), jamais vu en classe, mais lié à un objet d\'étude de l\'année. Le sujet te donne des pistes pour orienter ta lecture : sers-t\'en pour construire ton plan.' },
        { titre: 'Ce qu\'on attend', liste: ['Une introduction.', 'Un développement en deux ou trois parties (les axes), chacune faite de paragraphes.', 'Une conclusion.', 'Une langue correcte : elle compte sur toute la copie.'] },
        { titre: 'Le temps (4 heures)', liste: ['30 min : lire, relire, annoter le texte.', '1 h 15 : le brouillon (relevés, axes, plan détaillé, introduction rédigée).', '1 h 45 : rédiger au propre.', '30 min : conclusion et relecture attentive.'] },
        { titre: 'Différence avec l\'explication linéaire', texte: 'À l\'oral, tu suis le texte dans l\'ordre. Dans le commentaire, tu regroupes tes remarques par grandes idées : chaque partie traverse tout le texte.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'brouillon', type: 'lecon', titre: 'Le brouillon, la clé de tout',
      consigne: 'Un bon brouillon, c\'est 80 % du travail. Voici les étapes.',
      blocs: [
        { titre: '1. Les questions de départ', liste: ['Qui parle ? À qui ?', 'De quoi parle le texte ? Que s\'y passe-t-il ?', 'Quel genre (roman, théâtre, poésie) et quel registre (comique, tragique, lyrique…) ?', 'Qu\'est-ce qui me frappe, m\'étonne, me touche ?'] },
        { titre: '2. Le tableau des relevés', texte: 'Trois colonnes : la citation, le procédé, l\'interprétation. Remplis-le en relisant le texte avec plusieurs couleurs (un thème par couleur, comme tu le ferais pour un carnet de tendances).' },
        { titre: '3. Regrouper en axes', texte: 'Range tes relevés en deux ou trois grandes idées. Chaque idée devient un axe, et donc une partie de ton commentaire. Les pistes du sujet t\'aident.' },
        { titre: '4. La problématique', texte: 'Une question qui relie tes axes : « Comment… ? », « En quoi… ? ».', exemple: 'En quoi ce poème fait-il de la pauvreté une liberté ?' },
        { titre: '5. Le plan détaillé', texte: 'Pour chaque axe, deux ou trois sous-parties, avec les citations prévues. Ne rédige au brouillon que l\'introduction.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'intro-ordre', type: 'ordre', titre: 'Remets l\'introduction dans l\'ordre',
      consigne: 'Une introduction en quatre temps, dans un seul paragraphe.',
      etapes: ['L\'amorce : une phrase sur le contexte (époque, mouvement, thème)', 'La présentation du texte : auteur, titre, date, de quoi il parle', 'La problématique', 'L\'annonce du plan'],
      bravo: 'Quatre étapes, un seul paragraphe. Pas de titres apparents dans la copie.' },
    /* 4 ------------------------------------------------------------------ */
    { id: 'problematique', type: 'qcm', titre: 'Problématique et axes',
      consigne: 'Choisis la meilleure proposition.',
      questions: [
        { q: 'Pour un poème de Rimbaud sur un soldat mort dans un paysage paisible, la meilleure problématique est…', choix: ['De quoi parle ce poème ?', 'Comment le poète utilise-t-il la beauté de la nature pour dénoncer la guerre ?', 'Rimbaud est-il un bon poète ?'], ok: 1, pourquoi: 'Elle pose un vrai « comment » et annonce les axes : la nature, la dénonciation.' },
        { q: 'Le meilleur plan pour ce poème :', choix: ['I. Le premier quatrain II. Le deuxième quatrain III. Les tercets', 'I. Une nature paisible et vivante II. Une mort révélée peu à peu, qui dénonce la guerre', 'I. La vie de Rimbaud II. Le sonnet'], ok: 1, pourquoi: 'Un commentaire est organisé par idées, pas par strophes.' },
        { q: 'Dans le développement, chaque axe…', choix: ['traite une seule strophe', 'traverse tout le texte autour d\'une idée', 'résume le texte'], ok: 1, pourquoi: 'C\'est la grande différence avec l\'explication linéaire.' },
        { q: 'Les titres des parties dans la copie…', choix: ['sont obligatoires', 'ne doivent pas apparaître : le plan se voit grâce aux alinéas et aux transitions', 'se mettent en majuscules'], ok: 1, pourquoi: 'Le plan est visible par la mise en page : sauts de ligne entre les parties, alinéas.' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'paragraphe', type: 'lecon', titre: 'Le paragraphe qui analyse',
      consigne: 'Chaque paragraphe suit la même recette. Voici un modèle sur la tirade de Perdican (Musset).',
      blocs: [
        { titre: 'La recette', liste: ['1. Une phrase qui annonce l\'idée du paragraphe.', '2. Une citation, le procédé, l\'interprétation.', '3. Une deuxième citation analysée, qui va plus loin.', '4. Une phrase de bilan qui revient à l\'idée.'] },
        { titre: 'Le modèle', exemple: 'Perdican exprime d\'abord une vision très sombre de l\'humanité. L\'accumulation d\'adjectifs péjoratifs, « menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches », traduit sa colère qui déborde : la phrase s\'allonge comme si rien ne pouvait l\'arrêter. Cette violence culmine dans la métaphore « le monde n\'est qu\'un égout sans fond », qui réduit la société à la saleté et à l\'abîme. Ainsi, le personnage semble rejeter totalement l\'amour et les êtres humains, ce qui rend le retournement final encore plus fort.' },
        { titre: 'Les mots pour lier', liste: ['Pour ajouter : de plus, en outre, par ailleurs.', 'Pour aller plus loin : surtout, bien plus, enfin.', 'Pour conclure le paragraphe : ainsi, on voit donc que, c\'est pourquoi.', 'Pour passer à la partie suivante : « Mais cette vision sombre n\'est pas le dernier mot de Perdican… »'] }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : écris un paragraphe sur « Sensation »',
      consigne: 'Écris un paragraphe sur l\'axe proposé, avec au moins deux citations analysées. Puis compare avec l\'exemple.',
      texte: 'Par les soirs bleus d\'été, j\'irai dans les sentiers,\nPicoté par les blés, fouler l\'herbe menue :\nRêveur, j\'en sentirai la fraîcheur à mes pieds.\nJe laisserai le vent baigner ma tête nue.\n\nJe ne parlerai pas, je ne penserai rien :\nMais l\'amour infini me montera dans l\'âme,\nEt j\'irai loin, bien loin, comme un bohémien,\nPar la Nature, – heureux comme avec une femme.',
      source: 'Rimbaud, « Sensation », Cahier de Douai (1870)',
      aide: ['Axe à développer : un bonheur qui passe par le corps et les sens.', 'Pistes : le futur, les verbes de sensation, la nature qui touche le poète, la négation du vers 5.', 'Recette : idée, citation + procédé + interprétation (deux fois), bilan.'],
      question: 'Mon paragraphe',
      lignes: 10,
      modele: 'Dans « Sensation », le bonheur du poète passe d\'abord par le corps. Les participes et les verbes de sensation, « Picoté par les blés », « j\'en sentirai la fraîcheur à mes pieds », font éprouver au lecteur le contact direct avec la nature : c\'est le toucher qui domine, comme si le poète découvrait le monde par la peau. Le vent lui-même devient presque une caresse : la métaphore « baigner ma tête nue » transforme l\'air en eau fraîche qui l\'enveloppe. Le vers 5 va plus loin : la double négation « Je ne parlerai pas, je ne penserai rien » efface la parole et la pensée, pour ne laisser que les sensations. Ainsi, le jeune poète rêve d\'un bonheur simple et physique, libéré de toute contrainte.',
      apres: 'Remarque le futur (« j\'irai ») : tout ce bonheur est encore un rêve. Ce peut être l\'idée d\'un second axe.' },
    /* 7 ------------------------------------------------------------------ */
    { id: 'conclusion', type: 'qcm', titre: 'Conclure et relire',
      consigne: 'Quatre questions sur la fin de la copie.',
      questions: [
        { q: 'La conclusion commence par…', choix: ['une nouvelle idée jamais évoquée', 'la réponse à la problématique, en reprenant les axes', 'une citation du texte'], ok: 1, pourquoi: 'On fait le bilan avant d\'ouvrir.' },
        { q: 'L\'ouverture de la conclusion peut porter sur…', choix: ['un autre texte ou une œuvre d\'art qui traite du même thème', 'ta note espérée', 'une anecdote personnelle sans rapport'], ok: 0, pourquoi: 'Elle élargit, sans changer de sujet.' },
        { q: 'Combien de temps garder pour relire ?', choix: ['Aucun', 'Au moins 10 à 15 minutes', '2 heures'], ok: 1, pourquoi: 'Les fautes coûtent des points sur toute la copie.' },
        { q: 'Pendant la relecture, je vérifie en priorité…', choix: ['les accords, les verbes en -é / -er, les homophones a / à, et / est', 'la couleur de mon stylo', 'le nombre de pages'], ok: 0, pourquoi: 'Ce sont les fautes les plus fréquentes.' }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : le commentaire',
      consigne: 'La méthode sur une page.',
      sections: [
        { titre: 'Le brouillon', lignes: [['1', 'questions de départ'], ['2', 'tableau : citation, procédé, interprétation'], ['3', 'regrouper en 2 ou 3 axes'], ['4', 'problématique'], ['5', 'plan détaillé']] },
        { titre: 'L\'introduction', lignes: [['Amorce', 'contexte'], ['Présentation', 'auteur, titre, date, sujet'], ['Problématique', 'comment… ? en quoi… ?'], ['Annonce', 'les axes']] },
        { titre: 'Le paragraphe', lignes: [['Idée', 'une phrase'], ['Preuves', 'citation + procédé + interprétation, deux fois'], ['Bilan', 'retour à l\'idée']] },
        { titre: 'La conclusion', lignes: [['Bilan', 'réponse à la problématique'], ['Ouverture', 'autre texte, œuvre d\'art']] },
        { titre: 'Le temps', lignes: [['30 min', 'lecture'], ['1 h 15', 'brouillon'], ['1 h 45', 'rédaction'], ['30 min', 'conclusion et relecture']] }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Huit questions. 70 % pour valider.',
      questions: [
        { q: 'Le commentaire porte sur…', choix: ['un texte de littérature d\'idées', 'un texte de roman, de théâtre ou de poésie', 'l\'œuvre étudiée en classe'], ok: 1, pourquoi: 'Un texte inconnu, lié à un objet d\'étude, sauf la littérature d\'idées.' },
        { q: 'Le plan d\'un commentaire est organisé…', choix: ['par strophes ou paragraphes du texte', 'par grandes idées (axes)', 'par ordre alphabétique'], ok: 1, pourquoi: 'Chaque axe traverse le texte.' },
        { q: 'L\'introduction se termine par…', choix: ['l\'annonce du plan', 'une citation', 'une ouverture'], ok: 0, pourquoi: 'Amorce, présentation, problématique, annonce.' },
        { q: 'Dans un paragraphe, une citation doit toujours être…', choix: ['longue', 'analysée : procédé et interprétation', 'en fin de paragraphe'], ok: 1, pourquoi: 'Une citation seule ne prouve rien.' },
        { q: 'Que fais-je au brouillon en priorité ?', choix: ['Rédiger tout le devoir', 'Le tableau des relevés et le plan détaillé', 'Recopier le texte'], ok: 1, pourquoi: 'Seule l\'introduction est rédigée au brouillon.' },
        { q: 'Les pistes données par le sujet…', choix: ['sont à ignorer', 'aident à construire les axes', 'sont un piège'], ok: 1, pourquoi: 'Le sujet te guide, profites-en.' },
        { q: 'La conclusion contient…', choix: ['un bilan et une ouverture', 'une nouvelle partie', 'le résumé du texte'], ok: 0, pourquoi: 'Bilan, puis ouverture.' },
        { q: 'Les titres des parties…', choix: ['apparaissent soulignés', 'n\'apparaissent pas dans la copie', 'sont numérotés I, II, III'], ok: 1, pourquoi: 'Le plan se voit par la mise en page et les transitions.' }
      ] }
  ]
};
