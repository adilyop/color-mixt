# Color Mixt : spécifications

Statut : **validé par Adil le 2026-12-31**.

Jeu Android (Expo SDK 58, React Native, TypeScript). Des gouttes de couleur tombent ; le joueur les trie dans les bons récipients avant qu'ils ne débordent. Le jeu accélère avec le niveau.

## 1. Règles du jeu

1. Récipients alignés en bas de l'écran, une couleur chacun : 3 au début, 4 à partir du niveau 4, 5 à partir du niveau 8.
2. Les gouttes tombent au-dessus d'un récipient au hasard. Toucher un récipient y envoie la goutte la plus basse. Sans action, elle tombe dans celui du dessous.
3. Bonne couleur : +10 points multipliés par le combo.
4. Mauvaise couleur : le récipient monte d'un cran, le combo revient à x1. À 5 crans il déborde : partie finie.
5. Combo : x2 après 5 bonnes gouttes de suite, x3 après 10, x4 après 20. Toutes les 10 bonnes gouttes de suite, le récipient le plus rempli perd un cran.
6. Niveau suivant toutes les 15 bonnes gouttes : chute 10 % plus rapide et gouttes plus fréquentes, avec un plafond.

### Précisions

- Le multiplicateur s'applique à partir de la goutte qui suit le seuil (la 6e vaut 20 points).
- Les 15 bonnes gouttes d'un niveau sont comptées au total, pas forcément de suite.
- Égalité entre récipients les plus remplis : celui de gauche perd le cran.
- Un récipient ajouté arrive à droite, vide, avec une nouvelle couleur.
- La couleur d'une goutte est tirée au hasard parmi les couleurs des récipients présents.
- Une goutte envoyée par un toucher est comptée immédiatement ; l'animation est seulement visuelle.

### Valeurs de départ (toutes dans un seul fichier de réglages)

- Durée de chute au niveau 1 : 4 s ; plancher : 1,6 s.
- Intervalle entre gouttes au niveau 1 : 1,8 s ; réduit de 7 % par niveau ; plancher : 0,7 s.
- À chaque niveau, la vitesse est multipliée par 1,1.

## 2. Écrans

1. Accueil : Jouer, meilleur score, Réglages.
2. Partie : score, combo, niveau, bouton Pause.
3. Pause : Reprendre, Recommencer, Quitter. Pause automatique si l'application passe en arrière-plan.
4. Fin : score, meilleur score, niveau atteint, Rejouer.
5. Réglages : vibrations, symboles, remise à zéro du record avec confirmation.
6. Premier lancement : tutoriel de 3 gouttes, qu'on peut passer.

## 3. Style

Fond sombre, tubes en verre, couleurs vives, éclaboussures à l'arrivée. Graphismes originaux.
Chaque couleur a un symbole, affiché sur la goutte et le récipient (daltonisme) : rouge rond, bleu triangle, jaune étoile, vert carré, violet losange. Symboles activés par défaut.

## 4. Règles techniques

- Hors ligne : pas de serveur, compte, publicité ni collecte de données.
- Moteur du jeu en TypeScript pur dans `src/game/`, sans import React ni Expo, testé, hasard contrôlé par une graine.
- Le moteur avance selon le temps écoulé, pas le nombre d'images.
- Animations avec Reanimated, objectif 60 images par seconde. Autre solution seulement si une mesure sur le téléphone le justifie.
- Réglages de difficulté dans `src/game/config.ts`.
- Textes en français dans `src/i18n/fr.ts`.
- Meilleur score et réglages enregistrés sur le téléphone.
- Portrait uniquement.
- Toute nouvelle bibliothèque doit avoir une licence permettant l'usage commercial (indiquée dans la PR).
- APK compilé en local sur le PC de dell3-test (pas de service cloud payant).

## Hors périmètre

Classement en ligne, achats, iOS, tablette.

## 5. Tâches

