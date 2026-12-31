export const fr = {
  home: {
    title: 'Color Mixt',
    play: 'Jouer',
  },
  game: {
    score: 'Score',
    combo: 'Combo',
    level: 'Niveau',
    over: 'Partie finie',
    replay: 'Rejouer',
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
