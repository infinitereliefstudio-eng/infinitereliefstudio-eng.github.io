# infinitereliefstudio-eng.github.io

Racine du domaine GitHub Pages d'Infinite Relief Studio.

- `index.html` redirige vers [BP Trainer](https://infinitereliefstudio-eng.github.io/BP-Trainer/), publié par le dépôt BP-Trainer.
- `.well-known/assetlinks.json` relie l'APK Android de BP Trainer à ce domaine, pour qu'elle s'ouvre sans barre d'adresse.
- `.nojekyll` fait publier le dossier `.well-known` (GitHub ignore sinon les dossiers qui commencent par un point).
- `apero/` : l'appli [Apéro](https://infinitereliefstudio-eng.github.io/apero/), quatre mini-jeux de soirée. Tout le code et les cartes sont dans `apero/index.html`.

## Mettre Apéro à jour

1. Modifier `apero/index.html` et changer `VERSION` en haut du script.
2. Mettre le même numéro dans `CACHE` (`apero/sw.js`), en gardant le préfixe `apero-` : BP Trainer partage la même adresse.
3. Pousser sur la branche principale : les téléphones récupèrent la version à l'ouverture suivante. Les données des joueurs (clés `smj.` de localStorage) doivent rester lisibles.