Chaque tâche : une branche, une PR, `typecheck` et `lint` sans erreur, test sur le téléphone, accord d'Adil avant fusion.

### T1 : accueil minimal sur le téléphone
- Le code d'exemple Expo est retiré ; l'accueil affiche « Color Mixt » et un bouton Jouer (sans action).
- Textes dans `src/i18n/fr.ts`.
- L'APK s'installe et s'ouvre sur le téléphone, en portrait, sans serveur de développement.

### T2 : partie jouable à 3 récipients (formes simples)
- Moteur dans `src/game/` avec règles 2 à 6 (hors ajout de récipients) ; tests qui passent, dont : même graine et mêmes actions donnent le même résultat ; même temps total découpé différemment donne le même résultat.
- Jouer lance une partie : gouttes qui tombent, toucher un récipient, score, combo, niveau.
- Un débordement affiche « Partie finie » et permet de rejouer.
- Adil juge si le jeu est amusant avant la suite.

### T3 : 4e et 5e récipients, symboles
- 4 récipients au niveau 4, 5 au niveau 8 (testé dans le moteur).
- Symbole visible sur chaque goutte et récipient ; les 5 tiennent à l'écran et sont faciles à toucher.

### T4 : pause, fin de partie, record
- Pause : Reprendre, Recommencer, Quitter fonctionnent ; le jeu est figé pendant la pause.
- Passer en arrière-plan met en pause.
- Écran de fin : score, meilleur score, niveau, Rejouer.
- Le record s'affiche à l'accueil et reste après fermeture de l'application.

### T5 : réglages et vibrations
- Vibrations et symboles activables ; les choix restent après fermeture.
- Remise à zéro du record avec confirmation ; Annuler ne change rien.

### T6 : tutoriel
- Au premier lancement : 3 gouttes guidées, bouton Passer.
- Il ne réapparaît pas après avoir été terminé ou passé.

### T7 : style et fluidité
- Fond sombre, tubes en verre, éclaboussures, icône et écran de démarrage originaux.
- Mesure sur le téléphone (build release) au niveau 8 ou plus : au moins 95 % des images dans les 16,7 ms.

### T8 : son
Ajoutée par Adil le 2026-12-31.
- Un son quand une goutte arrive dans le bon récipient, un son différent et plus grave pour une erreur (goutte touchée ou tombée).
- Réglage « Son », activé par défaut, conservé après fermeture.
- Sons originaux créés pour le projet (aucun achat, aucune source externe) ; licence de toute nouvelle bibliothèque indiquée dans la PR.
- Fonctionne hors ligne ; la fluidité au niveau 8 ne se dégrade pas par rapport à la tâche 7.

### T9 : musique de fond
Ajoutée par Adil le 2026-12-31.
- Boucle calme et originale, créée par un script (aucun achat, aucune source externe), plus basse que les sons de réussite et d'erreur, sans coupure audible.
- Jouée pendant la partie seulement : arrêtée à la pause, en fin de partie, hors de l'écran de jeu et quand l'application passe en arrière-plan.
- Réglage « Musique », activé par défaut, séparé de « Son », conservé après fermeture.
- Fonctionne hors ligne ; la fluidité au niveau 8 ne se dégrade pas.

### T10 : version Google Play
Ajoutée par Adil le 2027-01-01 (la publication n'est plus hors périmètre). Détail et répartition : issue #20.
- AAB signé avec la clé d'Adil, gardée hors du dépôt ; API cible 36 ; autorisations inutiles retirées.
- Images, textes en français et politique de confidentialité dans `docs/play/`.
- Accord d'Adil avant tout envoi ou publication dans la Play Console.

### T11 : politique de confidentialité dans l'application
Ajoutée par Adil le 2027-01-01. Issue #23.
- Écran défilant ouvert depuis les Réglages, disponible hors ligne.
- Sauvegarde Android désactivée (décision d'Adil) : les données ne quittent pas le téléphone.
