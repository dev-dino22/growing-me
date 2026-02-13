import { useEffect } from "react";
import { GameEngine } from "../../../shared/engine/GameEngine";
import { ResourceStore } from "../../../shared/engine/ResourceStore";
import { useSingleton } from "../../../shared/hooks/useSingleton";

export function useGameEngine(): GameEngine {
  const resources = useSingleton(() => new ResourceStore());
  const engine = useSingleton(() => new GameEngine(resources));

  useEffect(() => {
    return () => engine.clear();
  }, [engine]);

  return engine;
}
