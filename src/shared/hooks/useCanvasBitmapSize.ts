/* ─── useCanvasBitmapSize: canvas bitmap 해상도를 고정한다 ─── */

import { useLayoutEffect, type RefObject } from "react";

export function useCanvasBitmapSize(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  logicalWidth: number,
  logicalHeight: number,
): void {
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = logicalWidth;
    canvas.height = logicalHeight;
  }, [canvasRef, logicalWidth, logicalHeight]);
}
