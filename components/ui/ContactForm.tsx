"use client";

import { useEffect, useState } from "react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { readVilla } from "@/lib/villaFilters";

// The Contact page's request form. The page is static, so ?villa=07 is read
// once in the browser; the form starts over with that villa chosen.
export default function ContactForm() {
  const [villa, setVilla] = useState<number | null>(null);

  useEffect(() => {
    const read = () => setVilla(readVilla(location.search));
    read();
  }, []);

  return <EnquiryForm key={villa ?? "any"} villa={villa ?? undefined} />;
}
