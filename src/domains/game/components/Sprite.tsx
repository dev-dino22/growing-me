import { useEffect, useMemo } from "react";
import { SpriteNode } from "../../../shared/engine/nodes/SpriteNode";
import type { SpriteSheetDef } from "../../../shared/engine/types";
import { useGameCanvas } from "../contexts/useGameCanvas";
import { useGameObject } from "../useGameObject";

export interface SpriteProps {
  id: string;
  sheet: SpriteSheetDef;
  x: number;
  y: number;
  zIndex?: number;
  visible?: boolean;
  playing?: boolean;
  onAnimationEnd?: () => void;
}

export function Sprite({
  id,
  sheet,
  x,
  y,
  zIndex = 1,
  visible = true,
  playing = true,
  onAnimationEnd,
}: SpriteProps) {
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
