import { BackgroundNode } from "../../../shared/engine/nodes/BackgroundNode";
import { useGameCanvas } from "../contexts/useGameCanvas";
import { useGameObject } from "../useGameObject";

export interface BackgroundProps {
  id?: string;
  src: string;
  zIndex?: number;
}

export function Background({
  id = "__bg__",
  src,
  zIndex = 0,
}: BackgroundProps) {
  const { engine, logicalWidth, logicalHeight } = useGameCanvas();

  useGameObject(
    engine,
    id,
    () => new BackgroundNode({ id, src, zIndex, logicalWidth, logicalHeight }),
    [src, zIndex, logicalWidth, logicalHeight],
  );

  return null;
}
