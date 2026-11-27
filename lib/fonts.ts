import localFont from "next/font/local";

// One variable file covers every weight from 300 to 900.
export const satoshi = localFont({
  src: "../public/fonts/satoshi/Satoshi-Variable.woff2",
  weight: "300 900",
  style: "normal",
  display: "swap",
  variable: "--satoshi",
});
