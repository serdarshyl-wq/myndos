import { pageGraph, type PageKey } from "@/lib/seo";

// The page's structured data (lib/seo.ts), one script, written on the server.
// "<" is escaped so no text in it can close the script.
export default function JsonLd({ page }: { page: PageKey }) {
  const json = JSON.stringify(pageGraph(page)).replace(/</g, "\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
