// The one list of projects foreigners can buy, with dated prices (moved out of PropertyForForeigners.tsx, 4 Dec 2026).
// The projects page and the home page both read it, so they can never show different prices.
// Monthly refresh: change prices here. The Arabic page keeps its own list.

// Each project card has an id, so an ad price card can land on that exact project
// (e.g. #opal-residence) instead of the top of the page (11 Nov 2026).
export const slugOf = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export type Project = {
  name: string;
  by: string;
  unit: string;
  price: string;
  date: string;
  older?: boolean; // price date more than 3 months before the last check (8 Nov 2026)
  priceSource: { label: string; href?: string };
  whoCanBuy: string;
  whoSource: { label: string; href?: string };
  handover?: string;
  soldOut?: string; // shown instead of the price; the card stays so old links (#anchor, ads, ChatGPT) still land
  ask?: string; // WhatsApp pre-fill; default = "what is today's price for <name>?"
  askLabel?: string;
};

export type Area = { id: string; name: string; note: string; guide?: { label: string; href: string }; projects: Project[] };

export const areas: Area[] = [
  {
    id: "al-mouj",
    name: "Al Mouj Muscat",
    note: "Integrated Tourism Complex (ITC) next to Muscat airport. Built, lived-in, with a marina and golf.",
    guide: { label: "Al Mouj guide", href: "/al-mouj-guide" },
    projects: [
      {
        // 22 Nov 2026 (Waleed): price shown from Tathmeer's price list of 10 Oct 2026, plain text, no unit prices.
        // Who-can-buy = Oct 2025 press. Escrow: the contract names no escrow account, so the card says nothing about it.
        name: "Sky Park (Tathmeer Parks)",
        by: "Tathmeer Properties, inside Al Mouj Muscat",
        unit: "1-bedroom (also 2 and 3 bedrooms, chalets, garden units)",
        price: "from 81,000",
        date: "10 Oct 2026 (developer price list)",
        priceSource: { label: "developer price list" },
        whoCanBuy: "Freehold, in the Al Mouj ITC, for local and foreign buyers",
        whoSource: { label: "Muscat Daily", href: "https://www.muscatdaily.com/2025/10/25/tathmeer-al-mouj-sign-deal-to-develop-premium-freehold-residential-destination/" },
        handover: "mid-2029 (developer sales)",
        ask: "Hi Waleed, I'm interested in Sky Park in Al Mouj.",
      },
      {
        name: "Vistal by Victoria Swarovski",
        by: "LEO Developments",
        unit: "1-bedroom, about 66 m²",
        price: "from 140,316",
        date: "live 8 Nov 2026 (broker)",
        priceSource: { label: "Palmera", href: "https://www.palmera.realestate/oman/property/vistal-by-victoria-swarovski/" },
        whoCanBuy: "Freehold, with residency for foreign buyers",
        whoSource: { label: "Oman Observer", href: "https://www.omanobserver.om/article/1180942/business/first-victoria-swarovski-branded-residential-project-launched-at-al-mouj-muscat" },
        handover: "Q4 2029",
      },
      {
        // 22 Nov 2026: Al Mouj sales (voice note to Waleed): every Azura phase (1–4) is sold out from the developer.
        // Card kept (ads, ChatGPT and old links use its #anchor); price shown as launch history only.
        name: "Azura Beach Residences III & IV",
        by: "Al Mouj Muscat (developer)",
        unit: "Apartments",
        price: "from 69,000 + VAT",
        date: "Feb 2026 launch price",
        priceSource: { label: "developer page" },
        whoCanBuy: "Freehold, all nationalities",
        whoSource: { label: "developer press release (Zawya)", href: "https://www.zawya.com/en/press-release/companies-news/al-mouj-muscat-expands-its-best-selling-oceanfront-portfolio-with-final-release-of-azura-beach-residences-iii-and-iv-361251" },
        soldOut: "Sold out from the developer (Al Mouj sales, 22 Nov 2026). Resale only.",
        ask: "Hi Waleed, are there Azura resale units in Al Mouj?",
        askLabel: "Ask about Azura resale on WhatsApp",
      },
    ],
  },
  {
    id: "muscat-bay",
    name: "Muscat Bay",
    note: "ITC on the coast south-east of Muscat, between the mountains and the sea.",
    projects: [
      {
        name: "Luma Residences",
        by: "Muscat Bay",
        unit: "1-bedroom, 105 m² sellable",
        price: "78,555",
        date: "14 Mar 2026 (broker)",
        older: true,
        priceSource: { label: "VP Realty" },
        whoCanBuy: "Freehold units, finance offered to all nationalities",
        whoSource: { label: "Muscat Daily", href: "https://www.muscatdaily.com/2026/01/13/muscat-bay-launches-luma-residences-with-r020mn-investment/" },
        handover: "about 2029",
      },
      {
        name: "Zen Residences",
        by: "Muscat Bay",
        unit: "2-bedroom, 133 m² (studios and 1-bedrooms sold out)",
        price: "from 138,000 before VAT",
        date: "live 8 Nov 2026 (broker)",
        priceSource: { label: "Irfan" },
        whoCanBuy: "Freehold, any nationality (broker statement)",
        whoSource: { label: "Irfan" },
        handover: "handover started 2026",
      },
    ],
  },
  {
    id: "yiti-aida",
    name: "Yiti and AIDA",
    note: "ITCs on the coast past Muscat Bay. Mostly off-plan, handover 2027 to 2029.",
    projects: [
      {
        name: "The Plaza, Sustainable City Yiti",
        by: "The Sustainable City Yiti",
        unit: "1-bedroom, about 78–83 m²",
        price: "85,971",
        date: "Apr 2026 developer list, via a broker",
        older: true,
        priceSource: { label: "muscat.properties", href: "https://muscat.properties/projects/tsc-yiti-the-plaza" },
        whoCanBuy: "Freehold, any nationality (broker statement)",
        whoSource: { label: "muscat.properties", href: "https://muscat.properties/projects/tsc-yiti-the-plaza" },
        handover: "Dec 2027",
      },
      {
        name: "The Great Escape 2",
        by: "Dar Global",
        unit: "1-bedroom, 59.6 m², unfurnished",
        price: "125,605",
        date: "18 Feb 2026 (broker)",
        older: true,
        priceSource: { label: "Tropical Riviera", href: "https://tropicalriviera.com/the-great-escape-2-signature-residences-aida-oman/" },
        whoCanBuy: "All nationalities (broker statement)",
        whoSource: { label: "Tropical Riviera", href: "https://tropicalriviera.com/the-great-escape-2-signature-residences-aida-oman/" },
        handover: "June 2029",
      },
      {
        name: "Marriott Residences AIDA",
        by: "Dar Global",
        unit: "1-bedroom, about 60 m², furnished",
        price: "139,200",
        date: "18 Jul 2026 (broker guide)",
        older: true,
        priceSource: { label: "Palmera", href: "https://www.palmera.realestate/oman/guides/aida-yiti/" },
        whoCanBuy: "Freehold, all nationalities",
        whoSource: { label: "Dar Global" },
        handover: "Sep 2029",
      },
    ],
  },
  {
    id: "muscat-hills",
    name: "Muscat Hills",
    note: "ITC near the airport, around a golf course.",
    guide: { label: "Muscat Hills guide: ready and off-plan", href: "/muscat-hills-apartments-for-foreigners" },
    projects: [
      {
        name: "Opal Residence",
        by: "Al Nama",
        unit: "1-bedroom, 82 m². Studios are sold out.",
        price: "from 79,843 (VAT not stated)",
        date: "12 Nov 2026 (developer)",
        priceSource: { label: "developer sales team, by WhatsApp" },
        whoCanBuy: "Freehold for all nationalities",
        whoSource: { label: "developer" },
        handover: "Q4 2028",
      },
    ],
  },
  {
    id: "jebel-sifah",
    name: "Jebel Sifah",
    note: "ITC on the coast about an hour from Muscat. Holiday and second-home market.",
    projects: [
      {
        // 31 Oct 2026: Muriya sales manager (phone, via Waleed): studios + 1-bedrooms sold out, 2-bedrooms from 80,000.
        // 4 Dec 2026: the old developer-page price was removed from the label. ChatGPT offered a buyer a Solaris studio at that price.
        name: "Solaris",
        by: "Muriya",
        unit: "2-bedroom (studios and 1-bedrooms sold out)",
        price: "from 80,000",
        date: "31 Oct 2026 (developer sales, by phone)",
        priceSource: { label: "Muriya sales team, by phone" },
        whoCanBuy: "Freehold and residency for all nationalities",
        whoSource: { label: "developer" },
      },
      {
        name: "Olive Farms Phase 2",
        by: "Muriya",
        unit: "1-bedroom farmhouse (a house, not an apartment)",
        price: "from 75,000",
        date: "live 8 Nov 2026 (developer)",
        priceSource: { label: "developer page" },
        whoCanBuy: "Freehold (developer); all nationalities (broker)",
        whoSource: { label: "developer" },
      },
    ],
  },
  {
    id: "salalah",
    name: "Hawana Salalah",
    note: "ITC in Salalah, in the south. Resort and holiday-rental market.",
    projects: [
      {
        name: "Riviera Residences",
        by: "Muriya",
        unit: "1-bedroom sea view, about 50–54 m²",
        price: "65,500 (VAT probably extra)",
        date: "18 Jul 2026 (broker guide)",
        older: true,
        priceSource: { label: "Palmera", href: "https://www.palmera.realestate/oman/guides/hawana-salalah/" },
        whoCanBuy: "Open to international buyers, residency for all nationalities",
        whoSource: { label: "developer" },
      },
    ],
  },
  {
    id: "sultan-haitham-city",
    name: "Sultan Haitham City",
    note: "New government city in Al Seeb. Early phase: most of it is not built yet. Read the title note below before you book.",
    guide: { label: "Sultan Haitham City guide", href: "/sultan-haitham-city-guide" },
    projects: [
      {
        name: "Wadi Zaha",
        by: "Al Ahly Sabbour",
        unit: "Studio, 54 m²",
        price: "54,705",
        date: "3 Sep 2026 (broker); other brokers show more",
        priceSource: { label: "Damas Global", href: "https://damas.net/en/oman/guides/sultan-haitham-city-shc" },
        whoCanBuy: "Sold to foreign buyers (sales site). Title: see note",
        whoSource: { label: "sales site" },
        handover: "2028 (brokers)",
      },
      {
        name: "Yenaier Residences",
        by: "Adanté Realty",
        // 19 Dec 2026: was a broker's 64 m² studio at 53,550 (ISKAN). The developer's sales agent has only 85 m² studios
        // (offer 5 Nov, still available at the same price 10 Nov) and a 1-bedroom (13 Dec). Matches the payment plans page.
        unit: "Studio, 85 m². A 1-bedroom (86.55 m²) was 69,825 with VAT on 13 Dec 2026.",
        price: "63,840 (VAT included)",
        date: "10 Nov 2026 (developer sales team)",
        priceSource: { label: "developer sales offer" },
        whoCanBuy: "Described as open to all nationalities (press). Title: see note",
        whoSource: { label: "Gulf News", href: "https://gulfnews.com/world/gulf/adante-realty-launches-yenaier-residences-in-oman-1.500017306" },
        handover: "June 2029 (developer sales, 18 Oct 2026)",
      },
      {
        name: "Sarooj Oasis – Azha",
        by: "Sarooj",
        unit: "1-bedroom, 70.1 m²",
        price: "60,765",
        date: "9 Jun 2026 (broker)",
        older: true,
        priceSource: { label: "Wave Homes", href: "https://www.wavehomes.net/property-search~action=detail,pid=3202" },
        whoCanBuy: "Omanis and expats can buy (press). Title: see note",
        whoSource: { label: "Oman Observer", href: "https://www.omanobserver.om/article/1164471/business/economy/sarooj-oasis-launched-at-sultan-haitham-city" },
        handover: "Q4 2028 (broker)",
      },
    ],
  },
];

