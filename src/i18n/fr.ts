export const fr = {
  home: {
    title: 'Color Mixt',
    play: 'Jouer',
    bestScore: (score: number) => `Meilleur score : ${score}`,
    noBestScore: 'Pas encore de record',
    bestScoreError: 'Record indisponible',
  },
  settings: {
    title: 'Réglages',
    sound: 'Son',
    music: 'Musique',
    vibration: 'Vibrations',
    symbols: 'Symboles',
    reset: 'Remettre le record à zéro',
    resetTitle: 'Remettre le record à zéro ?',
    resetMessage: 'Le meilleur score sera effacé définitivement.',
    cancel: 'Annuler',
    confirmReset: 'Effacer',
    back: 'Retour',
    readError: 'Réglages illisibles, valeurs par défaut affichées.',
    saveError: 'Enregistrement impossible.',
  },
  /** Copied from docs/play/privacy-policy-fr.md, which is the published text. */
  privacy: {
    title: 'Politique de confidentialité',
    intro: [
      'Color Mixt est un jeu pour téléphone Android développé et édité par iziil (« l\'éditeur »).',
      'Cette politique est publiée à l\'adresse : https://app.iziil.com/privacy-policy',
    ],
    sections: [
      {
        title: 'Données collectées',
        body: [
          'Color Mixt ne collecte aucune donnée personnelle. L\'application ne demande pas de compte, n\'utilise aucun outil d\'analyse ou de suivi, n\'affiche aucune publicité et ne se connecte à aucun serveur.',
        ],
      },
      {
        title: 'Données stockées sur ton téléphone',
        body: [
          'Pour fonctionner, l\'application garde sur ton téléphone, et uniquement sur ton téléphone :',
          '• ton meilleur score ;\n• tes réglages (vibrations, son, musique, symboles) ;\n• le fait que tu as vu ou passé le tutoriel.',
          'Ces données ne quittent jamais ton téléphone. Elles sont supprimées si tu désinstalles l\'application, ou si tu remets le record à zéro depuis les réglages.',
        ],
      },
      {
        title: 'Permissions',
        body: [
          'Color Mixt n\'a pas besoin d\'autorisations particulières. Les vibrations et le son utilisent les fonctions standard du téléphone.',
        ],
      },
      {
        title: 'Enfants',
        body: ['L\'application ne collecte aucune donnée, quel que soit l\'âge de l\'utilisateur.'],
      },
      { title: 'Contact', body: ['Pour toute question : iziilschool@gmail.com.'] },
      {
        title: 'Modifications',
        body: ['Si cette politique change, la date en haut de page sera mise à jour.'],
      },
    ],
  },
  tutorial: {
    skip: 'Passer',
    steps: (symbols: boolean) => [
      'Touche le récipient rouge pour y envoyer la goutte.',
      symbols
        ? 'Même couleur, même symbole : touche le récipient jaune.'
        : 'Même couleur : touche le récipient jaune.',
      'Ne touche à rien : la goutte tombe dans le récipient du dessous.',
    ],
    wrongTap: 'Pas celui-là : choisis la même couleur que la goutte.',
    doneTitle: 'Bien joué !',
    doneMessage: 'Une mauvaise couleur remplit le récipient. À 5 crans, il déborde !',
    finish: 'Continuer',
  },
  game: {
    score: 'Score',
    combo: 'Combo',
    level: 'Niveau',
    over: 'Partie finie',
    replay: 'Rejouer',
    reachedLevel: (level: number) => `Niveau atteint : ${level}`,
    pause: 'Pause',
    resume: 'Reprendre',
    restart: 'Recommencer',
    quit: 'Quitter',
    container: (color: string, fill: number, max: number) =>
      `Récipient ${color}, ${fill} sur ${max}`,
    colors: {
      red: 'rouge',
      blue: 'bleu',
      yellow: 'jaune',
      green: 'vert',
      purple: 'violet',
    },
  },
} as const;
