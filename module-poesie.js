/* Module 5 — La poésie du XIXe au XXIe siècle. objet: 2 = « Poésie » dans OEUVRES. */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  syllabes: '<path d="M6 40h52"/><path d="M10 40v-8M18 40v-8M26 40v-8M34 40v-8M42 40v-8M50 40v-8"/><path class="r" d="M32 24v24"/><path d="M8 20h20M36 20h20"/>',
  rimes: '<path d="M8 12h30M8 24h30M8 36h30M8 48h30"/><path d="M46 12c8 0 8 24 0 24M50 24c8 0 8 24 0 24"/>',
  atelier: '<rect x="8" y="10" width="48" height="40" rx="2"/><path d="M14 20h20M14 28h14M14 36h24"/><path d="M40 18l10 10M50 18L40 28"/><path d="M8 56h48"/>',
  arbre: '<path d="M32 58V30"/><path d="M32 40l-10-8M32 34l10-8"/><path d="M32 8c-12 0-20 8-20 18 0 6 4 10 10 10h20c6 0 10-4 10-10 0-10-8-18-20-18z"/>'
});
window.MODULES['poesie'] = {
  objet: 2,
  intro: 'La poésie fait peur, mais elle se lit avec quelques outils simples : compter, écouter les rimes, repérer où le vers se coupe. Ensuite, l\'essentiel de chaque recueil au programme.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'versification', type: 'lecon', titre: 'Compter les syllabes sans se tromper',
      consigne: 'En poésie, on compte les syllabes prononcées. Trois règles suffisent.',
      blocs: [
        { titre: 'Les mètres à connaître', liste: ['Alexandrin : 12 syllabes, coupé en deux moitiés de 6 (les hémistiches) par la césure.', 'Décasyllabe : 10 syllabes.', 'Octosyllabe : 8 syllabes.'] },
        { titre: 'Règle 1 : le e muet', texte: 'Le « e » muet compte devant une consonne. Il ne compte pas devant une voyelle (il s\'élide) ni à la fin du vers.', exemple: '« C\'est / un / trou / de / ver / du / r(e) où / chan / t(e) u / ne / ri / vière » : 12 syllabes. Le e de « verdure » et celui de « chante » tombent devant une voyelle.' },
        { titre: 'Règle 2 : la diérèse', texte: 'Pour obtenir le bon compte, le poète peut séparer deux voyelles qui se prononcent d\'habitude ensemble : « sé-ri-eux » au lieu de « sé-rieux ». C\'est une diérèse. Elle met le mot en valeur.', exemple: '« On / n\'est / pas / sé / ri / eux, // quand / on / a / dix / -sept / ans » (Rimbaud, « Roman ») : 12 syllabes grâce à la diérèse.' },
        { titre: 'Règle 3 : la césure', texte: 'Dans l\'alexandrin, la césure coupe le vers après la 6e syllabe. Le mot placé juste avant la césure ou en fin de vers est mis en valeur.' }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'rimes', type: 'cartes', titre: 'Rimes, strophes et rythme',
      consigne: 'Retourne les cartes.',
      items: [
        { recto: 'Rimes plates', svg: 'rimes', verso: 'AABB : deux vers qui riment, puis deux autres.', ex: 'jour / amour / nuit / bruit', effet: 'Effet de suite, de récit.' },
        { recto: 'Rimes croisées', svg: 'rimes', verso: 'ABAB : les rimes s\'alternent.', ex: '« rivière / haillons / fière / rayons » (Rimbaud, « Le Dormeur du val »)', effet: 'Effet d\'entrelacement, de balancement.' },
        { recto: 'Rimes embrassées', svg: 'rimes', verso: 'ABBA : une rime en entoure une autre.', ex: 'ciel / mer / amer / miel', effet: 'Effet de clôture, d\'enfermement.' },
        { recto: 'Le sonnet', svg: 'livre', verso: 'Deux quatrains (4 vers) puis deux tercets (3 vers) : 14 vers. Le dernier vers, la « chute », surprend souvent.', ex: '« Le Dormeur du val », « Ma Bohème » : des sonnets.', effet: 'Regarde toujours la chute.' },
        { recto: 'L\'enjambement', svg: 'syllabes', verso: 'La phrase déborde d\'un vers sur le suivant, sans pause.', ex: 'Une phrase qui court sur deux vers entiers.', effet: 'Effet de continuité, d\'élan.' },
        { recto: 'Le rejet', svg: 'syllabes', verso: 'Un mot court, rejeté au début du vers suivant, qui termine la phrase du vers précédent.', ex: '« Il dort dans le soleil, la main sur sa poitrine / Tranquille. » (Rimbaud)', effet: 'Le mot rejeté est mis en relief.' },
        { recto: 'Le contre-rejet', svg: 'syllabes', verso: 'Un mot court en fin de vers, qui commence une phrase continuée au vers suivant.', ex: '« … et je vis / La lumière se lever. »', effet: 'Effet d\'attente, de suspension.' },
        { recto: 'Le vers libre', svg: 'plume', verso: 'Des vers de longueur variable, sans rimes régulières. On regarde alors les retours à la ligne, les blancs, les répétitions.', ex: 'Hélène Dorion, Mes forêts.', effet: 'Le blanc de la page devient du sens.' },
        { recto: 'Le poème en prose', svg: 'atelier', verso: 'Un poème sans vers, en paragraphes, qui garde la densité des images et le travail du rythme.', ex: 'Francis Ponge, La rage de l\'expression.', effet: 'La poésie sort du vers.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'compter', type: 'qcm', titre: 'Compte les syllabes',
      consigne: 'Compte à voix basse en tapant sur la table. Attention aux e muets !',
      questions: [
        { q: '« Je m\'en allais, les poings dans mes poches crevées » (Rimbaud)', choix: ['10', '11', '12'], ok: 2, pourquoi: 'Je / m\'en / al / lais / les / poings / dans / mes / po / ches / cre / vées. Le e de « poches » compte devant une consonne ; le e final de « crevées » ne compte pas.' },
        { q: '« Par les soirs bleus d\'été, j\'irai dans les sentiers » (Rimbaud, « Sensation »)', choix: ['12', '10', '8'], ok: 0, pourquoi: 'Par / les / soirs / bleus / d\'é / té // j\'i / rai / dans / les / sen / tiers. Un alexandrin, avec la césure après « été ».' },
        { q: 'Dans « une rivière », combien comptent les deux e muets de « une » et « rivière » à la fin d\'un vers ?', choix: ['Les deux comptent', 'Celui de « une » compte, celui de « rivière » non', 'Aucun ne compte'], ok: 1, pourquoi: '« u-ne-ri-vière » : le e de « une » est devant une consonne, il compte. En fin de vers, le e ne compte jamais.' },
        { q: 'Un vers de 8 syllabes s\'appelle…', choix: ['un alexandrin', 'un octosyllabe', 'un décasyllabe'], ok: 1, pourquoi: 'Octo = huit.' },
        { q: 'Prononcer « li-on » en deux syllabes au lieu d\'une, c\'est…', choix: ['une diérèse', 'une césure', 'un rejet'], ok: 0, pourquoi: 'La diérèse sépare deux voyelles.' }
      ] },
    /* 4 ------------------------------------------------------------------ */
    { id: 'rejets', type: 'surligneur', titre: 'Le surligneur du vers',
      consigne: 'Surligne ce qui est demandé.',
      manches: [
        { cherche: 'Surligne le rejet.', source: 'Rimbaud, « Le Dormeur du val »',
          texte: 'Les parfums ne font pas frissonner sa narine ; / Il dort dans le soleil, la main sur sa poitrine / [[Tranquille.]] Il a deux trous rouges au côté droit.',
          bravo: '« Tranquille », rejeté au début du vers, est mis en relief, juste avant la révélation brutale de la mort.' },
        { cherche: 'Surligne le rejet.', source: 'Rimbaud, « Le Dormeur du val »',
          texte: 'C\'est un trou de verdure où chante une rivière / Accrochant follement aux herbes des haillons / [[D\'argent]] ; où le soleil, de la montagne fière, / Luit : c\'est un petit val qui mousse de rayons.',
          bravo: '« D\'argent » est rejeté : les reflets de l\'eau sont mis en valeur. Et « Luit », au vers suivant, est un autre rejet !' },
        { cherche: 'Surligne le mot qui demande une diérèse.', source: 'Rimbaud, « Roman », Cahier de Douai',
          texte: 'On n\'est pas [[sérieux]], quand on a dix-sept ans.',
          bravo: '« Sé-ri-eux » en trois syllabes : la diérèse fait entendre le mot… avec un sourire, puisque justement on ne l\'est pas.' }
      ] },
    /* 5 · Rimbaud --------------------------------------------------------- */
    { id: 'rimbaud', oeuvre: 0, type: 'lecon', titre: 'Cahier de Douai (Arthur Rimbaud)',
      consigne: 'Parcours : Émancipations créatrices.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'En 1870, Arthur Rimbaud a 16 ans. Il fugue plusieurs fois de chez lui, à Charleville. À Douai, il recopie 22 poèmes et les confie au poète Paul Demeny : c\'est ce qu\'on appelle le Cahier de Douai. La France est en guerre contre la Prusse.' },
        { titre: 'Ce qu\'on y trouve', liste: [
          'Des poèmes de liberté et de vagabondage : « Sensation », « Ma Bohème », « Au Cabaret-Vert ».',
          'Des poèmes d\'adolescent, drôles et amoureux : « Roman », « Première soirée », « Les Reparties de Nina ».',
          'Des poèmes contre la guerre et le pouvoir : « Le Dormeur du val », « Le Mal », « Rages de Césars ».',
          'Des poèmes qui se moquent des bourgeois et des conventions : « À la musique », « Vénus Anadyomène ».'] },
        { titre: 'Thèmes et parcours', liste: ['Émancipation : partir, fuir la famille, la ville, l\'école.', 'La nature comme espace de liberté et de sensations.', 'La révolte contre la guerre, l\'Église, l\'Empereur.', 'L\'émancipation créatrice : Rimbaud respecte encore le sonnet et l\'alexandrin, mais les bouscule (rejets, mots familiers, images neuves).'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans le Cahier de Douai, un poète de 16 ans dit son désir de liberté : il fugue, se moque des bourgeois, dénonce la guerre, et commence déjà à libérer la poésie de ses règles.' }
      ] },
    { id: 'rimbaud-quiz', oeuvre: 0, type: 'qcm', titre: 'Quiz : Cahier de Douai',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'Quel âge a Rimbaud quand il compose ces poèmes ?', choix: ['16 ans', '25 ans', '40 ans'], ok: 0, pourquoi: 'C\'est un adolescent, en fugue, en 1870.' },
        { q: 'Quel poème dénonce la guerre à travers un soldat mort ?', choix: ['« Ma Bohème »', '« Le Dormeur du val »', '« Roman »'], ok: 1, pourquoi: 'Le soldat semble dormir dans la nature, mais il a « deux trous rouges au côté droit ».' },
        { q: '« Ma Bohème » raconte…', choix: ['un voyage en train', 'une vie de vagabond poète, libre et pauvre', 'une histoire d\'amour malheureuse'], ok: 1, pourquoi: 'Les poches crevées, l\'auberge à la Grande-Ourse : la pauvreté devient liberté.' },
        { q: 'Que signifie « émancipation » ?', choix: ['Le fait de se libérer d\'une autorité', 'Le fait d\'obéir', 'Un voyage en bateau'], ok: 0, pourquoi: 'S\'émanciper : se libérer, de sa famille comme des règles poétiques.' },
        { q: 'Quelle forme utilise souvent Rimbaud dans ce recueil ?', choix: ['Le sonnet', 'Le poème en prose', 'Le haïku'], ok: 0, pourquoi: 'Une forme classique, qu\'il bouscule de l\'intérieur.' }
      ] },
    /* 6 · Ponge ----------------------------------------------------------- */
    { id: 'ponge', oeuvre: 1, type: 'lecon', titre: 'La rage de l\'expression (Francis Ponge)',
      consigne: 'Parcours : Dans l\'atelier du poète. Un recueil fait pour des élèves d\'arts appliqués : on y voit le travail en train de se faire, comme dans un carnet de recherches.',
      blocs: [
        { titre: 'L\'auteur et l\'époque', texte: 'Francis Ponge (1899-1988) est le poète des objets ordinaires. Après Le Parti pris des choses (1942), il publie La rage de l\'expression en 1952. Les textes au programme, de « Berges de la Loire » à « Le Mimosa », ont été écrits pendant la Seconde Guerre mondiale.' },
        { titre: 'Ce qu\'on y trouve', liste: [
          '« Berges de la Loire » : le poète prend une résolution, regarder la chose plutôt que chercher de beaux mots.',
          '« La Guêpe », « Notes prises pour un oiseau », « L\'Œillet », « Le Mimosa » : une bête, une fleur, observées longuement.',
          'Pas un poème fini, mais ses brouillons : notes datées, essais, ratures, recommencements, dictionnaire ouvert.'] },
        { titre: 'Thèmes et parcours', liste: ['La « rage » : l\'acharnement à trouver les mots justes pour dire une chose.', 'L\'atelier du poète : le processus compte autant que le résultat, comme dans un carnet de croquis.', 'Le poème en prose et la forme ouverte.', 'Un regard neuf sur les choses humbles.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans La rage de l\'expression, Ponge ouvre les portes de son atelier : il montre ses brouillons, ses hésitations, sa lutte pour trouver les mots justes face à une guêpe ou un œillet. Le poème devient une recherche, comme le carnet d\'un designer.' }
      ] },
    { id: 'ponge-quiz', oeuvre: 1, type: 'qcm', titre: 'Quiz : La rage de l\'expression',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'De quoi parlent surtout les textes de Ponge ?', choix: ['De grands héros', 'D\'objets, de plantes, d\'animaux ordinaires', 'De ses amours'], ok: 1, pourquoi: 'Une guêpe, un oiseau, un œillet, un mimosa.' },
        { q: 'Que montre Ponge au lecteur, de façon originale ?', choix: ['Ses brouillons et son travail en cours', 'Seulement des poèmes parfaits', 'Des photographies'], ok: 0, pourquoi: 'C\'est l\'atelier du poète, avec ses essais et ses recommencements.' },
        { q: 'Que signifie la « rage » du titre ?', choix: ['La colère contre le monde', 'L\'acharnement à trouver l\'expression juste', 'Une maladie'], ok: 1, pourquoi: 'Une passion obstinée pour les mots exacts.' },
        { q: 'Sous quelle forme Ponge écrit-il surtout ?', choix: ['Le sonnet en alexandrins', 'La prose, en notes et en paragraphes', 'Le théâtre'], ok: 1, pourquoi: 'Poème en prose, notes, fragments.' },
        { q: 'Le parcours associé s\'intitule…', choix: ['Dans l\'atelier du poète', 'Émancipations créatrices', 'La poésie, la nature, l\'intime'], ok: 0, pourquoi: 'Le processus de création au centre.' }
      ] },
    /* 7 · Dorion ---------------------------------------------------------- */
    { id: 'dorion', oeuvre: 2, type: 'lecon', titre: 'Mes forêts (Hélène Dorion)',
      consigne: 'Parcours : La poésie, la nature, l\'intime.',
      blocs: [
        { titre: 'L\'autrice et l\'époque', texte: 'Hélène Dorion est une poète québécoise contemporaine, née en 1958. Elle publie Mes forêts en 2021. C\'est l\'une des rares œuvres d\'une autrice vivante au programme du bac.' },
        { titre: 'Ce qu\'on y trouve', liste: [
          'Un recueil en vers libres, souvent courts, avec beaucoup de blancs sur la page.',
          'La forêt observée de près : arbres, mousses, saisons, animaux, lumière.',
          'La forêt devient aussi un paysage intérieur : la mémoire, le temps qui passe, les blessures, la fragilité.'] },
        { titre: 'Thèmes et parcours', liste: ['Le lien entre la nature et l\'intime : se comprendre en regardant les arbres.', 'Le temps : les cycles des saisons, la vie et la mort.', 'Une conscience écologique : la forêt menacée, fragile.', 'Une poésie simple en apparence, très travaillée : chaque retour à la ligne compte.'] },
        { titre: 'Pour analyser un poème de Dorion', liste: ['Regarde la longueur des vers et les blancs : qu\'est-ce qui est isolé ?', 'Repère les répétitions et les échos de sons.', 'Cherche le moment où la forêt devient « moi » : le passage du paysage à l\'intime.'] },
        { titre: 'Une phrase pour l\'oral', exemple: 'Dans Mes forêts, Hélène Dorion fait de la forêt un miroir de l\'être humain : en vers libres, elle dit à la fois la beauté et la fragilité de la nature, et le temps qui passe en nous.' }
      ] },
    { id: 'dorion-quiz', oeuvre: 2, type: 'qcm', titre: 'Quiz : Mes forêts',
      consigne: 'Cinq questions.',
      questions: [
        { q: 'D\'où vient Hélène Dorion ?', choix: ['Du Québec', 'De Belgique', 'De Guadeloupe'], ok: 0, pourquoi: 'Une poète québécoise, pays de forêts immenses.' },
        { q: 'Quand le recueil a-t-il été publié ?', choix: ['En 1870', 'En 1952', 'En 2021'], ok: 2, pourquoi: 'C\'est une œuvre très récente.' },
        { q: 'Quelle forme de vers domine ?', choix: ['L\'alexandrin rimé', 'Le vers libre', 'Le poème en prose'], ok: 1, pourquoi: 'Des vers libres, avec des blancs qui créent du sens.' },
        { q: 'La forêt représente aussi…', choix: ['un décor de conte de fées', 'un paysage intérieur : la mémoire, le temps', 'un lieu de guerre'], ok: 1, pourquoi: 'C\'est le lien entre la nature et l\'intime.' },
        { q: 'Que regarder en priorité dans un poème en vers libres ?', choix: ['Le nombre de syllabes', 'Les retours à la ligne, les blancs et les répétitions', 'Les rimes embrassées'], ok: 1, pourquoi: 'Sans mètre régulier, la mise en page porte le rythme.' }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : la poésie',
      consigne: 'La versification et les trois recueils.',
      sections: [
        { titre: 'Compter', lignes: [['Alexandrin', '12, césure à 6'], ['Décasyllabe', '10'], ['Octosyllabe', '8'], ['e muet', 'compte devant consonne'], ['Diérèse', 'sé-ri-eux']] },
        { titre: 'Rimes et strophes', lignes: [['Plates', 'AABB'], ['Croisées', 'ABAB'], ['Embrassées', 'ABBA'], ['Sonnet', '2 quatrains + 2 tercets']] },
        { titre: 'Rythme', lignes: [['Enjambement', 'la phrase déborde'], ['Rejet', 'mot court au vers suivant'], ['Contre-rejet', 'mot court en fin de vers']] },
        { titre: 'Cahier de Douai', lignes: [['1870', 'Rimbaud, 16 ans'], ['Thèmes', 'fugue, nature, révolte'], ['Parcours', 'Émancipations créatrices']] },
        { titre: 'La rage de l\'expression', lignes: [['1952', 'Ponge'], ['Forme', 'prose, brouillons'], ['Parcours', 'Dans l\'atelier du poète']] },
        { titre: 'Mes forêts', lignes: [['2021', 'Dorion, Québec'], ['Forme', 'vers libres'], ['Parcours', 'La poésie, la nature, l\'intime']] }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Versification et ton recueil. 70 % pour valider.',
      questions: [
        { q: 'Un alexandrin compte…', choix: ['10 syllabes', '12 syllabes', '8 syllabes'], ok: 1, pourquoi: '12, avec la césure après la 6e.' },
        { q: 'Les rimes ABAB sont…', choix: ['plates', 'croisées', 'embrassées'], ok: 1, pourquoi: 'Elles se croisent.' },
        { q: 'Un sonnet compte…', choix: ['12 vers', '14 vers', '16 vers'], ok: 1, pourquoi: '4 + 4 + 3 + 3.' },
        { q: 'Le e muet à la fin du vers…', choix: ['compte toujours', 'ne compte jamais', 'compte une fois sur deux'], ok: 1, pourquoi: 'Il ne se prononce pas.' },
        { q: 'Un mot court reporté au début du vers suivant s\'appelle…', choix: ['un rejet', 'une césure', 'une diérèse'], ok: 0, pourquoi: 'Le rejet met ce mot en relief.' },
        { q: 'Un vers sans mètre régulier ni rime obligatoire est…', choix: ['un vers libre', 'un alexandrin', 'un hémistiche'], ok: 0, pourquoi: 'Vers libre.' },
        { oeuvre: 0, q: '« Le Dormeur du val » se termine par…', choix: ['un mariage', 'la révélation de la mort du soldat', 'un lever de soleil'], ok: 1, pourquoi: '« Il a deux trous rouges au côté droit. »' },
        { oeuvre: 0, q: 'Le Cahier de Douai a été confié à…', choix: ['Paul Demeny', 'Victor Hugo', 'sa mère'], ok: 0, pourquoi: 'Un jeune poète de Douai.' },
        { oeuvre: 1, q: 'Ponge montre surtout…', choix: ['son travail en train de se faire', 'des poèmes d\'amour', 'des récits de guerre'], ok: 0, pourquoi: 'L\'atelier du poète.' },
        { oeuvre: 1, q: 'Un sujet typique chez Ponge :', choix: ['le mimosa', 'la reine', 'la mer déchaînée'], ok: 0, pourquoi: 'Une plante ordinaire, observée avec acharnement.' },
        { oeuvre: 2, q: 'Chez Dorion, la forêt est aussi…', choix: ['un paysage intérieur', 'un lieu de fête', 'un décor de bataille'], ok: 0, pourquoi: 'Le lien entre nature et intime.' },
        { oeuvre: 2, q: 'Mes forêts est écrit en…', choix: ['alexandrins', 'vers libres', 'prose théâtrale'], ok: 1, pourquoi: 'Vers libres, avec des blancs.' }
      ] }
  ]
};
