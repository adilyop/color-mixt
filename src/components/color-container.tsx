import { Pressable, StyleSheet, View } from 'react-native';

import { ColorSymbol } from '@/components/color-symbol';
import { Colors, DropPalette } from '@/constants/theme';
import { CONFIG } from '@/game/config';
import type { Container } from '@/game/engine';
import { fr } from '@/i18n/fr';

const BORDER = 3;
const INSET = 3;
const RADIUS = 28;

type ColorContainerProps = {
  container: Container;
  showSymbol: boolean;
  onPress: () => void;
};

/** A glass tube that fills with liquid, one notch per mistake. */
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
      <View style={styles.symbol}>
        {showSymbol && <ColorSymbol color={container.color} size={28} fill={color} />}
      </View>
      <View style={styles.liquid}>
        {Array.from({ length: CONFIG.overflowFill }, (_, notch) => (
          <View
            key={notch}
            style={[
              styles.notch,
              // Rounded like the tube: cheaper to draw than clipping the liquid.
              notch === 0 && styles.bottomNotch,
              notch < container.fill && { backgroundColor: color },
            ]}
          />
        ))}
      </View>
      <View style={styles.reflection} />
      <View style={[styles.rim, { backgroundColor: color }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tube: {
    flex: 1,
    padding: INSET,
    borderWidth: BORDER,
    borderTopWidth: 0,
    borderBottomLeftRadius: RADIUS,
    borderBottomRightRadius: RADIUS,
    backgroundColor: Colors.glass,
  },
  pressed: {
    backgroundColor: Colors.surface,
  },
  symbol: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liquid: {
    // Notches fill from the bottom up.
    flexDirection: 'column-reverse',
    gap: 2,
  },
  notch: {
    height: 24,
    backgroundColor: Colors.emptyNotch,
  },
  bottomNotch: {
    borderBottomLeftRadius: RADIUS - BORDER - INSET,
    borderBottomRightRadius: RADIUS - BORDER - INSET,
  },
  reflection: {
    position: 'absolute',
    top: 12,
    bottom: 22,
    left: 7,
    width: 4,
    borderRadius: 2,
    backgroundColor: Colors.reflection,
  },
  rim: {
    position: 'absolute',
    top: 0,
    left: -BORDER - 2,
    right: -BORDER - 2,
    height: 5,
    borderRadius: 3,
  },
});
