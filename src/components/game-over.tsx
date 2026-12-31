import { StyleSheet, Text } from 'react-native';

import { BestScoreLabel } from '@/components/best-score-label';
import { Overlay } from '@/components/overlay';
import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

type GameOverProps = {
  score: number;
  bestScore: number | null;
  level: number;
  onReplay: () => void;
};

export function GameOver({ score, bestScore, level, onReplay }: GameOverProps) {
  return (
    <Overlay title={fr.game.over}>
      <Text style={styles.score}>
        {fr.game.score} : {score}
      </Text>
      <BestScoreLabel score={bestScore} />
      <Text style={styles.level}>{fr.game.reachedLevel(level)}</Text>
      <PrimaryButton label={fr.game.replay} onPress={onReplay} />
    </Overlay>
  );
}

const styles = StyleSheet.create({
  score: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  level: {
    color: Colors.textSecondary,
    fontSize: 22,
  },
});
