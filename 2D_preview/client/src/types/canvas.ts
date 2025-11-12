// Canvas and rendering type definitions

export interface CanvasConfig {
  width: number;
  height: number;
  backgroundColor: string;
  gridSize?: number;
  showGrid?: boolean;
}

export interface RenderContext {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  scale: number;
  offset: {
    x: number;
    y: number;
  };
}

export interface PartRenderData {
  partId: string;
  imageUrl: string;
  position: {
    x: number;
    y: number;
  };
  dimensions: {
    width: number;
    height: number;
  };
  rotation: number;
  zIndex: number;
  opacity: number;
  isSelected: boolean;
  isHovered: boolean;
}

export interface CanvasEvent {
  type: 'click' | 'mousemove' | 'mousedown' | 'mouseup' | 'drag' | 'drop';
  position: {
    x: number;
    y: number;
  };
  target?: {
    partId: string;
    type: 'part' | 'canvas';
  };
  modifiers?: {
    shift: boolean;
    ctrl: boolean;
    alt: boolean;
  };
}

export interface AnimationFrame {
  timestamp: number;
  duration: number;
  easing: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
}

export interface PartAnimation {
  partId: string;
  property: 'position' | 'rotation' | 'opacity' | 'scale';
  from: any;
  to: any;
  duration: number;
  easing?: string;
  onComplete?: () => void;
}

export interface CanvasLayer {
  name: string;
  zIndex: number;
  visible: boolean;
  opacity: number;
  parts: string[]; // Part IDs in this layer
}

export interface ViewportTransform {
  scale: number;
  translateX: number;
  translateY: number;
  rotation: number;
}

export interface HitTestResult {
  hit: boolean;
  partId?: string;
  distance?: number;
  position?: {
    x: number;
    y: number;
  };
}