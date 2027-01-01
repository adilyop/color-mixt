import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { Colors } from '@/constants/theme';

type PrimaryButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: 'primary' | 'secondary';
};

export function PrimaryButton({ label, variant = 'primary', ...pressableProps }: PrimaryButtonProps) {
  const secondary = variant === 'secondary';

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && styles.pressed,
      ]}
      {...pressableProps}>
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 220,
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: Colors.onPrimary,
    fontSize: 22,
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryLabel: {
    color: Colors.text,
  },
});
