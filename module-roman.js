/* Module 3 — Roman et récit du Moyen Âge au XXIe siècle.
   objet: 0 renvoie à « Roman et récit » dans OEUVRES (plan.js).
   Les activités marquées oeuvre: 0, 1 ou 2 portent sur une œuvre précise :
   celle choisie par l'élève compte pour le bac, les autres deviennent des bonus. */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  masque: '<path d="M10 12c14 4 30 4 44 0v18c0 14-10 24-22 24S10 44 10 30z"/><path d="M20 26c3-2 7-2 10 0M34 26c3-2 7-2 10 0"/><path d="M22 40c6 5 14 5 20 0"/>'
});
window.MODULES['roman'] = {
  objet: 0,
  intro: 'D\'abord les outils pour analyser n\'importe quel récit, puis l\'essentiel de chaque œuvre au programme. Seule l\'œuvre de ta classe compte dans ta progression : les deux autres restent en bonus de culture générale.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'outils-recit', type: 'cartes', titre: 'Les outils pour analyser un récit',
      consigne: 'Retourne les cartes. Ce vocabulaire sert pour l\'explication et le commentaire.',
      items: [
        { recto: 'Narrateur', svg: 'dialogue', verso: 'Celui qui raconte (pas l\'auteur !). Interne au récit s\'il est un personnage (« je »), externe sinon (« il »).', ex: 'Dans Pluie et vent sur Télumée Miracle, c\'est Télumée qui raconte sa vie.', effet: 'Toujours se demander : qui raconte, et avec quelle distance ?' },
        { recto: 'Point de vue omniscient', svg: 'loupe', verso: 'Le narrateur sait tout : pensées de tous les personnages, passé, avenir.', ex: 'Zola, dans Thérèse Raquin, entre dans l\'esprit de Thérèse comme dans celui de Laurent.', effet: 'Permet d\'analyser les personnages comme un savant.' },
        { recto: 'Point de vue interne', svg: 'loupe', verso: 'On voit à travers les yeux d\'un seul personnage, avec ses limites.', ex: '« Elle vit la barque s\'éloigner… »', effet: 'Crée de l\'empathie, du suspense.' },
        { recto: 'Point de vue externe', svg: 'loupe', verso: 'Le narrateur montre de l\'extérieur, comme une caméra, sans entrer dans les pensées.', ex: 'Une scène décrite seulement par les gestes.', effet: 'Mystère, objectivité, froideur.' },
        { recto: 'Passé simple et imparfait', svg: 'livre', verso: 'Le passé simple fait avancer l\'action (actions de premier plan). L\'imparfait décrit le décor, l\'habitude, la durée (arrière-plan).', ex: '« Il pleuvait (décor). Soudain, elle entra (action). »', effet: 'Repérer le basculement entre les deux, c\'est repérer un événement.' },
        { recto: 'Discours rapporté', svg: 'dialogue', verso: 'Direct (guillemets, tirets), indirect (« il dit que… »), indirect libre (les paroles se mêlent au récit, sans verbe introducteur).', ex: 'Indirect libre : « Elle hésitait. Pourquoi partir maintenant ? »', effet: 'Le libre fait entendre la pensée du personnage de l\'intérieur.' },
        { recto: 'Portrait et description', svg: 'surligneur', verso: 'Pause dans le récit pour montrer un personnage ou un lieu. Regarde l\'ordre (de loin à près, de haut en bas) et les sens mobilisés.', ex: 'Le passage du Pont-Neuf, sombre et humide, au début de Thérèse Raquin.', effet: 'Le décor annonce souvent le destin des personnages.' },
        { recto: 'Registres', svg: 'masque', verso: 'Le ton du texte et l\'émotion qu\'il cherche : tragique, pathétique (pitié), épique (grandeur héroïque), lyrique (sentiments), comique, fantastique, réaliste…', ex: 'Le Pont de l\'Épée chez Chrétien de Troyes : registre épique et merveilleux.', effet: 'Nommer le registre aide à dire l\'effet sur le lecteur.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'qcm-recit', type: 'qcm', titre: 'Les outils du récit : quiz',
      consigne: 'Cinq questions pour vérifier.',
      questions: [
        { q: 'Le narrateur et l\'auteur sont toujours la même personne.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'L\'auteur écrit ; le narrateur est une voix à l\'intérieur du livre. Même dans un récit à la première personne, Télumée n\'est pas Simone Schwarz-Bart.' },
        { q: '« Le soir tombait. Tout à coup, un cri retentit. » Quel temps marque l\'événement ?', choix: ['L\'imparfait', 'Le passé simple'], ok: 1, pourquoi: '« Retentit » au passé simple rompt le décor à l\'imparfait.' },
        { q: '« Elle se tut. Comment avait-il pu mentir ainsi ? » La deuxième phrase est…', choix: ['du discours direct', 'du discours indirect libre', 'du discours indirect'], ok: 1, pourquoi: 'La pensée du personnage se glisse dans le récit, sans guillemets ni verbe introducteur.' },
        { q: 'Un texte qui veut faire naître la pitié relève du registre…', choix: ['épique', 'pathétique', 'comique'], ok: 1, pourquoi: 'Pathétique vient du grec pathos, la souffrance.' },
        { q: 'Le narrateur qui connaît les pensées de tous les personnages adopte un point de vue…', choix: ['interne', 'externe', 'omniscient'], ok: 2, pourquoi: 'Omniscient : qui sait tout.' }
      ] },
    /* 3 · Chrétien de Troyes ---------------------------------------------- */
    { id: 'charrette', oeuvre: 0, type: 'lecon', titre: 'Le Chevalier de la charrette (Chrétien de Troyes)',
      consigne: 'Parcours : Héroïsme et amour. Lis la fiche, puis fais le quiz qui suit.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Chrétien de Troyes écrit ce roman en vers (octosyllabes) vers 1177-1181, pour Marie de Champagne. C\'est l\'un des premiers romans de chevalerie de la littérature française, au cœur de l\'univers du roi Arthur.' },
        { titre: 'L\'histoire en bref', liste: [
          'La reine Guenièvre, épouse d\'Arthur, est enlevée par Méléagant et emmenée au royaume de Gorre, d\'où personne ne revient.',
          'Un chevalier part à sa recherche. Pour avancer, il accepte, après une courte hésitation, de monter dans une charrette d\'infamie, réservée aux criminels : il se déshonore par amour.',
          'Il traverse des épreuves merveilleuses, comme le Pont de l\'Épée, une lame tranchante qu\'il franchit mains et pieds nus.',
          'On n\'apprend son nom que tard dans le récit : Lancelot du Lac.',
          'Il délivre la reine, mais elle l\'accueille d\'abord froidement, car il a hésité avant de monter dans la charrette.',
          'Lors d\'un tournoi, la reine lui fait demander de combattre « au pis », le plus mal possible : il obéit, et accepte d\'être moqué.',
          'Après bien des péripéties, Lancelot tue Méléagant en combat.'] },
        { titre: 'Personnages', liste: ['Lancelot : chevalier parfait, entièrement soumis à la dame qu\'il aime.', 'Guenièvre : la reine, la « dame » à qui il obéit.', 'Gauvain : neveu d\'Arthur, modèle de chevalier « raisonnable », qui refuse la charrette.', 'Méléagant : le ravisseur, chevalier orgueilleux et déloyal.'] },
        { titre: 'Thèmes et parcours', liste: ['L\'amour courtois (la fin\'amor) : le chevalier sert sa dame comme un vassal sert son seigneur.', 'Le conflit entre l\'honneur du chevalier et l\'amour : la charrette en est le symbole.', 'Le merveilleux : épreuves, ponts, lit périlleux, objets magiques.', 'Héroïsme et amour : l\'amour rend Lancelot plus fort, mais aussi humilié.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans ce roman, Chrétien de Troyes invente un héros pour qui l\'amour passe avant l\'honneur : Lancelot accepte la honte de la charrette et du tournoi pour obéir à Guenièvre, et devient ainsi le modèle du chevalier amoureux.' }
      ] },
    { id: 'charrette-quiz', oeuvre: 0, type: 'qcm', titre: 'Quiz : Le Chevalier de la charrette',
      consigne: 'Six questions.',
      questions: [
        { q: 'Pourquoi monter dans la charrette est-il une honte ?', choix: ['Elle est sale', 'Elle servait à transporter les condamnés', 'Elle appartient à Méléagant'], ok: 1, pourquoi: 'C\'était le véhicule des criminels exposés à la foule : y monter, c\'est perdre son honneur.' },
        { q: 'Pourquoi Guenièvre accueille-t-elle froidement Lancelot ?', choix: ['Il est arrivé en retard', 'Il a hésité avant de monter dans la charrette', 'Il a refusé de se battre'], ok: 1, pourquoi: 'Pour la dame courtoise, même une seconde d\'hésitation est un manque d\'amour.' },
        { q: 'Que demande la reine pendant le tournoi ?', choix: ['De gagner', 'De combattre « au pis », le plus mal possible', 'De quitter le tournoi'], ok: 1, pourquoi: 'Elle teste son obéissance absolue. Lancelot accepte d\'être ridiculisé.' },
        { q: 'Le Pont de l\'Épée appartient au registre…', choix: ['comique', 'merveilleux et épique', 'réaliste'], ok: 1, pourquoi: 'Une épreuve surnaturelle, une prouesse héroïque.' },
        { q: 'Dans quel type de vers le roman est-il écrit ?', choix: ['Alexandrins', 'Octosyllabes', 'Vers libres'], ok: 1, pourquoi: 'Le roman médiéval est écrit en octosyllabes rimés.' },
        { q: 'L\'amour courtois, c\'est…', choix: ['un amour égal entre deux jeunes gens', 'le service d\'une dame par un chevalier, comme un vassal sert son seigneur', 'un mariage arrangé'], ok: 1, pourquoi: 'La dame est placée au-dessus ; le chevalier la sert et se dépasse pour elle.' }
      ] },
    /* 4 · Zola ------------------------------------------------------------ */
    { id: 'therese', oeuvre: 1, type: 'lecon', titre: 'Thérèse Raquin (Émile Zola)',
      consigne: 'Parcours : Anatomie des passions. Lis la fiche, puis fais le quiz.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Émile Zola publie ce roman en 1867, quelques années avant sa grande série des Rougon-Macquart. Il veut étudier les êtres humains avec la rigueur d\'un scientifique : c\'est le naturalisme.' },
        { titre: 'L\'histoire en bref', liste: [
          'Thérèse est mariée à son cousin Camille, enfant maladif et gâté par sa mère, Madame Raquin. Ils tiennent une petite mercerie dans le sombre passage du Pont-Neuf, à Paris.',
          'Thérèse devient la maîtresse de Laurent, un ami de Camille, paresseux et sensuel.',
          'Les amants noient Camille dans la Seine en simulant un accident de barque. Camille mord Laurent au cou en se débattant.',
          'Ils se marient, mais le souvenir du noyé les hante : hallucinations, peur, haine l\'un de l\'autre.',
          'Madame Raquin, devenue paralysée et muette, découvre la vérité et assiste, impuissante, à leur déchéance.',
          'À la fin, chacun veut tuer l\'autre ; ils se suicident ensemble sous le regard de la vieille femme.'] },
        { titre: 'Personnages', liste: ['Thérèse : passionnée, étouffée par une vie terne.', 'Laurent : sanguin, guidé par ses désirs, puis rongé par la peur.', 'Camille : le mari faible, qui revient comme un fantôme dans leur esprit.', 'Madame Raquin : la mère, témoin muet et juge.'] },
        { titre: 'Thèmes et parcours', liste: ['La passion vue comme une force physique : les « nerfs » et le « sang » des personnages.', 'Le remords comme une maladie du corps : visions, cicatrice de la morsure, insomnies.', 'Le décor qui enferme : le passage humide et sombre.', 'Anatomie des passions : Zola dissèque ses personnages comme un médecin.'] },
        { titre: 'Une phrase clé de la préface (1868)', exemple: '« J\'ai simplement fait sur deux corps vivants le travail analytique que les chirurgiens font sur des cadavres. »' },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans Thérèse Raquin, Zola observe comme un scientifique deux amants poussés au meurtre par la passion, puis détruits par le remords : la passion y apparaît comme une force du corps qui mène à la folie.' }
      ] },
    { id: 'therese-quiz', oeuvre: 1, type: 'qcm', titre: 'Quiz : Thérèse Raquin',
      consigne: 'Six questions.',
      questions: [
        { q: 'Où vivent Thérèse, Camille et Madame Raquin ?', choix: ['Dans un château en Normandie', 'Dans une mercerie du passage du Pont-Neuf à Paris', 'Dans une ferme'], ok: 1, pourquoi: 'Un lieu sombre et humide, presque une tombe, qui annonce le drame.' },
        { q: 'Comment Camille meurt-il ?', choix: ['De maladie', 'Noyé par Laurent lors d\'une promenade en barque', 'Dans un duel'], ok: 1, pourquoi: 'Le meurtre est maquillé en accident.' },
        { q: 'Quelle trace physique le crime laisse-t-il sur Laurent ?', choix: ['Une morsure au cou', 'Une jambe cassée', 'Aucune'], ok: 0, pourquoi: 'La cicatrice de la morsure de Camille brûle Laurent : le remords s\'inscrit dans le corps.' },
        { q: 'Que devient Madame Raquin ?', choix: ['Elle part en voyage', 'Paralysée et muette, elle assiste à la chute du couple', 'Elle dénonce le couple à la police'], ok: 1, pourquoi: 'Elle sait, mais ne peut plus parler : un regard qui juge.' },
        { q: 'Le mouvement littéraire de Zola s\'appelle…', choix: ['le romantisme', 'le naturalisme', 'le surréalisme'], ok: 1, pourquoi: 'Le naturalisme applique au roman la méthode des sciences.' },
        { q: 'Pour Zola, ses personnages sont avant tout dominés par…', choix: ['leur raison', 'leurs nerfs et leur sang', 'la religion'], ok: 1, pourquoi: 'La préface parle de personnages « souverainement dominés par leurs nerfs et leur sang ».' }
      ] },
    /* 5 · Schwarz-Bart ---------------------------------------------------- */
    { id: 'telumee', oeuvre: 2, type: 'lecon', titre: 'Pluie et vent sur Télumée Miracle (Simone Schwarz-Bart)',
      consigne: 'Parcours : Tisser les mémoires, habiter le monde. Lis la fiche, puis fais le quiz.',
      blocs: [
        { titre: 'L\'autrice et l\'époque', texte: 'Simone Schwarz-Bart, écrivaine guadeloupéenne, publie ce roman en 1972. Il se déroule en Guadeloupe, dans les campagnes, après l\'abolition de l\'esclavage, dont la mémoire pèse encore sur les vies.' },
        { titre: 'L\'histoire en bref', liste: [
          'Devenue vieille, Télumée raconte sa vie et celle des femmes de sa famille, les Lougandor.',
          'Elle est élevée par sa grand-mère Toussine, surnommée Reine Sans Nom, à Fond-Zombi. Cette grand-mère lui transmet sa sagesse et sa force.',
          'Elle travaille comme domestique chez une riche famille de Blancs créoles, où elle subit le mépris.',
          'Elle vit un grand amour avec Élie, qui sombre peu à peu dans l\'alcool et la violence, puis la quitte.',
          'Elle trouve la paix auprès d\'Amboise, puis le perd.',
          'Malgré les épreuves, la « pluie » et le « vent » de la vie, elle reste debout : c\'est ce qui lui vaut le surnom de Télumée Miracle.'] },
        { titre: 'Personnages', liste: ['Télumée : la narratrice, qui apprend à résister au malheur.', 'Reine Sans Nom : la grand-mère, figure de dignité et de transmission.', 'Élie : l\'amour de jeunesse, brisé par la misère.', 'Amboise : un homme sage, compagnon de la seconde partie de sa vie.'] },
        { titre: 'Thèmes et parcours', liste: ['La transmission entre femmes : une lignée qui se tient debout.', 'La mémoire de l\'esclavage et la misère des travailleurs de la canne.', 'La résilience : ne pas se laisser abattre par la souffrance.', 'Une langue poétique, nourrie de proverbes et d\'images créoles : tisser les mémoires, habiter le monde.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans ce roman, Simone Schwarz-Bart donne la parole à une vieille femme guadeloupéenne qui raconte comment, de génération en génération, les femmes de sa famille ont résisté au malheur : un récit de mémoire et de dignité.' }
      ] },
    { id: 'telumee-quiz', oeuvre: 2, type: 'qcm', titre: 'Quiz : Pluie et vent sur Télumée Miracle',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Où se déroule le roman ?', choix: ['En Martinique', 'En Guadeloupe', 'À Paris'], ok: 1, pourquoi: 'Dans les campagnes de Guadeloupe, l\'île natale de l\'autrice.' },
        { q: 'Qui raconte l\'histoire ?', choix: ['Un narrateur extérieur', 'Télumée elle-même, devenue âgée', 'Sa grand-mère'], ok: 1, pourquoi: 'Un récit à la première personne, qui regarde la vie entière.' },
        { q: 'Qui est Reine Sans Nom ?', choix: ['La patronne de Télumée', 'Sa grand-mère, qui l\'élève et lui transmet sa force', 'Une reine africaine'], ok: 1, pourquoi: 'Toussine, la grand-mère : la transmission entre femmes est au cœur du roman.' },
        { q: 'Que signifient « la pluie et le vent » du titre ?', choix: ['La météo des Antilles', 'Les épreuves de la vie', 'Un voyage en mer'], ok: 1, pourquoi: 'Une image des malheurs que Télumée traverse sans tomber.' },
        { q: 'Le parcours associé s\'intitule…', choix: ['Héroïsme et amour', 'Tisser les mémoires, habiter le monde', 'Anatomie des passions'], ok: 1, pourquoi: 'Mémoire familiale, mémoire de l\'esclavage, et façon d\'habiter son île.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : le roman et le récit',
      consigne: 'Les trois œuvres et les outils, sur une page.',
      sections: [
        { titre: 'Le Chevalier de la charrette', lignes: [['Quand', 'vers 1177-1181, en octosyllabes'], ['Héros', 'Lancelot, au service de Guenièvre'], ['Symbole', 'la charrette d\'infamie'], ['Parcours', 'Héroïsme et amour']] },
        { titre: 'Thérèse Raquin', lignes: [['Quand', '1867, naturalisme'], ['Crime', 'la noyade de Camille'], ['Symbole', 'la morsure, le portrait, le passage sombre'], ['Parcours', 'Anatomie des passions']] },
        { titre: 'Pluie et vent sur Télumée Miracle', lignes: [['Quand', '1972, Guadeloupe'], ['Narratrice', 'Télumée, âgée'], ['Figure', 'Reine Sans Nom, la grand-mère'], ['Parcours', 'Tisser les mémoires, habiter le monde']] },
        { titre: 'Outils du récit', lignes: [['Narrateur', 'qui raconte ?'], ['Point de vue', 'interne, externe, omniscient'], ['Temps', 'passé simple = action, imparfait = décor'], ['Paroles', 'direct, indirect, indirect libre']] },
        { titre: 'Registres', lignes: [['Épique', 'grandeur héroïque'], ['Pathétique', 'pitié'], ['Tragique', 'destin implacable'], ['Lyrique', 'sentiments personnels']] }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Le bilan porte sur les outils du récit et sur ton œuvre (toutes les œuvres si tu ne l\'as pas encore choisie). 70 % pour valider.',
      questions: [
        { q: 'Le narrateur interne raconte…', choix: ['comme une caméra', 'à travers les yeux d\'un personnage', 'en sachant tout'], ok: 1, pourquoi: 'Point de vue interne : un seul regard.' },
        { q: 'Quel temps fait avancer l\'action ?', choix: ['L\'imparfait', 'Le passé simple', 'Le présent de vérité générale'], ok: 1, pourquoi: 'Le passé simple, temps des actions de premier plan.' },
        { oeuvre: 0, q: 'Qui monte dans la charrette d\'infamie ?', choix: ['Gauvain', 'Lancelot', 'Méléagant'], ok: 1, pourquoi: 'Lancelot, par amour pour Guenièvre.' },
        { oeuvre: 1, q: 'Dans Thérèse Raquin, les amants…', choix: ['fuient en Italie', 'noient Camille', 'se séparent'], ok: 1, pourquoi: 'Lors d\'une promenade en barque sur la Seine.' },
        { oeuvre: 2, q: 'Télumée est élevée par…', choix: ['sa mère', 'sa grand-mère, Reine Sans Nom', 'ses patrons'], ok: 1, pourquoi: 'La transmission entre femmes Lougandor.' },
        { oeuvre: 1, q: 'Le naturalisme, c\'est…', choix: ['étudier l\'humain comme un scientifique', 'rêver d\'un monde idéal', 'écrire seulement sur la nature'], ok: 0, pourquoi: 'Zola applique la méthode scientifique au roman.' },
        { q: '« Elle hésita. Fallait-il vraiment partir ? » est du discours…', choix: ['direct', 'indirect libre', 'indirect'], ok: 1, pourquoi: 'La question du personnage se fond dans la narration.' },
        { oeuvre: 0, q: 'L\'amour courtois place la dame…', choix: ['au-dessus du chevalier', 'à égalité', 'sous l\'autorité du chevalier'], ok: 0, pourquoi: 'Le chevalier la sert comme un vassal.' },
        { q: 'Le registre qui suscite la pitié est…', choix: ['comique', 'pathétique', 'épique'], ok: 1, pourquoi: 'Pathétique.' },
        { oeuvre: 1, q: 'Le parcours associé à Zola est…', choix: ['Anatomie des passions', 'Héroïsme et amour', 'Émancipations créatrices'], ok: 0, pourquoi: 'Les passions disséquées comme un corps.' }
      ] }
  ]
};
