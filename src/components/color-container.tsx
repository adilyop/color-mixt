import { Pressable, StyleSheet, View } from 'react-native';

import { ColorSymbol } from '@/components/color-symbol';
import { Colors, DropPalette } from '@/constants/theme';
import { CONFIG } from '@/game/config';
import type { Container } from '@/game/engine';
import { fr } from '@/i18n/fr';

type ColorContainerProps = {
  container: Container;
  showSymbol: boolean;
  onPress: () => void;
};

export function ColorContainer({ container, showSymbol, onPress }: ColorContainerProps) {
  const color = DropPalette[container.color];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={fr.game.container(
        fr.game.colors[container.color],
        container.fill,
        CONFIG.overflowFill,
      )}
      // Reacting on touch down keeps the game responsive.
      onPressIn={onPress}
      style={({ pressed }) => [styles.tube, { borderColor: color }, pressed && styles.pressed]}>
      {Array.from({ length: CONFIG.overflowFill }, (_, notch) => (
        <View
          key={notch}
          style={[styles.notch, notch < container.fill && { backgroundColor: color }]}
        />
      ))}
      {showSymbol && (
        <View style={styles.symbol}>
          <ColorSymbol color={container.color} size={28} fill={color} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tube: {
    flex: 1,
    // Notches fill from the bottom up.
    flexDirection: 'column-reverse',
    gap: 4,
    padding: 6,
    borderWidth: 3,
    borderTopWidth: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  pressed: {
    backgroundColor: Colors.surface,
  },
  symbol: {
    alignItems: 'center',
    paddingBottom: 4,
  },
  notch: {
    height: 22,
    borderRadius: 6,
  },
});
