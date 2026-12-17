import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import PublishedInStrip from "@/components/PublishedInStrip";
import Footer from "@/components/Footer";
import NextGuide from "@/components/NextGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import AuthorProfile from "@/components/AuthorProfile";
import SeoHead from "@/components/SeoHead";
import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Muscat Hills page, 14 Dec 2026. Copy + sources + what Waleed confirmed:
// LifeOS/10_Projects/Active/waleedproperty_seo/muscat-hills-apartments-for-foreigners.md (read its build spec before editing).
// The copy is final: change words only from that file. Rules that hold here: no link to a developer website
// (developer and rep figures are plain text), every price shows who gave it and the date, no yield figure,
// no photos until Waleed picks them, no call-back form, and the two projects that are not for foreign buyers
// or sell shops stay unnamed. Refresh with the monthly price job.

const title = "Muscat Hills Apartments for Foreign Buyers: Ready and Off-Plan | Waleed Property";
const description =
  "Three projects in Muscat Hills where a foreigner can buy an apartment in December 2026. One is built. Prices in rials with a date, first payment, and rent.";
const canonical = "https://waleedproperty.com/muscat-hills-apartments-for-foreigners";
const ogTitle = "Muscat Hills apartments a foreigner can buy: ready and off-plan";

// The delegated tap listener in src/lib/adsTracking.ts picks up every wa.me link, so these need no wiring.
const WA = "https://wa.me/96879136646?text=";
const waButtons = [
  {
    label: "Ready apartment",
    href: WA + encodeURIComponent("Hi Waleed, I want a READY apartment in Muscat Hills. Bedrooms: "),
  },
  {
    label: "Off-plan apartment",
    href: WA + encodeURIComponent("Hi Waleed, I want an OFF-PLAN apartment in Muscat Hills. Bedrooms: "),
  },
];

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";

const projects = [
  {
    id: "the-pearl",
    name: "The Pearl (built)",
    lines: [
      "Developer: Al Osool.",
      "Built. People live there now.",
      "1-bedroom: none for sale on 16 Dec 2026. The one I listed here at OMR 68,000 was withdrawn by its owner, the sales rep told me that day.",
      "2-bedroom, 113.7 m², 6th floor, pool view: OMR 100,000 asking (about $260,100). Sales rep, 23 Nov 2026. Still for sale on 14 Dec 2026. On 23 Nov it had a tenant.",
      "On 14 Dec 2026 the sales rep said she had 2 and 3-bedroom apartments there. Ask me which.",
      "How you pay: all of it on the day the apartment is put in your name, with your own money, or a bank loan if a bank approves you. At The Pearl there are no developer instalments.",
      "Ask when the lease ends, and what rent the tenant pays.",
    ],
  },
  {
    id: "golf-hills",
    name: "Golf Hills (off-plan)",
    lines: [
      "Developer: Al Osool Hills. Muscat Daily reported the launch on 11 February 2026: three towers.",
      "1-bedroom, about 60 m² (54 m² inside plus a 5.8 m² balcony), ground floor: OMR 59,900 before VAT (about $155,800), or 62,895 with 5% VAT. Developer sales offer for one apartment, 7 Oct 2026. Still the entry price on 14 Dec 2026.",
      "Payment plan on that offer: 5% to book, 15% within 45 days, then 15% after 6, 12, 18 and 24 months, then 20% at handover.",
      "In rials, with VAT: 3,145 to book, 9,434 within 45 days, four more payments of 9,434, then 12,579 at handover.",
      "2-bedrooms on a price sheet of 21 Jun 2026 ran from about OMR 99,000 to 141,000 before VAT, and penthouse ones near 200,000. Some of the cheapest were marked sold. Ask me what is left.",
      "Handover: 2028, the sales rep told me in August 2026. It is not written on the offer. Ask for the date in the contract.",
    ],
  },
  {
    id: "opal-residence",
    name: "Opal Residence (off-plan)",
    lines: [
      "Developer: Al Nama.",
      "1-bedroom, 82 m²: from OMR 79,843 (about $207,700). Developer sales team, by WhatsApp, 12 Nov 2026. VAT not stated.",
      "2-bedroom, about 110 m²: from OMR 111,000 (about $288,700). Same message; the developer confirmed one was available on 13 Dec 2026.",
      "How you pay: 30% first (23,953 on the 1-bedroom), the rest by building stage to the end of 2028. The message says so. I have no document for it.",
      "Handover: end of 2028, the message says.",
    ],
  },
];

