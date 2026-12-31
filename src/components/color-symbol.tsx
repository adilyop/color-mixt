import Svg, { Circle, G, Polygon, Rect } from 'react-native-svg';

import type { DropColor } from '@/game/config';

/** Side of the square the shapes are drawn in, outline margin included. */
const VIEW_SIZE = 28;
const MARGIN = 2;

type SymbolShapeProps = {
  color: DropColor;
  fill: string;
  outline?: string;
};

type ColorSymbolProps = SymbolShapeProps & {
  size: number;
};

/** Shape that identifies a color without relying on color vision. */
export function ColorSymbol({ size, ...shape }: ColorSymbolProps) {
  return (
    <Svg width={size} height={size} viewBox={`${-MARGIN} ${-MARGIN} ${VIEW_SIZE} ${VIEW_SIZE}`}>
      <SymbolShape {...shape} />
    </Svg>
  );
}

/** The same symbol, to place inside an existing drawing. */
export function PlacedSymbol({
  x,
  y,
  size,
  ...shape
}: ColorSymbolProps & { x: number; y: number }) {
  const scale = size / VIEW_SIZE;
  return (
    <G transform={`translate(${x + MARGIN * scale} ${y + MARGIN * scale}) scale(${scale})`}>
      <SymbolShape {...shape} />
    </G>
  );
}

function SymbolShape({ color, fill, outline }: SymbolShapeProps) {
  const paint = {
    fill,
    stroke: outline,
    strokeWidth: outline ? 2.5 : 0,
    strokeLinejoin: 'round' as const,
  };
  return <Shape color={color} paint={paint} />;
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
