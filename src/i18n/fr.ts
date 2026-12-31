export const fr = {
  home: {
    title: 'Color Mixt',
    play: 'Jouer',
    bestScore: (score: number) => `Meilleur score : ${score}`,
    noBestScore: 'Pas encore de record',
    bestScoreError: 'Record indisponible',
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
