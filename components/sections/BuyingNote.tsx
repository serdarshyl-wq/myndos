import { BUYING_TEXT } from "@/lib/buying";

// The page's caveat, on a line of its own under the content column: small,
// but in full black under a rule of it.
export default function BuyingNote() {
  return (
    <div className="px-8 pt-24 text-obsidian">
      <div className="lg:grid lg:grid-cols-12 lg:gap-16">
        <p
          role="note"
          className="max-w-[48em] border-t border-obsidian pt-5 font-satoshi text-sm font-medium lg:col-span-7 lg:col-start-6"
        >
          {BUYING_TEXT.note}
        </p>
      </div>
    </div>
  );
}
