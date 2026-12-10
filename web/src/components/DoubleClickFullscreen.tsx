"use client";

import { useEffect } from "react";

// Double-click anywhere on the page to enter fullscreen (double-click again to leave).
// Esc exits fullscreen — the browser handles that natively.
// Double-clicks on form fields, buttons and links are ignored so text editing still works.
const IGNORE_SELECTOR =
  'input, textarea, select, button, a, label, [contenteditable="true"], [role="button"], [role="textbox"], [data-no-fullscreen]';

export default function DoubleClickFullscreen() {
  useEffect(() => {
    const onDoubleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.(IGNORE_SELECTOR)) return;
      if (!document.fullscreenEnabled) return;

      window.getSelection()?.removeAllRanges();

      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };

    document.addEventListener("dblclick", onDoubleClick);
    return () => document.removeEventListener("dblclick", onDoubleClick);
  }, []);

  return null;
}
