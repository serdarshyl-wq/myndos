// The menu: a full-screen bone panel over the page, the header above it. It
// opens as a circle growing from the menu button, then its links rise one
// after the other out from under their own rows; it closes the way it opened.
// The page links are 3.5vw (components/ui/MenuPanel.tsx); mobile sizes are in
// styles/sections/header.css.
// Its e-mail address and phone number are the sales office's (CONTACT).
export const MENU = {
  open: 0.8, // s, the circle
  linksAfter: 0.35, // s, from the circle starting to the first link rising
  linkStagger: 0.07, // s
  link: 0.7, // s, each link rising
  ease: [0.65, 0, 0.35, 1] as const,
};

// Set on <html> while the menu is open: the page behind it neither scrolls
// nor takes the slider's steps.
export const menuOpen = () => document.documentElement.hasAttribute("data-menu-open");
