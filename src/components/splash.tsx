import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { DropPalette } from '@/constants/theme';
import type { DropColor } from '@/game/config';

const DURATION_MS = 420;
const WIDTH = 90;
const HEIGHT = 64;
const FALL = 18;
const PARTICLE_SIZE = 9;

/** Where each particle is at the widest of the burst, from the bottom center. */
const PARTICLES = [
  { x: -38, y: -22 },
  { x: -24, y: -44 },
  { x: -8, y: -55 },
  { x: 10, y: -50 },
  { x: 26, y: -40 },
  { x: 40, y: -20 },
];

type SplashProps = {
  column: number;
  columns: number;
  color: DropColor;
};

/**
 * Plays once when mounted, at the bottom of the play field, then removes its views.
 * The particles are animated as one group: animating each of them costs too many
 * frames on entry-level phones.
 */
export function Splash({ column, columns, color }: SplashProps) {
  const [done, setDone] = useState(false);
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withTiming(1, { duration: DURATION_MS, easing: Easing.linear }));
    const timer = setTimeout(() => setDone(true), DURATION_MS);
    return () => clearTimeout(timer);
  }, [progress]);

  const burstStyle = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      opacity: 1 - t * t,
      transform: [{ translateY: FALL * t * t }, { scale: 0.25 + 0.75 * t * (2 - t) }],
    };
  });

  if (done) {
    return null;
  }

  return (
    <View
      pointerEvents="none"
      style={[
        styles.column,
        { width: `${100 / columns}%`, left: `${(column * 100) / columns}%` },
      ]}>
      <Animated.View renderToHardwareTextureAndroid style={[styles.burst, burstStyle]}>
        {PARTICLES.map((particle) => (
          <View
            key={particle.x}
            style={[
              styles.particle,
              {
                left: (WIDTH - PARTICLE_SIZE) / 2 + particle.x,
                top: HEIGHT - PARTICLE_SIZE + particle.y,
                backgroundColor: DropPalette[color],
              },
            ]}
          />
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
  },
  burst: {
    width: WIDTH,
    height: HEIGHT,
    transformOrigin: 'bottom',
  },
  particle: {
    position: 'absolute',
    width: PARTICLE_SIZE,
    height: PARTICLE_SIZE,
    borderRadius: PARTICLE_SIZE / 2,
  },
});
