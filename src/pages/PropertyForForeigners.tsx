import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextGuide from "@/components/NextGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhatsAppOfferBox from "@/components/WhatsAppOfferBox";
import AuthorProfile from "@/components/AuthorProfile";
import PublishedInStrip from "@/components/PublishedInStrip";
import SeoHead from "@/components/SeoHead";
import { areas, count, quickDates, quickRows, slugOf, usd } from "@/data/foreignerProjects";
import { cardPlan, plans } from "@/data/paymentPlans";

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

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";
const WA = "https://wa.me/96879136646?text=";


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
  dateModified: "2026-12-19",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Waleed Property" },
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

// "To start" line on a card (8 Dec 2026). The figure and its wording come from the payment plans list, so the card
// and the plans page cannot differ. The plan is often for a different unit from the card's cheapest one, so the
// line always names the unit and price the plan is for.
const cardNames = new Set(areas.flatMap((a) => a.projects.map((p) => p.name)));
const strayPlan = plans.find((p) => !cardNames.has(p.project));
if (strayPlan) throw new Error(`Payment plan "${strayPlan.name}" points at a project that is not on the projects page`);
const toStart = (first30: string) => (first30.startsWith("About ") ? `About OMR ${first30.slice(6)}` : `OMR ${first30}`);
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

// Opal entry box, shown right under the short answer (Waleed, 31 Oct 2026). 19 Dec: Opal studios sold out, so the box
// no longer claims the lowest price on the page (Yenaier and Wadi Zaha are lower); it shows the Muscat Hills start. Read from the list itself,
// so the box can never show a different price from the card. If Opal sells out or is removed, the box disappears.
const lowest = areas.flatMap((a) => a.projects.map((p) => ({ ...p, areaId: a.id, areaName: a.name }))).find((p) => p.name === "Opal Residence");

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
            Updated December 19, 2026 · By Waleed Al Abri, Real Estate Advisor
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
              The cheapest start around OMR 53,000 to 70,000. Most 1-bedrooms are OMR 60,000 to
              140,000.
            </p>
            <p>Prices change as units sell. Ask me for today's price before you decide.</p>
          </div>
        </div>

        {lowest && (
          <div className="bg-card border border-gold/60 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-foreground">{lowest.name}</h2>
            <p className="text-foreground">A starting price in Muscat Hills, near the airport.</p>
            <p className="text-sm text-muted-foreground">
              {lowest.by} · {lowest.areaName}
            </p>
            <p className="text-3xl font-bold text-gold leading-tight mt-2 tabular-nums whitespace-nowrap">
              {splitPrice(lowest.price).figure}
            </p>
            <p className="text-sm text-muted-foreground tabular-nums">{priceNote(lowest.price, splitPrice(lowest.price).vat)}</p>
            <p className="text-foreground mt-3">
              {lowest.unit} {lowest.whoCanBuy}. Handover {lowest.handover}.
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
                    {!p.soldOut &&
                      [cardPlan(p.name)].map(
                        (plan) =>
                          plan && (
                            <div key={plan.name}>
                              <dt className="inline text-muted-foreground">To start: </dt>
                              <dd className="inline text-foreground tabular-nums">{toStart(plan.first30)}</dd>
                              <dd className="text-muted-foreground">
                                Plan for: {lowerFirst(plan.unit)}, {plan.price.replace(/^From /, "from ")}.{" "}
                                {plan.cardNote && <>{plan.cardNote} </>}
                                <a href={`/oman-off-plan-payment-plans#${slugOf(plan.project)}`} className={linkClass}>
                                  Full plan and source
                                </a>
                              </dd>
                            </div>
                          ),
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
