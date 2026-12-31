import Svg, { Circle, Polygon, Rect } from 'react-native-svg';

import type { DropColor } from '@/game/config';

type ColorSymbolProps = {
  color: DropColor;
  size: number;
  fill: string;
  outline?: string;
};

/** Shape that identifies a color without relying on color vision. */
export function ColorSymbol({ color, size, fill, outline }: ColorSymbolProps) {
  const paint = {
    fill,
    stroke: outline,
    strokeWidth: outline ? 2.5 : 0,
    strokeLinejoin: 'round' as const,
  };

  return (
    // The margin around the shapes leaves room for the outline.
    <Svg width={size} height={size} viewBox="-2 -2 28 28">
      <Shape color={color} paint={paint} />
    </Svg>
  );
}

type ShapeProps = {
  color: DropColor;
  paint: {
    fill: string;
    stroke?: string;
    strokeWidth: number;
    strokeLinejoin: 'round';
  };
};

function Shape({ color, paint }: ShapeProps) {
  switch (color) {
    case 'red':
      return <Circle cx={12} cy={12} r={9} {...paint} />;
    case 'blue':
      return <Polygon points="12,2 23,21 1,21" {...paint} />;
    case 'yellow':
      return (
        <Polygon
          points="12,1 15,8.5 23,9 17,14.5 19,22.5 12,18 5,22.5 7,14.5 1,9 9,8.5"
          {...paint}
        />
      );
    case 'green':
      return <Rect x={3} y={3} width={18} height={18} {...paint} />;
    case 'purple':
      return <Polygon points="12,1 20,12 12,23 4,12" {...paint} />;
  }
}
