import type { GameNode } from "./types";

/**
 * 노드를 관리하고 매 프레임 update → draw 파이프라인을 실행하는 엔진.
 */
export class GameEngine {
  /* ── 노드 관리 ── */
  #nodes = new Map<string, GameNode>();
  #sorted: GameNode[] = [];
  #sortDirty = false;

  addNode(node: GameNode): void {
    this.#nodes.set(node.id, node);
    this.#sortDirty = true;
  }

  removeNode(id: string): void {
    if (this.#nodes.delete(id)) {
      this.#sortDirty = true;
    }
  }

  markSortDirty(): void {
    this.#sortDirty = true;
  }

  /**
   * 한 프레임 실행.
   * @param ctx  2D 컨텍스트 (logical 좌표)
   * @param dt   초 단위 델타 타임
   * @param w    logical 폭
   * @param h    logical 높이
   */
  step(ctx: CanvasRenderingContext2D, dt: number, w: number, h: number): void {
    if (this.#sortDirty) {
      this.#sorted = Array.from(this.#nodes.values());
      this.#sorted.sort((a, b) => a.zIndex - b.zIndex);
      this.#sortDirty = false;
    }

    ctx.clearRect(0, 0, w, h);

    for (let i = 0, len = this.#sorted.length; i < len; i++) {
      const node = this.#sorted[i];
      if (!node.visible) continue;
      node.update?.(dt);
      ctx.save();
      node.draw(ctx);
      ctx.restore();
    }
  }

  clear(): void {
    this.#nodes.clear();
    this.#sorted.length = 0;
    this.#sortDirty = false;
  }
}
