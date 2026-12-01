import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import PublishedInStrip from "@/components/PublishedInStrip";
import Footer from "@/components/Footer";
import NextGuide from "@/components/NextGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppOfferBox from "@/components/WhatsAppOfferBox";
import AuthorProfile from "@/components/AuthorProfile";
import SeoHead from "@/components/SeoHead";
import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Payment plans page, 30 Nov 2026. Copy + sources + what Waleed confirmed:
// LifeOS/10_Projects/Active/waleedproperty_seo/oman-off-plan-payment-plans.md (read its BUILD SPEC before editing).
// Rules that hold here: no link to a developer website (developer figures are plain text with a date),
// no escrow claim about any project, no unit numbers, no cash-discount figure, and no personal recommendation
// about paying cash. Every plan row carries its own source and date. Refresh monthly with the price job;
// a row older than 45 days becomes "Ask me for today's plan" until the developer re-confirms it.

const title = "Oman Off-Plan Payment Plans in OMR: 8 Projects, Dated | Waleed Property";
const description =
  "What you pay at booking and contract, each month, at handover and after it, for 8 off-plan projects foreigners can buy in Oman. Figures in OMR, each with its source and date.";
const canonical = "https://waleedproperty.com/oman-off-plan-payment-plans";
const ogTitle = "Oman off-plan payment plans in OMR: 8 projects foreigners can buy";
const ogDescription =
  "Booking and contract, monthly instalments, handover and after. Eight plans in rials, each with its source and date.";

const WA_MESSAGE = "Hi Waleed, I can pay about ... now and about ... a month. Which payment plan fits?";
const WA_LINK = `https://wa.me/96879136646?text=${encodeURIComponent(WA_MESSAGE)}`;

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";

