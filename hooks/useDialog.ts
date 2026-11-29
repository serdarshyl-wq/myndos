import { useEffect, type RefObject } from "react";
import { pauseScroll, resumeScroll } from "@/lib/scroll";

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

// While a dialog is open: the page behind does not scroll (the smooth scroll
// pauses, <html> carries data-dialog-open), Tab stays inside the dialog,
// Escape closes it, and focus starts in it. On closing, focus returns to
// `opener`.
export function useDialog(
  dialog: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
  opener: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const returnTo = opener.current;
    const html = document.documentElement;
    html.setAttribute("data-dialog-open", "");
    pauseScroll();
    el.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return onClose();
      if (event.key !== "Tab") return;
      const items = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    addEventListener("keydown", onKey);

    return () => {
      removeEventListener("keydown", onKey);
      html.removeAttribute("data-dialog-open");
      resumeScroll();
      returnTo?.focus({ preventScroll: true });
    };
  }, [dialog, open, onClose, opener]);
}
