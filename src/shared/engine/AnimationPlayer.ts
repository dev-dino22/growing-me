type AnimationState = "idle" | "playing" | "finished";

export class AnimationPlayer {
  #frameCount: number;
  #frameDuration: number;
  #loop: boolean;

  #elapsed = 0;
  #state: AnimationState = "idle";

  onFinish: (() => void) | null = null;

  constructor(
    frameCount: number,
    frameDuration: number,
    loop: boolean,
    autoPlay = true,
  ) {
    this.#frameCount = frameCount;
    this.#frameDuration = frameDuration;
    this.#loop = loop;

    if (autoPlay) {
      this.#state = "playing";
    }
  }

  get state(): AnimationState {
    return this.#state;
  }

  get frameIndex(): number {
    const raw = Math.floor(this.#elapsed / this.#frameDuration);
    if (this.#loop) return raw % this.#frameCount;
    return Math.min(raw, this.#frameCount - 1);
  }

  play(): void {
    this.#elapsed = 0;
    this.#state = "playing";
  }

  stop(): void {
    this.#elapsed = 0;
    this.#state = "idle";
  }

  update(dt: number): void {
    if (this.#state !== "playing") return;

    this.#elapsed += dt;

    const totalDuration = this.#frameCount * this.#frameDuration;

    if (this.#loop) {
      // elapsed 가 무한히 커지는 것을 방지
      this.#elapsed %= totalDuration;
    } else if (this.#elapsed >= totalDuration) {
      // 마지막 프레임이 frameDuration 동안 온전히 표시된 뒤에 완료 처리
      this.#elapsed = totalDuration;
      this.#state = "finished";
      this.onFinish?.();
    }
  }

  reset(frameCount: number, frameDuration: number, loop: boolean): void {
    this.#frameCount = frameCount;
    this.#frameDuration = frameDuration;
    this.#loop = loop;
    this.#elapsed = 0;
    this.#state = "idle";
  }
}
