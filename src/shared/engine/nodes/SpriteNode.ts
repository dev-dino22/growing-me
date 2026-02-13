import type { GameNode, ImageGetter } from "../types";
import { AnimationPlayer } from "../AnimationPlayer";

export interface SpriteSheetDef {
  src: string;
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
  frameDuration?: number;
  loop?: boolean;
}

interface SpriteNodeInit {
  id: string;
  sheet: SpriteSheetDef;
  x: number;
  y: number;
  zIndex?: number;
  visible?: boolean;
  playing?: boolean;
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
    this.visible = init.visible ?? true;

    this.#animation = new AnimationPlayer(
      init.sheet.frameCount,
      init.sheet.frameDuration ?? 0.1,
      init.sheet.loop ?? true,
      init.playing ?? true,
    );
  }

  setPlaying(playing: boolean): void {
    if (playing) {
      this.#animation.play();
    } else {
      this.#animation.stop();
    }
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

  requiredSources(): string[] {
    return [this.#sheet.src];
  }

  setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  update(dt: number): void {
    this.#animation.update(dt);
  }

  draw(context: CanvasRenderingContext2D, getImage: ImageGetter): void {
    const img = getImage(this.#sheet.src);
    if (!img) return;

    const { frameWidth, frameHeight } = this.#sheet;
    const sx = this.#animation.frameIndex * frameWidth;

    context.drawImage(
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
