/* Module 4 — Le théâtre du XVIIe au XXIe siècle. objet: 1 = « Théâtre » dans OEUVRES. */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  masque: '<path d="M10 12c14 4 30 4 44 0v18c0 14-10 24-22 24S10 44 10 30z"/><path d="M20 26c3-2 7-2 10 0M34 26c3-2 7-2 10 0"/><path d="M22 40c6 5 14 5 20 0"/>',
  bulle: '<path d="M8 10h48v32H30l-12 10V42H8z"/><path d="M18 22h28M18 30h18"/>',
  oreille: '<path d="M22 44c-4-4-8-10-8-18a18 18 0 0 1 36 0c0 10-10 12-10 20a8 8 0 0 1-14 4"/><path d="M26 28a6 6 0 0 1 12 0c0 4-4 5-4 9"/>'
});
window.MODULES['theatre'] = {
  objet: 1,
  intro: 'Un texte de théâtre est fait pour être joué : on lit les paroles, mais aussi les silences, les gestes, les didascalies. D\'abord le vocabulaire indispensable, puis l\'essentiel de chaque pièce.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'vocabulaire', type: 'cartes', titre: 'Le vocabulaire du théâtre',
      consigne: 'Retourne les cartes. Ces mots reviennent dans presque toutes les explications.',
      items: [
        { recto: 'Réplique', svg: 'bulle', verso: 'Ce que dit un personnage avant qu\'un autre ne prenne la parole.', ex: 'Un échange de répliques rapides donne du rythme.', effet: 'Le rythme des répliques montre la tension.' },
        { recto: 'Tirade', svg: 'bulle', verso: 'Une longue réplique d\'un personnage devant d\'autres personnages.', ex: 'La tirade de Perdican : « Tous les hommes sont menteurs… » (Musset)', effet: 'Moment fort : colère, déclaration, argumentation.' },
        { recto: 'Monologue', svg: 'bulle', verso: 'Un personnage seul en scène parle (il se parle à lui-même).', ex: 'Le héros hésite entre deux choix.', effet: 'Le spectateur entre dans ses pensées.' },
        { recto: 'Aparté', svg: 'oreille', verso: 'Une réplique que le personnage dit pour lui-même ou pour le public, sans que les autres l\'entendent.', ex: 'Un valet qui glisse au public ce qu\'il pense vraiment de son maître.', effet: 'Complicité avec le public, souvent comique.' },
        { recto: 'Stichomythie', svg: 'dialogue', verso: 'Un échange de répliques très courtes, souvent d\'un vers chacune.', ex: 'Une dispute où chacun renvoie la balle.', effet: 'Accélère, montre l\'affrontement.' },
        { recto: 'Didascalie', svg: 'surligneur', verso: 'Les indications de mise en scène écrites par l\'auteur (en italique) : gestes, ton, décor, personnages qui entrent ou sortent.', ex: '(Il sort.)', effet: 'Elles guident le metteur en scène et éclairent le sens.' },
        { recto: 'Double énonciation', svg: 'masque', verso: 'Un personnage parle à un autre personnage, mais à travers lui l\'auteur s\'adresse au public.', ex: 'Le spectateur sait que Dorante ment, pas son interlocuteur.', effet: 'Crée l\'ironie, le suspense, le comique.' },
        { recto: 'Exposition, nœud, dénouement', svg: 'livre', verso: 'L\'exposition présente les personnages et la situation (début). Le nœud, ce sont les obstacles. Le dénouement règle le conflit (fin).', ex: 'Une scène d\'exposition répond à : qui, où, quand, quel problème ?', effet: 'Situer un extrait dans la pièce, c\'est déjà l\'expliquer.' },
        { recto: 'Quiproquo', svg: 'dialogue', verso: 'Un malentendu : un personnage prend une personne ou une chose pour une autre.', ex: 'Dorante confond les noms de Clarice et de Lucrèce.', effet: 'Moteur comique de nombreuses intrigues.' },
        { recto: 'Coup de théâtre', svg: 'masque', verso: 'Un événement inattendu qui change brusquement la situation.', ex: 'La mort de Rosette à la fin de On ne badine pas avec l\'amour.', effet: 'Surprise, renversement.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'associer', type: 'association', titre: 'Associer : mot et définition',
      consigne: 'Touche un mot, puis sa définition.',
      paires: [
        ['Tirade', 'Longue réplique devant d\'autres personnages'],
        ['Monologue', 'Un personnage parle seul en scène'],
        ['Aparté', 'Réplique que les autres personnages n\'entendent pas'],
        ['Didascalie', 'Indication de mise en scène'],
        ['Stichomythie', 'Répliques très courtes qui s\'enchaînent'],
        ['Quiproquo', 'Malentendu sur une personne ou une chose'],
        ['Dénouement', 'Fin qui règle le conflit']
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'genres', type: 'tri', titre: 'Comédie, tragédie ou drame ?',
      consigne: 'Range chaque caractéristique dans le genre qui lui correspond le mieux.',
      categories: ['Comédie', 'Tragédie', 'Théâtre moderne et contemporain'],
      items: [
        { t: 'Fin heureuse, souvent un mariage', c: 0 }, { t: 'Quiproquos et valets rusés', c: 0 }, { t: 'Corriger les mœurs en faisant rire', c: 0 },
        { t: 'Héros nobles face à un destin implacable', c: 1 }, { t: 'Fin malheureuse, souvent la mort', c: 1 }, { t: 'Terreur et pitié', c: 1 },
        { t: 'Personnages sans nom, désignés par des lettres', c: 2 }, { t: 'Le conflit naît d\'un détail de langage', c: 2 }, { t: 'Pas forcément d\'intrigue classique', c: 2 }
      ] },
    /* 4 · Corneille ------------------------------------------------------- */
    { id: 'menteur', oeuvre: 0, type: 'lecon', titre: 'Le Menteur (Pierre Corneille)',
      consigne: 'Parcours : Mensonge et comédie.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Pierre Corneille, surtout connu pour ses tragédies (Le Cid), écrit cette comédie en 1644, en cinq actes et en alexandrins. Il l\'adapte d\'une pièce espagnole.' },
        { titre: 'L\'histoire en bref', liste: [
          'Dorante, jeune homme arrivé de Poitiers où il étudiait le droit, découvre Paris. Il ment sans arrêt, par plaisir et pour briller.',
          'Il fait croire à une jeune femme qu\'il revient de la guerre en Allemagne, et à un rival qu\'il a offert une fête somptueuse sur l\'eau.',
          'Il se trompe de nom : il croit que la jeune femme qui lui plaît s\'appelle Lucrèce, alors qu\'elle s\'appelle Clarice.',
          'Pour éviter le mariage que son père Géronte veut lui imposer (justement avec Clarice !), il s\'invente une épouse à Poitiers.',
          'Ses mensonges s\'emmêlent. À la fin, il épouse Lucrèce, en s\'arrangeant avec la vérité.'] },
        { titre: 'Personnages', liste: ['Dorante : le menteur, brillant et inventif, presque un artiste.', 'Cliton : son valet, témoin lucide et drôle.', 'Géronte : le père, trompé et blessé dans son honneur.', 'Clarice et Lucrèce : les deux jeunes femmes, objets du quiproquo.'] },
        { titre: 'Thèmes et parcours', liste: ['Le mensonge comme création : Dorante invente des récits comme un poète ou un acteur.', 'Le comique de situation et de mots.', 'Le théâtre lui-même est un mensonge : un « mensonge » qui dit des vérités.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Avec Dorante, Corneille crée un menteur joyeux, qui invente des histoires avec un vrai talent : la pièce fait rire, mais elle montre aussi que le théâtre, comme le mensonge, est l\'art de faire croire.' }
      ] },
    { id: 'menteur-quiz', oeuvre: 0, type: 'qcm', titre: 'Quiz : Le Menteur',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'D\'où arrive Dorante ?', choix: ['De la guerre en Allemagne', 'De Poitiers, où il étudiait le droit', 'D\'Espagne'], ok: 1, pourquoi: 'La guerre, c\'est l\'un de ses mensonges !' },
        { q: 'Quel est le grand quiproquo de la pièce ?', choix: ['Dorante confond les noms de Clarice et Lucrèce', 'Le père confond ses deux fils', 'Cliton se fait passer pour son maître'], ok: 0, pourquoi: 'Il croit aimer « Lucrèce », qui est en fait Clarice.' },
        { q: 'Pourquoi Dorante s\'invente-t-il une épouse ?', choix: ['Pour rendre Clarice jalouse', 'Pour échapper au mariage voulu par son père', 'Pour obtenir de l\'argent'], ok: 1, pourquoi: 'Ironie : son père voulait le marier à la femme qu\'il aime.' },
        { q: 'Quel est le rôle de Cliton ?', choix: ['Le rival amoureux', 'Le valet, témoin lucide et comique', 'Le père'], ok: 1, pourquoi: 'Il commente les mensonges de son maître, souvent en aparté.' },
        { q: 'Le Menteur est…', choix: ['une tragédie en prose', 'une comédie en alexandrins', 'un drame romantique'], ok: 1, pourquoi: 'Une comédie en cinq actes, en vers.' }
      ] },
    /* 5 · Musset ---------------------------------------------------------- */
    { id: 'badine', oeuvre: 1, type: 'lecon', titre: 'On ne badine pas avec l\'amour (Alfred de Musset)',
      consigne: 'Parcours : Les jeux du cœur et de la parole.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Alfred de Musset, poète romantique, publie cette pièce en 1834, en prose et en trois actes. Il l\'écrit pour être lue plutôt que jouée. Le titre est un proverbe : « badiner », c\'est jouer, plaisanter.' },
        { titre: 'L\'histoire en bref', liste: [
          'Le Baron veut marier son fils Perdican, qui vient d\'obtenir son diplôme, à sa nièce Camille, qui sort du couvent.',
          'Camille refuse l\'amour : les religieuses lui ont appris que les hommes trompent et font souffrir.',
          'Blessé, Perdican fait semblant d\'aimer Rosette, une jeune paysanne, sœur de lait de Camille, pour la rendre jalouse.',
          'Les deux cousins jouent avec les sentiments par orgueil, en se défiant par les mots.',
          'À la fin, ils s\'avouent leur amour. Rosette, cachée, entend tout et meurt de chagrin. Camille dit adieu à Perdican.'] },
        { titre: 'Personnages', liste: ['Perdican : jeune, brillant, sincère mais orgueilleux.', 'Camille : fière, méfiante, marquée par le couvent.', 'Rosette : innocente, victime du jeu des deux autres.', 'Le Chœur et des personnages grotesques (Blazius, Bridaine, Dame Pluche), qui font rire.'] },
        { titre: 'Thèmes et parcours', liste: ['L\'amour et l\'orgueil : on se blesse avec des mots.', 'Le mélange des registres : comique au début, tragique à la fin.', 'La parole comme arme et comme jeu : les jeux du cœur et de la parole.'] },
        { titre: 'La fin de la tirade de Perdican (acte II, scène 5)', exemple: '« On est souvent trompé en amour, souvent blessé et souvent malheureux ; mais on aime, et quand on est sur le bord de sa tombe, on se retourne pour regarder en arrière, et on se dit : J\'ai souffert souvent, je me suis trompé quelquefois, mais j\'ai aimé. »' },
        { titre: 'Une phrase pour l\'oral', exemple: 'Musset montre deux jeunes gens qui s\'aiment mais jouent avec l\'amour par orgueil : leur jeu de paroles, d\'abord comique, finit en tragédie avec la mort de Rosette.' }
      ] },
    { id: 'badine-quiz', oeuvre: 1, type: 'qcm', titre: 'Quiz : On ne badine pas avec l\'amour',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Pourquoi Camille refuse-t-elle d\'abord d\'aimer ?', choix: ['Elle aime un autre homme', 'Au couvent, on lui a appris que l\'amour fait souffrir', 'Elle veut partir en voyage'], ok: 1, pourquoi: 'Les religieuses lui ont raconté leurs malheurs amoureux.' },
        { q: 'Qui est Rosette ?', choix: ['La mère de Perdican', 'Une jeune paysanne, sœur de lait de Camille', 'Une religieuse'], ok: 1, pourquoi: 'Perdican se sert d\'elle pour rendre Camille jalouse.' },
        { q: 'Comment finit la pièce ?', choix: ['Par un double mariage', 'Par la mort de Rosette', 'Par le départ de Perdican à la guerre'], ok: 1, pourquoi: 'Elle entend les aveux des deux cousins et meurt : le jeu tourne au drame.' },
        { q: 'Que veut dire « badiner » ?', choix: ['Jouer, plaisanter', 'Se battre', 'Mentir'], ok: 0, pourquoi: 'Le titre est une leçon : on ne joue pas avec l\'amour.' },
        { q: 'Le registre de la pièce…', choix: ['reste comique du début à la fin', 'passe du comique au tragique', 'est uniquement tragique'], ok: 1, pourquoi: 'C\'est le mélange des registres, cher aux romantiques.' }
      ] },
    /* 6 · Sarraute -------------------------------------------------------- */
    { id: 'oui-non', oeuvre: 2, type: 'lecon', titre: 'Pour un oui ou pour un non (Nathalie Sarraute)',
      consigne: 'Parcours : Théâtre et dispute.',
      blocs: [
        { titre: 'L\'autrice et l\'époque', texte: 'Nathalie Sarraute (1900-1999), romancière du « Nouveau Roman », publie cette courte pièce en 1982. Elle s\'intéresse aux « tropismes » : ces petits mouvements intérieurs, à peine perceptibles, qui se cachent sous nos paroles banales.' },
        { titre: 'L\'histoire en bref', liste: [
          'Deux amis de longue date, appelés seulement H.1 et H.2, se retrouvent. H.1 veut savoir pourquoi H.2 s\'est éloigné de lui.',
          'H.2 finit par avouer : un jour, alors que H.1 lui racontait un succès, H.1 lui a dit « C\'est bien… ça », avec un certain ton, une suspension.',
          'Pour H.2, ces trois mots cachaient de la condescendance. Pour H.1, ce n\'est rien.',
          'La dispute grossit : deux manières de vivre s\'affrontent. Des voisins (H.3 et F.) sont appelés comme arbitres.',
          'La pièce se termine sans réconciliation nette, sur la question du titre : oui ou non ?'] },
        { titre: 'Personnages', liste: ['H.1 : à l\'aise dans le monde, ambitieux, rationnel.', 'H.2 : sensible, attentif aux nuances, qui se tient à l\'écart.', 'H.3 et F. : des voisins, juges pris à témoin.'] },
        { titre: 'Thèmes et parcours', liste: ['Le pouvoir des mots : un ton, un silence peuvent blesser.', 'La dispute comme moteur du théâtre : théâtre et dispute.', 'Une pièce sans action spectaculaire : tout se joue dans le langage.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Chez Sarraute, une amitié se brise pour trois mots dits avec un certain ton : la pièce montre que derrière les phrases banales se cachent des émotions violentes, et fait de la dispute elle-même le spectacle.' }
      ] },
    { id: 'oui-non-quiz', oeuvre: 2, type: 'qcm', titre: 'Quiz : Pour un oui ou pour un non',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Comment s\'appellent les deux personnages principaux ?', choix: ['Pierre et Jean', 'H.1 et H.2', 'Monsieur et Madame'], ok: 1, pourquoi: 'Des lettres et des chiffres : ils pourraient être n\'importe qui.' },
        { q: 'Quels mots sont à l\'origine de la brouille ?', choix: ['« C\'est bien… ça »', '« Je te déteste »', '« Oui ou non ? »'], ok: 0, pourquoi: 'Le ton et la suspension ont blessé H.2.' },
        { q: 'Qu\'est-ce qu\'un tropisme pour Sarraute ?', choix: ['Un voyage sous les tropiques', 'Un petit mouvement intérieur caché sous les paroles', 'Une figure de style'], ok: 1, pourquoi: 'Ce qu\'on ressent sans le dire, et qui affleure dans le langage.' },
        { q: 'Que se passe-t-il d\'« action » dans la pièce ?', choix: ['Un duel', 'Presque rien : tout se joue dans la conversation', 'Un mariage'], ok: 1, pourquoi: 'L\'action est dans les mots, pas dans les événements.' },
        { q: 'Le parcours associé est…', choix: ['Mensonge et comédie', 'Théâtre et dispute', 'Les jeux du cœur et de la parole'], ok: 1, pourquoi: 'La dispute devient le sujet même de la pièce.' }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : le théâtre',
      consigne: 'Le vocabulaire et les trois pièces.',
      sections: [
        { titre: 'Les paroles', lignes: [['Réplique', 'une prise de parole'], ['Tirade', 'longue réplique'], ['Monologue', 'seul en scène'], ['Aparté', 'non entendu des autres'], ['Stichomythie', 'répliques très courtes']] },
        { titre: 'La pièce', lignes: [['Didascalie', 'indication de jeu'], ['Exposition', 'qui, où, quel problème'], ['Nœud', 'les obstacles'], ['Dénouement', 'la fin du conflit'], ['Double énonciation', 'on parle aussi au public']] },
        { titre: 'Le Menteur', lignes: [['1644', 'comédie en alexandrins'], ['Dorante', 'menteur virtuose'], ['Quiproquo', 'Clarice / Lucrèce'], ['Parcours', 'Mensonge et comédie']] },
        { titre: 'On ne badine pas avec l\'amour', lignes: [['1834', 'prose, romantisme'], ['Couple', 'Perdican et Camille'], ['Victime', 'Rosette'], ['Parcours', 'Les jeux du cœur et de la parole']] },
        { titre: 'Pour un oui ou pour un non', lignes: [['1982', 'pièce courte'], ['H.1 et H.2', 'deux amis'], ['Cause', '« C\'est bien… ça »'], ['Parcours', 'Théâtre et dispute']] }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Vocabulaire du théâtre et ton œuvre. 70 % pour valider.',
      questions: [
        { q: 'Un personnage seul en scène qui parle fait…', choix: ['une tirade', 'un monologue', 'un aparté'], ok: 1, pourquoi: 'Monologue : seul en scène.' },
        { q: 'Les indications de mise en scène s\'appellent…', choix: ['des didascalies', 'des répliques', 'des stichomythies'], ok: 0, pourquoi: 'Didascalies, souvent en italique.' },
        { q: 'Le spectateur sait ce que le personnage ignore : c\'est l\'effet de…', choix: ['la double énonciation', 'l\'exposition', 'la tirade'], ok: 0, pourquoi: 'L\'auteur parle au public à travers les personnages.' },
        { q: 'Un malentendu sur une personne, c\'est…', choix: ['un coup de théâtre', 'un quiproquo', 'un dénouement'], ok: 1, pourquoi: 'Quiproquo : « qui pour qui ».' },
        { q: 'La scène qui présente la situation au début, c\'est…', choix: ['le dénouement', 'l\'exposition', 'le nœud'], ok: 1, pourquoi: 'L\'exposition.' },
        { oeuvre: 0, q: 'Dorante ment surtout…', choix: ['pour voler', 'pour briller et par plaisir d\'inventer', 'pour se venger'], ok: 1, pourquoi: 'Un menteur artiste.' },
        { oeuvre: 0, q: 'Le valet de Dorante s\'appelle…', choix: ['Cliton', 'Géronte', 'Alcippe'], ok: 0, pourquoi: 'Cliton, témoin comique des mensonges.' },
        { oeuvre: 1, q: 'Qui meurt à la fin de la pièce de Musset ?', choix: ['Camille', 'Rosette', 'Perdican'], ok: 1, pourquoi: 'Rosette, victime du jeu des deux cousins.' },
        { oeuvre: 1, q: 'Camille sort…', choix: ['du couvent', 'de prison', 'de l\'université'], ok: 0, pourquoi: 'Perdican, lui, sort de l\'université, docteur.' },
        { oeuvre: 2, q: 'Chez Sarraute, la brouille vient…', choix: ['d\'une trahison amoureuse', 'd\'un ton dans trois mots', 'd\'une dette'], ok: 1, pourquoi: '« C\'est bien… ça ».' },
        { oeuvre: 2, q: 'H.3 et F. sont…', choix: ['des voisins pris comme arbitres', 'les enfants de H.1', 'des policiers'], ok: 0, pourquoi: 'Ils sont appelés à juger la dispute.' }
      ] }
  ]
};
