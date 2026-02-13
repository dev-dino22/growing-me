import { BackgroundNode } from "../../../shared/engine/nodes/BackgroundNode";
import { useGameCanvasContext } from "../contexts/GameCanvasContext";
import { useGameObject } from "../useGameObject";

export interface BackgroundProps {
  id?: string;
  src: string;
  zIndex?: number;
}

/**
 * DOM 을 렌더하지 않고 엔진에 BackgroundNode 를 등록한다.
 * src 가 바뀌면 노드를 교체한다.
 */
export function Background({
  id = "__bg__",
  src,
  zIndex = 0,
}: BackgroundProps) {
  const { engine, logicalWidth, logicalHeight } = useGameCanvasContext();

  useGameObject(
    engine,
    id,
    () => {
      engine.preload(src);
      return new BackgroundNode({
        id,
        src,
        zIndex,
        logicalWidth,
        logicalHeight,
      });
    },
    [src, zIndex, logicalWidth, logicalHeight],
  );

  return null;
}
