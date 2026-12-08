import { useRef, useState } from "react";
import { trackSiteEvent } from "@/lib/adsTracking";

// "Prefer a call? Leave your number": a second way to reach Waleed, under the WhatsApp button.
// Three fields go to a GoHighLevel inbound webhook; the workflow there creates the contact and adds the tag "site-form".
// A form lead is counted only after the person replies to Waleed, and it is reported apart from WhatsApp leads.
// Empty endpoint = the form is not shown at all.
const ENDPOINT = import.meta.env.VITE_CALLBACK_ENDPOINT ?? "";
const WHATSAPP_DISPLAY = "+968 7913 6646";

const CODES = [
  ["+968", "Oman +968"],
  ["+91", "India +91"],
  ["+92", "Pakistan +92"],
  ["+971", "UAE +971"],
  ["+966", "Saudi Arabia +966"],
  ["+965", "Kuwait +965"],
  ["+974", "Qatar +974"],
  ["+973", "Bahrain +973"],
  ["+44", "UK +44"],
  ["+1", "USA / Canada +1"],
  ["", "Other country"],
] as const;

// Same OMR 60,000 line as the lead rule (nationality + budget of OMR 60,000 or more).
const BUDGETS = [
  "Under OMR 60,000",
  "OMR 60,000 to 100,000",
  "OMR 100,000 to 200,000",
  "Over OMR 200,000",
  "Not sure yet",
];

const field =
  "w-full min-h-11 rounded-md border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp";

type Status = "idle" | "sending" | "sent" | "failed";

const CallbackForm = () => {
  // Plain ids on purpose. React's generated ids look like ":r0:" and a script that looks a field up by id
  // without escaping the colons (a tag, a recorder, a browser add-on) throws an error when the form appears.
  // Only one of these forms is on a page, so fixed ids are safe.
  const id = "callback-form";
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState<string>("+968");
  const [number, setNumber] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const trap = useRef<HTMLInputElement>(null);

  if (!ENDPOINT) return null;

  // Full number in international form, digits only after the plus sign.
  const fullPhone = () => {
    const digits = number.replace(/\D/g, "");
    if (code) return code + digits.replace(/^0+/, "");
    return "+" + digits.replace(/^0+/, "");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = fullPhone();
    const length = phone.replace(/\D/g, "").length;
    if (length < 8 || length > 15) {
      return setError(code ? "Please check the phone number." : "Please write the full number with the country code, like +20 100 123 4567.");
    }
    if (!budget) return setError("Please choose a budget.");
    setError("");
    setStatus("sending");
    // Bots fill every field, people never see this one. Show success and send nothing.
    if (trap.current?.value) return setStatus("sent");
    const { traffic, source } = trackSiteEvent("callback_form_submit");
    // The name is optional: a visitor who will not give one can still leave a number.
    // An empty name is sent as empty. GoHighLevel still creates the contact (it shows the phone as the name),
    // and it keeps the real name of a contact it already has. A stand-in name would overwrite that name.
    const data = { name: name.trim(), phone, budget, page: window.location.pathname, traffic, source, form: "site-form" };
    try {
      // GoHighLevel reads JSON only. If the browser may read the reply, "sent" means GoHighLevel accepted it.
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      // The browser refused the JSON post before sending it (cross-site rule) or the network failed.
      // Second try: the same fields in the address, which needs no permission. Its reply cannot be read.
      try {
        await fetch(ENDPOINT + (ENDPOINT.includes("?") ? "&" : "?") + new URLSearchParams(data), { mode: "no-cors" });
        setStatus("sent");
      } catch {
        setStatus("failed");
      }
    }
  };

  if (status === "sent") {
    return (
      <p role="status" className="mt-4 text-foreground leading-relaxed">
        Got it{name.trim() ? ", " + name.trim() : ""}. I will call or message you on {fullPhone()}.
      </p>
    );
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (!open) trackSiteEvent("callback_form_open");
          setOpen(!open);
        }}
        className="min-h-11 text-left text-base text-foreground underline underline-offset-4 decoration-whatsapp hover:text-whatsapp focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp rounded"
      >
        Prefer a call? Leave your number
      </button>
      {open && (
        <form id={id} onSubmit={submit} noValidate className="mt-3 grid gap-4 max-w-md">
          <div>
            <label htmlFor={id + "-name"} className="block text-sm font-medium text-foreground mb-1">
              Your name (optional)
            </label>
            <input id={id + "-name"} className={field} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} />
          </div>
          <div>
            <label htmlFor={id + "-number"} className="block text-sm font-medium text-foreground mb-1">
              Phone number
            </label>
            <div className="flex flex-col gap-2 min-[380px]:flex-row">
              <select
                aria-label="Country code"
                className={field + " min-[380px]:w-auto min-[380px]:max-w-[45%]"}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              >
                {CODES.map(([value, label]) => (
                  <option key={label} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                id={id + "-number"}
                className={field}
                type="tel"
                inputMode="tel"
                autoComplete={code ? "tel-national" : "tel"}
                placeholder={code ? "" : "+20 100 123 4567"}
                value={number}
                onChange={(e) => { setNumber(e.target.value); setError(""); }}
              />
            </div>
          </div>
          <div>
            <label htmlFor={id + "-budget"} className="block text-sm font-medium text-foreground mb-1">
              Budget
            </label>
            <select id={id + "-budget"} className={field} value={budget} onChange={(e) => { setBudget(e.target.value); setError(""); }}>
              <option value="">Choose one</option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <p className="mt-2 text-sm text-muted-foreground">OMR 60,000 is about $156,000.</p>
          </div>
          {/* Not for people: hidden from sight, from the keyboard and from screen readers. */}
          <input ref={trap} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {error && (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          )}
          {status === "failed" && (
            <p role="alert" className="text-sm text-red-300">
              This did not send. Please call or message me on {WHATSAPP_DISPLAY}.
            </p>
          )}
          <div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-11 items-center border border-whatsapp text-foreground font-semibold px-5 py-3 rounded-lg transition-colors hover:bg-whatsapp/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp disabled:opacity-60"
            >
              {status === "sending" ? "Sending" : "Send my number"}
            </button>
            <p className="mt-3 text-sm text-muted-foreground">
              I call or message you on this number. I use it for nothing else.{" "}
              <a href="/privacy" className="underline underline-offset-2 hover:text-foreground">
                Privacy
              </a>
            </p>
          </div>
        </form>
      )}
    </div>
  );
};

export default CallbackForm;
