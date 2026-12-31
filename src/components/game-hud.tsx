import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

type GameHudProps = {
  score: number;
  multiplier: number;
  level: number;
};

export function GameHud({ score, multiplier, level }: GameHudProps) {
  return (
    <View style={styles.row}>
      <Stat label={fr.game.score} value={String(score)} />
      <Stat label={fr.game.combo} value={`x${multiplier}`} />
      <Stat label={fr.game.level} value={String(level)} />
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
    paddingVertical: 12,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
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
