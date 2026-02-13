/* ─── usePixelPerfectCanvasFit: 정수 배율 우선 CSS 리사이즈 ─── */

import { useLayoutEffect, type RefObject } from "react";

export interface PixelPerfectFitOptions {
  wrapperRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  logicalWidth: number;
  logicalHeight: number;
  displayHeight: number;
}

/**
 * 부모 폭 기준으로 캔버스 CSS 크기를 조절한다.
 *
 * - scale = min(parentWidth / logicalWidth, displayHeight / logicalHeight)
 * - scale >= 1 이면 정수 배율로 내림 (80% 임계치 규칙 유지)
 * - 비율 유지, 레터박스 허용 (wrapper flex center 로 처리)
 *
 * Paint 전에 CSS 크기를 잡아야 잘못된 크기로 깜빡이지 않는다.
 */
export function usePixelPerfectCanvasFit({
  wrapperRef,
  canvasRef,
  logicalWidth,
  logicalHeight,
  displayHeight,
}: PixelPerfectFitOptions): void {
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const applySize = () => {
      const parentWidth = wrapper.clientWidth;
      const scaleX = parentWidth / logicalWidth;
      const scaleY = displayHeight / logicalHeight;
      let scale = Math.min(scaleX, scaleY);

      if (scale >= 1) {
        const intScale = Math.floor(scale);
        if (intScale >= 1 && intScale / scale >= 0.8) {
          scale = intScale;
        }
      }

      const cssW = logicalWidth * scale;
      const cssH = logicalHeight * scale;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
    };

    applySize();

    const ro = new ResizeObserver(applySize);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [wrapperRef, canvasRef, logicalWidth, logicalHeight, displayHeight]);
}
