import { StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

/** `score` is 0 when there is no record yet and `null` when storage failed. */
export function BestScoreLabel({ score }: { score: number | null }) {
  let text: string = fr.home.bestScoreError;
  if (score !== null) {
    text = score > 0 ? fr.home.bestScore(score) : fr.home.noBestScore;
  }
  return <Text style={styles.text}>{text}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: Colors.textSecondary,
    fontSize: 22,
  },
});
