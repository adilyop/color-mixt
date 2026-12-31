import type { DropColor } from '@/game/config';

export const Colors = {
  background: '#12121C',
  surface: '#232336',
  text: '#FFFFFF',
  textSecondary: '#A9A9C2',
  primary: '#FFD166',
  onPrimary: '#12121C',
  error: '#FF8A94',
  // Opaque on purpose: transparent layers are drawn again at every frame.
  glass: '#23232C',
  emptyNotch: '#32323B',
  reflection: 'rgba(255, 255, 255, 0.22)',
} as const;

export const DropPalette: Record<DropColor, string> = {
  red: '#FF4D5E',
  blue: '#3D8BFF',
  yellow: '#FFD93D',
  green: '#3DDC84',
  purple: '#B46CFF',
};
