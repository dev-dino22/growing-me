import { createContext, useContext } from "react";
import type { GameEngine } from "../../../shared/engine/GameEngine";

export interface GameCanvasValue {
  engine: GameEngine;
  logicalWidth: number;
  logicalHeight: number;
}

export const GameCanvasContext = createContext<GameCanvasValue | null>(null);

export function useGameCanvas(): GameCanvasValue {
  const context = useContext(GameCanvasContext);
  if (!context) {
    throw new Error(
      "useGameCanvasContext 는 <GameCanvas> 내부에서만 사용해야 합니다.",
    );
  }
  return context;
}
