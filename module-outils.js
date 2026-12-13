/* Module 1 — Les outils du lecteur : l'épreuve en clair et les figures de style. */
window.MODULES = window.MODULES || {};
Object.assign(window.DESSINS = window.DESSINS || {}, {
  /* Un petit dessin par figure de style */
  'f-comparaison': '<circle cx="16" cy="32" r="10"/><rect x="38" y="22" width="20" height="20" rx="2"/><path d="M28 28h8M28 36h8"/>',
  'f-metaphore': '<circle cx="18" cy="32" r="10"/><path d="M30 32h10M36 27l5 5-5 5"/><rect x="44" y="22" width="16" height="20" rx="2"/><path class="s" d="M8 52h48"/>',
  'f-personnification': '<path d="M10 40c8-10 16-10 22 0s14 10 22 0"/><circle cx="24" cy="24" r="1.8"/><circle cx="36" cy="24" r="1.8"/><path d="M26 31c2 2 6 2 8 0"/><path d="M46 16l4-4M50 22h6"/>',
  'f-hyperbole': '<path d="M6 40h8M20 40h14"/><path d="M38 40h20M50 28l10 12-10 12"/><path d="M6 50h52" stroke-dasharray="2 6"/>',
  'f-litote': '<path d="M8 32h48"/><path d="M8 24v16M56 20v24"/><path d="M28 26l6 6-6 6"/><circle cx="46" cy="32" r="3"/>',
  'f-euphemisme': '<path d="M8 32c8-12 16-12 24 0s16 12 24 0"/><path d="M10 48h44" stroke-dasharray="2 5"/>',
  'f-anaphore': '<path class="s" d="M8 16h10M8 32h10M8 48h10" stroke-width="8"/><path d="M24 16h32M24 32h26M24 48h30"/>',
  'f-accumulation': '<rect x="6" y="40" width="10" height="10"/><rect x="18" y="40" width="10" height="10"/><rect x="30" y="40" width="10" height="10"/><rect x="42" y="40" width="10" height="10"/><rect x="12" y="28" width="10" height="10"/><rect x="24" y="28" width="10" height="10"/><rect x="36" y="28" width="10" height="10"/><rect x="18" y="16" width="10" height="10"/><rect x="30" y="16" width="10" height="10"/>',
  'f-gradation': '<rect x="6" y="44" width="10" height="12"/><rect x="20" y="34" width="10" height="22"/><rect x="34" y="22" width="10" height="34"/><rect x="48" y="8" width="10" height="48"/>',
  'f-antithese': '<circle cx="32" cy="32" r="22"/><path class="p" d="M32 10a22 22 0 0 0 0 44z"/>',
  'f-oxymore': '<circle cx="32" cy="32" r="20"/><path class="p" d="M32 12a20 20 0 0 1 0 40 10 10 0 0 1 0-20 10 10 0 0 0 0-20z"/>',
  'f-chiasme': '<path d="M10 16h12M42 16h12M10 48h12M42 48h12"/><path d="M22 16l20 32M22 48l20-32"/><text x="12" y="12" font-size="9" stroke="none" fill="currentColor">A</text><text x="46" y="12" font-size="9" stroke="none" fill="currentColor">B</text><text x="12" y="60" font-size="9" stroke="none" fill="currentColor">B</text><text x="46" y="60" font-size="9" stroke="none" fill="currentColor">A</text>',
  'f-alliteration': '<path d="M8 32c4-8 8 8 12 0s8 8 12 0 8 8 12 0 8 8 12 0"/><path d="M8 46c4-8 8 8 12 0s8 8 12 0 8 8 12 0 8 8 12 0"/>',
  'f-assonance': '<circle cx="12" cy="32" r="6"/><circle cx="32" cy="32" r="6"/><circle cx="52" cy="32" r="6"/><path d="M18 32h8M38 32h8"/><path d="M6 46c8 6 44 6 52 0"/>',
  'f-periphrase': '<path d="M14 32c0-14 36-14 36 0s-36 14-36 0"/><circle cx="32" cy="32" r="3"/><path d="M6 32h4M54 32h4"/>',
  'f-question': '<path d="M22 20c0-10 20-10 20 0s-10 8-10 16"/><circle cx="32" cy="46" r="1.5"/><path d="M10 54h44" stroke-dasharray="2 6"/>',
  'f-apostrophe': '<circle cx="14" cy="20" r="6"/><path d="M14 26v16M8 32h12M14 42l-6 12M14 42l6 12"/><path d="M28 24h20M42 18l6 6-6 6"/><path d="M54 14v36"/>'
});

