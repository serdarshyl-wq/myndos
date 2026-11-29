// The Buying in Turkey page: its texts, the six steps of a purchase, the
// costs and the two thresholds (residency, citizenship). All as of November
// 2026 (BUYING_TEXT.note).
export const BUYING_TEXT = {
  intro:
    "Foreign buyers can own property in Turkey outright, in their own name. The process is formal, well defined and, with the right people beside you, straightforward.",
  process: "The process",
  costs: "Costs",
  residency: "Residency and citizenship",
  note: "This page is a general overview as of November 2026, not legal or tax advice. Rules and thresholds change; every purchase should be checked by an independent Turkish lawyer.",
  closing: "We will walk you through every step.",
};

export const STEPS = [
  {
    title: "Reserve and check",
    text: "Your lawyer reviews the title, the building permits and the developer before anything is signed.",
  },
  {
    title: "Tax number and bank account",
    text: "A Turkish tax number takes a day; a local bank account follows.",
  },
  {
    title: "Valuation report",
    text: "A licensed appraiser confirms the market value. It is required for foreign buyers, and must come from an SPK-licensed firm if you plan to apply for citizenship.",
  },
  {
    title: "Secure payment",
    text: "Since 2026, the price is paid into a blocked account and released to the seller only when the title is registered in your name.",
  },
  {
    title: "Title deed",
    text: "Ownership transfers at the Land Registry, with a sworn translator present. You leave with the tapu.",
  },
  {
    title: "After the keys",
    text: "Compulsory earthquake insurance (DASK), utilities, and, if you wish, your residence permit.",
  },
];

// Only the 4% is a number (it rolls into place, CountUp); the other values
// are words.
export const COSTS: { label: string; value: string; note?: string }[] = [
  { label: "Title deed fee", value: "4%", note: "Of the declared value, legally 2% buyer and 2% seller" },
  { label: "Valuation report", value: "fixed fee", note: "Paid to the appraiser" },
  {
    label: "VAT on new builds",
    value: "varies",
    note: "Non-resident buyers may qualify for an exemption under conditions; the rules changed in 2026, so confirm the current scope with your lawyer",
  },
  {
    label: "Annual property tax",
    value: "low",
    note: "A small percentage of the official value, paid in two instalments",
  },
  { label: "Lawyer, translator and notary", value: "fees" },
];

export const THRESHOLDS = [
  {
    value: "USD 200,000",
    label: "Residence permit",
    text: "Owning a residential property worth at least USD 200,000 is a basis for a renewable short-term residence permit.",
  },
  {
    value: "USD 400,000",
    label: "Citizenship",
    text: "A qualifying property of at least USD 400,000, held for three years, can support an application for Turkish citizenship, subject to approval.",
  },
];
