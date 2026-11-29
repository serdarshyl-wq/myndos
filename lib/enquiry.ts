import { VILLAS } from "@/lib/villas";

// The viewing request (components/ui/EnquiryForm, on the Contact page and in
// the villa panel): its fields, and the one check both the browser and the
// server run on them (lib/enquiryAction).
export const FIELDS = ["name", "email", "phone", "villa", "visit", "date", "message", "consent"] as const;
export type Field = (typeof FIELDS)[number];
export type Enquiry = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

// A hidden field people never see or fill: a bot that fills it is turned away.
export const HONEYPOT = "website";

export const VISITS = [
  { value: "site", label: "On site" },
  { value: "video", label: "Video call" },
];

export type EnquiryState = { status: "idle" | "sent" } | { status: "invalid"; errors: Errors };

export const readEnquiry = (data: FormData): Enquiry =>
  Object.fromEntries(FIELDS.map((field) => [field, String(data.get(field) ?? "").trim()])) as Enquiry;

// yyyy-mm-dd, local, today.
export const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

// TODO: copy (the error messages)
export function checkEnquiry(enquiry: Enquiry, earliest = today()): Errors {
  const errors: Errors = {};
  const villa = enquiry.villa ? VILLAS[Number(enquiry.villa) - 1] : null;
  if (!enquiry.name) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) errors.email = "Please enter a valid email address.";
  if (enquiry.phone && !/^\+?[\d\s().-]{6,}$/.test(enquiry.phone)) errors.phone = "Please enter a valid phone number.";
  if (enquiry.villa && (!villa || villa.status === "sold")) errors.villa = "Please choose a villa that is not sold.";
  if (!VISITS.some(({ value }) => value === enquiry.visit)) errors.visit = "Please choose a visit type.";
  if (enquiry.date && enquiry.date < earliest) errors.date = "Please choose a date from today on.";
  if (enquiry.consent !== "on") errors.consent = "Please agree to be contacted.";
  return errors;
}
