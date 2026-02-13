import { useCallback, type RefObject } from "react";
import type { GameEngine } from "../../../shared/engine/GameEngine";
import { useRafLoop } from "../../../shared/hooks/useRafLoop";

/**
 * 매 프레임 engine.step() 을 호출하는 게임 루프를 구동한다.
 */
export function useGameLoop(
  engine: GameEngine,
  contextRef: RefObject<CanvasRenderingContext2D | null>,
  logicalWidth: number,
  logicalHeight: number,
): void {
  const tick = useCallback(
    (dt: number) => {
      const context = contextRef.current;
      if (!context) return;
      engine.step(context, dt, logicalWidth, logicalHeight);
    },
    [engine, contextRef, logicalWidth, logicalHeight],
  );

  useRafLoop(tick);
}
