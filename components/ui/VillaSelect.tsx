import type { ComponentProps } from "react";
import { VILLAS, villaNumber } from "@/lib/villas";

// The request form's villa: any, or one of the 24 by number. Sold villas are
// listed but cannot be chosen; reserved ones say a request joins the waitlist.
// A native select (keyboard, screen readers and phones keep their own
// handling) without the browser's arrow: a thin chevron of the site's in its
// place, the padding as the other fields'.
export default function VillaSelect({ className, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative block">
      <select {...props} className={`appearance-none pr-12 ${className ?? ""}`}>
        <option value="">Any villa</option>
        {VILLAS.map(({ id, status }) => (
          <option key={id} value={villaNumber(id)} disabled={status === "sold"}>
            Villa {villaNumber(id)}
            {status === "sold" ? " · sold" : status === "reserved" ? " (waitlist)" : ""}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 12 12"
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2 text-obsidian/60"
      >
        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
