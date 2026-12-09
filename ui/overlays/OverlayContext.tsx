"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type OverlayState =
  | { type: "none" }
  | { type: "booking"; plan?: "starter" | "standard" | "premium" }
  | { type: "booking-success"; plan?: string }
  | { type: "contact" }
  | { type: "course"; courseId: "english" | "vietnamese" }
  | { type: "article"; articleId: string }
  | { type: "teachers" }
  | { type: "journal" }
  | { type: "login" }
  | { type: "community" };

interface IOverlayContextValue {
  overlay: OverlayState;
  openOverlay: (next: OverlayState) => void;
  closeOverlay: () => void;
}

const OverlayContext = createContext<IOverlayContextValue | null>(null);

export const OverlayProvider = ({ children }: { children: ReactNode }) => {
  const [overlay, setOverlay] = useState<OverlayState>({ type: "none" });

  const openOverlay = useCallback((next: OverlayState) => {
    setOverlay(next);
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlay({ type: "none" });
  }, []);

  const value = useMemo(
    () => ({ overlay, openOverlay, closeOverlay }),
    [overlay, openOverlay, closeOverlay]
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
};

export const useOverlay = (): IOverlayContextValue => {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    return {
      overlay: { type: "none" },
      openOverlay: () => {},
      closeOverlay: () => {},
    };
  }
  return ctx;
};
