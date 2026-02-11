import { createContext, useContext } from "react";
import type { GameEngine } from "../../../shared/engine/GameEngine";
import type { ResourceStore } from "../../../shared/engine/ResourceStore";

export interface GameCanvasContextValue {
  engine: GameEngine;
  resources: ResourceStore;
  logicalWidth: number;
  logicalHeight: number;
}

export const GameCanvasCtx = createContext<GameCanvasContextValue | null>(null);

/** 자식 컴포넌트가 엔진/리소스에 접근할 때 사용 */
export function useGameCanvasContext(): GameCanvasContextValue {
  const ctx = useContext(GameCanvasCtx);
  if (!ctx) {
    throw new Error(
      "useGameCanvasContext 는 <GameCanvas> 내부에서만 사용해야 합니다.",
    );
  }
  return ctx;
}
