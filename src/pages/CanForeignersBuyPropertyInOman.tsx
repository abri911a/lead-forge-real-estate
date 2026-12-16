import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import WhatsAppOfferBox from "@/components/WhatsAppOfferBox";
import Footer from "@/components/Footer";
import NextGuide from "@/components/NextGuide";
import WhatsAppButton from "@/components/WhatsAppButton";
import AuthorProfile from "@/components/AuthorProfile";
import SeoHead from "@/components/SeoHead";
import { count, guidePriceRows, slugOf } from "@/data/foreignerProjects";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const title =
  "Can Foreigners Buy Property in Oman? 2026 Rules | Waleed Property";
const description =
  "Yes, but only in named areas: tourism complexes (ITCs) and some new cities. Freehold vs 99-year use, residency, and the escrow law, with sources.";
const canonical =
  "https://waleedproperty.com/can-foreigners-buy-property-in-oman";
const ogTitle = "Can Foreigners Buy Property in Oman? 2026 Rules";
const ogDescription =
  "Where foreigners can own, freehold vs usufruct, residency by property, and how your money is protected.";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Can Foreigners Buy Property in Oman? A 2026 Guide",
  author: {
    "@type": "Person",
    name: "Waleed Al Abri",
    jobTitle: "Real Estate Advisor",
  },
  datePublished: "2026-06-23",
  dateModified: "2026-12-04",
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "Waleed Property" },
  about: "Foreign property ownership and residency rules in Oman in 2026",
};

