import Svg, { Circle, Polygon, Rect } from 'react-native-svg';

import type { DropColor } from '@/game/config';

type ColorSymbolProps = {
  color: DropColor;
  size: number;
  fill: string;
};

/** Shape that identifies a color without relying on color vision. */
export function ColorSymbol({ color, size, fill }: ColorSymbolProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Shape color={color} fill={fill} />
    </Svg>
  );
}

function Shape({ color, fill }: Pick<ColorSymbolProps, 'color' | 'fill'>) {
  switch (color) {
    case 'red':
      return <Circle cx={12} cy={12} r={10} fill={fill} />;
    case 'blue':
      return <Polygon points="12,2 23,21 1,21" fill={fill} />;
    case 'yellow':
      return (
        <Polygon
          points="12,1 15,8.5 23,9 17,14.5 19,22.5 12,18 5,22.5 7,14.5 1,9 9,8.5"
          fill={fill}
        />
      );
    case 'green':
      return <Rect x={3} y={3} width={18} height={18} fill={fill} />;
    case 'purple':
      return <Polygon points="12,1 20,12 12,23 4,12" fill={fill} />;
  }
}
