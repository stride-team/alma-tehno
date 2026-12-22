"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** true только на клиенте после гидрации — для данных из localStorage */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
