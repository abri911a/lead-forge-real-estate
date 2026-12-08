// Payment plans, one row per project. Read by the payment plans page (all rows, in full) and by the projects page
// (one "To start" line on the card, only for rows with onCard: true). One list, so a card can never show a figure
// that differs from the plans page. Rules, sources and what Waleed confirmed:
// LifeOS/10_Projects/Active/waleedproperty_seo/oman-off-plan-payment-plans.md (read its BUILD SPEC before editing).
// Refresh monthly with the price job. When a row turns into "Ask me for today's plan", set onCard to false.

export type Plan = {
  name: string;
  // The exact card name on the projects page (src/data/foreignerProjects.ts).
  project: string;
  // true = the "To start" figure comes from the developer (a document or its sales team), so the projects page
  // may show it on the card. false = broker-quoted or not confirmed: it stays on the plans page only, with its note.
  onCard: boolean;
  // One more line for the card when the first payments alone would mislead.
  cardNote?: string;
  where: string;
  unit: string;
  price: string;
  priceNote: string;
  first30: string;
  then: string;
  beforeHandover: string;
  source: string;
};

// The rial is pegged at 2.6008 US dollars. Rounded to the nearest 100, as on the projects page.
export const usd = (omr: number) => `about $${(Math.round((omr * 2.6008) / 100) * 100).toLocaleString("en-US")}`;

export const plans: Plan[] = [
  {
    name: "Yenaier Residences",
    project: "Yenaier Residences",
    onCard: true,
    where: "Sultan Haitham City",
    unit: "Studio, 85 m²",
    price: "OMR 63,840",
    priceNote: `${usd(63840)} · VAT included`,
    first30: "9,576 (15%): 1,596 to book, 7,980 within 15 days",
    then: "9,576 at month 12. 9,576 at month 24. 9,576 at handover. Then 1,064 a month for 24 months",
    beforeHandover: "45%, then 15% at handover in June 2029",
    source:
      "Developer sales offer dated 5 Nov 2026. I hold the document. Handover from the developer's sales agent: June 2029 (18 Oct 2026), May or June 2029 (5 Nov 2026)",
  },
  {
    name: "Wadi Zaha",
    project: "Wadi Zaha",
    onCard: true,
    where: "Sultan Haitham City",
    unit: "1-bedroom, 83 m²",
    price: "OMR 79,800",
    priceNote: `${usd(79800)} · VAT included`,
    first30: "15,960 (20%): 3,990 to reserve, 11,970 about two weeks later",
    then: "1,064 a month for 60 months",
    beforeHandover: "Depends on the handover date",
    source:
      "Plan: developer proposal dated 21 Sep 2026, back in use from December 2026. Price: developer proposal dated 11 Nov 2026, confirmed for this plan on 30 Nov 2026. I hold both documents. The instalments are my calculation from the two",
  },
  {
    name: "Opal Residence",
    project: "Opal Residence",
    onCard: true,
    where: "Muscat Hills",
    unit: "1-bedroom, 82 m²",
    price: "From OMR 79,843",
    priceNote: `${usd(79843)} · VAT not stated`,
    first30: "23,953 (30%)",
    then: "The other 70% by construction stage, to the end of 2028",
    beforeHandover: "All of it by the end of 2028, as the message reads",
    source: "Developer sales team, by WhatsApp message, 12 Nov 2026. No document",
  },
  {
    name: "Sky Park",
    project: "Sky Park (Tathmeer Parks)",
    onCard: true,
    where: "Al Mouj",
    unit: "1-bedroom, 66 m²",
    price: "From OMR 81,000",
    priceNote: `${usd(81000)} · VAT not stated`,
    first30: "22,680 (28%)",
    then: "About 6,480 every 4 months, 9 times, 2027 to September 2029",
    beforeHandover:
      "Most of it, if handover is mid-2029 as the sales team says. The last payment is September 2029. Check the handover date in your contract",
    source:
      "Developer price sheet, received 10 Oct 2026. I hold the document. The payment dates and the handover date are from the sales team",
  },
  {
    name: "Solaris",
    project: "Solaris",
    onCard: false,
    where: "Jebel Sifah",
    unit: "2-bedroom",
    price: "From OMR 80,000",
    priceNote: `${usd(80000)} · VAT not stated`,
    first30: "8,000 (10%)",
    then: "6,000 every 3 months, 12 times",
    beforeHandover:
      "Not clear. All of it is due within 3 years of booking. One broker site says 85% is paid before handover",
    source:
      "Price: developer sales team, by phone, 31 Oct 2026. No document. Plan: developer brochure as two broker sites quote it, checked 30 Nov 2026. The amounts are my calculation from the 80,000 price",
  },
  {
    name: "The Plaza, Sustainable City Yiti",
    project: "The Plaza, Sustainable City Yiti",
    onCard: false,
    where: "Yiti",
    unit: "1-bedroom, about 78 to 80 m²",
    price: "From OMR 85,971",
    priceNote: `${usd(85971)} · before VAT`,
    first30: "Not confirmed by the developer. Broker pages show 5% to reserve and 5% a month later (about 4,299 each)",
    then: "25,791 (30%) in stages before handover. 60,180 (70%) at handover",
    beforeHandover: "30%",
    source:
      "Price: April 2026 developer list on a broker site. Before VAT: my check against a second broker page that shows 90,269 with VAT. Split: a broker site's plan for the whole project, checked 30 Nov 2026. The amounts are my calculation",
  },
  {
    name: "Luma Residences",
    project: "Luma Residences",
    onCard: true,
    where: "Muscat Bay",
    unit: "2-bedroom, 113 m²",
    price: "OMR 115,555",
    priceNote: `${usd(115555)} · VAT not stated on the list`,
    first30: "About 17,333 (15%): 2,889 to book, 14,444 at contract within 30 days",
    then: "About 5,778 at 6 months. About 11,556 at each of 3 construction stages. About 57,778 at handover",
    beforeHandover: "50%",
    source: "Developer price list dated 11 Oct 2026. I hold the document",
  },
  {
    name: "Zen Residences",
    project: "Zen Residences",
    onCard: true,
    cardNote: "Handover is December 2026, so 40% is due within weeks and 100% by December 2027.",
    where: "Muscat Bay",
    unit: "2-bedroom, 133 m²",
    price: "From OMR 138,000",
    priceNote: `${usd(138000)} · before VAT`,
    first30: "27,600 (20%): 3,450 to book, 24,150 at contract",
    then: "27,600 at handover. Then 20,700 every 3 months, 4 times, to December 2027",
    beforeHandover: "20%. But handover is December 2026, so 40% is due within weeks and 100% by December 2027",
    source: "Sales inventory list dated 19 Oct 2026, from the Muscat Bay sales team. I hold the document",
  },
];

// The plan row for a project card, or undefined. Only developer-confirmed rows reach a card.
export const cardPlan = (project: string) => plans.find((p) => p.onCard && p.project === project);
