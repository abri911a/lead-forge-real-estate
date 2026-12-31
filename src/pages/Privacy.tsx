import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SeoHead from "@/components/SeoHead";

// Privacy page, 8 Dec 2026. Every line here describes something the site really does:
// the call-back form (CallbackForm.tsx → HighLevel), the WhatsApp tag (lib/adsTracking.ts), the viewing form on
// listing cards (TourBooking.tsx → Supabase), and the tags in index.html (Google tag, Microsoft Clarity, X pixel).
// If one of those changes, change this page in the same commit. No legal claims, no promises the code does not keep.

const title = "Privacy: What This Site Collects | Waleed Property";
const description =
  "What the forms on waleedproperty.com collect, the four tracking tools that run on the site, and how to ask me to delete your details.";
const canonical = "https://waleedproperty.com/privacy";

const linkClass = "text-gold underline underline-offset-2 hover:text-gold-light";
const h2 = "text-2xl md:text-3xl font-bold text-foreground mb-4";
const para = "text-muted-foreground leading-relaxed mb-4";

const Privacy = () => (
  <div className="dark min-h-screen bg-luxury-dark text-foreground">
    <SeoHead title={title} description={description} canonical={canonical} />
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content="Privacy: what this site collects" />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
    </Helmet>

    <Header />

    <main className="pt-8 pb-16 md:py-20 bg-luxury-dark">
      <div className="container mx-auto px-4 max-w-4xl [&_p]:max-w-[65ch] [&_li]:max-w-[65ch] [&_strong]:text-foreground">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Privacy: what this site collects</h1>
          <p className="text-sm text-muted-foreground">Updated 31 December 2026 · Waleed Al Abri, Muscat, Oman</p>
        </div>

        <div className="bg-card border border-gold/30 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Short version</h2>
          <p className="text-foreground leading-relaxed">
            This site collects two things. What you send me, and how the pages are used. I use the first to answer
            you. I use the second to fix the site and to see if my ads work. I do not sell either.
          </p>
        </div>

        <div className="mb-12">
          <h2 className={h2}>What you send me</h2>
          <p className={para}>
            <strong>The call-back form.</strong> It asks for a phone number and a budget. Your name is optional. The
            form also sends the page you were on. If an ad or a tagged link brought you, it sends that tag too. All of
            it goes to the contact system I use, called HighLevel. I call or message you on that number. I use it for
            nothing else.
          </p>
          <p className={para}>
            <strong>WhatsApp.</strong> The green buttons open WhatsApp with a message already written. You can change
            it before you send. If an ad brought you, the message ends with a short tag like "(ref: G1)". That is how
            I know where a chat came from. WhatsApp belongs to Meta, and the chat follows Meta's rules.
          </p>
          <p className={para}>
            <strong>A viewing request.</strong> Some listing cards on the home page have a form to book a viewing. It
            asks for your name, email, phone, a date and a time. The request is saved in the site's database, which
            runs on a service called Supabase.
          </p>
          <p className={para}>
            I keep your details in my contact list until you ask me to remove them.
          </p>
        </div>

        <div className="mb-12">
          <h2 className={h2}>How the pages are used</h2>
          <p className={para}>Four tools run on every page.</p>
          <ul className="space-y-3 text-muted-foreground leading-relaxed mb-4 list-disc pl-5">
            <li>
              Google Analytics counts visits: which pages, from which country, on what kind of device.
            </li>
            <li>
              The Google Ads tag tells me if a person who clicked my ad later tapped a WhatsApp
              button. Google can also use it to show my ads to people who visited before.
            </li>
            <li>
              Microsoft Clarity records how a visit goes: clicks, taps and scrolling. I watch some
              recordings to find what is broken or confusing.
            </li>
            <li>
              The X tag tells X which pages were opened and if a WhatsApp button was tapped. I use it to see if my
              ads on X work. It runs for every visitor, also if you did not come from X.
            </li>
          </ul>
          <p className={para}>
            These tools set cookies in your browser. Google, Microsoft and X handle that data under their own rules.
          </p>
          <p className={para}>
            The site also keeps one small note in your browser: the ad or link that brought you. It stays for 30 days.
            It is what adds the tag to the WhatsApp message.
          </p>
          <p className={para}>
            The site is hosted on GitHub Pages. Like any web host, GitHub sees the IP address of each visit.
          </p>
        </div>

        <div className="mb-12">
          <h2 className={h2}>Who else sees your details</h2>
          <p className={para}>
            I do not sell or rent your details, and I do not add you to a mailing list. When you ask me to arrange a
            viewing or a booking, I give the developer's sales team what they need for it.
          </p>
        </div>

        <div>
          <h2 className={h2}>How to turn it off, or ask me to delete</h2>
          <p className={para}>You can block cookies in your browser. The site still works.</p>
          <p className={para}>
            To see what I hold about you, or to have it deleted, message me on WhatsApp at{" "}
            <a href="https://wa.me/96879136646?text=Hi%20Waleed%2C%20a%20question%20about%20my%20details%20on%20your%20site%3A%20" target="_blank" rel="noopener noreferrer" className={linkClass}>
              +968 7913 6646
            </a>
            . I will do it and tell you when it is done.
          </p>
        </div>
      </div>
    </main>

    <Footer />
    <WhatsAppButton />
  </div>
);

export default Privacy;
