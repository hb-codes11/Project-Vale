import type { ComponentType } from 'react';

type Slide = { imageScale?: number; title: string; image: string; background: string; color: string };
declare const LiquidDrag: ComponentType<{
  items: Slide[];
  ariaLabel: string;
  selectedIndex?: number;
  keyboard?: boolean;
  showArrows?: boolean;
  duration?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  titleSize: number;
  imageSize: number;
  maxDpr: number;
  onIndexChange: (index: number) => void;
}>;
export default LiquidDrag;
