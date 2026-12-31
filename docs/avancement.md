# Avancement

## Fait
- Spécifications et liste des 7 tâches validées par Adil.
- T1 : accueil minimal, testé sur Galaxy A12 (Android 11), PR #9.
- T2 : partie jouable à 3 récipients, testée et validée par Adil, PR #10.
- T3 : 4e et 5e récipients et symboles, testés et validés par Adil, PR #11.
- T4 : pause, fin de partie et record, testés et validés par Adil, PR #12.
- T5 : réglages et vibrations, testés et validés par Adil, PR #13.
- T6 : tutoriel, testé et validé par Adil, PR #14.

## En cours
- T7 : style et fluidité (dell2-dev), issue #8, avec correction du texte du tutoriel quand les symboles sont coupés.

## Bloqué
- Rien.

## À savoir
- L'APK ne compile pas depuis `C:\dev\color-mixt` (chemins > 260 caractères). Contournement dans la PR #9 : dossier court et CMake 3.31.6.
- Visuel à corriger en T7 : les crans carrés touchent l'arrondi des tubes.
- Non vérifié sur téléphone : accélération, et 4e et 5e récipients aux niveaux 4 et 8 (couverts par les tests).
- Visuel à corriger en T7 : le rond sur la goutte rouge ressemble à un anneau.
