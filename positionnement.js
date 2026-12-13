/* Test de positionnement : 2 questions par compétence. Ce n'est pas une note :
   le test montre par où commencer. Chaque question renvoie au module qui aide le plus. */
window.POSITIONNEMENT = [
  { module: 'outils', q: '« Mon auberge était à la Grande-Ourse » (Rimbaud). Quelle figure de style ?', choix: ['Une comparaison', 'Une métaphore', 'Une antithèse'], ok: 1 },
  { module: 'outils', q: 'À l\'écrit en voie technologique, tu dois…', choix: ['faire une dissertation', 'choisir entre un commentaire et une contraction suivie d\'un essai', 'faire les deux exercices'], ok: 1 },
  { module: 'langue', q: 'Dans « Je pense qu\'il viendra », la proposition « qu\'il viendra » est…', choix: ['une subordonnée relative', 'une subordonnée conjonctive complétive', 'une proposition indépendante'], ok: 1 },
  { module: 'langue', q: '« Il ne ment jamais. » La négation est…', choix: ['totale', 'partielle', 'restrictive'], ok: 1 },
  { module: 'poesie', q: 'Un vers de 12 syllabes s\'appelle…', choix: ['un décasyllabe', 'un octosyllabe', 'un alexandrin'], ok: 2 },
  { module: 'theatre', q: 'Un long discours d\'un personnage face aux autres s\'appelle…', choix: ['une tirade', 'une stichomythie', 'une didascalie'], ok: 0 },
  { module: 'explication', q: 'L\'explication linéaire, c\'est…', choix: ['réciter tout ce qu\'on sait sur l\'auteur', 'suivre le texte dans l\'ordre et dire comment il produit du sens', 'résumer le texte avec ses mots'], ok: 1 },
  { module: 'explication', q: 'Dans l\'oral, la lecture à voix haute compte pour…', choix: ['rien du tout', '2 points', '8 points'], ok: 1 },
  { module: 'commentaire', q: 'Dans un paragraphe de commentaire, la citation sert à…', choix: ['faire joli', 'remplir la copie', 'prouver ce que tu dis, puis tu l\'analyses'], ok: 2 },
  { module: 'contraction', q: 'Un texte de 760 mots à réduire au quart : ta contraction doit faire environ…', choix: ['190 mots (entre 171 et 209)', '380 mots', '76 mots'], ok: 0 },
  { module: 'essai', q: 'Dans l\'essai, tes exemples doivent venir…', choix: ['uniquement de ta vie personnelle', 'surtout de l\'œuvre de littérature d\'idées étudiée, et aussi de tes lectures', 'du texte de la contraction seulement'], ok: 1 },
  { module: 'entretien', q: 'Dans la 2e partie de l\'oral, tu présentes…', choix: ['un texte inconnu', 'l\'œuvre que tu as choisie, puis tu échanges avec l\'examinateur', 'ta biographie'], ok: 1 }
];