type Plan = {
  name: string;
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
const usd = (omr: number) => `about $${(Math.round((omr * 2.6008) / 100) * 100).toLocaleString("en-US")}`;

const plans: Plan[] = [
  {
    name: "Yenaier Residences",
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

const tableNotes = [
  "Wadi Zaha. The row is the standard 5-year plan: 20% in advance (5% to reserve, 15% about two weeks later), then 60 monthly payments of 1.33%. VAT is added to every payment. The plan is from a developer proposal for a larger unit. I applied it to this unit's price, so ask me for the exact schedule.",
  "Wadi Zaha, November offer. In November the developer ran an offer with no down payment: 1,995 a month in year 1, 1,463 in year 2, then 1,064 for 3 years. It ended on 30 November.",
  "Yiti. In May 2025 the developer announced plans to pay over 3 or 5 years after handover, for buyers who will live there. Ask if this covers apartments and if it is still offered.",
  "Sky Park. 6,480 every 4 months is like 1,620 a month.",
  "Solaris. 6,000 every 3 months is like 2,000 a month. The sales team told me studios and 1-bedrooms are sold out.",
  "Luma. Amounts are rounded, so the total can differ from the price by a rial or two.",
  "The same 1,064 appears on two cards. It is not a copy error. The Yenaier offer prints it. For Wadi Zaha it is 1.33% of 79,800, and the November proposal prints the same figure.",
];

const questions = [
  "What do I pay in the first 30 days, in rials, with VAT?",
  "How much of the price is paid before handover?",
  "Is the handover date in the contract, and what happens if it is late?",
  "What happens if I miss one instalment?",
  "Until what date is this plan valid?",
];

const faqs = [
  {
    q: "What is the lowest down payment for off-plan property in Oman?",
    a: "On the plans I have, you pay 10% to 30% of the price at booking and contract. The lowest is 10%: OMR 8,000 on a 2-bedroom from OMR 80,000. A booking fee can be smaller, 2.5% on three of the plans, but a larger payment follows at contract.",
  },
  {
    q: "Is VAT added to each instalment?",
    a: "In the two Sultan Haitham City offers I hold, yes. 5% VAT is added to every payment. The Zen and Yiti prices are before VAT. The other sources do not say. Ask which one you are looking at.",
  },
  {
    q: "Can I keep paying after handover?",
    a: "On some plans. Yenaier puts 40% after handover, over 24 months. Wadi Zaha runs 60 monthly payments. Zen puts 60% in the year after handover. In May 2025 the Yiti developer announced 3 or 5 years after handover for buyers who will live there. Ask if it is still offered.",
  },
  {
    q: "What can I buy in Oman with $50,000?",
    a: "$50,000 is about OMR 19,225. It does not buy any unit in this table. It can start a payment plan: on a studio of OMR 63,840 it covers the first 30% of the price.",
  },
  {
    q: "When does an off-plan buyer reach 30% in Sultan Haitham City?",
    a: "It depends on the plan. On the Yenaier plan above, at month 12. On the Wadi Zaha plan above, with the 8th monthly payment.",
  },
];

const sources: { label: string; href?: string }[] = [
  {
    label:
      "Yenaier Residences: developer sales offer for a studio, dated 5 Nov 2026 (valid to 7 Nov 2026). Handover: the developer's sales agent, June 2029 (18 Oct 2026), May or June 2029 (5 Nov 2026).",
  },
  {
    label:
      "Wadi Zaha: developer sales proposals dated 21 Sep 2026 (the plan) and 11 Nov 2026 (the price and the November offer).",
  },
  { label: "Opal Residence: developer sales team, by WhatsApp message, 12 Nov 2026." },
  {
    label:
      "Sky Park: developer price sheet, received 10 Oct 2026. Payment dates and handover (mid-2029) from the sales team.",
  },
  {
    label:
      "Solaris: developer sales team, by phone, 31 Oct 2026 (price). Plan: developer brochure as quoted on broker sites, checked 30 Nov 2026.",
  },
  {
    label:
      "The Sustainable City Yiti: April 2026 developer price list on a broker site, checked 30 Nov 2026. The 30/70 split: a broker site's comparison of published plans, updated 28 Nov 2026, checked 30 Nov 2026.",
  },
  {
    label: "The Sustainable City Yiti, plans after handover: developer press release, 21 May 2025 (Zawya)",
    href: "https://www.zawya.com/en/press-release/companies-news/the-sustainable-city-yiti-makes-sustainable-living-more-accessible-with-new-flexible-payment-plans-rs710pxl",
  },
  { label: "Luma Residences: developer price list dated 11 Oct 2026." },
  { label: "Zen Residences: sales inventory list dated 19 Oct 2026, from the Muscat Bay sales team." },
  {
    label: "Title in the new cities: Muscat Daily, 24 Jun 2023",
    href: "https://www.muscatdaily.com/2023/06/24/foreigners-entitled-to-property-for-99-years-in-future-cities/",
  },
  { label: "US dollar figures use the fixed rate of 1 OMR = 2.6008 USD, rounded to the nearest 100." },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: ogTitle,
  author: { "@type": "Person", name: "Waleed Al Abri", jobTitle: "Real Estate Advisor" },
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Waleed Property" },
  about:
    "Payment plans for off-plan property in Oman that foreign buyers can purchase: first payment, instalments, share paid before handover, in Omani rials",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const OmanOffPlanPaymentPlans = () => {
  return (
    <div className="dark min-h-screen bg-luxury-dark text-foreground">
      <SeoHead title={title} description={description} canonical={canonical} type="article" />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        <meta name="twitter:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Header />

      <main className="pt-8 pb-16 md:py-20 bg-luxury-dark">
        <div className="container mx-auto px-4 max-w-4xl [&_p]:max-w-[65ch] [&_li]:max-w-[65ch] [&_strong]:text-foreground">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Oman off-plan payment plans in OMR: 8 projects foreigners can buy
            </h1>
            <p className="text-sm text-muted-foreground mb-4">
              By Waleed Al Abri, real estate advisor in Muscat. Each plan shows the date of its source. Web sources
              checked 30 November 2026.
            </p>
          </div>

          {/* Snippet box */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 mb-6">
            <p className="text-foreground leading-relaxed">
              On the plans below you pay 10% to 30% of the price at booking and contract. On six of them that is OMR
              8,000 to about 24,000 (about $20,800 to $62,300). One project is almost finished and asks for 40% within
              weeks. The smallest monthly instalment is OMR 1,064 (about $2,800). Four plans leave half or more of the
              price for handover or later. On four, the whole price is due within about three years of booking. Each
              figure has its source and date.
            </p>
          </div>
          <PublishedInStrip className="mb-12" />

          {/* The plans */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">The 8 plans, in rials</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Each card is one unit or one listed price with a plan I can date. It is not always the cheapest unit in
              the project. "To start" is the booking payment plus the payment at contract. Plans change every month,
              so read the date.
            </p>
            <div className="space-y-5">
              {plans.map((p) => (
                <article key={p.name} className="bg-card border border-border rounded-lg p-5 md:p-6">
                  <div className="md:flex md:items-baseline md:justify-between md:gap-6 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{p.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {p.where} · {p.unit}
                      </p>
                    </div>
                    <div className="mt-3 md:mt-0 md:text-right">
                      <p className="text-xl font-semibold text-gold tabular-nums">{p.price}</p>
                      <p className="text-sm text-muted-foreground tabular-nums">{p.priceNote}</p>
                    </div>
                  </div>
                  <dl className="grid gap-x-6 gap-y-3 md:grid-cols-[11rem_1fr] border-t border-border pt-4">
                    <dt className="text-sm font-medium text-gold">To start (OMR)</dt>
                    <dd className="text-foreground leading-relaxed tabular-nums">{p.first30}</dd>
                    <dt className="text-sm font-medium text-gold">Then (OMR)</dt>
                    <dd className="text-muted-foreground leading-relaxed tabular-nums">{p.then}</dd>
                    <dt className="text-sm font-medium text-gold">Paid before handover</dt>
                    <dd className="text-muted-foreground leading-relaxed">{p.beforeHandover}</dd>
                    <dt className="text-sm font-medium text-gold">Source and date</dt>
                    <dd className="text-sm text-muted-foreground leading-relaxed">{p.source}</dd>
                  </dl>
                </article>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">Notes on the plans</h3>
            <ul className="space-y-3 text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              {tableNotes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
          </div>

          <WhatsAppOfferBox
            showCallbackForm
            heading="Which plan fits you?"
            body="Tell me what you can pay now and what you can pay each month. I will tell you which plan fits."
            message={WA_MESSAGE}
          />

          {/* Budgets */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">What $50,000 and $100,000 start</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Buyers write to me with a budget. Here is what three budgets do on the cheapest plan above.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>$50,000 is about OMR 19,225.</strong> It does not buy any unit on this page. It starts one. On
              the Yenaier studio it covers the first 15 days (9,576) and the payment at month 12 (9,576). That is 30%
              of the price. You still owe 44,688: at month 24, at handover, then monthly for two years.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>$100,000 is about OMR 38,450.</strong> On the Yenaier studio it pays everything up to and
              including handover: 38,304. The last 40% is then 1,064 a month for two years.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>$500 to $1,000 a month is OMR 192 to 384.</strong> No plan on this page fits that. The smallest
              monthly instalment is 1,064, and it comes after a first payment.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A plan only works if you can pay the later instalments too. Check your income against the monthly
              figure before you book.
            </p>
          </div>

          {/* Outside the plan */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">What the plan does not show</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Two costs and one risk sit outside the headline plan.
            </p>
            <ol className="space-y-3 text-muted-foreground leading-relaxed list-decimal pl-5 mb-4">
              <li>
                VAT of 5%. In the two Sultan Haitham City offers, VAT is added to every instalment. The figures on
                those cards already include it. The Zen and Yiti prices are before VAT. For the other four the source
                does not say. Ask.
              </li>
              <li>
                Title registration of 3%. The Zen list says VAT and the 3% title deed charge are not in the price. On
                the Luma list of 11 Oct 2026 the developer waives the 3% as an offer.
              </li>
              <li>
                The plan can change. I have seen three different Wadi Zaha plans between August and November 2026. Ask
                for the plan in writing, with a date and an expiry.
              </li>
            </ol>
            <p className="text-muted-foreground leading-relaxed">
              More on buying costs is in my{" "}
              <a href="/oman-investment-guide" className={linkClass}>
                Oman investment guide
              </a>
              .
            </p>
          </div>

          {/* Paid before handover */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What "paid before handover" tells you
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              It shows how much of the price you pay while the unit is still being built. On this page it runs from
              20% to all of it.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              It does not tell you where your money sits during the build. Ask for the escrow account in writing. I
              explain why in{" "}
              <a href="/is-off-plan-property-safe-in-oman" className={linkClass}>
                Is off-plan property safe in Oman?
              </a>
            </p>
          </div>

          {/* Residency */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">If you buy for residency</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Two projects on this page are in Sultan Haitham City. There, an off-plan buyer can apply for a two-year
              renewable residency after paying 30% of the price. It needs a security clearance, so buying does not
              guarantee it. First-degree family is included only above OMR 50,000. The details are on my{" "}
              <a href="/oman-residency-by-property" className={linkClass}>
                residency page
              </a>
              .
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              On the Yenaier plan you reach 30% at month 12. On the Wadi Zaha plan, with the 8th monthly payment.
            </p>
            <div className="border border-gold/40 bg-gold/5 rounded-lg p-5">
              <h3 className="text-lg font-semibold text-foreground mb-2">Title note for foreigners</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sellers call these projects freehold. But in June 2023 the Housing Minister said foreigners get a
                99-year usufruct in the new cities, not freehold. I have not found an official update since. Before
                you pay, get the title type in writing from the developer.
              </p>
            </div>
          </div>

          {/* Bank */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Can a bank pay the instalments?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These plans are paid to the developer, not to a bank. One developer said why it offers payment after
              handover: in May 2025 the Yiti developer said residents of Oman may find it hard to get a mortgage from
              local banks.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A bank will usually finance a unit with no title deed only if the developer has an agreement with that
              bank. Ask the bank in writing before you book, not after.
            </p>
          </div>

          {/* Questions */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">5 questions to ask before you book</h2>
            <ol className="space-y-2 text-muted-foreground leading-relaxed list-decimal pl-5">
              {questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </div>

          {/* Not here */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Not on this page</h2>
            <p className="text-muted-foreground leading-relaxed">
              I have no dated plan for these projects on{" "}
              <a href="/property-for-sale-in-oman-for-foreigners" className={linkClass}>
                my list
              </a>
              : Vistal (Al Mouj), The Great Escape 2 and Marriott Residences (AIDA), Riviera Residences (Hawana
              Salalah) and Azha (Sultan Haitham City). Olive Farms (Jebel Sifah) has the same brochure plan as
              Solaris. The developer page showed a 1-bedroom farmhouse from 75,000 on 8 Nov 2026. I have not
              confirmed the plan for it. I will add each one when I have the developer's plan.
            </p>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="text-left text-foreground hover:text-gold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 md:p-8 mb-12">
            <h2 className="text-xl font-bold text-foreground mb-3">Ask me which plan fits</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tell me two numbers: what you can pay now, and what you can pay each month. I will tell you which of
              these plans fit, and I will check today's price with the developer.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              You pay me nothing. The developer pays my commission.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-whatsapp-ink font-semibold px-5 py-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-luxury-dark"
            >
              <MessageCircle className="h-5 w-5" />
              Send on WhatsApp
            </a>
          </div>

          {/* Sources */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Sources</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Developer documents are named with their date and are not linked.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              {sources.map((s) => (
                <li key={s.label}>
                  •{" "}
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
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
};

export default OmanOffPlanPaymentPlans;
