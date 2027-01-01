# Avancement

## Fait
- Spécifications et liste des 7 tâches validées par Adil.
- T1 : accueil minimal, testé sur Galaxy A12 (Android 11), PR #9.
- T2 : partie jouable à 3 récipients, testée et validée par Adil, PR #10.
- T3 : 4e et 5e récipients et symboles, testés et validés par Adil, PR #11.
- T4 : pause, fin de partie et record, testés et validés par Adil, PR #12.
- T5 : réglages et vibrations, testés et validés par Adil, PR #13.
- T6 : tutoriel, testé et validé par Adil, PR #14.
- T7 : style, testé, validé par Adil, PR #15.
- T8 : sons de réussite et d'erreur, testés, validés par Adil, PR #17.
- T9 : musique de fond, testée, validée par Adil, PR #19.
- T11 : politique de confidentialité dans l'application, testée, validée par Adil, PR #24.

## En cours
- T10 : version Google Play, issue #20. Signature (PR #21), AAB signé et captures faits ; images, textes et Play Console restants (hp-release).

## Bloqué
- Rien.

## À savoir
- L'APK ne compile pas depuis `C:\dev\color-mixt` (chemins > 260 caractères). Contournement dans la PR #9 : dossier court et CMake 3.31.6.
- Non vérifié sur téléphone : accélération, et 4e et 5e récipients aux niveaux 4 et 8 (couverts par les tests).
- Fluidité au niveau 8 sous l'objectif, écart accepté par Adil : 95 % des images en 19 à 21 ms (objectif 16,7 ms), PR #15.
