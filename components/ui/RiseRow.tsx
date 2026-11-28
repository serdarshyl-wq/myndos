import type { ReactNode } from "react";

// One row of text, clipped a little above and below its line (ascenders and
// descenders included), so its content can rise out from under it and leave
// upwards through its top (lib/rows.ts). It starts hidden below; with reduced
// motion it simply stands.
export default function RiseRow({ name, children }: { name: string; children: ReactNode }) {
  return (
    <span className="-my-[0.15em] block py-[0.15em] [clip-path:inset(0_-0.5em)]">
      <span data-row={name} className="block [transform:translateY(130%)] motion-reduce:[transform:none]">
        {children}
      </span>
    </span>
  );
}
