# Chez Nour, site vitrine de restaurant

Site de démonstration en HTML, CSS et JavaScript, sans installation ni serveur.
Pour le voir, double-cliquer sur `index.html`.

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Téléphone, e-mail, adresse, horaires, plats, prix, photos de la galerie, réseaux sociaux | `js/contenu.js` |
| Accroche, histoire du restaurant, titre et description Google | `index.html` (chercher `À MODIFIER`) |
| Société, SIREN, directeur de la publication | `mentions-legales.html` (chercher `À MODIFIER`) |
| Photos de l'accueil, de la maison et de la salle | dossier `images/` (garder les mêmes noms de fichiers) |
| Couleurs et polices | `css/style.css`, bloc `:root` en haut |
| Image affichée quand on partage le lien | `images/partage.jpg` (1200 × 630 px) |
| Icône de l'onglet | `favicon-48.png`, `apple-touch-icon.png` |

`js/site.js` fait fonctionner la page : il n'y a normalement rien à y changer.

## Adapter le site à un vrai client

1. Copier tout le dossier, sans le sous-dossier caché `.git`.
2. Remplacer « Chez Nour » partout (recherche globale de l'éditeur), ainsi que
   le « نور » de l'accueil dans `index.html`.
3. Remplir `js/contenu.js`, **et y mettre `demonstration: false`**. Tant que
   c'est `true`, Google n'affiche pas le site.
4. Remplacer `https://willem949.github.io/chez-nour/` par la nouvelle adresse,
   en haut de `index.html` (3 lignes).
5. Réécrire les passages `À MODIFIER` des deux pages HTML.
6. Remplacer **toutes** les photos par celles du client : les plats montrés
   doivent être les siens. Viser moins de 200 Ko par photo, puis adapter les
   descriptions (`alt`) et les crédits photo de `mentions-legales.html`.
7. Faire une réservation d'essai depuis un iPhone, un Android et un ordinateur.
8. Vérifier les données Google sur <https://search.google.com/test/rich-results>.

À faire valider par le client : origine des viandes, allergènes, mentions
légales et durée de conservation des données.

## Mettre à jour le site en ligne

```sh
git add .
git commit -m "Mise à jour de la carte"
git push
```

La modification apparaît en une ou deux minutes.
