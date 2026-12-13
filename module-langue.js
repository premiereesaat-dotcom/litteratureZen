/* Module 2 — La question de grammaire (et les fautes qui coûtent cher). */
window.MODULES = window.MODULES || {};
window.MODULES['langue'] = {
  intro: 'À l\'oral, la question de grammaire vaut 2 points sur 20 : une phrase du texte, une question précise, une réponse courte. Ce sont des points faciles à aller chercher, à condition de connaître une poignée de notions. On en profite pour revoir les fautes qui coûtent cher à l\'écrit.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'question', type: 'lecon', titre: 'Comment se passe la question de grammaire',
      consigne: 'Elle arrive juste après ton explication. L\'examinateur te la donne sur la fiche que tu reçois au début de la préparation : tu as donc le temps d\'y réfléchir.',
      blocs: [
        { titre: 'Ce qu\'on te demande', texte: 'Une analyse syntaxique d\'une courte phrase ou d\'une partie de phrase du texte. Autrement dit : comment la phrase est construite.' },
        { titre: 'Les notions les plus fréquentes', liste: [
          'Les propositions : combien, et comment elles sont reliées (juxtaposition, coordination, subordination).',
          'Les subordonnées : relative, complétive, circonstancielle, interrogative indirecte.',
          'L\'interrogation : directe ou indirecte, totale ou partielle.',
          'La négation : totale, partielle, restrictive.'] },
        { titre: 'La recette de la réponse, en 1 minute', liste: [
          '1. Je relis la phrase à voix haute.',
          '2. J\'identifie : « Il s\'agit d\'une proposition subordonnée relative… »',
          '3. Je justifie avec un indice précis : « … introduite par le pronom relatif « où », qui a pour antécédent « trou de verdure ». »',
          '4. Si je peux, je dis l\'effet en une phrase : « Elle enrichit la description du lieu. »'] },
        { titre: 'Pendant la préparation', texte: 'Fais la question de grammaire en premier ou en dernier, mais ne la saute jamais. Entoure les verbes conjugués : chaque verbe conjugué, c\'est une proposition.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'propositions', type: 'lecon', titre: 'Phrase simple, phrase complexe',
      consigne: 'Tout repose sur une règle : une proposition = un verbe conjugué (avec ce qui l\'entoure).',
      blocs: [
        { titre: 'Phrase simple', texte: 'Un seul verbe conjugué, donc une seule proposition.', exemple: 'Le soldat dort dans l\'herbe.' },
        { titre: 'Phrase complexe', texte: 'Plusieurs verbes conjugués, donc plusieurs propositions. Il reste à dire comment elles sont reliées.' },
        { titre: 'Juxtaposition', texte: 'Les propositions sont séparées par une virgule, un point-virgule ou deux-points, sans mot de liaison.', exemple: 'Les pieds dans les glaïeuls, il dort ; il a froid.' },
        { titre: 'Coordination', texte: 'Les propositions sont reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car) ou par un adverbe de liaison (puis, ensuite, pourtant…).', exemple: 'Il voulait partir, mais la pluie l\'en a empêché.' },
        { titre: 'Subordination', texte: 'Une proposition dépend d\'une autre, la principale. Elle est introduite par un mot subordonnant : pronom relatif (qui, que, dont, où…), conjonction de subordination (que, quand, parce que, si, bien que…) ou mot interrogatif.', exemple: 'Je sais [que tu viendras].' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'relier', type: 'tri', titre: 'Juxtaposées, coordonnées ou subordonnées ?',
      consigne: 'Touche une phrase, puis la façon dont ses propositions sont reliées.',
      categories: ['Juxtaposition', 'Coordination', 'Subordination'],
      items: [
        { t: 'Il pleut, je reste chez moi.', c: 0 },
        { t: 'Je suis venu, j\'ai vu, j\'ai vaincu.', c: 0 },
        { t: 'Elle a menti ; il l\'a cru.', c: 0 },
        { t: 'Il ment souvent, mais on le croit.', c: 1 },
        { t: 'Je pense, donc je suis.', c: 1 },
        { t: 'Elle rit et il pleure.', c: 1 },
        { t: 'Le poème que j\'ai lu est de Rimbaud.', c: 2 },
        { t: 'Quand la nuit tombe, la Marquise observe le ciel.', c: 2 },
        { t: 'Je crois qu\'il viendra.', c: 2 }
      ] },
    /* 4 ------------------------------------------------------------------ */
    { id: 'subordonnees', type: 'cartes', titre: 'Les quatre subordonnées',
      consigne: 'Retourne chaque carte. Le secret : regarder le mot qui introduit la proposition, et ce qu\'elle complète.',
      items: [
        { recto: 'La relative', svg: 'phrase', verso: 'Introduite par un pronom relatif (qui, que, quoi, dont, où, lequel…). Elle complète un nom : son antécédent.', ex: '« C\'est un trou de verdure où chante une rivière » : antécédent « trou de verdure ».', effet: 'Précise ou enrichit un nom, comme un adjectif.' },
        { recto: 'La complétive', svg: 'phrase', verso: 'Introduite par la conjonction « que ». Elle est le plus souvent COD d\'un verbe (penser, dire, croire, vouloir…).', ex: '« Je crois [qu\'il ment]. » Je crois quoi ? qu\'il ment.', effet: 'Rapporte une pensée, une parole, un sentiment.' },
        { recto: 'La circonstancielle', svg: 'phrase', verso: 'Introduite par une conjonction de subordination (quand, parce que, pour que, bien que, si…). Elle indique une circonstance : temps, cause, conséquence, but, concession, condition, comparaison.', ex: '« Bien qu\'il soit pauvre, le poète est heureux. » : concession.', effet: 'Organise la logique ou le temps du texte.' },
        { recto: 'L\'interrogative indirecte', svg: 'phrase', verso: 'Une question intégrée dans une phrase, après un verbe comme demander, se demander, ignorer, savoir. Pas de point d\'interrogation. Introduite par si, qui, ce que, quand, où, pourquoi, comment…', ex: '« La Marquise se demande si la Lune est habitée. »', effet: 'Fait entendre une question, un doute, sans dialogue direct.' },
        { recto: 'Le piège du « que »', svg: 'loupe', verso: '« Que » peut être relatif ou conjonction. S\'il a un antécédent (un nom juste avant qu\'il remplace), il est relatif. Sinon, après un verbe, c\'est une complétive.', ex: '« Le livre que je lis » : relatif. « Je dis que je lis » : complétive.', effet: 'Test : remplace par « lequel ». Si ça marche à peu près, c\'est un relatif.' },
        { recto: 'Le piège du « si »', svg: 'loupe', verso: 'Après « demander » ou « savoir », « si » introduit une interrogative indirecte. Ailleurs, c\'est souvent une condition.', ex: '« Je me demande s\'il viendra » : interrogative indirecte. « S\'il vient, je pars » : condition.', effet: 'Test : peut-on retrouver la question directe ? « Viendra-t-il ? »' }
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'quelle-sub', type: 'qcm', titre: 'Quelle subordonnée ?',
      consigne: 'Identifie la proposition entre crochets. Lis l\'explication à chaque fois : c\'est elle qui te fera progresser.',
      questions: [
        { q: 'Le poète dormait sous le ciel, [où brillaient mille étoiles].', choix: ['Relative', 'Complétive', 'Circonstancielle'], ok: 0, pourquoi: '« Où » a pour antécédent « le ciel » : c\'est un pronom relatif.' },
        { q: 'Perdican comprend enfin [que Camille l\'aime].', choix: ['Relative', 'Complétive', 'Interrogative indirecte'], ok: 1, pourquoi: '« Que » n\'a pas d\'antécédent ; la proposition est COD de « comprend ». Il comprend quoi ? que Camille l\'aime.' },
        { q: '[Comme il avait menti], Dorante dut inventer un nouveau mensonge.', choix: ['Circonstancielle de cause', 'Circonstancielle de comparaison', 'Relative'], ok: 0, pourquoi: 'Ici « comme » veut dire « parce que » : c\'est la cause. Attention, « comme » peut aussi introduire une comparaison.' },
        { q: 'La Marquise demande [pourquoi la Terre tourne].', choix: ['Complétive', 'Interrogative indirecte', 'Relative'], ok: 1, pourquoi: 'Après « demande », « pourquoi » introduit une question rapportée : « Pourquoi la Terre tourne-t-elle ? »' },
        { q: 'Thérèse sourit [pour que Laurent ne voie rien].', choix: ['Circonstancielle de but', 'Circonstancielle de conséquence', 'Complétive'], ok: 0, pourquoi: '« Pour que » exprime le but, et entraîne le subjonctif (voie).' },
        { q: 'Il parlait si fort [que tout le monde se retourna].', choix: ['Circonstancielle de conséquence', 'Complétive', 'Relative'], ok: 0, pourquoi: '« Si… que » exprime la conséquence : la conséquence de parler fort.' },
        { q: 'C\'est une liberté [dont nous ne voulons plus].', choix: ['Complétive', 'Relative', 'Circonstancielle'], ok: 1, pourquoi: '« Dont » est toujours un pronom relatif. Ici il remplace « de cette liberté ».' },
        { q: '[Bien qu\'elle soit loin de son pays], Zilia observe la France avec curiosité.', choix: ['Circonstancielle de cause', 'Circonstancielle de concession', 'Circonstancielle de temps'], ok: 1, pourquoi: '« Bien que » + subjonctif : concession. Le fait est admis mais n\'empêche pas la suite.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'neg-inter', type: 'lecon', titre: 'La négation et l\'interrogation',
      consigne: 'Deux notions courtes, souvent demandées. Retiens surtout les petits mots qui signalent chaque notion.',
      blocs: [
        { titre: 'La négation totale', texte: 'Elle porte sur toute la phrase : ne… pas, ne… point.', exemple: '« Va, je ne te hais point » (Corneille, Le Cid)' },
        { titre: 'La négation partielle', texte: 'Elle porte sur une partie seulement (le temps, la personne, la chose…) : ne… jamais, ne… plus, ne… rien, ne… personne, ne… aucun, ne… guère.', exemple: '« Soyez résolus de ne servir plus » (La Boétie) : négation partielle, qui porte sur le temps.' },
        { titre: 'La tournure restrictive', texte: 'Ne… que signifie « seulement ». Ce n\'est pas une vraie négation : la phrase garde un sens positif.', exemple: '« Je n\'ai qu\'un ami » = j\'ai seulement un ami.' },
        { titre: 'L\'interrogation directe', texte: 'Une question posée telle quelle, avec un point d\'interrogation. Elle peut se construire de trois façons : intonation (« Tu viens ? »), « est-ce que » (« Est-ce que tu viens ? »), inversion du sujet (« Viens-tu ? »). L\'inversion est la plus soutenue.' },
        { titre: 'Totale ou partielle ?', texte: 'Interrogation totale : on répond par oui ou non (« Viens-tu ? »). Interrogation partielle : elle porte sur un élément, avec un mot interrogatif (qui, quand, où, pourquoi, comment…), et on ne peut pas répondre par oui ou non.', exemple: '« Où sont les neiges d\'antan ? » (Villon) : interrogation partielle.' },
        { titre: 'L\'interrogation indirecte', texte: 'La question est rapportée dans une subordonnée, sans point d\'interrogation : « Il demande si tu viens. »' }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'surligne-gram', type: 'surligneur', titre: 'Le surligneur de grammaire',
      consigne: 'Surligne ce qui est demandé dans des extraits du programme.',
      manches: [
        { cherche: 'Surligne la proposition subordonnée relative.', source: 'Rimbaud, « Le Dormeur du val »',
          texte: 'Pâle dans son lit vert [[où la lumière pleut]].',
          bravo: 'Introduite par « où », pronom relatif. Antécédent : « lit vert ». Elle complète le nom et prolonge l\'image de douceur.' },
        { cherche: 'Surligne la conjonction de coordination.', source: 'Musset, On ne badine pas avec l\'amour, acte II, scène 5',
          texte: 'J\'ai souffert souvent, je me suis trompé quelquefois, [[mais]] j\'ai aimé.',
          bravo: '« Mais » coordonne et oppose : malgré la souffrance, l\'amour l\'emporte. Les deux premières propositions, elles, sont juxtaposées.' },
        { cherche: 'Surligne les deux mots qui forment la négation.', source: 'Rimbaud, « Le Dormeur du val »',
          texte: 'Les parfums [[ne]] font [[pas]] frissonner sa narine.',
          bravo: 'Ne… pas : négation totale. C\'est l\'un des premiers indices que le soldat ne dort pas.' },
        { cherche: 'Surligne le mot qui introduit la tournure restrictive.', source: 'Phrase d\'entraînement',
          texte: 'Le tyran n\'a de pouvoir [[que]] celui qu\'on lui donne.',
          bravo: '« Ne… que » = seulement. Le deuxième « que » (« qu\'on lui donne ») est un pronom relatif, antécédent « celui ».' }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'qcm-neg', type: 'qcm', titre: 'Négation et interrogation : à toi',
      consigne: 'Six questions rapides.',
      questions: [
        { q: '« Il ne ment jamais. »', choix: ['Négation totale', 'Négation partielle', 'Tournure restrictive'], ok: 1, pourquoi: '« Jamais » porte sur le temps : négation partielle.' },
        { q: '« Je n\'aime que toi. »', choix: ['Négation totale', 'Tournure restrictive', 'Négation partielle'], ok: 1, pourquoi: '« Ne… que » = seulement. Le sens est positif : j\'aime toi seulement.' },
        { q: '« M\'aimez-vous ? »', choix: ['Interrogation totale', 'Interrogation partielle', 'Interrogation indirecte'], ok: 0, pourquoi: 'On peut répondre par oui ou non. Elle est construite avec l\'inversion du sujet.' },
        { q: '« Pourquoi mens-tu sans cesse ? »', choix: ['Interrogation totale', 'Interrogation partielle', 'Négation partielle'], ok: 1, pourquoi: 'Le mot interrogatif « pourquoi » porte sur la cause : on ne répond pas par oui ou non.' },
        { q: '« Je me demande s\'il dit vrai. »', choix: ['Interrogation directe', 'Interrogation indirecte', 'Proposition relative'], ok: 1, pourquoi: 'La question est rapportée après « je me demande », sans point d\'interrogation.' },
        { q: '« Personne ne m\'écoute. »', choix: ['Négation partielle', 'Négation totale', 'Tournure restrictive'], ok: 0, pourquoi: '« Personne… ne » : la négation porte sur la personne.' }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'fautes', type: 'qcm', titre: 'Les fautes qui coûtent cher',
      consigne: 'À l\'écrit, la langue compte sur toute la copie. Voici les confusions les plus fréquentes. Choisis la bonne forme.',
      questions: [
        { q: 'Le poète ___ voulu montrer la liberté.', choix: ['a', 'à'], ok: 0, pourquoi: '« A » est le verbe avoir : on peut dire « avait voulu ». « À » est une préposition.' },
        { q: 'Les personnages ___ disputent sans cesse.', choix: ['ce', 'se'], ok: 1, pourquoi: '« Se » est un pronom devant un verbe (se disputer). « Ce » accompagne un nom ou « est ».' },
        { q: 'Zilia écrit ___ lettres à Aza.', choix: ['ses', 'ces', 'c\'est'], ok: 0, pourquoi: '« Ses » = les siennes. « Ces » montre (ces lettres-là). « C\'est » = cela est.' },
        { q: 'L\'auteur cherche à ___ le lecteur.', choix: ['toucher', 'touché', 'touchait'], ok: 0, pourquoi: 'Après une préposition (à, de, pour), le verbe est à l\'infinitif. Test : remplace par « mordre » → « à mordre ».' },
        { q: 'Les arguments qu\'il a ___ sont convaincants.', choix: ['donné', 'donnés', 'donnée'], ok: 1, pourquoi: 'Avec avoir, le participe s\'accorde avec le COD placé avant : « qu\' » = les arguments, masculin pluriel.' },
        { q: 'Les héros ___ rendent visite au roi.', choix: ['leur', 'leurs', 'lui'], ok: 0, pourquoi: 'Devant un verbe, « leur » est un pronom et ne prend jamais de s.' },
        { q: 'Dans ce passage, Thérèse ___ terrifiée.', choix: ['et', 'est'], ok: 1, pourquoi: '« Est » = verbe être (« était »). « Et » relie deux éléments.' },
        { q: '___ quoi sert cette métaphore ?', choix: ['A', 'À'], ok: 1, pourquoi: 'Préposition « à », avec l\'accent même en majuscule.' }
      ] },
    /* 10 ----------------------------------------------------------------- */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : la grammaire en un coup d\'œil',
      consigne: 'À relire juste avant l\'oral.',
      sections: [
        { titre: 'Les propositions', lignes: [['Règle', '1 verbe conjugué = 1 proposition'], ['Juxtaposées', 'virgule, point-virgule, deux-points'], ['Coordonnées', 'mais, ou, et, donc, or, ni, car'], ['Subordonnée', 'dépend d\'une principale']] },
        { titre: 'Les subordonnées', lignes: [['Relative', 'pronom relatif + antécédent'], ['Complétive', '« que » sans antécédent, souvent COD'], ['Circonstancielle', 'temps, cause, but, conséquence, concession, condition, comparaison'], ['Interrogative indirecte', 'après demander, savoir, ignorer']] },
        { titre: 'La négation', lignes: [['Totale', 'ne… pas, ne… point'], ['Partielle', 'ne… jamais, plus, rien, personne, aucun'], ['Restrictive', 'ne… que = seulement']] },
        { titre: 'L\'interrogation', lignes: [['Totale', 'réponse oui ou non'], ['Partielle', 'qui, quand, où, pourquoi…'], ['Directe', 'avec « ? »'], ['Indirecte', 'rapportée, sans « ? »']] },
        { titre: 'Ma réponse à l\'oral', lignes: [['1', 'Je relis la phrase'], ['2', 'J\'identifie'], ['3', 'Je justifie avec un indice'], ['4', 'Je dis l\'effet si je peux']] },
        { titre: 'Les pièges de l\'écrit', lignes: [['a / à', 'avait ?'], ['et / est', 'était ?'], ['-er / -é', 'remplace par mordre / mordu'], ['leur', 'jamais de s devant un verbe']] }
      ] },
    /* 11 ----------------------------------------------------------------- */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Dix questions dans le désordre. 7 bonnes réponses pour valider.',
      questions: [
        { q: 'Combien de propositions dans : « Il dort ; il a froid ; il ne bouge pas » ?', choix: ['1', '2', '3'], ok: 2, pourquoi: 'Trois verbes conjugués : dort, a, bouge. Trois propositions juxtaposées.' },
        { q: '« Le texte que nous étudions est de Zola. » La subordonnée est…', choix: ['relative', 'complétive', 'circonstancielle'], ok: 0, pourquoi: '« Que » a pour antécédent « le texte ».' },
        { q: '« Il dit qu\'il a fait la guerre. » La subordonnée est…', choix: ['relative', 'complétive', 'interrogative indirecte'], ok: 1, pourquoi: '« Que » sans antécédent, COD de « dit ».' },
        { q: '« Je ne crains que le silence. »', choix: ['Négation totale', 'Négation partielle', 'Tournure restrictive'], ok: 2, pourquoi: 'Ne… que = seulement.' },
        { q: '« Quand vient le soir, ils se taisent. » La subordonnée exprime…', choix: ['le temps', 'la cause', 'le but'], ok: 0, pourquoi: '« Quand » introduit une circonstancielle de temps.' },
        { q: '« Sais-tu qui a écrit ce poème ? » contient…', choix: ['une interrogative indirecte', 'une relative', 'une négation'], ok: 0, pourquoi: '« Qui a écrit ce poème » est une question rapportée après « sais-tu ».' },
        { q: 'Les conjonctions de coordination sont…', choix: ['qui, que, dont, où', 'mais, ou, et, donc, or, ni, car', 'quand, si, comme, puisque'], ok: 1, pourquoi: 'Mais où est donc Ornicar ? La phrase pour s\'en souvenir.' },
        { q: '« Viens-tu ? » est une interrogation…', choix: ['totale', 'partielle', 'indirecte'], ok: 0, pourquoi: 'On répond par oui ou non.' },
        { q: 'Les héros qu\'il a ___ sont célèbres.', choix: ['créé', 'créés', 'créer'], ok: 1, pourquoi: 'COD « qu\' » (les héros) placé avant l\'auxiliaire avoir : accord au masculin pluriel.' },
        { q: 'Pour répondre à la question de grammaire, je dois…', choix: ['réciter une leçon', 'identifier et justifier avec un indice précis', 'paraphraser la phrase'], ok: 1, pourquoi: 'On nomme, on prouve avec un mot de la phrase, et si possible on dit l\'effet.' }
      ] }
  ]
};
