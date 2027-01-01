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