window.MODULES['outils'] = {
  intro: 'On commence en douceur : comprendre exactement ce qui t\'attend, puis apprendre à reconnaître les figures de style. C\'est la boîte à outils qui sert partout, à l\'écrit comme à l\'oral. Le bilan valide le module à partir de 70 %.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    { id: 'epreuve', type: 'lecon', titre: 'L\'épreuve en clair',
      consigne: 'Lis tranquillement. Tout ce qui fait peur devient plus petit quand on sait exactement à quoi s\'attendre.',
      blocs: [
        { titre: 'Deux épreuves, à égalité', texte: 'Un écrit et un oral, chacun coefficient 5. Ensemble, ils comptent pour 10 % de ton bac. Tu les passes en fin de première et la note est gardée pour l\'année de terminale.' },
        { titre: 'L\'écrit : 4 heures, tu choisis ton sujet', texte: 'Le 15 juin 2027, de 8 h à 12 h. Le jour J, tu choisis entre deux exercices :',
          liste: ['Le commentaire : analyser un texte littéraire (roman, théâtre ou poésie). Le sujet te guide avec des pistes.',
                  'La contraction suivie d\'un essai : résumer un texte d\'environ 750 mots au quart de sa longueur (10 points), puis répondre à une question liée à l\'œuvre de littérature d\'idées étudiée en classe (10 points).'] },
        { titre: 'L\'oral : 30 minutes pour préparer, 20 minutes devant l\'examinateur', texte: 'Entre le 21 juin et le 9 juillet 2027, selon ta convocation.',
          liste: ['Partie 1, 12 minutes, sur 12 points : tu lis à voix haute un des textes étudiés en classe (2 points), tu l\'expliques dans l\'ordre (8 points), puis tu réponds à une question de grammaire sur une phrase du texte (2 points).',
                  'Partie 2, 8 minutes, sur 8 points : tu présentes l\'œuvre que tu as choisie et pourquoi, puis tu discutes avec l\'examinateur.'] },
        { titre: 'Ce qui doit te rassurer', liste: [
          'À l\'oral, tu connais les textes à l\'avance : ce sont ceux de ton récapitulatif, au moins 12, étudiés en classe.',
          'La lecture à voix haute et la grammaire, c\'est 4 points qui se préparent comme une recette.',
          'À l\'écrit, tu choisis le sujet qui te va le mieux.',
          'La langue compte sur toute la copie : relire 10 minutes à la fin rapporte vraiment des points.'] }
      ] },
    /* 2 ------------------------------------------------------------------ */
    { id: 'vrai-faux', type: 'qcm', titre: 'Vrai ou faux : l\'épreuve',
      consigne: 'Teste ce que tu viens de lire. Une erreur n\'est pas grave : lis l\'explication.',
      questions: [
        { q: 'À l\'oral, on peut tomber sur un texte jamais vu en classe.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Le texte de la partie 1 vient de ton récapitulatif : tu l\'as étudié en classe.' },
        { q: 'À l\'écrit, je dois faire le commentaire ET la contraction.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Tu choisis l\'un des deux sujets.' },
        { q: 'L\'essai s\'appuie sur l\'œuvre de littérature d\'idées étudiée dans l\'année.', choix: ['Vrai', 'Faux'], ok: 0, pourquoi: 'Oui : La Boétie, Fontenelle ou Graffigny selon le choix de ton professeur. Tu peux ajouter tes lectures personnelles.' },
        { q: 'La lecture à voix haute ne rapporte aucun point.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Elle vaut 2 points sur 20. Une lecture fluide et expressive, ça s\'entraîne.' },
        { q: 'Pour la contraction, je dois écrire le nombre de mots à la fin.', choix: ['Vrai', 'Faux'], ok: 0, pourquoi: 'Oui, tu indiques le nombre de mots utilisés. Le quart du texte, avec une marge de 10 % en plus ou en moins.' },
        { q: 'Le commentaire peut porter sur un texte de littérature d\'idées.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Non : le commentaire porte sur un texte lié au roman, au théâtre ou à la poésie. La littérature d\'idées, c\'est pour l\'essai.' }
      ] },
    /* 3 ------------------------------------------------------------------ */
    { id: 'figures', type: 'cartes', titre: 'Les figures de style essentielles',
      consigne: 'Touche une carte pour la retourner : définition, exemple et effet. Quand tu te sens prête ou prêt, passe au jeu suivant.',
      items: [
        { recto: 'La comparaison', svg: 'f-comparaison', verso: 'Rapproche deux choses avec un outil de comparaison : comme, tel, pareil à, ressembler à.', ex: '« Comme des lyres, je tirais les élastiques / De mes souliers blessés » (Rimbaud, « Ma Bohème »)', effet: 'Crée une image, rend concret.' },
        { recto: 'La métaphore', svg: 'f-metaphore', verso: 'Rapproche deux choses sans outil de comparaison : l\'une devient l\'autre.', ex: '« Mon auberge était à la Grande-Ourse » (Rimbaud, « Ma Bohème »)', effet: 'Image plus forte, plus surprenante que la comparaison.' },
        { recto: 'La personnification', svg: 'f-personnification', verso: 'Donne des traits humains à une chose, un animal ou une idée.', ex: '« C\'est un trou de verdure où chante une rivière » (Rimbaud, « Le Dormeur du val »)', effet: 'Rend le monde vivant, proche, parfois inquiétant.' },
        { recto: 'L\'hyperbole', svg: 'f-hyperbole', verso: 'Exagère pour frapper les esprits.', ex: '« Je te l\'ai dit mille fois ! »', effet: 'Insiste, montre une émotion forte, peut faire rire.' },
        { recto: 'La litote', svg: 'f-litote', verso: 'Dit moins pour faire entendre plus, souvent avec une négation.', ex: '« Va, je ne te hais point » (Corneille, Le Cid) : je t\'aime.', effet: 'Pudeur, retenue, force cachée.' },
        { recto: 'L\'euphémisme', svg: 'f-euphemisme', verso: 'Adoucit une réalité dure ou choquante.', ex: '« Il nous a quittés » pour « il est mort ».', effet: 'Atténue, ménage le lecteur.' },
        { recto: 'L\'anaphore', svg: 'f-anaphore', verso: 'Répète le même mot en début de vers ou de phrase.', ex: '« Rome, l\'unique objet de mon ressentiment ! / Rome, à qui vient ton bras d\'immoler mon amant ! » (Corneille, Horace)', effet: 'Martèle, donne du rythme, insiste.' },
        { recto: 'L\'accumulation', svg: 'f-accumulation', verso: 'Une longue liste de mots ou de groupes de même nature.', ex: '« Tous les hommes sont menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches » (Musset)', effet: 'Effet d\'abondance, de débordement, d\'emportement.' },
        { recto: 'La gradation', svg: 'f-gradation', verso: 'Une suite de termes de plus en plus forts (ou de plus en plus faibles).', ex: '« Va, cours, vole, et nous venge » (Corneille, Le Cid)', effet: 'Fait monter la tension.' },
        { recto: 'L\'antithèse', svg: 'f-antithese', verso: 'Oppose deux idées ou deux mots dans une même phrase ou un même passage.', ex: '« Soyez résolus de ne servir plus, et vous voilà libres » (La Boétie) : servir / libres.', effet: 'Fait ressortir un contraste, un conflit.' },
        { recto: 'L\'oxymore', svg: 'f-oxymore', verso: 'Deux mots de sens contraire collés l\'un à l\'autre.', ex: '« Cette obscure clarté qui tombe des étoiles » (Corneille, Le Cid)', effet: 'Surprend, exprime une réalité paradoxale.' },
        { recto: 'Le chiasme', svg: 'f-chiasme', verso: 'Une construction en miroir : A B / B A.', ex: '« Il faut manger pour vivre et non pas vivre pour manger » (Molière, L\'Avare)', effet: 'Frappe la mémoire, met deux idées face à face.' },
        { recto: 'L\'allitération', svg: 'f-alliteration', verso: 'Répétition d\'un même son de consonne.', ex: '« Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine, Andromaque) : le son [s].', effet: 'On entend ce que dit le texte : ici, le sifflement.' },
        { recto: 'L\'assonance', svg: 'f-assonance', verso: 'Répétition d\'un même son de voyelle.', ex: '« Les sanglots longs / Des violons / De l\'automne » (Verlaine) : le son [on].', effet: 'Musicalité, mélancolie, lenteur…' },
        { recto: 'La périphrase', svg: 'f-periphrase', verso: 'Remplace un mot par une expression plus longue qui le décrit.', ex: '« La Ville Lumière » pour Paris.', effet: 'Évite une répétition, met en valeur un trait.' },
        { recto: 'La question rhétorique', svg: 'f-question', verso: 'Une question qui n\'attend pas de réponse : la réponse est évidente.', ex: '« Qui pourrait accepter une telle injustice ? »', effet: 'Implique le lecteur, cherche à le convaincre.' },
        { recto: 'L\'apostrophe', svg: 'f-apostrophe', verso: 'On s\'adresse directement à quelqu\'un ou à quelque chose.', ex: '« Nature, berce-le chaudement : il a froid. » (Rimbaud, « Le Dormeur du val »)', effet: 'Rend le discours vivant, crée un lien, une émotion.' }
      ] },
    /* 4 ------------------------------------------------------------------ */
    { id: 'figures-paires', type: 'association', titre: 'Associer : figure et exemple',
      consigne: 'Touche une figure, puis l\'exemple qui lui correspond.',
      paires: [
        ['Comparaison', 'Il est fort comme un lion.'],
        ['Métaphore', 'Ce garçon est un lion.'],
        ['Oxymore', 'Un silence assourdissant.'],
        ['Hyperbole', 'J\'ai un million de devoirs.'],
        ['Litote', 'Ce n\'est pas mauvais du tout.'],
        ['Gradation', 'Je marche, je cours, je vole !'],
        ['Personnification', 'Le vent hurle sous la porte.'],
        ['Euphémisme', 'Les personnes à mobilité réduite.']
      ] },
    /* 5 ------------------------------------------------------------------ */
    { id: 'surligneur', type: 'surligneur', titre: 'Le jeu du surligneur',
      consigne: 'Prends ton surligneur : touche les mots demandés dans chaque extrait. Ce sont de vrais textes du programme ou des grands classiques.',
      manches: [
        { cherche: 'Surligne la comparaison.', source: 'Rimbaud, « Ma Bohème », Cahier de Douai',
          texte: 'Où, rimant au milieu des ombres fantastiques, / [[Comme des lyres]], je tirais les élastiques / De mes souliers blessés, un pied près de mon cœur !',
          bravo: '« Comme » est l\'outil de comparaison : les élastiques des chaussures deviennent des cordes de lyre, l\'instrument du poète. La misère se change en musique.' },
        { cherche: 'Surligne les deux personnifications.', source: 'Rimbaud, « Le Dormeur du val », Cahier de Douai',
          texte: 'C\'est un trou de verdure [[où chante une rivière]] / Accrochant follement aux herbes des haillons / D\'argent ; où le soleil, [[de la montagne fière]], / Luit : c\'est un petit val qui mousse de rayons.',
          bravo: 'La rivière chante, la montagne est fière : la nature semble vivante et paisible. C\'est tout le piège du poème, qui finit par la mort du soldat.' },
        { cherche: 'Surligne l\'accumulation.', source: 'Musset, On ne badine pas avec l\'amour, acte II, scène 5',
          texte: 'Tous les hommes sont [[menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches]], méprisables et sensuels ; toutes les femmes sont perfides, artificieuses, vaniteuses, curieuses et dépravées.',
          bravo: 'Sept adjectifs à la suite : Perdican s\'emporte, la colère déborde. La suite (« toutes les femmes sont… ») en est une autre !' },
        { cherche: 'Surligne l\'oxymore.', source: 'Corneille, Le Cid, acte IV, scène 3',
          texte: '[[Cette obscure clarté]] qui tombe des étoiles / Enfin avec le flux nous fait voir trente voiles.',
          bravo: 'Obscure et clarté sont contraires : la lumière faible de la nuit, juste avant la bataille.' },
        { cherche: 'Surligne les deux mots qui forment une antithèse.', source: 'La Boétie, Discours de la servitude volontaire',
          texte: 'Soyez résolus de ne [[servir]] plus, et vous voilà [[libres]].',
          bravo: 'Servir s\'oppose à libres : il suffit de cesser d\'obéir au tyran pour être libre. Toute la thèse de La Boétie tient dans cette phrase.' }
      ] },
    /* 6 ------------------------------------------------------------------ */
    { id: 'familles', type: 'tri', titre: 'Ranger les figures par famille',
      consigne: 'Touche une figure, puis la famille où elle va. Connaître la famille, c\'est déjà savoir à quoi sert la figure.',
      categories: ['Rapprocher', 'Opposer', 'Insister, amplifier', 'Atténuer'],
      items: [
        { t: 'Comparaison', c: 0 }, { t: 'Métaphore', c: 0 }, { t: 'Personnification', c: 0 },
        { t: 'Antithèse', c: 1 }, { t: 'Oxymore', c: 1 }, { t: 'Chiasme', c: 1 },
        { t: 'Hyperbole', c: 2 }, { t: 'Anaphore', c: 2 }, { t: 'Gradation', c: 2 }, { t: 'Accumulation', c: 2 },
        { t: 'Litote', c: 3 }, { t: 'Euphémisme', c: 3 }
      ] },
    /* 7 ------------------------------------------------------------------ */
    { id: 'methode', type: 'lecon', titre: 'Méthode : repérer, nommer, interpréter',
      consigne: 'Trouver une figure ne rapporte presque rien. Ce qui compte, c\'est de dire ce qu\'elle produit. Voici la recette en trois temps.',
      blocs: [
        { titre: '1. Je repère et je cite', texte: 'Je recopie les mots exacts entre guillemets. Une citation courte vaut mieux qu\'une longue.' },
        { titre: '2. Je nomme', texte: 'Je donne le nom du procédé : métaphore, champ lexical, rythme, temps du verbe…' },
        { titre: '3. J\'interprète', texte: 'Je dis l\'effet : qu\'est-ce que ça montre, qu\'est-ce que ça fait ressentir, pourquoi l\'auteur a fait ce choix ?' },
        { titre: 'La phrase modèle', exemple: 'Avec la métaphore « Mon auberge était à la Grande-Ourse », Rimbaud transforme le ciel étoilé en maison : le poète vagabond n\'a pas de toit, mais il se sent chez lui dans la nature. La pauvreté devient une liberté.' },
        { titre: 'Les verbes qui aident à interpréter', liste: ['souligne, met en valeur, insiste sur', 'suggère, laisse entendre, fait sentir', 'oppose, met en tension', 'transforme, rend vivant, dramatise', 'crée un effet de surprise, d\'ironie, de rythme'] }
      ] },
    /* 8 ------------------------------------------------------------------ */
    { id: 'bonne-analyse', type: 'qcm', titre: 'Quelle est la meilleure analyse ?',
      consigne: 'Pour chaque procédé, choisis la phrase que le correcteur préférera.',
      questions: [
        { q: '« Mon auberge était à la Grande-Ourse » (Rimbaud)', choix: [
            'Il y a une métaphore.',
            'Le poète dort dehors, sous les étoiles.',
            'La métaphore change le ciel en auberge : le poète pauvre se sent chez lui dans la nature, sa misère devient liberté.'], ok: 2,
          pourquoi: 'La 1re réponse se contente de nommer, la 2e paraphrase. La 3e repère, nomme et interprète.' },
        { q: '« Va, cours, vole, et nous venge » (Corneille)', choix: [
            'La gradation des trois verbes accélère le rythme : l\'urgence de la vengeance monte jusqu\'au dernier mot.',
            'Le père demande à son fils d\'aller vite.',
            'C\'est une gradation avec des verbes.'], ok: 0,
          pourquoi: 'On nomme la gradation, puis on dit ce qu\'elle produit : l\'accélération, l\'urgence.' },
        { q: '« Il a deux trous rouges au côté droit » (Rimbaud, dernier vers du « Dormeur du val »)', choix: [
            'Le soldat a été blessé.',
            'Le dernier vers révèle avec sobriété la mort du soldat : la paix du paysage n\'était qu\'une illusion, le poème dénonce la guerre.',
            'C\'est un alexandrin.'], ok: 1,
          pourquoi: 'L\'effet de chute est essentiel : la fin éclaire tout le poème d\'une nouvelle lumière.' },
        { q: 'L\'allitération en [s] dans « ces serpents qui sifflent sur vos têtes » (Racine)', choix: [
            'Il y a beaucoup de s.',
            'L\'allitération en [s] fait entendre le sifflement des serpents : le lecteur ressent la folie et la terreur du personnage.',
            'Le personnage voit des serpents.'], ok: 1,
          pourquoi: 'Le son imite ce que dit le texte : c\'est l\'effet qu\'il faut nommer.' }
      ] },
    /* 9 ------------------------------------------------------------------ */
    { id: 'memo', type: 'fiche', titre: 'Fiche mémo : les figures en un coup d\'œil',
      consigne: 'À relire la veille, ou à prendre en photo. Le bouton « Imprimer » est en bas.',
      sections: [
        { titre: 'Rapprocher', lignes: [['Comparaison', 'avec « comme »'], ['Métaphore', 'sans outil : A est B'], ['Personnification', 'une chose agit comme un humain'], ['Périphrase', 'une expression à la place d\'un mot']] },
        { titre: 'Opposer', lignes: [['Antithèse', 'deux idées opposées'], ['Oxymore', 'deux contraires collés'], ['Chiasme', 'en miroir : A B / B A']] },
        { titre: 'Insister, amplifier', lignes: [['Hyperbole', 'exagération'], ['Anaphore', 'même mot en début de vers'], ['Gradation', 'de plus en plus fort'], ['Accumulation', 'longue liste']] },
        { titre: 'Atténuer', lignes: [['Litote', 'dire moins pour dire plus'], ['Euphémisme', 'adoucir une réalité dure']] },
        { titre: 'Faire entendre, interpeller', lignes: [['Allitération', 'même consonne'], ['Assonance', 'même voyelle'], ['Apostrophe', 's\'adresser à quelqu\'un'], ['Question rhétorique', 'question sans réponse attendue']] },
        { titre: 'La recette', lignes: [['1. Repérer', 'je cite'], ['2. Nommer', 'je donne le procédé'], ['3. Interpréter', 'je dis l\'effet']] }
      ] },
    /* 10 ----------------------------------------------------------------- */
    { id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du module',
      consigne: 'Dix questions, dans le désordre. À partir de 7 bonnes réponses, le module est validé. Tu peux le refaire autant de fois que tu veux.',
      questions: [
        { q: '« Ses yeux brillaient comme des étoiles. »', choix: ['Métaphore', 'Comparaison', 'Hyperbole'], ok: 1, pourquoi: 'L\'outil « comme » signale la comparaison.' },
        { q: '« Ce n\'est pas bête, ton idée. »', choix: ['Litote', 'Antithèse', 'Euphémisme'], ok: 0, pourquoi: 'On dit moins (« pas bête ») pour faire entendre plus (« très bonne idée »).' },
        { q: '« Un merveilleux malheur »', choix: ['Chiasme', 'Oxymore', 'Gradation'], ok: 1, pourquoi: 'Deux mots contraires collés l\'un à l\'autre.' },
        { q: '« Paris ! Paris outragé ! Paris brisé ! Paris martyrisé ! » (de Gaulle)', choix: ['Anaphore', 'Assonance', 'Litote'], ok: 0, pourquoi: '« Paris » est répété en tête de chaque groupe : une anaphore (avec, en plus, une gradation).' },
        { q: '« Le soleil se couche, fatigué de sa journée. »', choix: ['Personnification', 'Comparaison', 'Périphrase'], ok: 0, pourquoi: 'Le soleil a une réaction humaine : il est fatigué.' },
        { q: 'Les trois étapes pour analyser un procédé :', choix: ['Lire, résumer, conclure', 'Repérer, nommer, interpréter', 'Compter, classer, recopier'], ok: 1, pourquoi: 'On cite, on nomme, puis on dit l\'effet : c\'est l\'interprétation qui rapporte des points.' },
        { q: 'L\'oral dure…', choix: ['10 minutes, sans préparation', '20 minutes, après 30 minutes de préparation', '1 heure'], ok: 1, pourquoi: '30 minutes de préparation, puis 12 minutes pour le texte et 8 minutes pour l\'œuvre choisie.' },
        { q: '« Je meurs de soif ! »', choix: ['Hyperbole', 'Euphémisme', 'Oxymore'], ok: 0, pourquoi: 'Une exagération : on ne meurt pas vraiment.' },
        { q: '« Il faut manger pour vivre et non pas vivre pour manger. »', choix: ['Anaphore', 'Chiasme', 'Accumulation'], ok: 1, pourquoi: 'Construction en miroir : manger, vivre / vivre, manger.' },
        { q: 'Quelle famille de figures sert à opposer ?', choix: ['Hyperbole, gradation', 'Antithèse, oxymore, chiasme', 'Litote, euphémisme'], ok: 1, pourquoi: 'L\'antithèse, l\'oxymore et le chiasme mettent des idées face à face.' }
      ] }
  ]
};