const onTop = [
  "Title registration: the developer price lists I hold for two other tourism-complex projects show a 3% charge. Confirm the rate for your apartment before you pay.",
  "VAT: the Golf Hills price sheet adds 5% to every price. Ask each seller if VAT is inside the price or on top.",
  "Service charge: ask for the rate per square metre, per year, in writing before you book.",
];

const faqs = [
  {
    q: "Can a foreigner buy an apartment in Muscat Hills?",
    a: "Yes, in the projects sold as tourism-complex freehold. Oman Observer names Muscat Hills among the tourism complexes where foreigners can own, and Muscat Daily reports Golf Hills as freehold for Omanis and expatriates. Check each project, because not every building in the area is sold to foreigners.",
  },
  {
    q: "What is the cheapest apartment in Muscat Hills for a foreigner?",
    a: "From what I hold in December 2026: a 1-bedroom of about 60 m² at Golf Hills, OMR 59,900 before VAT (developer offer of 7 Oct 2026). It is off-plan. The cheapest built one I know is a 2-bedroom at The Pearl, offered at OMR 100,000 on 23 Nov 2026. A 1-bedroom there at OMR 68,000 was withdrawn by its owner on 16 Dec 2026.",
  },
  {
    q: "Is there a ready apartment I can move into now?",
    a: "The Pearl is built and people live there. On 16 Dec 2026 no 1-bedroom was for sale. The 2-bedroom I know had a tenant on 23 Nov, so ask when the lease ends.",
  },
  {
    q: "What does a 2-bedroom apartment rent for in Muscat Hills?",
    a: "OMR 491 a month on average in the first quarter of 2026, according to Savills.",
  },
  {
    q: "Can I pay in instalments?",
    a: "On off-plan, yes. Golf Hills asks 5% to book and 15% within 45 days, and spreads the rest to handover. Opal asks 30% first. At The Pearl, no: you pay when the apartment goes into your name, with your own money, or a bank loan if a bank approves you.",
  },
];

