/** draw 시 노드에 주입되는 이미지 조회 함수 */
export type ImageGetter = (src: string) => HTMLImageElement | undefined;

/** 모든 렌더 노드가 구현해야 하는 인터페이스 */
export interface GameNode {
  readonly id: string;
  zIndex: number;
  visible: boolean;
  /** 이 노드가 필요로 하는 이미지 소스 경로들 */
  requiredSources(): string[];
  update?(dt: number): void;
  draw(context: CanvasRenderingContext2D, getImage: ImageGetter): void;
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
