import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { ColorSymbol } from '@/components/color-symbol';
import { Colors, DropPalette } from '@/constants/theme';
import type { Drop } from '@/game/engine';

const DROP_SIZE = 48;

type FallingDropProps = {
  drop: Drop;
  columns: number;
  fieldHeight: number;
  clock: SharedValue<number>;
  showSymbol: boolean;
};

export function FallingDrop({ drop, columns, fieldHeight, clock, showSymbol }: FallingDropProps) {
  const fallStyle = useAnimatedStyle(() => {
    const progress = Math.min(1, Math.max(0, (clock.get() - drop.spawnedAtMs) / drop.fallDurationMs));
    return { transform: [{ translateY: progress * (fieldHeight - DROP_SIZE) }] };
  });

  return (
    <Animated.View
      style={[
        styles.column,
        { width: `${100 / columns}%`, left: `${(drop.column * 100) / columns}%` },
        fallStyle,
      ]}>
      <View style={[styles.drop, { backgroundColor: DropPalette[drop.color] }]}>
        {showSymbol && <ColorSymbol color={drop.color} size={26} fill={Colors.background} />}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  column: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
  },
  drop: {
    width: DROP_SIZE,
    height: DROP_SIZE,
    borderRadius: DROP_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
