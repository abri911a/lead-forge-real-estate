import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextGuide from "@/components/NextGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppOfferBox from "@/components/WhatsAppOfferBox";
import AuthorProfile from "@/components/AuthorProfile";
import PublishedInStrip from "@/components/PublishedInStrip";
import SeoHead from "@/components/SeoHead";

// Landing page for AG2 (listing-intent searches: "property for sale in oman for expats", "villa for sale oman").
// Built 17 Oct 2026 from a project-by-project check (waleedproperty_seo/price_tracker_inventory_2026-10-08/projects_verified_2026-10-17.md).
// Rules: only projects with (1) a public price on a dated page and (2) a public source that foreigners can buy THERE.
// No ROI promises. Prices are asking prices on the date shown, not offers. Golf Links (sold out 2024) and JOOD (no dated price,
// terms unconfirmed) are excluded on purpose. Never add Uptown Muscat / Wujha.

const title = "Property for Sale in Oman for Foreigners (2026): Projects You Can Buy, With Prices | Waleed Property";
const description =
  "14 projects in Oman that foreigners can buy, with a public price, the date, and a link to the source. Al Mouj, Muscat Bay, Yiti, Muscat Hills, Jebel Sifah, Salalah and Sultan Haitham City.";
const canonical = "https://waleedproperty.com/property-for-sale-in-oman-for-foreigners";

// Developer sources are cited as plain text, never linked (Waleed, 31 Oct 2026: a buyer who clicks through goes direct).
const SrcRef = ({ s }: { s: { label: string; href?: string } }) =>
  s.href ? (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {s.label}
    </a>
  ) : (
    <span>{s.label}</span>
  );

// Each project card has an id, so an ad price card can land on that exact project
// (e.g. #opal-residence) instead of the top of the page (11 Nov 2026).
const slugOf = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";
const WA = "https://wa.me/96879136646?text=";

