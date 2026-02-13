import { useState } from "react";

export function useSingleton<T>(factory: () => T): T {
  const [instance] = useState(factory);
  return instance;
}
