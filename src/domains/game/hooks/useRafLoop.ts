/* ─── useRafLoop: rAF 루프 + dt 계산/clamp ─── */

import { useEffect, useRef } from "react";

export interface RafLoopOptions {
  /** dt 최대값 (밀리초). 기본 100 */
  maxDtMs?: number;
  /** 루프 활성화 여부. 기본 true */
  enabled?: boolean;
}

/**
 * requestAnimationFrame 루프를 관리한다.
 *
 * @param callback  매 프레임 호출. dt 는 초 단위.
 * @param options   maxDtMs, enabled
 *
 * callback 은 ref 로 잡아서 deps 변경 시 루프를 재시작하지 않는다.
 * enabled 가 false 면 루프를 정지한다.
 */
export function useRafLoop(
  callback: (dt: number) => void,
  options: RafLoopOptions = {},
): void {
  const { maxDtMs = 100, enabled = true } = options;

  // callback 을 ref 로 잡아서 루프 재시작 없이 항상 최신 함수를 호출한다.
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    if (!enabled) return;

    let prevTime = 0;
    let rafId = 0;
    const maxDt = maxDtMs / 1000;

    const loop = (time: number) => {
      rafId = requestAnimationFrame(loop);

      if (prevTime === 0) {
        prevTime = time;
        return;
      }

      let dt = (time - prevTime) / 1000;
      prevTime = time;

      if (dt > maxDt) dt = maxDt;

      cbRef.current(dt);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [maxDtMs, enabled]);
}
