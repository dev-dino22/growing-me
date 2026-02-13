/** draw 시 노드에 주입되는 이미지 조회 함수 */
export type ImageGetter = (src: string) => HTMLImageElement | undefined;

/** 모든 렌더 노드가 구현해야 하는 인터페이스 */
export interface GameNode {
  readonly id: string;
  zIndex: number;
  visible: boolean;
  requiredSources(): string[];
  update?(dt: number): void;
  draw(context: CanvasRenderingContext2D, getImage: ImageGetter): void;
}
