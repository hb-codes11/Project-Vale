import type { ComponentType } from 'react';

type Slide = { title: string; image: string; background: string; color: string };
declare const LiquidDrag: ComponentType<{
  items: Slide[];
  ariaLabel: string;
  titleSize: number;
  imageSize: number;
  maxDpr: number;
  onIndexChange: (index: number) => void;
}>;
export default LiquidDrag;
