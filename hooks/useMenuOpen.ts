import { useEffect, type RefObject } from "react";
import { pauseScroll, resumeScroll } from "@/lib/scroll";

// While the menu is open: <html> carries data-menu-open (the page behind does
// not scroll, the slider takes no steps), the smooth scroll pauses, the page
// behind cannot be reached with the keyboard, and Escape closes the menu.
// Closing gives the focus back to the menu button.
export function useMenuOpen(open: boolean, close: () => void, button: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const opener = button.current;
    const behind = [...document.querySelectorAll<HTMLElement>("main, footer")];
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    html.setAttribute("data-menu-open", "");
    pauseScroll();
    behind.forEach((el) => (el.inert = true));
    addEventListener("keydown", onKey);

    return () => {
      html.removeAttribute("data-menu-open");
      resumeScroll();
      behind.forEach((el) => (el.inert = false));
      removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open, close, button]);
}
