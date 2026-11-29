import type { Enquiry } from "@/lib/enquiry";

// Where a checked viewing request goes. Only the server action calls it, so
// the e-mail service (and its key) can be plugged in here later without the
// form or the browser changing. Until then nothing is sent; it only answers.
export async function sendEnquiry(enquiry: Enquiry): Promise<{ ok: boolean }> {
  void enquiry;
  return { ok: true };
}
