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
- `module-outils.js` : le premier module, « Les outils du lecteur ». Un fichier par module, avec ses propres dessins.

La progression est enregistrée dans le navigateur de chaque élève (localStorage).

## Ajouter les modules suivants
Chaque nouveau module est **un seul fichier**, par exemple `module-langue.js`.
1. Dans le dépôt GitHub : « Add file » → « Upload files ».
2. Dépose le nouveau fichier, puis clique sur « Commit changes ».
3. C'est tout : le module s'ouvre sur l'accueil. Ne touche pas aux autres fichiers. La progression des élèves est conservée.

Les douze modules sont déjà prévus dans `sw.js` : ils marcheront aussi hors ligne, sans rien changer.

## Bon à savoir
- Quand tu mets un fichier à jour, les élèves voient la nouvelle version à la deuxième ouverture de l'appli.
- Programme et épreuves vérifiés pour juin 2027 : note de service du BO spécial n° 4 du 17 septembre 2026, œuvres de la voie technologique 2026-2027.