type Project = {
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

type Area = { id: string; name: string; note: string; guide?: { label: string; href: string }; projects: Project[] };

const areas: Area[] = [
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
        priceSource: { label: "VP Realty", href: "https://thevprealty.com/property/luma-residences-muscat-bay/" },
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
    projects: [
      {
        name: "Opal Residence",
        by: "Al Nama",
        unit: "From-price on the developer page (a studio, before VAT, per a broker)",
        price: "from 44,645",
        date: "live 8 Nov 2026 (developer)",
        priceSource: { label: "developer page" },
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
        // The developer page still shows "from 50,000"; the label says so, so a reader is not misled by the link.
        name: "Solaris",
        by: "Muriya",
        unit: "2-bedroom (studios and 1-bedrooms sold out)",
        price: "from 80,000",
        date: "31 Oct 2026 (developer sales, by phone)",
        priceSource: { label: "Muriya sales team, by phone (the developer page still shows from 50,000)" },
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
        unit: "Studio, 64 m²",
        price: "53,550 (VAT included)",
        date: "checked 8 Nov 2026 (broker; price list reviewed 19 Oct 2026)",
        priceSource: { label: "ISKAN", href: "https://iskanco.com/property/yenaier-building-101-studio-l2-sd-01/" },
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

const count = areas.reduce((n, a) => n + a.projects.filter((p) => !p.soldOut).length, 0);

const sources = [
  { label: "Royal Decree 12/2006, ownership in Integrated Tourism Complexes (Ministry of Housing)", href: "https://www.housing.gov.om/cmsapi/files/content/Royal%20Decree%20-%20Real%20Estate%20Ownership%20Act%20for%20the%20Integrated%20Tourism%20Complexes.pdf" },
  { label: "Gulf News, foreign ownership stays in designated areas (28 Jun 2026)", href: "https://gulfnews.com/world/gulf/oman/oman-clarifies-foreign-property-ownership-remains-restricted-to-designated-areas-1.500589740" },
  { label: "Muscat Daily, foreigners get 99-year rights in the future cities (24 Jun 2023)", href: "https://www.muscatdaily.com/2023/06/24/foreigners-entitled-to-property-for-99-years-in-future-cities/" },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Property for Sale in Oman for Foreigners: Projects You Can Buy, With Prices",
  author: { "@type": "Person", name: "Waleed Al Abri", jobTitle: "Real Estate Advisor" },
  datePublished: "2026-10-17",
  dateModified: "2026-11-22",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Waleed Property" },
};

// The rial is pegged at 2.6008 US dollars, so the dollar figure never drifts from the OMR price.
// Shown under every OMR price for foreign buyers (Waleed, 5 Nov 2026). Rounded to the nearest 100.
const usd = (price: string) => {
  const m = price.match(/[\d,]+/);
  if (!m) return null;
  const n = Math.round((Number(m[0].replace(/,/g, "")) * 2.6008) / 100) * 100;
  return `about $${n.toLocaleString("en-US")}`;
};

// One price format (unslop fix 5, 29 Nov 2026): the big figure is only "From OMR 69,000" or "OMR 78,555".
// Any VAT wording moves to the grey line under it, next to the dollar figure, so the figure never wraps on a phone.
const splitPrice = (price: string) => {
  const from = price.startsWith("from ");
  const amount = price.match(/[\d,]+/)?.[0] ?? price;
  const rest = price.replace(/^from /, "").replace(amount, "").replace(/[()]/g, "").trim();
  const vat = rest === "+ VAT" ? "plus VAT" : rest;
  return { figure: `${from ? "From " : ""}OMR ${amount}`, vat };
};
const priceNote = (price: string, vat?: string) => [usd(price), vat].filter(Boolean).join(" · ");

const askLink = (project: string, ask?: string) =>
  WA + encodeURIComponent(ask ?? `Hi Waleed, what is today's price for ${project}?`);

// Lowest-price entry, shown right under the short answer (Waleed, 31 Oct 2026). Read from the list itself,
// so the box can never show a different price from the card. If Opal sells out or is removed, the box disappears.
const lowest = areas.flatMap((a) => a.projects.map((p) => ({ ...p, areaId: a.id, areaName: a.name }))).find((p) => p.name === "Opal Residence");

// First-screen price rows (14 Nov 2026). The "Buy" ad promises projects with prices, but the first phone screen
// showed only the title, and the first project card sat 4 screens down. These are three of the four projects on the
// ad price cards (a fourth row would sit under the floating WhatsApp button on a phone).
// Every row is read from the list, so it can never show a different price or date from its card.
// A project that is removed from the list drops out of the rows by itself.
const quickRows = [
  { name: "Opal Residence", unit: "Studio", vat: "+ VAT" },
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
const quickDates =
  quickDateList.length > 1 ? `${quickDateList.slice(0, -1).join(", ")} and ${quickDateList[quickDateList.length - 1]}` : quickDateList[0] ?? "";

const PropertyForForeigners = () => (
  <div className="dark min-h-screen bg-luxury-dark text-foreground">
    <SeoHead title={title} description={description} canonical={canonical} type="article" />
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="ar" href="https://waleedproperty.com/ar/property-for-sale-in-oman-for-foreigners" />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      <meta property="og:title" content="Property in Oman you can buy as a foreigner: projects and prices" />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="article" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Property in Oman you can buy as a foreigner: projects and prices" />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
    </Helmet>

    <Header />

    <main className="pt-8 pb-16 md:py-20 bg-luxury-dark">
      <div className="container mx-auto px-4 max-w-4xl [&_p]:max-w-[65ch]">
        <div className="mb-8">
          <p className="mb-4 text-sm" dir="rtl" lang="ar">
            <a href="/ar/property-for-sale-in-oman-for-foreigners" className={linkClass}>
              اقرأ بالعربية
            </a>
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Property in Oman You Can Buy as a Foreigner: Projects and Prices
          </h1>
          <p className="text-sm text-muted-foreground mb-4">
            Updated November 22, 2026 · By Waleed Al Abri, Real Estate Advisor
          </p>
          {quickRows.length > 0 && (
            <div className="mb-6">
              <p className="text-base text-foreground mb-2">{count} projects on this page. Three starting prices:</p>
              <ul className="border-t border-gold/30">
                {quickRows.map((r) => (
                  <li key={r.name} className="border-b border-gold/30">
                    <a
                      href={`#${slugOf(r.name)}`}
                      className="flex items-center justify-between gap-3 min-h-[52px] py-1.5 hover:text-gold transition-colors"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-foreground leading-snug">
                          {r.unit}, {r.areaName}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground leading-snug">{r.name}</span>
                      </span>
                      <span className="shrink-0 text-right whitespace-nowrap">
                        <span className="block font-bold text-gold leading-snug tabular-nums">
                          OMR {r.amount}
                          {r.vat && <span className="text-sm font-normal text-muted-foreground"> {r.vat}</span>}
                        </span>
                        <span className="block text-sm text-muted-foreground leading-snug tabular-nums">{r.dollars}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-2 pr-16">
                Prices checked {quickDates}. Tap a row for the source, or{" "}
                <a href={`#${areas[0].id}`} className={linkClass}>
                  see all {count} projects
                </a>
                .
              </p>
            </div>
          )}
          <PublishedInStrip className="mt-2" />
        </div>

        {/* Short answer */}
        <div className="bg-card border border-gold/30 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Short answer</h2>
          <div className="space-y-3 text-foreground leading-relaxed">
            <p>
              As a foreigner, you can buy only in named areas. Most are Integrated Tourism Complexes
              (ITCs). Some projects in Sultan Haitham City are also sold to foreigners.
            </p>
            <p>
              Below are {count} projects in those areas with a public price. Each price has a date
              and a link to the page where I found it.
            </p>
            <p>
              The cheapest start around OMR 44,000 to 55,000. Most 1-bedrooms are OMR 60,000 to
              140,000.
            </p>
            <p>Prices change as units sell. Ask me for today's price before you decide.</p>
          </div>
        </div>

        {lowest && (
          <div className="bg-card border border-gold/60 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-foreground">{lowest.name}</h2>
            <p className="text-foreground">The lowest entry price on this page.</p>
            <p className="text-sm text-muted-foreground">
              {lowest.by} · {lowest.areaName}
            </p>
            <p className="text-3xl font-bold text-gold leading-tight mt-2 tabular-nums whitespace-nowrap">
              {splitPrice(lowest.price).figure}
            </p>
            <p className="text-sm text-muted-foreground tabular-nums">{priceNote(lowest.price, splitPrice(lowest.price).vat || "plus VAT")}</p>
            <p className="text-foreground mt-3">
              Studio. {lowest.whoCanBuy}. Handover {lowest.handover}.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Price date: {lowest.date} ·{" "}
              <SrcRef s={lowest.priceSource} />
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <a
                href={askLink(lowest.name)}
                aria-label={`Ask about ${lowest.name} on WhatsApp`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-[#25D366] px-5 text-sm font-semibold text-[#0B141A] hover:bg-[#1ebe5b] transition-colors"
              >
                Ask about this project on WhatsApp
              </a>
              <a href={`#${lowest.areaId}`} className={`${linkClass} inline-flex items-center min-h-[44px] text-sm`}>
                See all projects in {lowest.areaName}
              </a>
            </div>
          </div>
        )}

        <WhatsAppOfferBox
          showCallbackForm
          heading="Not sure which one fits?"
          body="Message me on WhatsApp. I ask your budget and nationality, then send you 3 projects you can legally buy, with today's price. You pay me nothing. The developer pays my commission."
          message="Hi Waleed, which of these projects can I buy?"
          showPublications
        />

        {/* How to read */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">How to read this list</h2>
          <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-6">
            <li>
              Prices are in Omani rials. They are asking prices on the date shown, not offers. "From"
              means the cheapest unit on that page.
            </li>
            <li>
              Most new units from a developer carry 5% VAT. Some pages include it, some do not. I
              say which when the page says.
            </li>
            <li>
              Many prices come from brokers, not the developer. I say which. Prices older than 3
              months are marked.
            </li>
            <li>
              I do not list rental yields here. They depend on the exact unit and the price you pay.
            </li>
          </ul>
        </div>

        {/* Area nav */}
        <nav aria-label="Areas" className="mb-10 flex flex-wrap gap-2">
          {areas.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="rounded-full border border-gold/40 px-4 py-2 text-sm text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {a.name}
            </a>
          ))}
        </nav>

        {areas.map((area) => (
          <section key={area.id} id={area.id} className="mb-14 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{area.name}</h2>
            <p className="text-muted-foreground leading-relaxed mb-2">{area.note}</p>
            {area.guide && (
              <p className="mb-4">
                <a href={area.guide.href} className={linkClass}>
                  {area.guide.label}
                </a>
              </p>
            )}

            {area.id === "sultan-haitham-city" && (
              <div className="border border-gold/40 bg-gold/5 rounded-lg p-5 mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Title note for foreigners</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sellers call these projects freehold. But in June 2023 the Housing Minister said
                  foreigners get a 99-year usufruct in the new cities, not freehold. I have not found
                  an official update since. Before you pay, get the title type in writing from the
                  developer.
                </p>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {area.projects.map((p) => (
                <article key={p.name} id={slugOf(p.name)} className="bg-card border border-border rounded-lg p-5 flex flex-col scroll-mt-24">
                  <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{p.by}</p>
                  {p.soldOut ? (
                    <>
                      <p className="text-2xl font-bold text-foreground leading-tight">Sold out</p>
                      <p className="text-sm text-muted-foreground">{p.soldOut}</p>
                      <p className="text-sm text-muted-foreground">
                        Launch price: {p.price.startsWith("from ") ? `from OMR ${p.price.slice(5)}` : `OMR ${p.price}`}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-2xl font-bold text-gold leading-tight tabular-nums whitespace-nowrap">
                        {splitPrice(p.price).figure}
                      </p>
                      {priceNote(p.price, splitPrice(p.price).vat) && (
                        <p className="text-sm text-muted-foreground tabular-nums">{priceNote(p.price, splitPrice(p.price).vat)}</p>
                      )}
                    </>
                  )}
                  <p className="text-sm text-muted-foreground mb-3">{p.unit}</p>
                  <dl className="text-sm space-y-1.5 mb-4">
                    <div>
                      <dt className="inline text-muted-foreground">Price date: </dt>
                      <dd className="inline text-foreground">
                        {p.date} ·{" "}
                        <SrcRef s={p.priceSource} />
                        {p.older && (
                          <span className="ml-2 inline-block rounded bg-gold/15 px-2 py-0.5 text-xs text-gold">
                            older than 3 months
                          </span>
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline text-muted-foreground">Who can buy: </dt>
                      <dd className="inline text-foreground">
                        {p.whoCanBuy} ·{" "}
                        <SrcRef s={p.whoSource} />
                      </dd>
                    </div>
                    {p.handover && (
                      <div>
                        <dt className="inline text-muted-foreground">Handover: </dt>
                        <dd className="inline text-foreground">{p.handover}</dd>
                      </div>
                    )}
                  </dl>
                  <a
                    href={askLink(p.name, p.ask)}
                    aria-label={p.askLabel ?? `Ask about ${p.name} on WhatsApp`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center min-h-[44px] rounded-md border border-[#25D366]/60 px-4 text-sm font-semibold text-foreground hover:bg-[#25D366] hover:text-[#0B141A] transition-colors"
                  >
                    {p.askLabel ?? "Ask about this project on WhatsApp"}
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* Before you book */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Before you book any of these</h2>
          <ol className="list-decimal pl-6 space-y-3 text-muted-foreground leading-relaxed">
            <li>Get the title type in writing: freehold or usufruct, and for how long.</li>
            <li>
              For off-plan, ask how your payments are protected before handover.{" "}
              <a href="/is-off-plan-property-safe-in-oman" className={linkClass}>
                Is off-plan safe in Oman?
              </a>
            </li>
            <li>
              Check if the unit gives residency, and which kind.{" "}
              <a href="/oman-residency-by-property" className={linkClass}>
                Residency by property
              </a>
            </li>
            <li>
              Ask for today's price and the payment plan. Many prices here are a few months old.{" "}
              <a href="/oman-off-plan-payment-plans" className={linkClass}>
                Payment plans in rials
              </a>
            </li>
          </ol>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            How prices moved from 2025 to 2026:{" "}
            <a href="/oman-property-prices-2026" className={linkClass}>
              off-plan price tracker
            </a>
            . The rules in detail:{" "}
            <a href="/can-foreigners-buy-property-in-oman" className={linkClass}>
              can foreigners buy property in Oman?
            </a>
          </p>
        </div>

        {/* Sources */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Sources for the rules</h2>
          <ol className="list-decimal pl-6 space-y-2 text-sm text-muted-foreground">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground mt-4">
            Each project's price and ownership source is linked on its card. Checked 8 November
            2026. If you see a price that is wrong or old, tell me on WhatsApp and I will check it.
          </p>
        </div>

        <div className="mt-12">
          <AuthorProfile variant="full" />
        </div>
      </div>
    </main>

    <NextGuide />

    <Footer />
    <WhatsAppButton />
  </div>
);

export default PropertyForForeigners;
