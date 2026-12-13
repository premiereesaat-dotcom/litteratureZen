/* Module 11 — L'essai (écrit, sur 10 points). Les fiches d'exemples sont liées à l'œuvre de littérature d'idées (objet: 3). */
window.MODULES = window.MODULES || {};
window.MODULES['essai'] = {
  objet: 3,
  intro: 'Après la contraction, l\'essai te demande de répondre à une question, avec ton avis, des arguments et des exemples. Ta meilleure réserve d\'exemples : l\'œuvre de littérature d\'idées étudiée en classe. Ce module t\'aide à construire un plan clair et des paragraphes solides.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'principe', type: 'lecon', titre: 'Ce qu\'on attend dans l\'essai',
      consigne: 'Lis d\'abord le cadre.',
      blocs: [
        { titre: 'Le sujet', texte: 'Une question sur le thème commun au texte de la contraction et à l\'œuvre de littérature d\'idées étudiée en classe (avec son parcours).' },
        { titre: 'Ce que tu fais', liste: ['Tu réponds à la question en donnant une position nuancée.', 'Tu t\'appuies sur l\'œuvre étudiée, et tu peux ajouter tes lectures personnelles, des films, des œuvres d\'art, l\'actualité.', 'Tu construis : introduction, développement en deux ou trois parties, conclusion.'] },
        { titre: 'Le temps', texte: 'Environ 2 heures pour l\'essai après la contraction : 30 minutes de brouillon, 1 h 15 de rédaction, 15 minutes de relecture.' },
        { titre: 'Ce qui fait la différence', liste: ['Des exemples précis, développés, et pas seulement cités.', 'Un plan qui progresse.', 'Une langue claire et correcte.'] }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'plans', type: 'lecon', titre: 'Quel plan pour quelle question ?',
      consigne: 'La forme de la question te souffle le plan.',
      blocs: [
        { titre: 'Question fermée : on peut répondre oui ou non', texte: '« Peut-on… ? », « Faut-il… ? », « … est-il… ? » → plan dialectique en deux ou trois parties.', liste: ['I. Oui, en partie : les arguments pour.', 'II. Mais : les limites, les arguments contre.', 'III. (facultatif) Une réponse nuancée qui dépasse l\'opposition.'] },
        { titre: 'Question ouverte : comment ? pourquoi ? quels… ?', texte: '« Pourquoi… ? », « Comment… ? », « Quels sont… ? » → plan thématique : chaque partie donne une réponse différente.', liste: ['I. Une première raison ou un premier moyen.', 'II. Une deuxième.', 'III. Une troisième, la plus forte.'] },
        { titre: 'Le conseil', texte: 'Deux parties bien construites valent mieux que trois parties creuses.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'tri-plans', type: 'tri', titre: 'Dialectique ou thématique ?',
      consigne: 'Range chaque sujet selon le plan qui lui convient.',
      categories: ['Plan dialectique (oui / mais)', 'Plan thématique'],
      items: [
        { t: 'Les divertissements nous empêchent-ils d\'être libres ?', c: 0 },
        { t: 'Faut-il rendre la science accessible à tous ?', c: 0 },
        { t: 'Le regard d\'un étranger est-il toujours juste ?', c: 0 },
        { t: 'Pourquoi obéit-on ?', c: 1 },
        { t: 'Comment rendre le savoir agréable ?', c: 1 },
        { t: 'Qu\'apprend-on en découvrant une autre culture ?', c: 1 }
      ] },
    /* 4 ------------------------------------------------------------------ */
    { id: 'paragraphe', type: 'lecon', titre: 'Le paragraphe argumentatif',
      consigne: 'Chaque paragraphe = un argument. Voici la recette et un modèle.',
      blocs: [
        { titre: 'La recette', liste: ['1. L\'argument, en une phrase claire.', '2. L\'explication : pourquoi c\'est vrai.', '3. L\'exemple précis, tiré de l\'œuvre de préférence, et développé.', '4. Le lien avec la question : ce que l\'exemple prouve.'] },
        { titre: 'Modèle sur le sujet « Les divertissements nous empêchent-ils d\'être libres ? »', exemple: 'Les divertissements peuvent d\'abord détourner les citoyens de leur liberté. En occupant l\'esprit par le plaisir, ils font oublier les injustices et la réflexion. La Boétie le montre dans le Discours de la servitude volontaire : selon lui, les tyrans offraient aux peuples des jeux et des spectacles pour les endormir, comme une récompense qui leur faisait accepter la soumission. Aujourd\'hui encore, le défilement sans fin des vidéos peut produire le même effet. Ainsi, le divertissement devient un piège lorsqu\'il remplace la pensée.' },
        { titre: 'Les connecteurs pour l\'essai', liste: ['Introduire un argument : d\'abord, tout d\'abord, en premier lieu.', 'Ajouter : de plus, en outre, par ailleurs.', 'Illustrer : ainsi, par exemple, c\'est le cas de.', 'Nuancer : certes…, mais ; cependant ; toutefois.', 'Conclure : donc, c\'est pourquoi, en définitive.'] }
      ] },
    /* 5 · réserves d'exemples, une par œuvre ------------------------------- */
    { id: 'ex-laboetie', oeuvre: 0, type: 'lecon', titre: 'Ma réserve d\'exemples : La Boétie',
      consigne: 'Des exemples tout prêts et des sujets d\'entraînement.',
      blocs: [
        { titre: 'Exemples à mobiliser', liste: ['Le tyran n\'a de force que celle qu\'on lui donne : il suffit de ne plus le soutenir.', 'La coutume : on s\'habitue à la servitude dès la naissance.', 'Les deux chiens de Lycurgue : l\'éducation façonne nos choix.', 'Les jeux et spectacles qui endorment le peuple.', 'La chaîne des complices qui profitent du pouvoir.'] },
        { titre: 'Pour élargir', liste: ['1984 de George Orwell : un pouvoir qui contrôle les esprits.', 'Les réseaux sociaux et l\'économie de l\'attention.', 'Les actes de désobéissance civile (Rosa Parks refusant de céder sa place).'] },
        { titre: 'Sujets d\'entraînement', liste: ['Sommes-nous responsables de notre propre manque de liberté ?', 'L\'habitude est-elle un obstacle à la liberté ?', 'Les divertissements nous empêchent-ils d\'être libres ?'] }
      ] },
    { id: 'ex-fontenelle', oeuvre: 1, type: 'lecon', titre: 'Ma réserve d\'exemples : Fontenelle',
      consigne: 'Des exemples tout prêts et des sujets d\'entraînement.',
      blocs: [
        { titre: 'Exemples à mobiliser', liste: ['Le dialogue avec la Marquise : apprendre en conversant.', 'La comparaison de la nature avec l\'opéra et ses machines cachées.', 'La Terre qui tourne autour du Soleil, idée encore contestée en 1686.', 'La Lune et les autres planètes imaginées habitées : la science fait rêver.', 'Une femme placée au cœur du savoir.'] },
        { titre: 'Pour élargir', liste: ['Les vulgarisateurs d\'aujourd\'hui : documentaires, podcasts, vidéos de science.', 'Les missions spatiales et la recherche de vie ailleurs.', 'Les femmes scientifiques longtemps oubliées.'] },
        { titre: 'Sujets d\'entraînement', liste: ['La science peut-elle être un plaisir ?', 'Faut-il rendre la science accessible à tous ?', 'La curiosité est-elle une qualité ?'] }
      ] },
    { id: 'ex-graffigny', oeuvre: 2, type: 'lecon', titre: 'Ma réserve d\'exemples : Graffigny',
      consigne: 'Des exemples tout prêts et des sujets d\'entraînement.',
      blocs: [
        { titre: 'Exemples à mobiliser', liste: ['Zilia découvre la France et en voit les défauts : vanité, luxe, politesse hypocrite.', 'Les quipos, puis l\'apprentissage du français : apprendre une langue, c\'est entrer dans un monde.', 'La critique de l\'éducation des femmes.', 'Le refus final du mariage : choisir sa liberté.'] },
        { titre: 'Pour élargir', liste: ['Les Lettres persanes de Montesquieu : un autre regard étranger.', 'Les récits d\'exil et de migration aujourd\'hui.', 'L\'expérience d\'un voyage ou d\'un échange scolaire.'] },
        { titre: 'Sujets d\'entraînement', liste: ['Le regard d\'un étranger nous aide-t-il à mieux nous connaître ?', 'Découvrir un monde nouveau nous transforme-t-il ?', 'L\'éducation rend-elle libre ?'] }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'qcm-essai', type: 'qcm', titre: 'L\'essai : les bons réflexes',
      consigne: 'Six questions.',
      questions: [
        { q: 'Un exemple tiré de l\'œuvre doit être…', choix: ['simplement cité par son titre', 'précis et développé, puis relié à l\'argument', 'le plus long possible'], ok: 1, pourquoi: '« Comme dans La Boétie » ne suffit pas : dis ce qui s\'y passe et ce que ça prouve.' },
        { q: 'L\'introduction de l\'essai contient…', choix: ['une amorce, le sujet recopié ou reformulé, la problématique, l\'annonce du plan', 'directement le premier argument', 'la contraction'], ok: 0, pourquoi: 'Comme pour le commentaire, quatre étapes.' },
        { q: 'Peut-on utiliser un film comme exemple ?', choix: ['Non, jamais', 'Oui, en complément de l\'œuvre étudiée', 'Oui, à la place de l\'œuvre'], ok: 1, pourquoi: 'L\'œuvre d\'abord, puis tes autres références.' },
        { q: 'Mon avis personnel dans l\'essai…', choix: ['est interdit', 'est attendu, mais argumenté et nuancé', 'doit être caché'], ok: 1, pourquoi: 'C\'est même le principe de l\'essai.' },
        { q: '« Faut-il tout dire ? » appelle plutôt…', choix: ['un plan dialectique', 'un plan thématique', 'aucun plan'], ok: 0, pourquoi: 'Question fermée : oui / mais.' },
        { q: 'Le « je » dans l\'essai…', choix: ['est interdit', 'est possible avec modération, surtout en conclusion', 'est obligatoire à chaque phrase'], ok: 1, pourquoi: 'Préfère « on » ou « nous » dans le développement, « je » pour ta prise de position finale.' }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : introduction et plan',
      consigne: 'Choisis un sujet d\'entraînement de ton œuvre (ou celui-ci) et écris ton introduction et ton plan en titres.',
      aide: ['Sujet proposé : « Le regard des autres nous aide-t-il à mieux nous connaître ? »', 'Introduction : amorce, sujet, problématique, annonce du plan.', 'Puis le plan : I, II (et III), avec un exemple prévu dans chaque partie.'],
      question: 'Mon introduction et mon plan',
      lignes: 12,
      modele: 'À l\'heure des réseaux sociaux, nous vivons sous le regard des autres. On peut alors se demander si ce regard nous aide à mieux nous connaître. Le regard extérieur est-il un miroir qui nous éclaire, ou un filtre qui nous déforme ? Nous verrons d\'abord qu\'il peut révéler ce que nous ne voyons plus, puis qu\'il peut aussi nous enfermer dans des jugements, avant de montrer qu\'il nous aide surtout lorsqu\'il est confronté à notre propre réflexion.\nI. Le regard des autres révèle ce que nous ne voyons plus (Zilia et la vanité française chez Graffigny).\nII. Mais il peut juger trop vite et nous enfermer (les apparences, les réseaux sociaux).\nIII. Il est utile s\'il nous pousse à réfléchir par nous-mêmes (Zilia qui choisit sa propre voie).',
      apres: 'L\'exemple s\'appuie sur Graffigny ; avec La Boétie ou Fontenelle, tu peux construire le même plan avec tes propres exemples.' },
    /* 8 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : l\'essai',
      consigne: 'Tout sur une page.',
      sections: [
        { titre: 'Le cadre', lignes: [['Note', '10 points'], ['Sujet', 'thème du texte et de l\'œuvre'], ['Exemples', 'l\'œuvre d\'abord, puis tes lectures']] },
        { titre: 'Le plan', lignes: [['Question fermée', 'dialectique : oui / mais'], ['Question ouverte', 'thématique'], ['Parties', '2 ou 3']] },
        { titre: 'Le paragraphe', lignes: [['1', 'argument'], ['2', 'explication'], ['3', 'exemple développé'], ['4', 'lien avec la question']] },
        { titre: 'Introduction', lignes: [['Amorce', 'actualité, citation, constat'], ['Sujet', 'reformulé'], ['Problématique', 'la vraie question'], ['Annonce', 'le plan']] },
        { titre: 'Conclusion', lignes: [['Bilan', 'réponse nette'], ['Ouverture', 'une autre question, une œuvre']] }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Huit questions. 70 % pour valider.',
      questions: [
        { q: 'L\'essai s\'appuie en priorité sur…', choix: ['le texte de la contraction seulement', 'l\'œuvre de littérature d\'idées étudiée en classe', 'des statistiques'], ok: 1, pourquoi: 'Avec tes autres lectures en complément.' },
        { q: '« Peut-on être libre seul ? » appelle un plan…', choix: ['dialectique', 'thématique'], ok: 0, pourquoi: 'Question fermée.' },
        { q: '« Pourquoi lit-on ? » appelle un plan…', choix: ['dialectique', 'thématique'], ok: 1, pourquoi: 'Question ouverte : plusieurs raisons.' },
        { q: 'Un paragraphe argumentatif commence par…', choix: ['un exemple', 'l\'argument', 'une citation'], ok: 1, pourquoi: 'L\'idée d\'abord, puis l\'explication et l\'exemple.' },
        { q: 'Un bon exemple est…', choix: ['précis et développé', 'vague mais célèbre', 'inventé'], ok: 0, pourquoi: 'Le correcteur doit voir que tu connais l\'œuvre.' },
        { q: '« Certes…, mais… » sert à…', choix: ['nuancer', 'ajouter', 'conclure'], ok: 0, pourquoi: 'C\'est la concession.' },
        { oeuvre: 0, q: 'Un exemple de La Boétie sur l\'éducation :', choix: ['les deux chiens de Lycurgue', 'la Marquise', 'les quipos'], ok: 0, pourquoi: 'Élevés différemment, ils font des choix différents.' },
        { oeuvre: 1, q: 'Un exemple de Fontenelle sur le plaisir d\'apprendre :', choix: ['le dialogue galant avec la Marquise', 'les jeux du tyran', 'les lettres à Aza'], ok: 0, pourquoi: 'La science devient conversation.' },
        { oeuvre: 2, q: 'Un exemple de Graffigny sur le regard étranger :', choix: ['Zilia qui critique la vanité des Français', 'la Lune habitée', 'le colosse sans base'], ok: 0, pourquoi: 'Le regard neuf de Zilia.' }
      ] }
  ]
};
