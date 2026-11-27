import localFont from "next/font/local";

// One variable file covers every weight from 300 to 900.
export const satoshi = localFont({
  src: "../public/fonts/satoshi/Satoshi-Variable.woff2",
  weight: "300 900",
  style: "normal",
  display: "swap",
  variable: "--satoshi",
});

// Serif for section headings. Not preloaded: first used below the hero, so it
// must not compete with the hero image and Satoshi on first load.
export const zodiak = localFont({
  src: "../public/fonts/zodiak/Zodiak-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--zodiak",
});
