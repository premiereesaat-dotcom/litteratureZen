# Encre · bac de français en première technologique

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.
Tous les fichiers sont à la racine : il n'y a aucun dossier.

## Mettre en ligne sur GitHub Pages
1. Sur l'ordinateur, **dézippe** le fichier zip (clic droit, « Extraire tout »). Ne dépose jamais le zip lui-même sur GitHub.
2. Crée un **nouveau** dépôt sur GitHub, séparé d'Escalera, par exemple `francais` : bouton « New », coche « Public », puis « Create repository ».
3. Clique sur « uploading an existing file » (ou « Add file » → « Upload files »).
4. Sélectionne tous les fichiers extraits et glisse-les ensemble dans la fenêtre. Clique sur « Commit changes ».
5. Dans le dépôt : Settings → Pages → Source « Deploy from a branch », branche `main`, dossier `/ (root)`. Enregistre.
6. Après une ou deux minutes, le site est à l'adresse `https://<ton-identifiant>.github.io/francais/`.

## Les fichiers
- `index.html` : la page. Chaque module a sa propre adresse (`#outils`, `#outils-act-3`…), et `#test` ouvre le test de départ.
- `style.css` : la mise en page.
- `app.js` : le fonctionnement (jeux, quiz, progression, bouton « Respirer »).
- `plan.js` : la liste des douze modules, les œuvres au programme et les dates.
- `positionnement.js` : les questions du test de départ.
- `svg.js` : les dessins au trait, écrits à la main en SVG.
- `manifest.json`, `sw.js`, `icone.svg`, `icone-192.png`, `icone-512.png`, `apple-touch-icon.png` : ce qui permet d'installer le site comme une appli et de l'utiliser sans réseau.
- Les douze modules, un fichier chacun, avec ses propres dessins :
  `module-outils.js` (Les outils du lecteur), `module-langue.js` (La question de grammaire),
  `module-roman.js`, `module-theatre.js`, `module-poesie.js`, `module-idees.js` (les œuvres),
  `module-explication.js` (L'explication linéaire), `module-entretien.js` (Présenter son œuvre),
  `module-commentaire.js`, `module-contraction.js`, `module-essai.js` (l'écrit),
  `module-jour-j.js` (Le jour J sans panique).

La progression est enregistrée dans le navigateur de chaque élève (localStorage).

## Ajouter les modules suivants
Chaque nouveau module est **un seul fichier**, par exemple `module-langue.js`.
1. Dans le dépôt GitHub : « Add file » → « Upload files ».
2. Dépose le nouveau fichier, puis clique sur « Commit changes ».
3. C'est tout : le module s'ouvre sur l'accueil. Ne touche pas aux autres fichiers. La progression des élèves est conservée.

Les douze modules sont déjà prévus dans `sw.js` : ils marcheront aussi hors ligne, sans rien changer.

## Mon parcours : bac ou culture générale
Sur l'accueil, la rubrique « Mon parcours » permet à chaque élève de :
- choisir les œuvres étudiées par sa classe (une par objet d'étude) ;
- décocher les modules qu'il ne travaille pas pour le bac (par exemple la contraction et l'essai s'il a choisi le commentaire).

Rien n'est bloqué : un module décoché, ou les activités d'une œuvre que la classe n'étudie pas, restent ouverts en « culture générale ». Ils ne comptent simplement pas dans la progression.

## Historique des mises à jour
- Premier module : « Les outils du lecteur ».
- Mon parcours (bac ou culture générale) : remplacer `app.js` et `style.css`.
- Les onze autres modules : ajouter les fichiers `module-….js`, et remplacer `app.js` et `style.css` (nouveaux jeux : remettre dans l'ordre, atelier d'écriture avec compteur de mots).
- Message de patience pour l'installation sur téléphone : remplacer `app.js` et `style.css`.

## Bon à savoir
- Après un dépôt sur GitHub, le site met quelques minutes à se mettre à jour en ligne.
- Sur le téléphone, l'installation de l'appli peut prendre de 2 à 10 minutes : ne pas relancer, rester connecté (wifi de préférence). Ce message est aussi affiché dans l'appli.
- Quand tu mets un fichier à jour, les élèves voient la nouvelle version à la deuxième ouverture de l'appli.
- Programme et épreuves vérifiés pour juin 2027 : note de service du BO spécial n° 4 du 17 septembre 2026, œuvres de la voie technologique 2026-2027.
