/* ─── <Sprite />: 선언적 스프라이트시트 애니메이션 컴포넌트 ─── */

import { useMemo } from "react";
import { SpriteNode } from "../../../shared/engine/nodes/SpriteNode";
import type { SpriteSheetDef } from "../../../shared/engine/types";
import { useGameCanvasContext } from "../contexts/GameCanvasContext";
import { useGameObject } from "../useGameObject";

export interface SpriteProps {
  id: string;
  sheet: SpriteSheetDef;
  x: number;
  y: number;
  zIndex?: number;
  visible?: boolean;
}

/**
 * DOM 을 렌더하지 않고 엔진에 SpriteNode 를 등록한다.
 */
export function Sprite({
  id,
  sheet,
  x,
  y,
  zIndex = 1,
  visible = true,
}: SpriteProps) {
  const { engine, resources } = useGameCanvasContext();

  // sheet 객체가 매 렌더마다 새로 생성되는 걸 방지 (src + frameCount 기준 메모)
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

  useGameObject(
    engine,
    id,
    () => {
      const node = new SpriteNode(
        { id, sheet: stableSheet, x, y, zIndex },
        resources,
      );
      node.visible = visible;
      return node;
    },
    [stableSheet, x, y, zIndex, visible],
  );

  return null;
}
