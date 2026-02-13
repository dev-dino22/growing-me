import type { ResourceStore } from "./ResourceStore";
import type { GameNode, ImageGetter } from "./types";

/**
 * 노드를 관리하고 매 프레임 update → draw 파이프라인을 실행하는 엔진.
 */
export class GameEngine {
  #resources: ResourceStore;

  #nodes = new Map<string, GameNode>();
  #sorted: GameNode[] = [];
  #sortDirty = false;

  constructor(resources: ResourceStore) {
    this.#resources = resources;
  }

  preload(src: string): void {
    this.#resources.load(src);
  }

  addNode(node: GameNode): void {
    for (const src of node.requiredSources()) {
      this.#resources.load(src);
    }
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
   * @param context  2D 컨텍스트 (logical 좌표)
   * @param dt   초 단위 델타 타임
   * @param w    logical 폭
   * @param h    logical 높이
   */
  step(
    context: CanvasRenderingContext2D,
    dt: number,
    w: number,
    h: number,
  ): void {
    if (this.#sortDirty) {
      this.#sorted = Array.from(this.#nodes.values());
      this.#sorted.sort((a, b) => a.zIndex - b.zIndex);
      this.#sortDirty = false;
    }

    context.clearRect(0, 0, w, h);

    const getImage: ImageGetter = (src) => this.#resources.get(src);

    for (let i = 0, len = this.#sorted.length; i < len; i++) {
      const node = this.#sorted[i];
      if (!node.visible) continue;
      node.update?.(dt);
      context.save();
      node.draw(context, getImage);
      context.restore();
    }
  }

  clear(): void {
    this.#nodes.clear();
    this.#sorted.length = 0;
    this.#sortDirty = false;
    this.#resources.clear();
  }
}
