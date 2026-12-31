import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

type GameHudProps = {
  score: number;
  multiplier: number;
  level: number;
  onPause: () => void;
};

export function GameHud({ score, multiplier, level, onPause }: GameHudProps) {
  return (
    <View style={styles.row}>
      <Stat label={fr.game.score} value={String(score)} />
      <Stat label={fr.game.combo} value={`x${multiplier}`} />
      <Stat label={fr.game.level} value={String(level)} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={fr.game.pause}
        onPress={onPause}
        style={({ pressed }) => [styles.pause, pressed && styles.pressed]}>
        <View style={styles.pauseBar} />
        <View style={styles.pauseBar} />
      </Pressable>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingRight: 12,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  pause: {
    width: 48,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 24,
    backgroundColor: Colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  pauseBar: {
    width: 6,
    height: 20,
    borderRadius: 2,
    backgroundColor: Colors.text,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  value: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
});
