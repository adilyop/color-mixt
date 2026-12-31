import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

type OverlayProps = {
  title: string;
  children: ReactNode;
};

/** Covers the game, which also blocks touches on the containers. */
export function Overlay({ title, children }: OverlayProps) {
  return (
    <View style={styles.overlay}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {children}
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
    backgroundColor: 'rgba(18, 18, 28, 0.94)',
  },
  title: {
    color: Colors.text,
    fontSize: 40,
    fontWeight: '700',
  },
});
