import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

type GameOverProps = {
  score: number;
  onReplay: () => void;
};

export function GameOver({ score, onReplay }: GameOverProps) {
  return (
    <View style={styles.overlay}>
      <Text accessibilityRole="header" style={styles.title}>
        {fr.game.over}
      </Text>
      <Text style={styles.score}>
        {fr.game.score} : {score}
      </Text>
      <PrimaryButton label={fr.game.replay} onPress={onReplay} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    backgroundColor: 'rgba(18, 18, 28, 0.92)',
  },
  title: {
    color: Colors.text,
    fontSize: 40,
    fontWeight: '700',
  },
  score: {
    color: Colors.textSecondary,
    fontSize: 22,
  },
});
