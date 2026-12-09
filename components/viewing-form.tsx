"use client";
// "Request a viewing" / "Ask a question" form, ported from the live site's #enquire journey:
// form → "Check your details" review → send to Supabase (public.enquiries, insert-only) → confirmation with a reference.
// Errors are linked to their fields (aria-invalid + aria-describedby) and focus moves to the first one.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarDays, Check, Home as HomeIcon, Lock, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TimeSlotPicker, type Slot } from "@/components/time-slot-picker";
import { CONTACT, HOMES, type Home } from "@/lib/data";
import { COUNTRY_CODES, isEmail, newRef, phoneOf, sendEnquiry, shortDate, t12 } from "@/lib/enquiry";
import { rentText } from "@/lib/format";
import { cn } from "@/lib/utils";

const OPEN = HOMES.filter((h) => h.status === "now" || h.status === "soon");
const PRIVACY = "https://mativio-website.netlify.app/#privacy";
const field = "w-full rounded-xl border border-input bg-card px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive";
type Kind = "Request a viewing" | "Ask a question";
type Mode = "In person" | "Video call";
type Errors = Partial<Record<"home" | "slot" | "name" | "phone" | "email" | "message", string>>;
type Sent = { ok: boolean; ref: string; visit: boolean; mode: Mode; when: string; home: Home; name: string; body: string };

const subOf = (h: Home) => `${h.title} · ${h.bhk} · ${rentText(h)}`;

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p id={id} className="mt-1.5 text-sm font-medium text-destructive">{msg}</p> : null;
}

