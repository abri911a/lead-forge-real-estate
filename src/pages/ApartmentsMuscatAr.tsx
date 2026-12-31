import { Helmet } from "react-helmet-async";
import { MessageCircle } from "lucide-react";
import SeoHead from "@/components/SeoHead";

// Landing page for the X ad test X1 (29 Dec 2026). Kept out of the sitemap and marked noindex (scripts/prerender.mjs).
// Says "for sale only" since 31 Dec 2026: many first chats were people looking to rent.
// It must say the same thing as the ad: rooms, budget, handover date. No project names, no unit prices, no instalments.
// The WhatsApp text already carries "(ref: X1)", so adsTracking.ts leaves it as it is.

const title = "تدور شقة في مسقط؟ | وليد العبري";
const description = "أرسل لي كم غرفة تبي، وكم ميزانيتك، ومتى تبي تستلم. وأقول لك أي مناطق في مسقط تناسبك. للعمانيين والخليجيين.";
const canonical = "https://waleedproperty.com/ar/apartments-in-muscat";

const message = "السلام عليكم، من إعلان إكس (ref: X1)\nأدور شقة للشراء في مسقط\nكم غرفة: \nميزانيتي للشراء: \nمتى أبي أستلم: ";
const waUrl = `https://wa.me/96879136646?text=${encodeURIComponent(message)}`;

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";
const h2 = "text-2xl md:text-3xl font-bold text-foreground mb-5 leading-[1.5] tracking-normal";

const WhatsAppLink = () => (
  <a
    href={waUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-12 items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-whatsapp-ink text-lg font-semibold px-6 py-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-luxury-dark"
  >
    <MessageCircle className="h-5 w-5" aria-hidden="true" />
    أرسلها واتساب
  </a>
);

const asks = [
  { q: "كم غرفة تبي", a: "غرفة وصالة، غرفتين، أو أكثر." },
  { q: "كم ميزانيتك", a: "سعر الشقة كامل، مب الإيجار الشهري. بالريال العماني." },
  { q: "متى تبي تستلم", a: "الحين، أو تقدر تنتظر شقة تحت البناء." },
];

const ApartmentsMuscatAr = () => (
  <div className="dark min-h-screen bg-luxury-dark text-foreground">
    <SeoHead title={title} description={description} canonical={canonical} />
    <Helmet>
      <html lang="ar" />
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>

    <header dir="rtl" className="border-b border-warmGray">
      <div className="container mx-auto px-4 max-w-3xl py-4">
        <a href="/" lang="en" dir="ltr" className="inline-flex min-h-11 items-center font-semibold tracking-[0.04em] text-gold">
          WALEED PROPERTY
        </a>
      </div>
    </header>

    <main dir="rtl" lang="ar" className="container mx-auto px-4 max-w-3xl pt-10 pb-16 md:pt-16">
      <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-5 leading-[1.4] tracking-normal">تدور شقة في مسقط؟</h1>
      <p className="text-2xl md:text-3xl font-bold text-gold leading-[1.5] mb-4">شقق للبيع فقط، ما عندي شقق للإيجار.</p>
      <p className="text-xl text-foreground leading-relaxed mb-8 max-w-[45ch]">
        أرسل لي كم غرفة تبي، وكم ميزانيتك، ومتى تبي تستلم. وأقول لك أي مناطق تناسبك.
      </p>
      <WhatsAppLink />
      <p className="text-muted-foreground mt-4">للعمانيين والخليجيين. يفتح لك واتساب والرسالة جاهزة، عبّيها وأرسلها.</p>

      <div className="flex items-center gap-4 mt-10 pt-8 border-t border-warmGray">
        <img src="/img/waleed-profile-224.webp" alt="وليد العبري" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-foreground leading-relaxed">وليد العبري</p>
          <p className="text-muted-foreground leading-relaxed">مستشار عقاري في مسقط</p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className={h2}>إيش ترسل لي</h2>
        <dl className="divide-y divide-warmGray border-y border-warmGray">
          {asks.map((x) => (
            <div key={x.q} className="py-4 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-semibold text-foreground leading-relaxed">{x.q}</dt>
              <dd className="text-muted-foreground leading-relaxed">{x.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className={h2}>إيش يصير بعدها</h2>
        <ol className="list-decimal pr-6 space-y-3 text-muted-foreground leading-relaxed">
          <li>أرد عليك بالمناطق اللي تناسب ميزانيتك.</li>
          <li>إذا عندي شقة قريبة من طلبك، أرسل لك سعرها وتفاصيلها.</li>
          <li>إذا الميزانية ما تكفي للي تدوره، أقول لك من البداية.</li>
          <li>تشوف الشقة أو موقع المشروع قبل ما تقرر.</li>
        </ol>
      </section>

      <section className="mt-14">
        <h2 className={h2}>قبل ما تدفع أي مبلغ</h2>
        <ul className="list-disc pr-6 space-y-3 text-muted-foreground leading-relaxed">
          <li>الشقة الجاهزة: اطلب تشوف سند الملكية، وتأكد إن اسم المالك نفس اسم البايع.</li>
          <li>الشقة تحت البناء: اسأل المطور عن ترخيص المشروع من وزارة الإسكان.</li>
          <li>لا تحول المبلغ لحساب شخصي.</li>
          <li>خذ السعر وموعد التسليم مكتوبين في العقد.</li>
        </ul>
      </section>

      <div className="mt-14">
        <WhatsAppLink />
      </div>

      <p className="text-muted-foreground mt-10 leading-relaxed">
        إذا ما كنت عماني أو خليجي، شوف{" "}
        <a href="/ar/property-for-sale-in-oman-for-foreigners" className={linkClass}>
          المشاريع اللي يحق للأجنبي يشتري فيها
        </a>
        .
      </p>
    </main>

    <footer dir="rtl" lang="ar" className="border-t border-warmGray">
      <div className="container mx-auto px-4 max-w-3xl py-6 text-sm text-muted-foreground flex flex-wrap items-center gap-x-6 gap-y-1">
        <span>مسقط، عُمان</span>
        <a href="tel:+96879136646" dir="ltr" className="inline-flex min-h-11 items-center hover:text-gold transition-colors">+968 7913 6646</a>
        <a href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-gold transition-colors">الخصوصية (بالإنجليزية)</a>
      </div>
    </footer>
  </div>
);

export default ApartmentsMuscatAr;
