import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { Colors } from '@/constants/theme';

type PrimaryButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
};

export function PrimaryButton({ label, ...pressableProps }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      {...pressableProps}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 200,
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 32,
    backgroundColor: Colors.primary,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: Colors.onPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
});
