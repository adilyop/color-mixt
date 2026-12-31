import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { DropPalette } from '@/constants/theme';
import type { DropColor } from '@/game/config';

const DURATION_MS = 420;
const GRAVITY = 36;
const PARTICLE_SIZE = 9;

/** Initial speed of each particle, as the distance it would cover without gravity. */
const PARTICLES = [
  { x: -38, y: -22 },
  { x: -24, y: -46 },
  { x: -8, y: -58 },
  { x: 10, y: -52 },
  { x: 26, y: -42 },
  { x: 40, y: -20 },
];

type SplashProps = {
  column: number;
  columns: number;
  color: DropColor;
};

/** Plays once when mounted, at the bottom of the play field, then stays invisible. */
export function Splash({ column, columns, color }: SplashProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withTiming(1, { duration: DURATION_MS, easing: Easing.linear }));
  }, [progress]);

  return (
    <View
      pointerEvents="none"
      style={[
        styles.column,
        { width: `${100 / columns}%`, left: `${(column * 100) / columns}%` },
      ]}>
      <View>
        {PARTICLES.map((particle) => (
          <Particle
            key={particle.x}
            x={particle.x}
            y={particle.y}
            color={DropPalette[color]}
            progress={progress}
          />
        ))}
      </View>
    </View>
  );
}

type ParticleProps = {
  x: number;
  y: number;
  color: string;
  progress: SharedValue<number>;
};

function Particle({ x, y, color, progress }: ParticleProps) {
  const style = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      opacity: 1 - t * t,
      transform: [{ translateX: x * t }, { translateY: y * t + GRAVITY * t * t }],
    };
  });

  return <Animated.View style={[styles.particle, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  column: {
    position: 'absolute',
    bottom: PARTICLE_SIZE,
    alignItems: 'center',
  },
  particle: {
    position: 'absolute',
    left: -PARTICLE_SIZE / 2,
    width: PARTICLE_SIZE,
    height: PARTICLE_SIZE,
    borderRadius: PARTICLE_SIZE / 2,
  },
});
