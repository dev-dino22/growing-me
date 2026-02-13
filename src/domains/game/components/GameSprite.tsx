import { useEffect, useMemo } from "react";
import {
  SpriteNode,
  type SpriteSheetDef,
} from "../../../shared/engine/nodes/SpriteNode";
import { useGameCanvas } from "../contexts/useGameCanvas";
import { useGameObject } from "../hooks/useGameObject";

interface Props {
  id: string;
  sheet: SpriteSheetDef;
  x: number;
  y: number;
  zIndex?: number;
  visible?: boolean;
  playing?: boolean;
  onAnimationEnd?: () => void;
}

export function GameSprite({
  id,
  sheet,
  x,
  y,
  zIndex = 1,
  visible = true,
  playing = true,
  onAnimationEnd,
}: Props) {
  const { engine } = useGameCanvas();

  const stableSheet = useMemo(
    () => sheet,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      sheet.src,
      sheet.frameCount,
      sheet.frameWidth,
      sheet.frameHeight,
      sheet.frameDuration,
      sheet.loop,
    ],
  );

  const node = useGameObject<SpriteNode>(
    engine,
    id,
    () =>
      new SpriteNode({
        id,
        sheet: stableSheet,
        x,
        y,
        zIndex,
        visible,
      }),
    [stableSheet, x, y, zIndex, visible],
  );

  useEffect(() => {
    if (!node) return;
    node.setPlaying(playing);
  }, [node, playing]);

  useEffect(() => {
    if (!node || !onAnimationEnd) return;
    node.onAnimationEnd(onAnimationEnd);
    return () => {
      node.offAnimationEnd();
    };
  }, [node, onAnimationEnd]);

  return null;
}
