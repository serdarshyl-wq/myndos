// The one way the site sends an enquiry: the villa panel's form now, the
// Contact page's later. For now nothing is sent anywhere; the answer only
// says it was noted. Swap the body for the real service when there is one.
export type Enquiry = {
  kind: "viewing" | "waitlist" | "contact";
  villa?: number;
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
};

export async function sendEnquiry(enquiry: Enquiry): Promise<{ ok: boolean }> {
  void enquiry;
  await new Promise((done) => setTimeout(done, 600));
  return { ok: true };
}
