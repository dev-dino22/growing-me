import { useMemo, useRef, type ReactNode } from "react";
import { useCanvasBitmapSize } from "../../../shared/hooks/useCanvasBitmapSize";
import { usePixelPerfectCanvasFit } from "../../../shared/hooks/usePixelPerfectCanvasFit";
import { GameCanvasContext, type GameCanvasValue } from "./useGameCanvas";
import { useGameEngine } from "../hooks/useGameEngine";
import { useCanvasContext2D } from "../hooks/useCanvasContext2D";
import { useGameLoop } from "../hooks/useGameLoop";

export interface Props {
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
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const engine = useGameEngine();

  useCanvasBitmapSize(canvasRef, logicalWidth, logicalHeight);
  usePixelPerfectCanvasFit({
    wrapperRef,
    canvasRef,
    logicalWidth,
    logicalHeight,
    displayHeight,
  });

  const contextRef = useCanvasContext2D(canvasRef);
  useGameLoop(engine, contextRef, logicalWidth, logicalHeight);

  const contextValue = useMemo<GameCanvasValue>(
    () => ({ engine, logicalWidth, logicalHeight }),
    [engine, logicalWidth, logicalHeight],
  );

  return (
    <GameCanvasContext.Provider value={contextValue}>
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
    </GameCanvasContext.Provider>
  );
}
