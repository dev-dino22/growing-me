/* ─── BackgroundNode: 배경 이미지를 logical 뷰포트에 꽉 채워 그린다 ─── */

import type { GameNode, ImageGetter } from "../types";

interface BackgroundNodeInit {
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

  #src: string;
  #logicalWidth: number;
  #logicalHeight: number;

  constructor(init: BackgroundNodeInit) {
    this.id = init.id;
    this.zIndex = init.zIndex ?? 0;
    this.#src = init.src;
    this.#logicalWidth = init.logicalWidth;
    this.#logicalHeight = init.logicalHeight;
  }

  requiredSources(): string[] {
    return [this.#src];
  }

  setSrc(src: string): void {
    this.#src = src;
  }

  draw(context: CanvasRenderingContext2D, getImage: ImageGetter): void {
    const img = getImage(this.#src);
    if (!img) return;
    context.drawImage(img, 0, 0, this.#logicalWidth, this.#logicalHeight);
  }
}