// Public sources: real outbound links. Developer and rep figures are plain text further down the list.
const publicSources = [
  {
    label:
      'Oman Observer, "Foreigners lap up houses in tourism complexes" (6 Jun 2018): names Muscat Hills Golf and Country Club among the tourism complexes where foreigners can own.',
    href: "https://www.omanobserver.om/article/54944/LATEST%20NEWS/foreigners-lap-up-houses-in-tourism-complexes",
  },
  {
    label:
      "Times of Oman, legal framework for foreign ownership in tourism complexes (25 Jul 2026): ownership, and residency for the owner of a completed unit.",
    href: "https://cdn.timesofoman.com/article/174831-legal-framework-governing-foreign-ownership-in-oman",
  },
  {
    label:
      'Muscat Daily, "Al Osool Hills launches Golf Hills" (11 Feb 2026): three towers, freehold for Omanis and expatriates.',
    href: "https://www.muscatdaily.com/2026/02/11/al-osool-hills-launches-golf-hills/",
  },
  {
    label: "Savills, Oman Property Market Report, Q1 2026: 2-bedroom rent OMR 491 in Muscat Hills, OMR 710 in Al Mouj.",
    href: "https://pdf.euro.savills.co.uk/oman/oman-market-report-q1-2026.pdf",
  },
  {
    label:
      'Golfweek, "Troon-managed La Vie Club in Oman reopens its golf course" (30 Mar 2023): first fully grassed course in Oman, opened 2009, closed 2020, about 10 minutes from the airport.',
    href: "https://golfweek.usatoday.com/story/sports/golf/2023/03/30/troon-managed-la-vie-club-oman-reopens-golf-course-plans-development/76400104007/",
  },
  {
    label: 'Oman Observer, "Ominvest unveils real estate project La Vie at Muscat Hills" (14 Mar 2023).',
    href: "https://www.omanobserver.om/article/1134114/business/property/ominvest-unveils-real-estate-project-la-vie-at-muscat-hills",
  },
  {
    label: "gov.om, title deed based on a sale contract (sale for non-Omanis): the service you use to register.",
    href: "https://gov.om/en/w/get-title-deed-based-on-sale-contract",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: ogTitle,
  author: { "@type": "Person", name: "Waleed Al Abri", jobTitle: "Real Estate Advisor" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-17",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Waleed Property" },
  about:
    "Apartments in Muscat Hills, Oman, that foreign buyers can purchase: one built project and two off-plan projects, with dated prices in Omani rials, first payment and rent",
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

// Two WhatsApp buttons: stacked on a phone, side by side from 640 px.
const WhatsAppPair = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
    {waButtons.map((b) => (
      <a
        key={b.label}
        href={b.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${b.label}: ask on WhatsApp`}
        className="inline-flex min-h-11 items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-whatsapp-ink font-semibold px-5 py-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-luxury-dark"
      >
        <MessageCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
        {b.label}
      </a>
    ))}
  </div>
);

const MuscatHillsApartmentsForForeigners = () => {
  return (
    <div className="dark min-h-screen bg-luxury-dark text-foreground">
      <SeoHead title={title} description={description} canonical={canonical} type="article" />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Header />

      <main className="pt-8 pb-16 md:py-20 bg-luxury-dark">
        <div className="container mx-auto px-4 max-w-4xl [&_p]:max-w-[65ch] [&_li]:max-w-[65ch] [&_strong]:text-foreground">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Muscat Hills apartments a foreigner can buy: ready and off-plan
            </h1>
            <p className="text-sm text-muted-foreground mb-4">
              Updated 17 December 2026 · By Waleed Al Abri, real estate advisor
            </p>
          </div>

          {/* Short answer */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">Short answer</h2>
            <p className="text-foreground leading-relaxed mb-6">
              Yes, a foreigner can own an apartment in Muscat Hills, in the projects sold as tourism-complex
              freehold. I know three of them in December 2026. The Pearl is built: a 2-bedroom was offered at OMR
              100,000 on 23 Nov 2026. Golf Hills and Opal Residence are off-plan, which means not built yet. Golf
              Hills 1-bedrooms start at OMR 59,900 before VAT (developer offer, 7 Oct 2026). Opal 1-bedrooms start at
              OMR 79,843 (12 Nov 2026). A 2-bedroom rents for OMR 491 a month on average (Savills, first quarter of
              2026).
            </p>
            <WhatsAppPair />
          </div>
          <PublishedInStrip className="mb-12" />

          {/* The three projects */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">The three projects</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Every price below shows who gave it and the date. It is what I was told on that date. Ask me for
              today's price before you plan around it.
            </p>
            <div className="space-y-5 mb-6">
              {projects.map((p) => (
                <article key={p.id} id={p.id} className="bg-card border border-border rounded-lg p-5 md:p-6 scroll-mt-24">
                  <h3 className="text-xl font-semibold text-foreground mb-4">{p.name}</h3>
                  <ul className="space-y-3 text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
                    {p.lines.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In pounds: on 11 December 2026 one rial was about £2.01. So OMR 100,000 was about £200,700. The rate
              moves every day. The rial price does not.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong>Not every project there is for foreign buyers.</strong> A building can carry the Muscat Hills
              name and still not be sold to you. When I asked in June 2026, the marketer of one off-plan project
              there told me it was not yet open to foreign buyers. Another project sells shops, not apartments. So
              ask first: "Is this freehold for my nationality, and will the title deed be in my name?" Get the answer
              in writing.
            </p>
            <WhatsAppPair />
          </div>

          {/* Ready or off-plan */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready or off-plan: what changes for you
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Pearl is the only one of the three you can walk into today. That changes four things.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>You see what you buy.</strong> At The Pearl you stand in the real apartment. At Golf Hills and
              Opal you see drawings and computer images. The building is not finished.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>You pay differently.</strong> At The Pearl you pay in full on the day the apartment goes into
              your name. An off-plan apartment is paid in stages.{" "}
              <a href="/oman-off-plan-payment-plans" className={linkClass}>
                My payment plans page
              </a>{" "}
              shows the stages in rials for eight projects.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Off-plan means you wait.</strong> Both off-plan projects point to 2028. Two years is a long
              time if you want to live there or rent it out.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Rent starts at once, or later.</strong> A built apartment can be rented from the first month.
              The Pearl 2-bedroom above had a tenant on 23 Nov.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Off-plan needs less money at the start. Golf Hills asks 3,145 to book and 9,434 within 45 days on its
              cheapest 1-bedroom. At The Pearl you need the full price on the day of transfer, from your own money, or a
              bank loan if a bank approves you.
            </p>
          </div>

          {/* Rent */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">What it rents for</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Savills gives the average rent for a 2-bedroom apartment in Muscat Hills as OMR 491 a month in the
              first quarter of 2026. A 2-bedroom in{" "}
              <a href="/al-mouj-guide" className={linkClass}>
                Al Mouj
              </a>{" "}
              is OMR 710 in the same report.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              491 a month is 5,892 a year. It is an average, not the rent of your apartment. Compare it with the
              price you are offered and the service charge. I do not publish a yield. Ask the seller for the real
              lease, not an estimate.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A buyer from abroad read a rent figure as yearly. In Muscat rent is quoted per month.
            </p>
          </div>

          {/* On top of the price */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">What you pay on top of the price</h2>
            <ul className="space-y-3 text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              {onTop.map((line) => (
                <li key={line}>• {line}</li>
              ))}
            </ul>
          </div>

          {/* Residency */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Does it give residency?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For a built apartment like The Pearl: a built unit in a tourism complex is the case the owner residency
              covers. A non-Omani who owns a completed unit there may get renewable residency for himself and his
              first-degree relatives. Approval is not automatic, and the residency ends if you sell.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For off-plan: since June 2026 a buyer whose registration is not complete may apply for a visa of 6 to
              12 months, renewable. It is a visa, not residency. Each entry allows a stay of up to 3 months.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The 10-year Golden Residency needs OMR 200,000. The entry apartments on this page are far below that.{" "}
              <a href="/oman-residency-by-property" className={linkClass}>
                My residency page
              </a>{" "}
              has the rules, says what is not settled, and names the decision.
            </p>
          </div>

          {/* Questions */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">5 questions to ask before you book</h2>
            <ol className="space-y-2 text-muted-foreground leading-relaxed list-decimal pl-5">
              <li>Is the price with VAT or without?</li>
              <li>What is the service charge per square metre, per year?</li>
              <li>
                For off-plan: what handover date is written in the contract, and is there an{" "}
                <a href="/is-off-plan-property-safe-in-oman" className={linkClass}>
                  escrow account
                </a>
                ? (An escrow account holds buyers' money for the building work.)
              </li>
              <li>For a built apartment: is there a tenant, what rent does he pay, and when does the lease end?</li>
              <li>Whose name goes on the title deed, and when do I get it?</li>
            </ol>
          </div>

          {/* Ask box */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 md:p-8 mb-12">
            <h2 className="text-xl font-bold text-foreground mb-3">Ask me which one fits</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Tell me if you want ready or off-plan, and how many bedrooms. I will send you the apartments that are
              available now, with today's price. On an off-plan apartment you pay me nothing. The developer pays my
              commission. A resale at The Pearl is different. Ask me about the fee before you book.
            </p>
            <WhatsAppPair />
          </div>

          {/* The place */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">The place</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Muscat Hills has Oman's first fully grassed golf course. It opened in 2009 and closed in 2020. It
              reopened in 2023 as La Vie Club, under Troon management (Golfweek, March 2023). The course is about a
              10-minute drive from Muscat airport.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In March 2023 Ominvest announced the La Vie project there: a hotel, serviced apartments, villas,
              apartments and shops.
            </p>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">FAQ</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="text-left text-foreground hover:text-gold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Sources */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Sources</h2>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              {publicSources.map((s) => (
                <li key={s.href}>
                  •{" "}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} break-words`}>
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                • 3% title registration charge: the Zen and Luma developer price lists quoted on my payment plans
                page.
              </li>
              <li>
                • Off-plan visa and Golden Residency:{" "}
                <a href="/oman-residency-by-property" className={linkClass}>
                  my residency page
                </a>
                , which lists its own sources (Royal Oman Police Decision 87/2026).
              </li>
              <li>
                • Pound rate: European Central Bank reference rate, 11 Dec 2026, 1 GBP = 1.2957 USD, read through the
                Frankfurter rate service; rial fixed at $2.6008.
              </li>
              <li>
                • Developer and rep figures: Golf Hills sales offer for one apartment, 7 Oct 2026 (price and payment
                plan), brochure, and price sheet of 21 Jun 2026 (2-bedrooms) · Golf Hills handover year, sales rep
                voice note, 1 Aug 2026 · The Pearl, sales rep messages of 23 Nov, 14 Dec and 16 Dec 2026 · Opal Residence, developer
                sales message of 12 Nov 2026, availability and unit plan of 13 and 14 Dec 2026.
              </li>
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

export default MuscatHillsApartmentsForForeigners;