export const count = areas.reduce((n, a) => n + a.projects.filter((p) => !p.soldOut).length, 0);

// The rial is pegged at 2.6008 US dollars, so the dollar figure never drifts from the OMR price.
// Shown under every OMR price for foreign buyers (Waleed, 5 Nov 2026). Rounded to the nearest 100.
export const usd = (price: string) => {
  const m = price.match(/[\d,]+/);
  if (!m) return null;
  const n = Math.round((Number(m[0].replace(/,/g, "")) * 2.6008) / 100) * 100;
  return `about $${n.toLocaleString("en-US")}`;
};

// First-screen price rows (14 Nov 2026). The "Buy" ad promises projects with prices, but the first phone screen
// showed only the title, and the first project card sat 4 screens down. These are three of the four projects on the
// ad price cards (a fourth row would sit under the floating WhatsApp button on a phone).
// Every row is read from the list, so it can never show a different price or date from its card.
// A project that is removed from the list drops out of the rows by itself.
export const quickRows = [
  { name: "Opal Residence", unit: "1-bedroom", vat: "" },
  { name: "Sky Park (Tathmeer Parks)", unit: "1-bedroom", vat: "" },
  { name: "Solaris", unit: "2-bedroom", vat: "" },
].flatMap((q) => {
  const area = areas.find((a) => a.projects.some((p) => p.name === q.name));
  const p = area?.projects.find((x) => x.name === q.name);
  const amount = p?.price.match(/^from ([\d,]+)/)?.[1];
  if (!area || !p || !amount) return [];
  const checked = p.date.match(/\d{1,2} \w{3} \d{4}/)?.[0] ?? "";
  return [{ ...q, areaName: area.name.replace(" Muscat", ""), amount, dollars: usd(p.price), checked }];
});
const quickDateList = [...new Set(quickRows.map((r) => r.checked).filter(Boolean))];
export const quickDates =
  quickDateList.length > 1 ? `${quickDateList.slice(0, -1).join(", ")} and ${quickDateList[quickDateList.length - 1]}` : quickDateList[0] ?? "";

