import { useEffect, useRef, type RefObject } from "react";

export function useCanvasContext2D(
  canvasRef: RefObject<HTMLCanvasElement | null>,
): RefObject<CanvasRenderingContext2D | null> {
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.imageSmoothingEnabled = false;
    contextRef.current = context;
  }, [canvasRef]);

  return contextRef;
}
