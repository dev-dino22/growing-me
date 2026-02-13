import { BackgroundNode } from "../../../shared/engine/nodes/BackgroundNode";
import { useGameCanvas } from "../contexts/useGameCanvas";
import { useGameObject } from "../hooks/useGameObject";

interface Props {
  id?: string;
  src: string;
  zIndex?: number;
}

export function GameBackground({ id = "__bg__", src, zIndex = 0 }: Props) {
  const { engine, logicalWidth, logicalHeight } = useGameCanvas();

  useGameObject(
    engine,
    id,
    () => new BackgroundNode({ id, src, zIndex, logicalWidth, logicalHeight }),
    [src, zIndex, logicalWidth, logicalHeight],
  );

  return null;
}
