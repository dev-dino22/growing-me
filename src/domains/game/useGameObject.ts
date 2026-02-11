import { useEffect, useRef } from "react";
import type { GameEngine } from "../../shared/engine/GameEngine";
import type { GameNode } from "../../shared/engine/types";

/**
 * GameEngine 에 노드를 안전하게 등록/해제한다.
 *
 * - StrictMode 에서 effect 가 2번 실행되어도 안전
 *   (동일 id 로 addNode → remove → addNode 흐름)
 * - factory 가 null 을 반환하면 등록하지 않음
 *   (데이터가 아직 준비되지 않았거나, 조건부 렌더 등)
 *
 * @param engine  GameEngine 인스턴스 (Context 에서 가져온 것)
 * @param id      고유 식별자. 변경되면 기존 노드 제거 후 재등록
 * @param factory 노드를 생성/갱신하는 함수. deps 변경 시마다 호출됨
 * @param deps    factory 를 다시 호출할 의존성 배열
 */
export function useGameObject(
  engine: GameEngine,
  id: string,
  factory: () => GameNode | null,
  deps: readonly unknown[],
): void {
  const idRef = useRef(id);
  idRef.current = id;

  useEffect(() => {
    const node = factory();
    if (node) {
      engine.addNode(node);
    }
    return () => {
      engine.removeNode(idRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine, id, ...deps]);
}
