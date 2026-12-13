/* Module 6 — La littérature d'idées du XVIe au XVIIIe siècle. objet: 3 = « Littérature d'idées » dans OEUVRES.
   C'est l'œuvre qui sert pour l'essai à l'écrit. */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  chaine: '<rect x="4" y="24" width="20" height="14" rx="7"/><rect x="22" y="24" width="20" height="14" rx="7"/><path class="r" d="M44 31h4M52 24l6-6M52 38l6 6"/>',
  etoiles: '<circle cx="18" cy="40" r="8"/><circle cx="44" cy="20" r="5"/><path d="M50 44v8M46 48h8M10 12v6M7 15h6M30 52v4M28 54h4"/><path d="M8 52c10-10 30-26 50-36" stroke-dasharray="2 5"/>',
  lettre: '<rect x="8" y="14" width="48" height="36" rx="2"/><path d="M8 16l24 18 24-18"/><path d="M14 58c4-4 8 4 12 0s8 4 12 0" />'
});
window.MODULES['idees'] = {
  objet: 3,
  intro: 'Ici, les textes ne racontent pas une histoire : ils défendent des idées. C\'est l\'œuvre que tu utiliseras pour l\'essai, à l\'écrit. On commence par les outils de l\'argumentation, puis les trois œuvres.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'argumenter', type: 'cartes', titre: 'Les outils de l\'argumentation',
      consigne: 'Retourne les cartes. Ils te serviront deux fois : pour analyser les textes, et pour écrire ton essai.',
      items: [
        { recto: 'Thèse', svg: 'balance', verso: 'L\'idée principale que l\'auteur défend.', ex: 'La Boétie : les peuples sont esclaves parce qu\'ils acceptent de l\'être.', effet: 'Toujours la formuler en une phrase.' },
        { recto: 'Argument', svg: 'balance', verso: 'Une raison qui soutient la thèse.', ex: 'Un tyran seul ne peut rien sans ceux qui lui obéissent.', effet: 'Répond à la question « pourquoi ? ».' },
        { recto: 'Exemple', svg: 'livre', verso: 'Un fait précis, une situation, une référence qui illustre l\'argument.', ex: 'Les deux chiens de Lycurgue, chez La Boétie.', effet: 'Rend l\'argument concret et crédible.' },
        { recto: 'Concession', svg: 'dialogue', verso: 'On reconnaît une part de vérité à l\'adversaire, avant de le contredire.', ex: '« Certes…, mais… » ; « Il est vrai que…, cependant… »', effet: 'Montre qu\'on est juste, rend plus convaincant.' },
        { recto: 'Convaincre', svg: 'loupe', verso: 'Agir sur la raison : arguments, logique, preuves.', ex: 'Un raisonnement rigoureux.', effet: 'Le lecteur est d\'accord parce qu\'il comprend.' },
        { recto: 'Persuader', svg: 'masque', verso: 'Agir sur les émotions : images fortes, apostrophes, exclamations, questions rhétoriques.', ex: 'Interpeller le lecteur pour le faire réagir.', effet: 'Le lecteur est d\'accord parce qu\'il est touché.' },
        { recto: 'Le dialogue', svg: 'dialogue', verso: 'Les idées sont échangées entre personnages. Un maître explique, un élève questionne.', ex: 'Fontenelle et la Marquise.', effet: 'Rend les idées vivantes, faciles à suivre.' },
        { recto: 'Le roman épistolaire', svg: 'lettre', verso: 'Un roman fait de lettres. Le regard d\'un étranger permet de critiquer la société.', ex: 'Lettres d\'une Péruvienne, de Graffigny.', effet: 'Critique indirecte, sous couvert de naïveté.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'connecteurs', type: 'tri', titre: 'Ranger les connecteurs logiques',
      consigne: 'Ils structurent un raisonnement et ton essai. Range-les.',
      categories: ['Ajouter', 'Opposer, concéder', 'Cause', 'Conséquence'],
      items: [
        { t: 'de plus', c: 0 }, { t: 'en outre', c: 0 }, { t: 'par ailleurs', c: 0 },
        { t: 'mais', c: 1 }, { t: 'cependant', c: 1 }, { t: 'certes… mais', c: 1 }, { t: 'en revanche', c: 1 },
        { t: 'car', c: 2 }, { t: 'parce que', c: 2 }, { t: 'en effet', c: 2 },
        { t: 'donc', c: 3 }, { t: 'c\'est pourquoi', c: 3 }, { t: 'ainsi', c: 3 }
      ] },
    /* 3 · La Boétie ------------------------------------------------------- */
    { id: 'laboetie', oeuvre: 0, type: 'lecon', titre: 'Discours de la servitude volontaire (Étienne de La Boétie)',
      consigne: 'Parcours : « Défendre » et « entretenir » la liberté.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Étienne de La Boétie écrit ce texte vers 1548, très jeune (autour de 18 ans), en pleine Renaissance. Il est le grand ami de Montaigne. Le texte circule d\'abord en secret, puis est publié après sa mort.' },
        { titre: 'La question de départ', texte: 'Comment est-il possible que tant d\'hommes obéissent à un seul, le tyran, qui n\'a de pouvoir que celui qu\'on lui donne ?' },
        { titre: 'Les grandes idées', liste: [
          'La servitude est volontaire : le peuple se soumet lui-même.',
          'Le remède est simple : ne plus soutenir le tyran. Sans appui, il s\'effondre « comme un grand colosse à qui on a dérobé sa base ».',
          'Première cause : la coutume. On naît dans la servitude, on s\'y habitue, on oublie la liberté.',
          'Deuxième cause : les divertissements. Jeux, spectacles, fêtes endorment le peuple.',
          'Troisième cause : la chaîne des complices. Quelques proches du tyran tiennent d\'autres gens, qui en tiennent d\'autres : chacun profite un peu du système.'] },
        { titre: 'Comment il argumente', liste: ['Il interpelle son lecteur, avec indignation (apostrophes, exclamations).', 'Il raisonne : questions, hypothèses, logique.', 'Il donne des exemples tirés de l\'Antiquité et des images frappantes (les deux chiens de Lycurgue, élevés différemment).'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'La Boétie montre que le tyran ne tient que par l\'obéissance des peuples : il suffit de cesser de le servir pour être libre. Son discours invite à défendre sa liberté, et à l\'entretenir contre l\'habitude.' }
      ] },
    { id: 'laboetie-quiz', oeuvre: 0, type: 'qcm', titre: 'Quiz : La Boétie',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Que signifie « servitude volontaire » ?', choix: ['Un travail bénévole', 'Le fait d\'accepter soi-même d\'être soumis', 'Une armée de volontaires'], ok: 1, pourquoi: 'Le peuple consent à sa propre soumission.' },
        { q: 'Selon La Boétie, comment se libérer du tyran ?', choix: ['Le tuer', 'Cesser de le servir', 'Fuir à l\'étranger'], ok: 1, pourquoi: '« Soyez résolus de ne servir plus, et vous voilà libres. »' },
        { q: 'Quelle est la première cause de la servitude ?', choix: ['La coutume, l\'habitude', 'La peur des armes', 'La faim'], ok: 0, pourquoi: 'On s\'habitue à ce qu\'on a toujours connu.' },
        { q: 'À quoi servent les jeux et les spectacles, selon lui ?', choix: ['À éduquer le peuple', 'À endormir le peuple et le détourner de sa liberté', 'À enrichir l\'État'], ok: 1, pourquoi: 'Une idée qui fait penser aux divertissements d\'aujourd\'hui : un bon point de départ pour un essai.' },
        { q: 'Quel ami célèbre de La Boétie a fait connaître son texte ?', choix: ['Montaigne', 'Molière', 'Voltaire'], ok: 0, pourquoi: 'Montaigne, auteur des Essais.' }
      ] },
    /* 4 · Fontenelle ------------------------------------------------------ */
    { id: 'fontenelle', oeuvre: 1, type: 'lecon', titre: 'Entretiens sur la pluralité des mondes (Fontenelle)',
      consigne: 'Parcours : Le goût de la science. Seuls les trois premiers soirs sont au programme.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Fontenelle publie ce texte en 1686. À cette époque, l\'idée de Copernic (la Terre tourne autour du Soleil) n\'est pas encore admise par tous. Fontenelle veut rendre la science accessible et agréable.' },
        { titre: 'La situation', texte: 'Un philosophe se promène le soir dans un parc avec une Marquise, curieuse et intelligente. Sous les étoiles, il lui explique l\'univers, soir après soir.' },
        { titre: 'Les trois premiers soirs', liste: [
          'Premier soir : la Terre est une planète qui tourne sur elle-même et autour du Soleil. Le philosophe compare la nature à un spectacle d\'opéra, dont on ne voit pas les machines.',
          'Deuxième soir : la Lune est une terre, et elle pourrait être habitée.',
          'Troisième soir : les particularités du monde de la Lune, et l\'idée que les autres planètes sont peut-être habitées aussi.'] },
        { titre: 'Comment il argumente', liste: ['Le dialogue : les questions de la Marquise sont celles du lecteur.', 'Des comparaisons simples et drôles pour expliquer des idées savantes.', 'Le ton galant et léger : la science devient une conversation de salon.', 'L\'éloge de la curiosité et du doute, contre les idées reçues.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Avec ses Entretiens, Fontenelle fait de la science une conversation élégante : grâce au dialogue et aux comparaisons, il donne à la Marquise, et au lecteur, le goût de comprendre l\'univers.' }
      ] },
    { id: 'fontenelle-quiz', oeuvre: 1, type: 'qcm', titre: 'Quiz : Fontenelle',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Avec qui le philosophe discute-t-il ?', choix: ['Un roi', 'Une Marquise', 'Un astronome'], ok: 1, pourquoi: 'Une femme curieuse, à une époque où l\'on pensait que la science n\'était pas pour les femmes.' },
        { q: 'Quelle idée défend le premier soir ?', choix: ['La Terre est au centre de l\'univers', 'La Terre tourne autour du Soleil', 'Les étoiles sont fixes et peintes'], ok: 1, pourquoi: 'Le système de Copernic.' },
        { q: 'À quoi le philosophe compare-t-il la nature ?', choix: ['À un opéra, avec ses machines cachées', 'À une horloge cassée', 'À un livre fermé'], ok: 0, pourquoi: 'On voit le spectacle, le savant cherche les machines.' },
        { q: 'Pourquoi choisir la forme du dialogue ?', choix: ['Pour rendre la science vivante et facile à suivre', 'Pour écrire une pièce de théâtre', 'Pour cacher ses idées'], ok: 0, pourquoi: 'Les questions de la Marquise guident le lecteur.' },
        { q: 'Combien de soirs sont au programme ?', choix: ['Les trois premiers', 'Tous', 'Seulement le dernier'], ok: 0, pourquoi: 'Les trois premiers soirs.' }
      ] },
    /* 5 · Graffigny ------------------------------------------------------- */
    { id: 'graffigny', oeuvre: 2, type: 'lecon', titre: 'Lettres d\'une Péruvienne (Françoise de Graffigny)',
      consigne: 'Parcours : Un nouvel univers s\'est offert à mes yeux.',
      blocs: [
        { titre: 'L\'autrice et l\'époque', texte: 'Françoise de Graffigny publie ce roman en 1747, au siècle des Lumières. Il connaît un immense succès dans toute l\'Europe.' },
        { titre: 'L\'histoire en bref', liste: [
          'Zilia, jeune princesse inca, est enlevée par les Espagnols le jour de son mariage avec Aza.',
          'Elle est ensuite prise par des Français et emmenée en France par Déterville, un officier qui tombe amoureux d\'elle.',
          'Elle écrit à Aza, d\'abord avec des quipos (cordelettes à nœuds), puis en français, qu\'elle apprend.',
          'Elle découvre la France avec des yeux neufs et en critique les défauts.',
          'Aza l\'abandonne pour une Espagnole. Zilia refuse pourtant d\'épouser Déterville : elle lui offre son amitié et choisit de vivre libre.'] },
        { titre: 'Ce que critique Zilia', liste: ['La vanité, le luxe, l\'apparence.', 'La politesse hypocrite.', 'L\'éducation des femmes, négligée : on les élève pour plaire, pas pour penser.'] },
        { titre: 'Thèmes et parcours', liste: ['Le regard étranger : ce qui nous paraît normal devient étrange.', 'La condition des femmes et leur indépendance.', 'Un nouvel univers s\'est offert à mes yeux : la découverte, l\'apprentissage, l\'émancipation.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'À travers les lettres de Zilia, une jeune Inca arrivée en France, Graffigny fait voir la société française de l\'extérieur et en critique la vanité, surtout le sort réservé aux femmes ; à la fin, Zilia choisit sa liberté.' }
      ] },
    { id: 'graffigny-quiz', oeuvre: 2, type: 'qcm', titre: 'Quiz : Graffigny',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Qui est Zilia ?', choix: ['Une princesse inca', 'Une marquise française', 'Une religieuse'], ok: 0, pourquoi: 'Elle vient du Pérou, l\'empire inca.' },
        { q: 'À qui écrit-elle ?', choix: ['À Déterville', 'À Aza, son fiancé', 'À sa mère'], ok: 1, pourquoi: 'À Aza, dont elle a été séparée.' },
        { q: 'Que sont les quipos ?', choix: ['Des cordelettes à nœuds, une écriture inca', 'Des bijoux', 'Des lettres françaises'], ok: 0, pourquoi: 'Le premier moyen d\'écrire de Zilia.' },
        { q: 'Pourquoi le regard de Zilia est-il utile pour critiquer la France ?', choix: ['Elle est étrangère : elle voit ce que les Français ne voient plus', 'Elle déteste la France', 'Elle est reine'], ok: 0, pourquoi: 'Le regard étranger, comme dans les Lettres persanes de Montesquieu.' },
        { q: 'Comment finit le roman ?', choix: ['Zilia épouse Déterville', 'Zilia choisit l\'amitié et une vie indépendante', 'Zilia retourne au Pérou avec Aza'], ok: 1, pourquoi: 'Une fin très moderne pour l\'époque.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : la littérature d\'idées',
      consigne: 'Les outils et les trois œuvres.',
      sections: [
        { titre: 'Argumenter', lignes: [['Thèse', 'l\'idée défendue'], ['Argument', 'la raison'], ['Exemple', 'le fait précis'], ['Concession', 'certes…, mais…']] },
        { titre: 'Convaincre et persuader', lignes: [['Convaincre', 'la raison'], ['Persuader', 'les émotions'], ['Délibérer', 'peser le pour et le contre']] },
        { titre: 'La Boétie', lignes: [['Vers 1548', 'Renaissance'], ['Thèse', 'la servitude est volontaire'], ['Causes', 'coutume, divertissements, complices'], ['Parcours', '« Défendre » et « entretenir » la liberté']] },
        { titre: 'Fontenelle', lignes: [['1686', 'dialogue'], ['Idée', 'la Terre tourne, autres mondes habités ?'], ['Image', 'la nature comme un opéra'], ['Parcours', 'Le goût de la science']] },
        { titre: 'Graffigny', lignes: [['1747', 'roman épistolaire'], ['Zilia', 'princesse inca'], ['Critique', 'vanité, sort des femmes'], ['Parcours', 'Un nouvel univers s\'est offert à mes yeux']] }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Argumentation et ton œuvre. 70 % pour valider.',
      questions: [
        { q: 'L\'idée principale défendue par un auteur s\'appelle…', choix: ['l\'argument', 'la thèse', 'l\'exemple'], ok: 1, pourquoi: 'La thèse.' },
        { q: '« Certes…, mais… » introduit…', choix: ['une concession', 'une conséquence', 'une cause'], ok: 0, pourquoi: 'On admet, puis on contredit.' },
        { q: 'Persuader, c\'est agir sur…', choix: ['la raison', 'les émotions', 'la grammaire'], ok: 1, pourquoi: 'Convaincre = raison ; persuader = émotions.' },
        { q: 'Lequel exprime une conséquence ?', choix: ['car', 'donc', 'cependant'], ok: 1, pourquoi: '« Donc ».' },
        { q: 'Un roman fait de lettres est…', choix: ['épistolaire', 'épique', 'lyrique'], ok: 0, pourquoi: 'Épistolaire, du latin epistola, la lettre.' },
        { oeuvre: 0, q: 'Pour La Boétie, le tyran tient grâce à…', choix: ['sa force personnelle', 'l\'obéissance du peuple', 'la magie'], ok: 1, pourquoi: 'Sans soutien, il s\'effondre.' },
        { oeuvre: 0, q: 'Les divertissements, selon La Boétie…', choix: ['libèrent le peuple', 'endorment le peuple', 'n\'ont aucun effet'], ok: 1, pourquoi: 'Un piège pour détourner de la liberté.' },
        { oeuvre: 1, q: 'Fontenelle explique la science à…', choix: ['une Marquise', 'un roi', 'des élèves'], ok: 0, pourquoi: 'Dans un parc, le soir.' },
        { oeuvre: 1, q: 'Le deuxième soir porte sur…', choix: ['la Lune, une terre peut-être habitée', 'le Soleil', 'les comètes'], ok: 0, pourquoi: 'La Lune comme un autre monde.' },
        { oeuvre: 2, q: 'Zilia critique notamment…', choix: ['l\'éducation négligée des femmes', 'la cuisine française', 'le climat'], ok: 0, pourquoi: 'On élève les femmes pour plaire, pas pour penser.' },
        { oeuvre: 2, q: 'À la fin, Zilia…', choix: ['se marie', 'choisit de vivre libre', 'entre au couvent'], ok: 1, pourquoi: 'Elle refuse Déterville mais garde son amitié.' }
      ] }
  ]
};
