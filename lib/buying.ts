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

// The one cost that is a figure (it rolls into place, CountUp), set as the
// residency thresholds are; the others are lines.
export const DEED_FEE = {
  value: "4%",
  label: "Title deed fee",
  text: "Of the declared value, legally 2% buyer and 2% seller.",
};

export const COSTS = [
  { label: "Valuation report", text: "A fixed fee paid to the licensed appraiser." },
  {
    label: "VAT on new builds",
    text: "Non-resident buyers may qualify for an exemption under conditions. The rules changed in 2026, so confirm the current scope with your lawyer.",
  },
  { label: "Annual property tax", text: "A small percentage of the official value, paid in two instalments." },
  { label: "Lawyer, translator and notary", text: "Professional fees; ask for written quotes before you start." },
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
