/* ─── BackgroundNode: 배경 이미지를 logical 뷰포트에 꽉 채워 그린다 ─── */

import type { GameNode } from "../types";
import type { ResourceStore } from "../ResourceStore";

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
  private resources: ResourceStore;
  private lw: number;
  private lh: number;

  constructor(init: BackgroundNodeInit, resources: ResourceStore) {
    this.id = init.id;
    this.zIndex = init.zIndex ?? 0;
    this.src = init.src;
    this.resources = resources;
    this.lw = init.logicalWidth;
    this.lh = init.logicalHeight;
    // 미리 로드 시작
    this.resources.load(this.src);
  }

  /** src 변경 */
  setSrc(src: string): void {
    if (this.src !== src) {
      this.src = src;
      this.resources.load(src);
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const img = this.resources.get(this.src);
    if (!img) return; // 아직 로드 중
    ctx.drawImage(img, 0, 0, this.lw, this.lh);
  }
}
