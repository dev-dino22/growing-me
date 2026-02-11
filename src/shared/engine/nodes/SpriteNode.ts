/* ─── SpriteNode: 스프라이트시트 기반 애니메이션 노드 ─── */

import type { GameNode, SpriteSheetDef } from "../types";
import type { ResourceStore } from "../ResourceStore";

export interface SpriteNodeInit {
  id: string;
  sheet: SpriteSheetDef;
  x: number;
  y: number;
  zIndex?: number;
}

export class SpriteNode implements GameNode {
  readonly id: string;
  zIndex: number;
  visible = true;

  x: number;
  y: number;

  private resources: ResourceStore;
  private sheet: SpriteSheetDef;

  /* 내부 애니메이션 상태 */
  private elapsed = 0;
  private frameIndex = 0;
  private finished = false;

  constructor(init: SpriteNodeInit, resources: ResourceStore) {
    this.id = init.id;
    this.zIndex = init.zIndex ?? 1;
    this.x = init.x;
    this.y = init.y;
    this.sheet = init.sheet;
    this.resources = resources;
    this.resources.load(this.sheet.src);
  }

  /** 시트 교체 (동일 src면 무시) */
  setSheet(sheet: SpriteSheetDef): void {
    if (
      this.sheet.src === sheet.src &&
      this.sheet.frameCount === sheet.frameCount
    )
      return;
    this.sheet = sheet;
    this.elapsed = 0;
    this.frameIndex = 0;
    this.finished = false;
    this.resources.load(sheet.src);
  }

  setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  /** 애니메이션 처음부터 재시작 */
  restart(): void {
    this.elapsed = 0;
    this.frameIndex = 0;
    this.finished = false;
  }

  /* ── GameNode 인터페이스 ── */

  update(dt: number): void {
    if (this.finished) return;
    const dur = this.sheet.frameDuration ?? 0.1;
    this.elapsed += dt;

    const newFrame = Math.floor(this.elapsed / dur);
    const maxFrame = this.sheet.frameCount - 1;
    const loop = this.sheet.loop ?? true;

    if (loop) {
      this.frameIndex = newFrame % this.sheet.frameCount;
    } else {
      if (newFrame >= maxFrame) {
        this.frameIndex = maxFrame;
        this.finished = true;
      } else {
        this.frameIndex = newFrame;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const img = this.resources.get(this.sheet.src);
    if (!img) return;

    const { frameWidth, frameHeight } = this.sheet;
    const sx = this.frameIndex * frameWidth;

    ctx.drawImage(
      img,
      sx,
      0,
      frameWidth,
      frameHeight,
      this.x,
      this.y,
      frameWidth,
      frameHeight,
    );
  }
}
