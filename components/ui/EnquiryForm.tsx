"use client";

import { useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import Checkbox from "@/components/ui/Checkbox";
import { PILL, PillFace } from "@/components/ui/PillButton";
import VillaSelect from "@/components/ui/VillaSelect";
import WaveLink from "@/components/ui/WaveLink";
import { VILLAS_HREF } from "@/lib/constants";
import { HONEYPOT, VISITS, checkEnquiry, readEnquiry, today, type Errors, type Field } from "@/lib/enquiry";
import { requestViewing } from "@/lib/enquiryAction";
import { CLOSING_LINKS } from "@/lib/page";
import { villaNumber } from "@/lib/villas";

const INPUT =
  "w-full rounded-xl border border-obsidian/20 bg-bone px-4 py-3 font-satoshi text-base text-obsidian aria-invalid:border-obsidian focus-visible:border-obsidian focus-visible:outline-none";
const LABEL = "font-satoshi text-xs font-medium tracking-[0.2em] text-obsidian/60 uppercase";
const ERROR = "font-satoshi text-sm text-obsidian";
// The date's calendar button in the site's icon tone (Chromium and Safari;
// Firefox keeps its own).
const CALENDAR =
  "[&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60 [&::-webkit-calendar-picker-indicator]:transition-opacity hover:[&::-webkit-calendar-picker-indicator]:opacity-100";

// The site's one viewing request, on the Contact page and in the villa panel
// (`villa` chosen there, and named in the message). The browser checks it
// first (lib/enquiry), then the server action checks it again and passes it
// on (lib/enquiryAction). An error stands under its field, tied to it
// (aria-describedby) and the field marked (aria-invalid); focus goes to the
// first. While sending it cannot go again; once sent, a thank-you takes its
// place.
export default function EnquiryForm({ villa }: { villa?: number }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const [state, action, pending] = useActionState(requestViewing, { status: "idle" });
  const [local, setLocal] = useState<Errors>({});
  const [visit, setVisit] = useState(VISITS[0].value);
  const errors = Object.keys(local).length ? local : state.status === "invalid" ? state.errors : {};
  const firstInvalid = () => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();

  useEffect(() => {
    if (state.status === "sent") thanks.current?.focus();
    if (state.status === "invalid") firstInvalid();
  }, [state]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const found = checkEnquiry(readEnquiry(new FormData(event.currentTarget)));
    flushSync(() => setLocal(found));
    if (!Object.keys(found).length) return;
    event.preventDefault();
    firstInvalid();
  };

  const field = (name: Field) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className={ERROR}>
        {errors[name]}
      </p>
    );
  const label = (name: Field, text: string) => (
    <label htmlFor={`${id}-${name}`} className={LABEL}>
      {text}
    </label>
  );

  if (state.status === "sent")
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="grid justify-items-start gap-8 outline-none">
        <p className="max-w-[22em] font-zodiak text-3xl leading-[1.15] lg:text-[2vw]">
          Thank you. We will be in touch within one working day to confirm your visit.
        </p>
        <WaveLink
          href={VILLAS_HREF}
          label={CLOSING_LINKS.villas}
          className="font-satoshi text-lg leading-none font-semibold tracking-[0.2em] uppercase focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obsidian"
        />
      </div>
    );

  return (
    <form ref={form} action={action} onSubmit={submit} noValidate className="relative grid gap-6 text-obsidian">
      <div className="grid gap-2">
        {label("name", "Full name")}
        <input {...field("name")} required autoComplete="name" className={INPUT} />
        {error("name")}
      </div>
      <div className="grid gap-2">
        {label("email", "Email")}
        <input {...field("email")} type="email" required autoComplete="email" className={INPUT} />
        {error("email")}
      </div>
      <div className="grid gap-2">
        {label("phone", "Phone")}
        <input {...field("phone")} type="tel" autoComplete="tel" className={INPUT} />
        {error("phone")}
      </div>
      <div className="grid gap-2">
        {label("villa", "Villa")}
        <VillaSelect {...field("villa")} defaultValue={villa ? villaNumber(villa) : ""} className={INPUT} />
        {error("villa")}
      </div>
      <fieldset aria-describedby={errors.visit ? `${id}-visit-error` : undefined} className="grid gap-2">
        <legend className={`mb-2 ${LABEL}`}>Visit type</legend>
        <div className="flex gap-2">
          {VISITS.map(({ value, label: text }) => (
            <label
              key={value}
              className={`${PILL} cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-obsidian ${visit === value ? "border-obsidian" : "border-obsidian/20"}`}
            >
              <input
                type="radio"
                name="visit"
                value={value}
                checked={visit === value}
                onChange={() => setVisit(value)}
                aria-label={text}
                className="sr-only"
              />
              <PillFace label={text} tone={visit === value ? "dark" : "light"} className="flex h-11 items-center px-5" />
            </label>
          ))}
        </div>
        {error("visit")}
      </fieldset>
      <div className="grid gap-2">
        {label("date", "Preferred date")}
        {/* Earlier days closed: today is the visitor's own, so set as the field is used. */}
        <input {...field("date")} type="date" onFocus={(event) => (event.currentTarget.min = today())} className={`${INPUT} ${CALENDAR}`} />
        {error("date")}
      </div>
      <div className="grid gap-2">
        {label("message", "Message")}
        <textarea
          {...field("message")}
          rows={4}
          defaultValue={villa ? `I'm interested in Villa ${villaNumber(villa)}.` : ""}
          className={INPUT}
        />
        {error("message")}
      </div>
      <div className="grid gap-2">
        <Checkbox {...field("consent")} required label="I agree to be contacted about my enquiry." />
        {error("consent")}
      </div>
      {/* For bots only: out of sight, out of the tab order, out of the accessibility tree. */}
      <div aria-hidden className="absolute size-px overflow-hidden [clip-path:inset(50%)]">
        <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={`${PILL} mt-2 justify-self-start border-obsidian tracking-[0.2em] uppercase disabled:opacity-60`}
      >
        <PillFace label="Request a viewing" tone="dark" className="flex h-12 items-center px-8" />
      </button>
    </form>
  );
}
