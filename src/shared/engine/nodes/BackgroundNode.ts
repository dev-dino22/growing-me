/* ─── BackgroundNode: 배경 이미지를 logical 뷰포트에 꽉 채워 그린다 ─── */

import type { GameNode, ImageGetter } from "../types";

export interface BackgroundNodeInit {
  id: string;
  src: string;
  zIndex?: number;
  logicalWidth: number;
  logicalHeight: number;
}

export class BackgroundNode implements GameNode {
  readonly id: string;
  zIndex: number;
  visible = true;

  private src: string;
  private lw: number;
  private lh: number;

  constructor(init: BackgroundNodeInit) {
    this.id = init.id;
    this.zIndex = init.zIndex ?? 0;
    this.src = init.src;
    this.lw = init.logicalWidth;
    this.lh = init.logicalHeight;
  }

  /** src 변경 */
  setSrc(src: string): void {
    this.src = src;
  }

  draw(ctx: CanvasRenderingContext2D, getImage: ImageGetter): void {
    const img = getImage(this.src);
    if (!img) return; // 아직 로드 중
    ctx.drawImage(img, 0, 0, this.lw, this.lh);
  }
}
