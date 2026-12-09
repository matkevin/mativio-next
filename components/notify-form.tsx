"use client";
// "Notify me" / "Register interest" for a home that isn't available yet (ported from the live site's #interest-<id>).
// Saves one row (form "notify") to public.enquiries; on success the fields lock and a thank-you is announced.
import { Bell, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PhoneField, TextField } from "@/components/phone-field";
import { PRIVACY_URL, type Home } from "@/lib/data";
import { isEmail, phoneOf, sendEnquiry } from "@/lib/enquiry";

const heading = (h: Home) =>
  h.status === "let" ? "Currently occupied. Want to know first?" : h.status === "build" ? "Under construction. Register your interest"
  : h.status === "reno" ? "Under renovation. Register your interest" : "Available soon. Register your interest";

export function NotifyForm({ home }: { home: Home }) {
  const [name, setName] = useState(""), [cc, setCc] = useState("+91"), [phone, setPhone] = useState(""), [email, setEmail] = useState(""), [bot, setBot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);
  const note = useRef<HTMLParagraphElement>(null);

  // /homes/<id>#notify (from the card and page buttons): bring the form into view and focus the name field.
  useEffect(() => {
    const go = () => { if (location.hash === "#notify") { form.current?.scrollIntoView({ block: "center" }); document.getElementById("n-name")?.focus({ preventScroll: true }); } };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ph = phoneOf(cc, phone), errs = {
      name: name.trim() ? undefined : "Please enter your name.",
      phone: ph.ok ? undefined : cc === "+91" ? "Please enter a 10-digit Indian mobile number." : "Please check this mobile number.",
      email: email.trim() && !isEmail(email.trim()) ? "Please check this email address." : undefined,
    };
    setErrors(errs);
    if (errs.name || errs.phone || errs.email) { requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return; }
    setState("sending");
    const ok = bot ? true : await sendEnquiry({ form: "notify", home: `${home.title} (${home.bhk})`, name: name.trim(), phone: ph.value, email: email.trim(), page: location.pathname.slice(0, 300) });
    setState(ok ? "done" : "failed");
    if (ok) requestAnimationFrame(() => note.current?.focus()); // the fields lock, so keep keyboard focus on the thank-you
  };

  const done = state === "done", first = name.trim().split(" ")[0];
  return (
    <form ref={form} id="notify" noValidate onSubmit={submit} className="scroll-mt-28 rounded-3xl border bg-card p-5 sm:p-6">
      <h2 className="flex items-start gap-3 font-heading text-2xl leading-tight">
        <span aria-hidden className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"><Bell className="size-4" /></span>{heading(home)}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">We’ll message you the day {home.name} is ready to view.</p>
      <p hidden><label>Leave this empty <input value={bot} onChange={(e) => setBot(e.target.value)} tabIndex={-1} autoComplete="off" /></label></p>
      <div className="mt-4 grid gap-4">
        <TextField id="n-name" label="Your name" value={name} setValue={setName} error={errors.name} disabled={done} autoComplete="name" />
        <PhoneField id="n-phone" cc={cc} setCc={setCc} value={phone} setValue={setPhone} error={errors.phone} disabled={done} />
        <TextField id="n-email" label="Email" type="email" value={email} setValue={setEmail} error={errors.email} disabled={done} autoComplete="email" optional />
        <button type="submit" disabled={done || state === "sending"} aria-busy={state === "sending"} className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full font-medium disabled:opacity-70">
          {done ? <><Check className="size-4" />You’re on the list</> : state === "sending" ? "Sending…" : <><Bell className="size-4" />{home.status === "let" ? "Notify me" : "Register interest"}</>}
        </button>
      </div>
      <p ref={note} tabIndex={-1} role="status" className={done ? "mt-3 text-sm font-medium text-brand outline-none" : "mt-3 text-sm font-medium text-destructive"}>
        {done ? `Thank you, ${first}. We’ll let you know as soon as ${home.name} is ready.` : state === "failed" ? "We couldn’t save this just now. Please try again in a moment." : ""}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">By signing up, you agree we may message you about this home, as set out in our <a href={PRIVACY_URL} className="underline">Privacy Policy</a>. Reply STOP at any time.</p>
    </form>
  );
}
