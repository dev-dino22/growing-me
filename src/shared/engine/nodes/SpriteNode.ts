/* ─── SpriteNode: 스프라이트시트 기반 애니메이션 노드 ─── */

import type { GameNode, ImageGetter, SpriteSheetDef } from "../types";
import { AnimationPlayer } from "../AnimationPlayer";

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

  #sheet: SpriteSheetDef;
  #animation: AnimationPlayer;

  constructor(init: SpriteNodeInit) {
    this.id = init.id;
    this.zIndex = init.zIndex ?? 1;
    this.x = init.x;
    this.y = init.y;
    this.#sheet = init.sheet;

    this.#animation = new AnimationPlayer(
      init.sheet.frameCount,
      init.sheet.frameDuration ?? 0.1,
      init.sheet.loop ?? true,
    );
  }

  play(): void {
    this.#animation.play();
  }

  stop(): void {
    this.#animation.stop();
  }

  restart(): void {
    this.#animation.play();
  }

  onAnimationEnd(cb: () => void): void {
    this.#animation.onFinish = cb;
  }

  offAnimationEnd(): void {
    this.#animation.onFinish = null;
  }

  setSheet(sheet: SpriteSheetDef): void {
    if (
      this.#sheet.src === sheet.src &&
      this.#sheet.frameCount === sheet.frameCount
    )
      return;
    this.#sheet = sheet;
    this.#animation.reset(
      sheet.frameCount,
      sheet.frameDuration ?? 0.1,
      sheet.loop ?? true,
    );
  }

  setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  update(dt: number): void {
    this.#animation.update(dt);
  }

  draw(ctx: CanvasRenderingContext2D, getImage: ImageGetter): void {
    const img = getImage(this.#sheet.src);
    if (!img) return;

    const { frameWidth, frameHeight } = this.#sheet;
    const sx = this.#animation.frameIndex * frameWidth;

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
