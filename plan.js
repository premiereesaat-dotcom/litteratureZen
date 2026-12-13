/* Le plan du parcours Encre : un module = un fichier module-<id>.js.
   Un module apparaît tout seul dès que son fichier est en ligne. Tous les modules sont ouverts :
   on révise dans l'ordre qu'on veut. */
window.PLAN = [
  { id: 'outils', famille: 'Les bases', titre: 'Les outils du lecteur', dessin: 'loupe',
    resume: 'L\'épreuve en clair, puis les figures de style : les reconnaître, les nommer, dire à quoi elles servent.' },
  { id: 'langue', famille: 'Les bases', titre: 'La question de grammaire', dessin: 'phrase',
    resume: 'Deux points faciles à l\'oral : classes, fonctions, propositions, négation, interrogation. Et les fautes qui coûtent cher.' },
  { id: 'roman', famille: 'Les œuvres', titre: 'Roman et récit', dessin: 'livre',
    resume: 'Le Chevalier de la charrette, Thérèse Raquin, Pluie et vent sur Télumée Miracle : l\'essentiel, les personnages, les passages clés.' },
  { id: 'theatre', famille: 'Les œuvres', titre: 'Théâtre', dessin: 'rideau',
    resume: 'Le Menteur, On ne badine pas avec l\'amour, Pour un oui ou pour un non : intrigue, enjeux, vocabulaire du théâtre.' },
  { id: 'poesie', famille: 'Les œuvres', titre: 'Poésie', dessin: 'plume',
    resume: 'Cahier de Douai, La rage de l\'expression, Mes forêts. Compter les syllabes, les rimes, le vers libre.' },
  { id: 'idees', famille: 'Les œuvres', titre: 'Littérature d\'idées', dessin: 'balance',
    resume: 'La Boétie, Fontenelle, Graffigny : thèses, arguments, stratégies pour convaincre. La base de l\'essai.' },
  { id: 'explication', famille: 'L\'oral', titre: 'L\'explication linéaire', dessin: 'micro',
    resume: 'Lire à voix haute, introduire, avancer mouvement par mouvement, conclure. Une méthode pas à pas, en 12 minutes.' },
  { id: 'entretien', famille: 'L\'oral', titre: 'Présenter son œuvre', dessin: 'dialogue',
    resume: 'La deuxième partie de l\'oral : présenter l\'œuvre choisie et tenir l\'entretien avec l\'examinateur.' },
  { id: 'commentaire', famille: 'L\'écrit', titre: 'Le commentaire', dessin: 'surligneur',
    resume: 'Du brouillon à la copie : questionner le texte, bâtir deux ou trois axes, rédiger un paragraphe qui analyse.' },
  { id: 'contraction', famille: 'L\'écrit', titre: 'La contraction de texte', dessin: 'ciseaux',
    resume: 'Réduire un texte au quart sans le trahir : repérer la logique, reformuler, compter ses mots.' },
  { id: 'essai', famille: 'L\'écrit', titre: 'L\'essai', dessin: 'echelle',
    resume: 'Répondre à une question avec un plan clair, des arguments et des exemples tirés de l\'œuvre étudiée.' },
  { id: 'jour-j', famille: 'Le jour J', titre: 'Le jour J sans panique', dessin: 'calendrier',
    resume: 'Un planning de révision, gérer son temps pendant 4 heures, gérer son stress, et les listes à cocher.' }
];

/* Les œuvres au programme de la voie technologique (épreuves de juin 2027).
   Ton professeur choisit une œuvre par objet d'étude. */
window.OEUVRES = [
  { objet: 'Roman et récit', liste: [
    'Chrétien de Troyes, Le Chevalier de la charrette · Héroïsme et amour',
    'Émile Zola, Thérèse Raquin · Anatomie des passions',
    'Simone Schwarz-Bart, Pluie et vent sur Télumée Miracle · Tisser les mémoires, habiter le monde' ] },
  { objet: 'Théâtre', liste: [
    'Pierre Corneille, Le Menteur · Mensonge et comédie',
    'Alfred de Musset, On ne badine pas avec l\'amour · Les jeux du cœur et de la parole',
    'Nathalie Sarraute, Pour un oui ou pour un non · Théâtre et dispute' ] },
  { objet: 'Poésie', liste: [
    'Arthur Rimbaud, Cahier de Douai · Émancipations créatrices',
    'Francis Ponge, La rage de l\'expression · Dans l\'atelier du poète',
    'Hélène Dorion, Mes forêts · La poésie, la nature, l\'intime' ] },
  { objet: 'Littérature d\'idées', liste: [
    'Étienne de La Boétie, Discours de la servitude volontaire · « Défendre » et « entretenir » la liberté',
    'Fontenelle, Entretiens sur la pluralité des mondes · Le goût de la science',
    'Françoise de Graffigny, Lettres d\'une Péruvienne · Un nouvel univers s\'est offert à mes yeux' ] }
];

/* Dates officielles (session 2027 en voie technologique). */
window.DATES = { ecrit: '2027-06-15', oralDebut: '2027-06-21', oralFin: '2027-07-09' };
