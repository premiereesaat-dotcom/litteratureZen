/* Module 7 — L'explication linéaire (partie 1 de l'oral). */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  chrono: '<circle cx="32" cy="36" r="20"/><path d="M32 36V24M32 36l8 6"/><path d="M26 8h12M32 8v8M48 18l4-4"/>',
  voix: '<path d="M10 24h10l12-10v36L20 40H10z"/><path d="M40 24c3 2 4 5 4 8s-1 6-4 8M46 18c5 4 7 9 7 14s-2 10-7 14"/>'
});
window.MODULES['explication'] = {
  intro: 'La partie 1 de l\'oral dure 12 minutes et vaut 12 points : lecture, explication linéaire, question de grammaire. Tu connais déjà le texte, puisqu\'il vient de ton récapitulatif. Ce module te donne une méthode à suivre à chaque fois, la même pour tous les textes.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'deroule', type: 'lecon', titre: 'Les 30 minutes de préparation, puis les 12 minutes',
      consigne: 'Savoir quoi faire minute par minute, c\'est la meilleure arme contre le trac.',
      blocs: [
        { titre: 'En préparation (30 minutes)', liste: [
          '2 minutes : je relis le texte en entier, au calme. Je reconnais le passage étudié en classe.',
          '3 minutes : je réponds à la question de grammaire, tant que je suis frais.',
          '20 minutes : je prépare l\'explication sur mon brouillon, mouvement par mouvement, en mots-clés et citations. Pas de phrases complètes.',
          '5 minutes : j\'écris mon introduction et ma conclusion presque en entier, pour bien démarrer et bien finir.'] },
        { titre: 'Devant l\'examinateur (12 minutes)', liste: [
          'L\'introduction (environ 1 min 30).',
          'La lecture à voix haute (2 points).',
          'L\'explication linéaire, mouvement par mouvement (8 points).',
          'La conclusion.',
          'La question de grammaire (2 points).'] },
        { titre: 'Le secret', texte: 'Tu as déjà étudié ce texte en classe. Le jour J, tu ne découvres rien : tu te souviens et tu organises. Plus tu relis tes explications pendant l\'année, plus c\'est facile.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'lecture', type: 'lecon', titre: 'Réussir la lecture à voix haute',
      consigne: '2 points qui se gagnent par l\'entraînement. Lis à voix haute un texte par jour, même une minute.',
      blocs: [
        { titre: 'Les règles', liste: [
          'Lis lentement : plus lentement que tu ne crois.',
          'Respecte la ponctuation : petite pause aux virgules, vraie pause aux points.',
          'Fais les liaisons obligatoires (« les‿enfants ») et prononce les e muets qui comptent en poésie.',
          'En poésie, ne t\'arrête pas forcément à la fin du vers si la phrase continue (enjambement).',
          'Au théâtre, change légèrement de voix selon les personnages, et ne lis pas les noms des personnages comme le texte.',
          'Lève les yeux de temps en temps vers l\'examinateur.'] },
        { titre: 'Si tu butes sur un mot', texte: 'Ce n\'est pas grave. Reprends calmement le mot, et continue. L\'examinateur évalue l\'ensemble : la fluidité et l\'expressivité.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'ordre-oral', type: 'ordre', titre: 'Remets la partie 1 dans l\'ordre',
      consigne: 'Touche les étapes dans l\'ordre où tu les présentes à l\'examinateur.',
      etapes: ['Je présente l\'auteur, l\'œuvre et le passage', 'Je lis le texte à voix haute', 'J\'annonce mon projet de lecture et les mouvements du texte', 'J\'explique le premier mouvement', 'J\'explique les mouvements suivants', 'Je conclus en répondant à mon projet de lecture', 'Je réponds à la question de grammaire'],
      bravo: 'C\'est l\'ordre le plus courant. Certains professeurs préfèrent la lecture juste après la présentation, d\'autres juste avant l\'explication : suis la consigne de ta classe.' },
    /* 4 ------------------------------------------------------------------ */
    { id: 'methode', type: 'lecon', titre: 'La méthode de l\'explication linéaire',
      consigne: '« Linéaire » veut dire qu\'on suit le texte dans l\'ordre, du début à la fin. Mais on n\'explique pas mot à mot : on regroupe en mouvements.',
      blocs: [
        { titre: 'L\'introduction', liste: [
          'Situer : l\'auteur, l\'œuvre, la place du passage (en une ou deux phrases).',
          'Dire de quoi parle le passage.',
          'Annoncer le projet de lecture : la question à laquelle ton explication va répondre.',
          'Annoncer les mouvements (2 ou 3), avec leurs lignes ou leurs vers.'] },
        { titre: 'Le projet de lecture', texte: 'C\'est une question simple sur le « comment » et le « pourquoi » du texte.', exemple: 'Comment Rimbaud transforme-t-il un paysage paisible en dénonciation de la guerre ?' },
        { titre: 'Le développement : mouvement par mouvement', liste: [
          'Pour chaque passage : je cite, je nomme le procédé, j\'interprète (comme dans le module « Les outils du lecteur »).',
          'Je relie mes remarques au projet de lecture.',
          'J\'avance : je ne reste pas bloqué sur un vers, je ne saute pas la fin.',
          'Je fais une petite phrase de bilan à la fin de chaque mouvement.'] },
        { titre: 'La conclusion', liste: ['Je réponds à mon projet de lecture en deux ou trois phrases.', 'J\'ouvre sur un autre texte du parcours, ou sur une œuvre d\'art : c\'est un plus, pas une obligation.'] },
        { titre: 'L\'erreur à éviter', texte: 'La paraphrase : répéter le texte avec d\'autres mots. « Le poète dit qu\'il y a une rivière qui chante » n\'explique rien. Il faut toujours dire ce que produit le texte.' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'exemple', type: 'lecon', titre: 'Un exemple complet : « Le Dormeur du val »',
      consigne: 'Voici comment un sonnet de Rimbaud peut être expliqué. Lis le poème, puis le plan d\'explication.',
      blocs: [
        { titre: 'Le texte (Rimbaud, Cahier de Douai, 1870)', exemple: 'C\'est un trou de verdure où chante une rivière\nAccrochant follement aux herbes des haillons\nD\'argent ; où le soleil, de la montagne fière,\nLuit : c\'est un petit val qui mousse de rayons.\n\nUn soldat jeune, bouche ouverte, tête nue,\nEt la nuque baignant dans le frais cresson bleu,\nDort ; il est étendu dans l\'herbe, sous la nue,\nPâle dans son lit vert où la lumière pleut.\n\nLes pieds dans les glaïeuls, il dort. Souriant comme\nSourirait un enfant malade, il fait un somme :\nNature, berce-le chaudement : il a froid.\n\nLes parfums ne font pas frissonner sa narine ;\nIl dort dans le soleil, la main sur sa poitrine\nTranquille. Il a deux trous rouges au côté droit.' },
        { titre: 'Introduction', texte: 'En 1870, pendant la guerre contre la Prusse, Rimbaud, 16 ans, écrit ce sonnet du Cahier de Douai. Il décrit un soldat qui semble dormir dans un vallon. Projet de lecture : comment Rimbaud transforme-t-il un paysage paisible en dénonciation de la guerre ? Trois mouvements : le paysage (1er quatrain), le soldat endormi (vers 5 à 11), la révélation (derniers vers).' },
        { titre: 'Mouvement 1 : un paysage vivant (v. 1-4)', liste: ['Personnifications : la rivière « chante », la montagne est « fière » : une nature heureuse, vivante.', 'La lumière partout : « haillons d\'argent », « mousse de rayons » : métaphores du scintillement.', 'Rejets « D\'argent » et « Luit » : le regard s\'émerveille.', 'Bilan : un lieu idyllique, presque un paradis.'] },
        { titre: 'Mouvement 2 : un sommeil étrange (v. 5-11)', liste: ['« Un soldat jeune » : l\'adjectif placé après le nom insiste sur sa jeunesse.', 'Le verbe « dort » répété : on croit au sommeil… mais des indices inquiètent : « pâle », « enfant malade », « il a froid ».', 'L\'apostrophe « Nature, berce-le » : la nature devient une mère, le soldat un enfant.', 'Bilan : le lecteur commence à douter.'] },
        { titre: 'Mouvement 3 : la chute (v. 12-14)', liste: ['La négation « ne font pas frissonner » : il ne sent plus rien.', 'Le rejet « Tranquille » : un calme trop parfait.', 'Le dernier vers, sobre, révèle la mort : « deux trous rouges ». Le rouge brise toutes les couleurs douces du poème.', 'Bilan : la chute frappe le lecteur.'] },
        { titre: 'Conclusion', texte: 'Rimbaud construit le poème comme un piège : la beauté de la nature rend la mort du jeune soldat encore plus révoltante. Sans un mot de discours, il dénonce l\'absurdité de la guerre. Ouverture possible : Guernica de Picasso, une autre œuvre qui dénonce la guerre.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'bonne-pratique', type: 'qcm', titre: 'Explication ou paraphrase ?',
      consigne: 'Choisis la remarque qui rapporte des points.',
      questions: [
        { q: 'Sur « C\'est un trou de verdure où chante une rivière »', choix: ['Le poète décrit une rivière.', 'La personnification « chante » rend la nature vivante et joyeuse : un décor de paix, qui rendra la fin plus brutale.', 'Il y a le mot « verdure ».'], ok: 1, pourquoi: 'Elle cite, nomme et interprète, en lien avec le projet de lecture.' },
        { q: 'Un bon projet de lecture…', choix: ['Quel est le thème du texte ?', 'Comment Musset fait-il de cette dispute un duel de mots qui révèle l\'amour des deux cousins ?', 'Résumer le texte.'], ok: 1, pourquoi: 'Il pose une question de « comment », qui oriente toute l\'explication.' },
        { q: 'Si tu manques de temps à l\'oral…', choix: ['Je m\'arrête au milieu', 'J\'accélère et je vais à l\'essentiel pour atteindre la fin du texte', 'Je recommence au début'], ok: 1, pourquoi: 'La fin du texte est souvent la plus importante (la chute !).' },
        { q: 'Que faut-il écrire sur le brouillon pour l\'explication ?', choix: ['Tout en phrases complètes', 'Des mots-clés, des citations, des procédés, organisés par mouvement', 'Rien du tout'], ok: 1, pourquoi: 'Tu dois parler, pas lire. Seules l\'introduction et la conclusion peuvent être rédigées.' },
        { q: 'Dans l\'introduction, j\'annonce…', choix: ['ma note espérée', 'le projet de lecture et les mouvements du texte', 'la biographie complète de l\'auteur'], ok: 1, pourquoi: 'Une ou deux phrases de contexte suffisent.' }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'atelier', type: 'atelier', titre: 'Atelier : prépare l\'introduction de « Ma Bohème »',
      consigne: 'À toi ! Écris une introduction avec un projet de lecture et des mouvements. Ensuite, compare avec l\'exemple.',
      texte: 'Je m\'en allais, les poings dans mes poches crevées ;\nMon paletot aussi devenait idéal ;\nJ\'allais sous le ciel, Muse ! et j\'étais ton féal ;\nOh ! là ! là ! que d\'amours splendides j\'ai rêvées !\n\nMon unique culotte avait un large trou.\n– Petit-Poucet rêveur, j\'égrenais dans ma course\nDes rimes. Mon auberge était à la Grande-Ourse.\n– Mes étoiles au ciel avaient un doux frou-frou\n\nEt je les écoutais, assis au bord des routes,\nCes bons soirs de septembre où je sentais des gouttes\nDe rosée à mon front, comme un vin de vigueur ;\n\nOù, rimant au milieu des ombres fantastiques,\nComme des lyres, je tirais les élastiques\nDe mes souliers blessés, un pied près de mon cœur !',
      source: 'Rimbaud, « Ma Bohème », Cahier de Douai (1870)',
      aide: ['Situe le poème en une phrase.', 'Dis de quoi il parle.', 'Pose ton projet de lecture : « Comment… ? »', 'Annonce 2 ou 3 mouvements avec leurs vers.'],
      question: 'Mon introduction',
      lignes: 9,
      modele: 'En 1870, Arthur Rimbaud, 16 ans, fugue plusieurs fois et compose les poèmes du Cahier de Douai. « Ma Bohème », le sonnet qui clôt le recueil, raconte ses errances de jeune poète vagabond.\nProjet de lecture : comment Rimbaud transforme-t-il sa pauvreté en liberté poétique ?\nPremier mouvement (vers 1 à 4) : un départ joyeux et insouciant. Deuxième mouvement (vers 5 à 8) : la misère devient rêve, le ciel devient une maison. Troisième mouvement (vers 9 à 14) : la nature inspire le poète, qui fait de ses souliers usés un instrument de musique.',
      apres: 'Ton projet de lecture peut être différent : l\'important est qu\'il pose une vraie question sur le « comment ».' },
    /* 8 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : l\'explication linéaire',
      consigne: 'Ta feuille de route pour l\'oral.',
      sections: [
        { titre: 'Préparation : 30 min', lignes: [['2 min', 'relire'], ['3 min', 'grammaire'], ['20 min', 'explication en mots-clés'], ['5 min', 'intro et conclusion rédigées']] },
        { titre: 'Partie 1 : 12 min', lignes: [['Intro', 'situer, projet, mouvements'], ['Lecture', '2 points'], ['Explication', '8 points'], ['Conclusion', 'réponse + ouverture'], ['Grammaire', '2 points']] },
        { titre: 'Dans chaque mouvement', lignes: [['Je cite', 'mots exacts'], ['Je nomme', 'le procédé'], ['J\'interprète', 'l\'effet, le sens'], ['Je relie', 'au projet de lecture']] },
        { titre: 'La lecture', lignes: [['Lentement', 'plus que tu crois'], ['Ponctuation', 'les pauses'], ['Liaisons', 'et e muets'], ['Regard', 'lever les yeux']] },
        { titre: 'À éviter', lignes: [['Paraphrase', 'répéter le texte'], ['Catalogue', 'nommer sans interpréter'], ['Oubli', 'ne pas finir le texte']] }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Dix questions. 7 pour valider.',
      questions: [
        { q: 'Combien de temps dure la partie 1 de l\'oral ?', choix: ['5 minutes', '12 minutes', '30 minutes'], ok: 1, pourquoi: '12 minutes sur 12 points.' },
        { q: 'L\'explication linéaire vaut…', choix: ['2 points', '8 points', '12 points'], ok: 1, pourquoi: 'La lecture 2, l\'explication 8, la grammaire 2.' },
        { q: '« Linéaire » signifie…', choix: ['dans l\'ordre du texte', 'en suivant des thèmes', 'ligne par ligne, mot à mot'], ok: 0, pourquoi: 'Dans l\'ordre, mais par mouvements.' },
        { q: 'Le projet de lecture est…', choix: ['un résumé', 'une question qui guide l\'explication', 'la biographie de l\'auteur'], ok: 1, pourquoi: 'Comment… ? En quoi… ?' },
        { q: 'Que faut-il rédiger entièrement au brouillon ?', choix: ['Tout', 'L\'introduction et la conclusion', 'Rien'], ok: 1, pourquoi: 'Le reste en mots-clés.' },
        { q: 'Paraphraser, c\'est…', choix: ['répéter le texte avec d\'autres mots', 'analyser un procédé', 'lire à voix haute'], ok: 0, pourquoi: 'À éviter absolument.' },
        { q: 'Dans « Le Dormeur du val », la chute révèle…', choix: ['l\'arrivée du printemps', 'la mort du soldat', 'un mariage'], ok: 1, pourquoi: '« Deux trous rouges au côté droit. »' },
        { q: 'Pour la lecture à voix haute, il faut…', choix: ['lire le plus vite possible', 'lire lentement en respectant la ponctuation', 'lire sans regarder le texte'], ok: 1, pourquoi: 'Fluide, posé, expressif.' },
        { q: 'L\'ouverture de la conclusion…', choix: ['est obligatoire', 'est un plus : un autre texte, une œuvre d\'art', 'est interdite'], ok: 1, pourquoi: 'En arts appliqués, une ouverture sur une œuvre visuelle est un atout.' },
        { q: 'Si je manque de temps…', choix: ['je vais à l\'essentiel pour finir le texte', 'je m\'arrête', 'je demande plus de temps'], ok: 0, pourquoi: 'La fin compte souvent beaucoup.' }
      ] }
  ]
};