function Seg<T extends string>({ name, legend, options, value, onChange }: { name: string; legend: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-[26px] border bg-muted/60 p-1">
        {options.map(([v, label]) => (
          <label key={v} className={cn("flex min-h-11 min-w-0 cursor-pointer items-center justify-center rounded-full px-3 py-1 text-center leading-tight text-sm font-medium transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
            value === v ? "bg-secondary text-secondary-foreground shadow-sm" : "text-foreground hover:bg-card")}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} className="sr-only" />{label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ViewingForm() {
  const params = useSearchParams();
  const pre = OPEN.find((h) => h.id === params.get("home")) ?? null;
  const [home, setHome] = useState<Home | null>(pre);
  const [kind, setKind] = useState<Kind>(params.get("ask") ? "Ask a question" : "Request a viewing");
  const [mode, setMode] = useState<Mode>("In person");
  const [slot, setSlot] = useState<Slot>({ date: "", time: "" });
  const [name, setName] = useState("");
  const [cc, setCc] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [bot, setBot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [step, setStep] = useState<"form" | "review" | "done">("form");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firstRender = useRef(true);

  const visit = kind === "Request a viewing";
  const ph = phoneOf(cc, phone);
  const when = slot.date ? `${shortDate(slot.date)}, ${t12(slot.time)}` : "";

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    h1.current?.focus();
    h1.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!home) e.home = "Please choose a home.";
    if (visit && (!slot.date || !slot.time)) e.slot = "Please choose a day and a time.";
    if (!name.trim()) e.name = "Please enter your name.";
    if (!ph.ok) e.phone = cc === "+91" ? "Please enter a 10-digit Indian mobile number." : "Please check this phone number.";
    if (email.trim() && !isEmail(email.trim())) e.email = "Please check this email address.";
    if (!visit && message.trim().length < 10) e.message = "Please enter a few more details (e.g. move-in date, duration).";
    return e;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] [tabindex="0"]')?.focus());
      return;
    }
    setStep("review");
  };

  const confirm = async () => {
    if (!home) return;
    setSending(true);
    const ref = newRef(), homeText = `${home.name} (${home.bhk}, ${home.area})`;
    const ok = bot ? true : await sendEnquiry({
      form: "enquiry", home: homeText, ref, kind, viewing_type: visit ? mode : "", viewing_date: visit ? slot.date : "", slot: visit ? t12(slot.time) : "",
      name: name.trim(), phone: ph.value, email: email.trim(), message: message.trim(), page: (location.pathname + location.search).slice(0, 300),
    });
    setSending(false);
    const body = `${visit ? "Viewing request" : "Enquiry"} ${ref}\nHome: ${homeText}${visit ? `\nViewing: ${mode}\nPreferred: ${when}` : ""}\nName: ${name.trim()}\nPhone: ${ph.value}${email.trim() ? "\nEmail: " + email.trim() : ""}${message.trim() ? "\nMessage: " + message.trim() : ""}`;
    setSent({ ok, ref, visit, mode, when, home, name: name.trim(), body });
    setStep("done");
  };

  const restart = () => {
    setSlot({ date: "", time: "" }); setName(""); setPhone(""); setEmail(""); setMessage(""); setErrors({}); setSent(null); setStep("form");
  };

  /* ---------- confirmation ---------- */
  if (step === "done" && sent) {
    const first = sent.name.split(" ")[0];
    const wa = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(sent.body)}` : "";
    const mail = CONTACT.email ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Manek ${sent.ref} · ${sent.home.name}`)}&body=${encodeURIComponent(sent.body)}` : "";
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand/10 text-brand">{sent.ok ? <Check className="size-8" /> : <Mail className="size-7" />}</span>
        <h1 ref={h1} tabIndex={-1} className="mt-5 text-[clamp(36px,4vw,52px)] outline-none">{sent.ok ? (sent.visit ? "Viewing requested!" : "Enquiry received!") : `Almost there, ${first}`}</h1>
        <p className="mt-3 text-muted-foreground" role="status">
          {sent.ok
            ? `Thank you, ${first}. ${sent.visit ? (sent.mode === "Video call" ? "We’ll call you to confirm the time and send a video-call link" : "We’ll call you to confirm the viewing time") : "Our family will get back to you"} within 1 business day.`
            : `${typeof navigator !== "undefined" && !navigator.onLine ? "You seem to be offline, so we couldn’t send your request." : "We couldn’t send your request from this page."} ${wa || mail ? "Tap below to send it directly." : "Please try again in a moment."}`}
        </p>
        <div className="mx-auto mt-6 grid max-w-sm gap-3 rounded-3xl border bg-card p-5 text-left text-sm">
          <div className="flex items-start gap-3"><HomeIcon className="mt-0.5 size-5 shrink-0 text-brand" /><span><b>{sent.home.name}</b><br /><span className="text-muted-foreground">{sent.home.bhk}</span></span></div>
          {sent.visit && <div className="flex items-start gap-3"><CalendarDays className="mt-0.5 size-5 shrink-0 text-brand" /><span>{sent.mode} · {sent.when}</span></div>}
          {sent.ok && <div className="flex items-start gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand" /><span>Reference <b>{sent.ref}</b></span></div>}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {!sent.ok && wa && <a className="btn-gold inline-flex h-12 items-center rounded-full px-7 font-medium" href={wa} target="_blank" rel="noopener">Send on WhatsApp</a>}
          {!sent.ok && mail && <a className="inline-flex h-12 items-center rounded-full border border-brand px-7 font-medium" href={mail}>Send by email</a>}
          {!sent.ok && <button type="button" onClick={() => setStep("review")} className={cn("inline-flex h-12 items-center rounded-full px-7 font-medium", wa || mail ? "border border-brand" : "btn-gold")}>Try again</button>}
          {sent.ok && <Link href="/properties" className="btn-gold inline-flex h-12 items-center gap-2 rounded-full px-7 font-medium">See more homes <ArrowRight className="size-4" /></Link>}
          {sent.ok && <button type="button" onClick={restart} className="inline-flex h-12 items-center rounded-full border border-brand px-7 font-medium">Make another request</button>}
        </div>
      </div>
    );
  }

  /* ---------- review ---------- */
  if (step === "review" && home) {
    const rows: [string, string][] = [["Home", `${home.name} · ${home.bhk}`], ["Request", kind], ...(visit ? ([["Viewing", mode], ["Preferred", when]] as [string, string][]) : []),
      ["Name", name.trim()], ["Mobile", ph.value], ...(email.trim() ? ([["Email", email.trim()]] as [string, string][]) : []), ...(message.trim() ? ([["Message", message.trim()]] as [string, string][]) : [])];
    return (
      <div className="mx-auto max-w-xl py-8">
        <h1 ref={h1} tabIndex={-1} className="text-[clamp(36px,4vw,52px)] outline-none">Check your details</h1>
        <p className="mt-2 text-muted-foreground">{subOf(home)}</p>
        <div className="mt-6 rounded-3xl border bg-card p-6 shadow-[0_14px_34px_rgba(93,70,35,.08)]">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
            {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium break-words">{v}</dd></div>)}
          </dl>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={confirm} disabled={sending} aria-busy={sending} className="btn-gold inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full font-medium disabled:opacity-70">
              {sending ? "Sending…" : <>{visit ? "Confirm viewing request" : "Send enquiry"} <ArrowRight className="size-4" /></>}
            </button>
            <button type="button" onClick={() => setStep("form")} disabled={sending} className="inline-flex h-12 items-center justify-center rounded-full border border-brand px-8 font-medium">Edit</button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">By sending, you agree we may use these details to reply to you, as set out in our <a href={PRIVACY} className="underline">Privacy Policy</a>.</p>
        </div>
      </div>
    );
  }

  /* ---------- form ---------- */
  const inv = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-err` } : {});
  return (
    <div className="mx-auto max-w-xl py-8">
      <Link href={home ? `/homes/${home.id}` : "/properties"} className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground">← {home && pre ? "Back to property" : "Back to properties"}</Link>
      <h1 ref={h1} tabIndex={-1} className="mt-2 text-[clamp(36px,4vw,52px)] outline-none">{visit ? "Request a viewing" : "Ask about this home"}</h1>
      <p className="mt-2 text-muted-foreground">{home ? subOf(home) : "Choose a home and a time that suits you."}</p>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 rounded-3xl border bg-card p-5 shadow-[0_14px_34px_rgba(93,70,35,.08)] sm:p-7">
        <p hidden><label>Leave this empty <input name="bot-field" value={bot} onChange={(e) => setBot(e.target.value)} tabIndex={-1} autoComplete="off" /></label></p>

        {!pre && (
          <div>
            <label htmlFor="home" className="mb-2 block text-sm font-semibold">Which home? *</label>
            <select id="home" value={home?.id ?? ""} onChange={(e) => { setHome(OPEN.find((h) => h.id === e.target.value) ?? null); setErrors((x) => ({ ...x, home: undefined })); }} className={cn(field, "h-12")} {...inv("home")}>
              <option value="">Choose a home</option>
              {OPEN.map((h) => <option key={h.id} value={h.id}>{subOf(h)}</option>)}
            </select>
            <Err id="home-err" msg={errors.home} />
          </div>
        )}

        <Seg name="kind" legend="I’d like to" value={kind} onChange={(v) => { setKind(v); setErrors({}); }} options={[["Request a viewing", "Request a viewing"], ["Ask a question", "Ask a question"]]} />

        {visit && (
          <>
            <Seg name="mode" legend="Viewing type" value={mode} onChange={setMode} options={[["In person", "In person"], ["Video call", "Video call (remote)"]]} />
            <div data-invalid={!!errors.slot}>
              <p id="slot-label" className="text-sm font-semibold">Preferred day and time *</p>
              <p id="slot-hint" className="mt-0.5 mb-3 text-sm text-muted-foreground">Choose a preferred time. We’ll contact you to confirm.</p>
              <TimeSlotPicker value={slot} onChange={(v) => { setSlot(v); setErrors((x) => ({ ...x, slot: undefined })); }} invalid={!!errors.slot}
                labelledBy="slot-label" describedBy={errors.slot ? "slot-hint slot-err" : "slot-hint"} />
              <Err id="slot-err" msg={errors.slot} />
            </div>
          </>
        )}

        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">Your name *</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Enter your full name" className={cn(field, "h-12")} {...inv("name")} />
          <Err id="name-err" msg={errors.name} />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold">Phone number *</label>
          <div className="flex gap-2">
            <select aria-label="Country code" value={cc} onChange={(e) => setCc(e.target.value)} className={cn(field, "h-12 w-[7.5rem] shrink-0 px-2.5")}>
              {COUNTRY_CODES.map(([c, n]) => <option key={c} value={c}>{c} {n}</option>)}
            </select>
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" className={cn(field, "h-12 min-w-0")} {...inv("phone")} />
          </div>
          <Err id="phone-err" msg={errors.phone} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address <span className="font-normal text-muted-foreground">(optional)</span></label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className={cn(field, "h-12")} {...inv("email")} />
          <Err id="email-err" msg={errors.email} />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-semibold">{visit ? <>Message <span className="font-normal text-muted-foreground">(optional)</span></> : "Message *"}</label>
          <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your requirement (e.g. move-in date, number of occupants)" className={cn(field, "py-3")} {...inv("message")} />
          <Err id="message-err" msg={errors.message} />
        </div>

        <div>
          <button type="submit" className="btn-gold inline-flex h-12 w-full items-center justify-center gap-2 rounded-full font-medium">{visit ? "Request viewing" : "Send enquiry"} <ArrowRight className="size-4" /></button>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Lock className="size-4" />We’ll get back to you within 1 business day.</p>
        </div>
      </form>
    </div>
  );
}
