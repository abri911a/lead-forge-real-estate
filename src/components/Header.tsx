import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const ASK_WHATSAPP = `https://wa.me/96879136646?text=${encodeURIComponent(
  "Hi Waleed, what property can I buy in Oman?",
)}`;

const CONTACT_WHATSAPP = `https://wa.me/96879136646?text=${encodeURIComponent("Hi Waleed, I have a question about property in Oman.")}`;

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#properties", label: "Properties" },
  { href: "/#projects", label: "Guides" },
  { href: "/#about", label: "About" },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-luxury-dark/95 backdrop-blur-sm border-b border-warmGray">
      <div className="container mx-auto px-4">
        {/* One row, one action (unslop fix 15, 29 Nov 2026). Phone and Instagram live in the footer and the phone menu. */}
        {/* Main navigation */}
        <nav className="flex items-center justify-between gap-2 sm:gap-3 py-3 md:py-4">
          <a href="/" className="font-display text-sm min-[360px]:text-base sm:text-2xl font-semibold tracking-[0.04em] text-gold whitespace-nowrap">
            WALEED PROPERTY
          </a>
          
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className="text-foreground hover:text-gold transition-colors">{l.label}</a></li>
            ))}
          </ul>

          <div className="flex items-center gap-0.5 sm:gap-1">
          {/* WhatsApp is the contact channel (counted as whatsapp_tap). Outline, not filled: the filled gold button on each screen belongs to the page. */}
          <Button
            asChild
            variant="outline"
            className="border-gold text-gold bg-transparent hover:bg-gold hover:text-luxury-dark h-9 px-2.5 min-[360px]:px-3 sm:h-10 sm:px-4"
          >
            <a href={ASK_WHATSAPP} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </Button>

          {/* Below lg the link row is hidden (at 768 it pushed Get Started off-screen), so this is the way to reach the links */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-11 w-9 text-gold" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            {/* "dark": the sheet renders in a portal outside the page's .dark wrapper */}
            <SheetContent side="right" className="dark w-72 bg-luxury-dark border-warmGray text-foreground">
              {/* Visually hidden: the big "Menu" heading drew dead taps (Clarity, 15 Oct). Still announced to screen readers. */}
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <ul className="mt-6 flex flex-col">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <SheetClose asChild>
                      <a href={l.href} className="block py-3 text-lg text-foreground hover:text-gold transition-colors">{l.label}</a>
                    </SheetClose>
                  </li>
                ))}
                <li>
                  <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="block py-3 text-lg text-foreground hover:text-gold transition-colors">
                    Contact on WhatsApp
                  </a>
                </li>
                <li>
                  <a href="tel:+96879136646" className="flex items-center gap-2 py-3 text-muted-foreground hover:text-gold transition-colors">
                    <Phone className="h-4 w-4" /> +968 79136646
                  </a>
                </li>
              </ul>
            </SheetContent>
          </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
