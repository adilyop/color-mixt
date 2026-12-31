import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import Svg, { Ellipse, Path } from 'react-native-svg';

import { ColorSymbol } from '@/components/color-symbol';
import { Colors, DropPalette } from '@/constants/theme';
import type { Drop } from '@/game/engine';

const DROP_WIDTH = 48;
const DROP_HEIGHT = 60;
const DROP_PATH = 'M24 1C24 1 3 25 3 38a21 21 0 0 0 42 0C45 25 24 1 24 1Z';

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
    return { transform: [{ translateY: progress * (fieldHeight - DROP_HEIGHT) }] };
  });

  return (
    <Animated.View
      style={[
        styles.column,
        { width: `${100 / columns}%`, left: `${(drop.column * 100) / columns}%` },
        fallStyle,
      ]}>
      {/* Cached as a texture: only its position changes while it falls. */}
      <View renderToHardwareTextureAndroid style={styles.drop}>
        <Svg width={DROP_WIDTH} height={DROP_HEIGHT} viewBox="0 0 48 60">
          <Path d={DROP_PATH} fill={DropPalette[drop.color]} />
          <Ellipse cx={11} cy={34} rx={3} ry={7} rotation={20} origin="11, 34" fill="#FFFFFF" opacity={0.5} />
        </Svg>
        {showSymbol && (
          <View style={styles.symbol}>
            <ColorSymbol color={drop.color} size={26} fill={Colors.text} outline={Colors.background} />
          </View>
        )}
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
    width: DROP_WIDTH,
    height: DROP_HEIGHT,
  },
  // Centered on the round part of the drop.
  symbol: {
    position: 'absolute',
    top: 25,
    left: 11,
  },
});
