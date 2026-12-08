import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// A link to a spot inside a page (/oman-off-plan-payment-plans#opal-residence) is first scrolled by the browser,
// on the ready-made HTML. Then the page's code draws the page again, and on a phone the spot can end up under the
// header or off the screen. This puts the spot back in place after the draw, and again as fonts and images settle.
// It stops the moment the visitor scrolls, taps or types, so it never pulls the page away from them.
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const go = () => {
      if (stopped) return;
      let target: HTMLElement | null = null;
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return;
      }
      // "instant": a smooth scroll that restarts three times looks broken. The card's own scroll margin clears the header.
      target?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const events = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    go();
    const timers = [300, 1000, 2500].map((ms) => window.setTimeout(go, ms));
    document.fonts?.ready.then(go).catch(() => undefined);
    return () => {
      stopped = true;
      timers.forEach((t) => window.clearTimeout(t));
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToHash;
