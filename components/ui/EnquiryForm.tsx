"use client";

import { useState, type FormEvent } from "react";
import { PILL, PillFace } from "@/components/ui/PillButton";
import { sendEnquiry, type Enquiry } from "@/lib/enquiry";
import { villaNumber } from "@/lib/villas";

const FIELD =
  "w-full rounded-xl border border-obsidian/20 bg-bone px-4 py-3 font-satoshi text-base text-obsidian focus-visible:border-obsidian focus-visible:outline-none";
const LABEL = "grid gap-2 font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";

// The detail panel's request form: name, e-mail, phone, a preferred date and
// a message that already names the villa. It goes out with the villa number
// through the site's one enquiry handler (lib/enquiry).
export default function EnquiryForm({ villa, kind }: { villa: number; kind: Enquiry["kind"] }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    setState("sending");
    await sendEnquiry({
      kind,
      villa,
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      date: field("date"),
      message: field("message"),
    });
    setState("sent");
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className={LABEL}>
        Name
        <input name="name" required autoComplete="name" className={FIELD} />
      </label>
      <label className={LABEL}>
        E-mail
        <input name="email" type="email" required autoComplete="email" className={FIELD} />
      </label>
      <label className={LABEL}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={FIELD} />
      </label>
      <label className={LABEL}>
        Preferred date
        <input name="date" type="date" className={FIELD} />
      </label>
      <label className={LABEL}>
        Message
        <textarea
          name="message"
          rows={3}
          defaultValue={`I'm interested in Villa ${villaNumber(villa)}.`}
          className={FIELD}
        />
      </label>
      <button
        type="submit"
        disabled={state !== "idle"}
        className={`${PILL} mt-2 border-obsidian tracking-[0.2em] uppercase disabled:opacity-60`}
      >
        {/* TODO: copy */}
        <PillFace
          label={kind === "waitlist" ? "Join the waitlist" : "Send request"}
          tone="dark"
          className="flex h-12 items-center justify-center"
        />
      </button>
      <p role="status" className="min-h-5 font-satoshi text-sm text-obsidian">
        {/* TODO: copy */}
        {state === "sent" ? "Request noted. We will be in touch." : ""}
      </p>
    </form>
  );
}