const faqs = [
  {
    q: "Can foreigners buy property in Oman outside ITC zones?",
    a: "Yes, but not freehold. Ministerial Decision 357/2020 lets non-Omanis take a usufruct of up to 99 years on an apartment in a multi-storey mixed-use building, in locations the Ministry of Housing and Urban Planning specifies, starting with Muscat Governorate. Conditions apply, and one rules most people out: the buyer must already be living in Oman on a residence permit, so it is not open to someone buying from abroad. The rest include minimum unit values, a two-room minimum, a 3 per cent registration fee on the unit value, one unit per buyer, and a four-year hold before you can sell or rent. Freehold for non-GCC buyers stays tied to ITCs and other designated areas.",
  },
  {
    q: "Did Oman open property ownership to all foreigners in 2026?",
    a: "No. The Ministry of Housing and Urban Planning stated in late June 2026 that foreign ownership has not been opened to all areas. It stays limited to designated locations: Integrated Tourism Complexes, future cities such as Sultan Haitham City, Al Thuraya City and Al Jabal Al Aali, and integrated residential neighbourhoods such as Surouh. The Real Estate Registry Law (Royal Decree 56/2026, in force 18 May 2026) modernised how ownership is registered and proved. It did not change who may own, or where.",
  },
  {
    q: "Can foreigners buy property in Oman?",
    a: "Yes. Under Royal Decree 29/2018, foreigners can own property in designated ITC zones and other eligible areas. Most foreign-owned units are freehold, but some projects offer only usufruct, so confirm the ownership type for the specific unit.",
  },
  {
    q: "Can foreigners own freehold, or only leasehold?",
    a: "Both exist. In ITC freehold zones such as Muscat Hills, Muscat Bay and Telal Al Qurm, foreigners can own full freehold. Elsewhere, or in some ITC projects, the offer to non-GCC buyers may be a 50 to 99 year usufruct rather than freehold. An ITC zone does not automatically mean freehold is available.",
  },
  {
    q: "Does buying property in Oman give me residency?",
    a: "A freehold purchase in an ITC zone grants property-investor residency with no minimum value, tied to ownership and covering family. From OMR 200,000 of qualifying investment you can apply for the 10-year renewable Golden Residency. This single tier started in September 2025. Older guides show other amounts. They are out of date. A June 2026 reform also lets off-plan buyers start an owner visa before handover.",
  },
  {
    q: "Which areas in Oman can foreigners buy in?",
    a: "Mainly ITC zones, including Muscat Hills, Muscat Bay, Al Mouj, Telal Al Qurm, and select Sultan Haitham City projects. GCC nationals can buy in more areas. Jabal Al Akhdar and strategic zones are off-limits.",
  },
  {
    q: "Is my money safe when buying off-plan in Oman?",
    a: "Royal Decree 79/2025 requires developers to hold off-plan payments in an escrow account released against construction milestones. Enforcement is uneven, so always confirm the escrow account exists before you pay a deposit.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const CanForeignersBuyPropertyInOman = () => {
  return (
    <div className="dark min-h-screen bg-luxury-dark text-foreground">
      <SeoHead
        title={title}
        description={description}
        canonical={canonical}
        type="article"
      />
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
        <script type="application/ld+json">
          {JSON.stringify(articleJsonLd)}
        </script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <Header />

      <main className="pt-8 pb-16 md:py-20 bg-luxury-dark">
        <div className="container mx-auto px-4 max-w-4xl [&_p]:max-w-[65ch] [&_li]:max-w-[65ch] [&_strong]:text-foreground">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Can Foreigners Buy Property in Oman? A 2026 Guide
            </h1>
            <p className="text-sm text-muted-foreground mb-4">
              Updated 4 December 2026 · By Waleed Al Abri, real estate advisor
            </p>
          </div>

          {/* Short answer */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Short answer</h2>
            <p className="text-foreground leading-relaxed">
              Yes. Foreigners can own property in Oman, but where and how
              depends on the zone and your nationality. Non-Omani buyers can
              own in designated Integrated Tourism Complex (ITC) zones and
              other eligible areas, usually as freehold but sometimes only as
              usufruct, under Royal Decree 29/2018. Buying a qualifying
              freehold also opens a path to residency.
            </p>
          </div>

          <WhatsAppOfferBox
            showCallbackForm
            showPublications
            heading="Not sure what you can buy?"
            body="Message me on WhatsApp. I ask your budget and nationality, then send you 3 projects you can legally buy. You pay me nothing. The developer pays my commission."
            message="Hi Waleed, what property can I buy in Oman?"
          />

          {/* Prices and residency amounts as text (4 Dec 2026): AI answers use this page most, and it had no project prices. */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What it costs, and which residency you can get
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These are asking prices in projects sold to foreign buyers, one
              project per area. Prices change as units sell.
            </p>
            <table className="w-full text-left border-t border-gold/30 mb-4">
              <thead className="text-sm text-muted-foreground">
                <tr className="border-b border-gold/30">
                  <th scope="col" className="py-2 pr-3 font-normal">Project</th>
                  <th scope="col" className="py-2 text-right font-normal">Price and date checked</th>
                </tr>
              </thead>
              <tbody>
                {guidePriceRows.map((r) => (
                  <tr key={r.name} className="border-b border-gold/30 align-top">
                    {/* The whole row opens the project. Visitors tapped the price and the grey lines, which did nothing (Clarity dead taps, Dec 2026). */}
                    <th scope="row" className="p-0 font-normal">
                      <a href={`/property-for-sale-in-oman-for-foreigners#${slugOf(r.name)}`} className="group block py-3 pr-3">
                        <span className="text-gold underline underline-offset-2 group-hover:text-gold-light">{r.name}</span>
                        <span className="block text-sm text-muted-foreground">{r.unit}, {r.areaName}</span>
                      </a>
                    </th>
                    <td className="p-0 text-right tabular-nums">
                      {/* Same link again for taps on the price. Hidden from screen readers and the Tab key, so the project is announced once. */}
                      <a href={`/property-for-sale-in-oman-for-foreigners#${slugOf(r.name)}`} tabIndex={-1} aria-hidden="true" className="block py-3">
                        <span className="block font-bold text-foreground whitespace-nowrap">{r.figure}</span>
                        <span className="block text-sm text-muted-foreground">{[r.dollars, r.vat].filter(Boolean).join(", ")}</span>
                        <span className="block text-sm text-muted-foreground">{r.checked}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-muted-foreground leading-relaxed mb-8">
              In Sultan Haitham City, get the title type in writing before you
              pay. See{" "}
              <a href="/property-for-sale-in-oman-for-foreigners" className="text-gold underline underline-offset-2 hover:text-gold-light">all {count} projects with prices</a>{" "}
              and the{" "}
              <a href="/oman-off-plan-payment-plans" className="text-gold underline underline-offset-2 hover:text-gold-light">payment plans in rials</a>.
            </p>
            <table className="w-full text-left border-t border-gold/30 mb-4">
              <thead className="text-sm text-muted-foreground">
                <tr className="border-b border-gold/30">
                  <th scope="col" className="py-2 pr-3 font-normal">Residency</th>
                  <th scope="col" className="py-2 font-normal">What you need to buy</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-gold/30 align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold text-foreground">Owner Residency</th>
                  <td className="py-3">A qualifying unit. No minimum value is stated. It ends if you sell.</td>
                </tr>
                <tr className="border-b border-gold/30 align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold text-foreground">Golden Residency, 10 years</th>
                  <td className="py-3">OMR 200,000 or more (about $520,200), in a finished unit with a title deed.</td>
                </tr>
                <tr className="border-b border-gold/30 align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold text-foreground">Sultan Haitham City, 2 years, renewable</th>
                  <td className="py-3">An off-plan unit with 30% of the price paid. Family is included only above OMR 50,000.</td>
                </tr>
              </tbody>
            </table>
            <p className="text-muted-foreground leading-relaxed">
              Details and sources:{" "}
              <a href="/oman-residency-by-property" className="text-gold underline underline-offset-2 hover:text-gold-light">Oman residency by property</a>.
            </p>
          </div>

          {/* Three meanings */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              The three things "ownership" can actually mean
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Most confusion here comes from treating one word, "ownership",
              as if it means one thing. In Oman it means three different
              things, and the difference decides your exit, your inheritance,
              and your residency.
            </p>
            <ul className="space-y-2 text-muted-foreground leading-relaxed mb-4 [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              <li>
                • <strong>Freehold (تملك حر):</strong> full, permanent,
                transferable ownership of the unit. This is what most foreign
                investors want, and what residency programs are built around.
              </li>
              <li>
                • <strong>Usufruct (حق منفعة):</strong> a long-term right to
                use the property, typically 50 to 99 years. It is not
                freehold. You hold it for the term, not forever.
              </li>
              <li>
                • <strong>Lease (إيجار):</strong> a rental right only. No
                ownership.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Before you sign anything, get the ownership type in writing. A
              glossy brochure that says "foreigners welcome" can still mean a
              99-year usufruct, not freehold.
            </p>
          </div>

          {/* Where foreigners can buy */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Where foreigners can buy
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Under Royal Decree 29/2018, non-Omanis can own in designated
              zones, mainly ITC (Integrated Tourism Complex) developments.
              The important catch: an ITC zone sets the legal framework, it
              does not guarantee freehold is on offer. Some projects inside
              an ITC zone sell only usufruct or lease to non-GCC buyers.
              Always confirm the specific tier for the specific unit.
            </p>
            <p className="text-foreground font-semibold mb-2">
              Zones where foreigners can currently buy freehold (June 2026)
              include:
            </p>
            <ul className="space-y-2 text-muted-foreground leading-relaxed mb-4 [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              <li>• Muscat Hills</li>
              <li>• Muscat Bay</li>
              <li>• Al Mouj</li>
              <li>• Telal Al Qurm</li>
              <li>• Select projects in Sultan Haitham City</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Outside ITC and other eligible zones, non-GCC foreigners
              generally cannot buy. Certain areas are off-limits entirely,
              including Jabal Al Akhdar and designated strategic or military
              zones.
            </p>
          </div>

          {/* Usufruct route outside ITC - MD 357/2020 */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Buying outside an ITC: the usufruct route
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              There is a second route, and it is the one most often missed.
              Ministerial Decision 357/2020 lets non-Omanis take a usufruct on
              an apartment in a multi-storey mixed-use building outside any
              ITC, in locations the Ministry of Housing and Urban Planning
              specifies. It started in Muscat Governorate.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This is not freehold. The initial term runs up to 50 years and
              can be renewed to 99. It can be mortgaged, and it passes to your
              heirs.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The controls are specific. The building must have at least four
              floors and be recently completed. The unit must have at least
              two rooms. Minimum values were set at OMR 45,000 in Muscat
              Governorate and OMR 35,000 elsewhere. Registering the usufruct
              costs 3 per cent of the unit value, paid to the ministry. You
              may hold one unit. No
              more than 40 per cent of a building's units may go into the
              scheme, and no more than 20 per cent to buyers of a single
              nationality. You cannot sell or rent the unit for the first four
              years after registration.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              There is also a condition on the buyer, and it rules most people
              out. You must be at least 23 and already living in Oman on a
              residence permit, reported as two years of residence. If you are
              buying from abroad, this route is not open to you.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These thresholds are set by the ministry and can be revised, so
              confirm the current figures for the specific building before you
              commit to anything.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              One open point worth knowing. When this scheme started it
              carried no residency. The June 2026 rules grant sponsor-free
              residency to a foreigner who owns a registered real estate unit.
              Whether a usufruct registered under the 2020 controls counts for
              that has not been spelled out. Do not assume it does.
            </p>
          </div>

          {/* 2026 Registry Law + ministry clarification */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What the 2026 Registry Law changed, and what it did not
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              On 18 May 2026 the new Real Estate Registry Law came into force
              under Royal Decree 56/2026, replacing the 1998 statute. Some
              international coverage read it as Oman opening property
              ownership to foreigners nationwide. That is not what happened.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In late June 2026 the Ministry of Housing and Urban Planning
              stated that foreign ownership has not been opened to all areas
              of the country. Ownership by non-Omanis stays limited to
              locations already designated under existing law:
            </p>
            <ul className="space-y-2 text-muted-foreground leading-relaxed mb-4 [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              <li>• Integrated Tourism Complexes</li>
              <li>
                • Future cities, including Sultan Haitham City, Al Thuraya
                City and Al Jabal Al Aali
              </li>
              <li>
                • Integrated residential neighbourhoods, including Surouh
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              GCC citizens remain under separate GCC agreements. And being in
              a designated area still does not tell you the tier, so confirm
              freehold or usufruct for the specific unit. Separately from
              this list, the usufruct route under Ministerial Decision
              357/2020 covers approved buildings outside ITC zones.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              What the registry law changes is proof of ownership, not
              permission to own. It defines the title deed, gives an
              electronic deed the same legal force as a paper one, and allows
              a deed to be issued in English on request. It also keeps the
              rule that matters most: a transaction only counts once it is
              registered. Unregistered, you hold a promise from the seller,
              not ownership that binds anyone else.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The executive regulations setting out how this works in
              practice have not been published yet. Until they are, existing
              rules continue to apply.
            </p>
          </div>

          {/* GCC wider rights */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              GCC nationals get wider rights
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Your nationality changes the map. GCC nationals (from Saudi
              Arabia, the UAE, Kuwait, Bahrain, and Qatar) can own across
              more of Oman and are treated closer to Omani citizens in many
              areas, not just inside ITC zones. Non-GCC foreigners are the
              group practically limited to ITC and eligible developments. If
              you are a GCC buyer, your options are broader than a quick web
              search suggests, so it is worth checking area by area. Full
              guide:{" "}
              <a
                href="/can-gcc-citizens-buy-property-in-oman"
                className="text-gold underline underline-offset-2 hover:text-gold-light"
              >
                Can GCC citizens buy property in Oman outside ITCs?
              </a>
            </p>
          </div>

          {/* Residency */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Buying property as a route to residency
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A qualifying purchase can give you residency in Oman. There are
              two separate programs, and they are often confused.
            </p>
            <ul className="space-y-3 text-muted-foreground leading-relaxed mb-4 [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              <li>
                • <strong>Property-investor residency:</strong> granted on a
                freehold purchase in an ITC zone, with no minimum value. It
                is tied to ownership, renews while the property stays in your
                name, and covers your family. This is the honest answer for
                most buyers under OMR 200,000.
              </li>
              <li>
                • <strong>Golden Residency:</strong> the premium tier. From
                OMR 200,000 of qualifying investment you can apply for the
                10-year renewable Golden Residency. This single tier started in
                September 2025. Older guides show other amounts. They are out of date.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In June 2026 Oman updated the rules (Royal Oman Police Decision
              87/2026, effective 22 June 2026). The headline change for
              buyers: owner visa and owner residency are now issued without a
              local sponsor, on a certificate from the competent authority,
              and an off-plan unit whose registration is not yet complete can
              now qualify for a renewable owner visa rather than making you
              wait until handover. The grant extends to a spouse and
              first-degree relatives and ends if you sell.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Full guide:{" "}
              <a
                href="/oman-residency-by-property"
                className="text-gold underline underline-offset-2 hover:text-gold-light"
              >
                Oman residency by property
              </a>
              .
            </p>
            <p className="text-muted-foreground leading-relaxed">
              One thing to be clear about: this reform changes residency
              rights, not who is allowed to own. For a non-GCC foreigner,
              qualifying still means buying in an ITC or eligible zone. The
              exact conditions are new and still settling, so confirm the
              current position for your nationality and budget before you
              rely on it. That is part of what I check for clients.
            </p>
          </div>

          {/* Money protection */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Is your money protected?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Two protections matter most.
            </p>
            <ul className="space-y-3 text-muted-foreground leading-relaxed [&>li]:pl-[0.56em] [&>li]:-indent-[0.56em]">
              <li>
                • <strong>Escrow (Royal Decree 79/2025):</strong> developers
                selling off-plan must hold your payments in a dedicated
                escrow account, released against construction milestones. In
                practice enforcement is uneven, so before paying any deposit,
                ask for the escrow account details and confirm the account
                exists. It is the single most important check a foreign buyer
                can make.{" "}
                <a
                  href="/is-off-plan-property-safe-in-oman"
                  className="text-gold underline underline-offset-2 hover:text-gold-light"
                >
                  Full guide: the 2026 escrow law
                </a>
                .
              </li>
              <li>
                • <strong>Structural warranty (Civil Code Article 634):</strong>{" "}
                the developer carries a 10-year liability for structural
                defects. Keep your contract and handover documents.
              </li>
            </ul>
          </div>

          {/* Costs */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              What it costs to buy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Beyond the purchase price, budget for transfer and registration
              fees and any service charges on the building. Prices themselves
              vary widely by area and by project. For what you pay first and
              each month, see{" "}
              <a
                href="/oman-off-plan-payment-plans"
                className="text-gold underline underline-offset-2 hover:text-gold-light"
              >
                payment plans in rials
              </a>
              . For how off-plan prices changed from 2025 to 2026, with
              sources, see:{" "}
              <a
                href="/oman-property-prices-2026"
                className="text-gold underline underline-offset-2 hover:text-gold-light"
              >
                Oman property prices 2026
              </a>
              .
            </p>
          </div>

          {/* FAQ */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Frequently asked questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-gold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Talk to an Oman property advisor
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The rules read simply on a page and get complicated on a
              specific deal: which projects actually offer freehold to your
              nationality, whether the residency path holds for your budget,
              and whether the escrow is real. If you are a GCC or foreign
              buyer, I will give you a straight read on your situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-gold text-luxury-dark hover:bg-gold-light"
              >
                <a
                  href="https://wa.me/96879136646?text=Hi%20Waleed%2C%20I%20have%20a%20question%20about%20foreigners%20buying%20property%20in%20Oman."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a consultation
                </a>
              </Button>
            </div>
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

export default CanForeignersBuyPropertyInOman;
