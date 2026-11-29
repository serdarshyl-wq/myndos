"use server";

import { HONEYPOT, checkEnquiry, readEnquiry, today, type EnquiryState } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/sendEnquiry";

const DAY = 86_400_000;

// The viewing request's server side: checks it again (the browser's check can
// be skipped), turns bots away quietly, and passes it on (sendEnquiry).
export async function requestViewing(_: EnquiryState, data: FormData): Promise<EnquiryState> {
  if (String(data.get(HONEYPOT) ?? "")) return { status: "sent" };
  const enquiry = readEnquiry(data);
  // A day of slack: the visitor's "today" may be the server's yesterday.
  const errors = checkEnquiry(enquiry, new Date(Date.parse(today()) - DAY).toISOString().slice(0, 10));
  if (Object.keys(errors).length) return { status: "invalid", errors };
  const { ok } = await sendEnquiry(enquiry);
  // TODO: copy
  return ok ? { status: "sent" } : { status: "invalid", errors: { message: "Something went wrong. Please try again." } };
}
