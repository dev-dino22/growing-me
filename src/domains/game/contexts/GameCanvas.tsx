import { useCallback, useEffect, useMemo, useRef, type ReactNode } from "react";
import { GameEngine } from "../../../shared/engine/GameEngine";
import { ResourceStore } from "../../../shared/engine/ResourceStore";

import { useSingleton } from "../../../shared/hooks/useSingleton";
import { useCanvasBitmapSize } from "../../../shared/hooks/useCanvasBitmapSize";
import { useRafLoop } from "../hooks/useRafLoop";
import { usePixelPerfectCanvasFit } from "../../../shared/hooks/usePixelPerfectCanvasFit";
import {
  GameCanvasCtx,
  type GameCanvasContextValue,
} from "./GameCanvasContext";

export interface GameCanvasProps {
  logicalWidth: number;
  logicalHeight: number;
  displayHeight: number;
  children?: ReactNode;
}

export function GameCanvas({
  logicalWidth,
  logicalHeight,
  displayHeight,
  children,
}: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const engine = useSingleton(() => new GameEngine());
  const resources = useSingleton(() => new ResourceStore());

  useCanvasBitmapSize(canvasRef, logicalWidth, logicalHeight);

  /* ── CSS 리사이즈 (정수 배율 우선, 레터박스) ── */
  usePixelPerfectCanvasFit({
    wrapperRef,
    canvasRef,
    logicalWidth,
    logicalHeight,
    displayHeight,
  });

  /* ── rAF 루프: imageSmoothingEnabled 는 ctx 획득 시 1회만 설정 ── */
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctxRef.current = ctx;
  }, []);

  const tick = useCallback(
    (dt: number) => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      engine.step(ctx, dt, logicalWidth, logicalHeight);
    },
    [engine, logicalWidth, logicalHeight],
  );

  useRafLoop(tick);

  useEffect(() => {
    return () => {
      engine.clear();
      resources.clear();
    };
  }, [engine, resources]);

  /* ── Context ── */
  const ctxValue = useMemo<GameCanvasContextValue>(
    () => ({ engine, resources, logicalWidth, logicalHeight }),
    [engine, resources, logicalWidth, logicalHeight],
  );

  return (
    <GameCanvasCtx.Provider value={ctxValue}>
      <div
        ref={wrapperRef}
        css={{
          width: "100%",
          height: `${displayHeight}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          css={{
            display: "block",
            imageRendering: "pixelated",
          }}
        />
      </div>
      {children}
    </GameCanvasCtx.Provider>
  );
}