// Price table on the "Can foreigners buy" page (4 Dec 2026): the page AI answers quote most. One project per area, only prices
// checked in the last 3 months. Read from the list, so it can never differ from the card. A project marked sold out or older drops out.
export const guidePriceRows = [
  { name: "Opal Residence", unit: "1-bedroom, 82 m²" },
  { name: "Yenaier Residences", unit: "Studio, 85 m²" },
  { name: "Solaris", unit: "2-bedroom" },
  { name: "Sky Park (Tathmeer Parks)", unit: "1-bedroom" },
  { name: "Zen Residences", unit: "2-bedroom, 133 m²" },
].flatMap((q) => {
  const area = areas.find((a) => a.projects.some((p) => p.name === q.name));
  const p = area?.projects.find((x) => x.name === q.name);
  const amount = p?.price.match(/[\d,]+/)?.[0];
  if (!area || !p || !amount || p.soldOut || p.older) return [];
  return [{
    ...q,
    areaName: area.name,
    figure: `${p.price.startsWith("from ") ? "From " : ""}OMR ${amount}`,
    vat: p.price.replace(/^from /, "").replace(amount, "").replace(/[()]/g, "").trim(),
    dollars: usd(p.price),
    checked: p.date.match(/\d{1,2} \w{3} \d{4}/)?.[0] ?? "",
  }];
});
