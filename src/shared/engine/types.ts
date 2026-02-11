/** 모든 렌더 노드가 구현해야 하는 인터페이스 */
export interface GameNode {
  readonly id: string;
  zIndex: number;
  visible: boolean;
  update?(dt: number): void;
  draw(ctx: CanvasRenderingContext2D): void;
}

/** Sprite 스프라이트시트 정보 */
export interface SpriteSheetDef {
  src: string;
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
  frameDuration?: number;
  loop?: boolean;
}
