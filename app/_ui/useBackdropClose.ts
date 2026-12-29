"use client";

import { useRef } from "react";

/**
 * Props for a native <dialog> that closes when its backdrop is clicked. Only a press that both starts and ends on
 * the backdrop counts: selecting text inside the box and letting go outside it fires a click on the dialog too,
 * and that must not close it.
 */
export function useBackdropClose(close: () => void) {
  const down = useRef(false);
  return {
    onPointerDown: (e: React.PointerEvent<HTMLDialogElement>) => {
      down.current = e.target === e.currentTarget;
    },
    onClick: (e: React.MouseEvent<HTMLDialogElement>) => {
      const fromBackdrop = down.current && e.target === e.currentTarget;
      down.current = false;
      if (fromBackdrop) close();
    },
  };
}
