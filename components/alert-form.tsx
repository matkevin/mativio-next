"use client";
// "Not finding the right home?" — sign up for matching homes (ported from the live site's #rForm; form "requirement").
// Locality can be preselected with /properties?alert=<locality name>#alerts (the "Get alerts" link on locality pages).
import { Bell, Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PhoneField, TextField, fieldCls } from "@/components/phone-field";
import { HOMES, PRIVACY_URL } from "@/lib/data";
import { phoneOf, sendEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const LOCS = ["Any", ...new Set(HOMES.map((h) => h.name)), "Elsewhere in Bengaluru"];
const SIZES = ["Any", "Room", "1 BHK", "2 BHK", "3 BHK", "4 BHK or more"];
const BUDGETS = ["Any", "Up to ₹20,000", "₹20,000 – ₹30,000", "₹30,000 – ₹45,000", "₹45,000 +"];
const months = () => ["Flexible", ...[0, 1, 2, 3].map((i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i); return d.toLocaleDateString("en-IN", { month: "long", year: "numeric" }); })];

function Pick({ id, label, value, set, options, disabled }: { id: string; label: string; value: string; set: (v: string) => void; options: string[]; disabled?: boolean }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <select id={id} value={value} onChange={(e) => set(e.target.value)} disabled={disabled} className={cn(fieldCls, "h-12")}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  );
}

/** Reads ?alert= (needs Suspense); the page uses <AlertForm /> without it as the static fallback. */
export function AlertFormFromUrl() {
  const p = useSearchParams().get("alert");
  return <AlertForm locality={p && LOCS.includes(p) ? p : undefined} />;
}

export function AlertForm({ locality }: { locality?: string }) {
  const [loc, setLoc] = useState(locality ?? "Any"), [size, setSize] = useState("Any"), [budget, setBudget] = useState("Any"), [move, setMove] = useState("Flexible");
  const [name, setName] = useState(""), [cc, setCc] = useState("+91"), [phone, setPhone] = useState(""), [bot, setBot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [sentName, setSentName] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const moveOptions = months();

  useEffect(() => {
    if (locality && location.hash === "#alerts") { form.current?.scrollIntoView({ block: "start" }); document.getElementById("r-name")?.focus({ preventScroll: true }); }
  }, [locality]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ph = phoneOf(cc, phone), errs = {
      name: name.trim() ? undefined : "Please enter your name.",
      phone: ph.ok ? undefined : cc === "+91" ? "Please enter a 10-digit Indian mobile number." : "Please check this mobile number.",
    };
    setErrors(errs);
    if (errs.name || errs.phone) { requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()); return; }
    setState("sending");
    const ok = bot ? true : await sendEnquiry({ form: "requirement", locality: loc, size, budget, move_in: move, name: name.trim(), phone: ph.value, page: (location.pathname + location.search).slice(0, 300) });
    setState(ok ? "done" : "failed");
    if (ok) { setSentName(name.trim().split(" ")[0]); setName(""); setPhone(""); }
  };

  return (
    <form ref={form} id="alerts" noValidate onSubmit={submit} className="mt-12 scroll-mt-28 rounded-3xl border bg-card p-5 shadow-[0_14px_34px_rgba(93,70,35,.08)] sm:p-7">
      <h2 className="flex items-start gap-3 text-3xl">
        <span aria-hidden className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"><Bell className="size-5" /></span>Not finding the right home?
      </h2>
      <p className="mt-2 max-w-[62ch] text-muted-foreground">Tell us what you’re looking for. We’ll message you as soon as a home that fits becomes available.</p>
      <p hidden><label>Leave this empty <input value={bot} onChange={(e) => setBot(e.target.value)} tabIndex={-1} autoComplete="off" /></label></p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Pick id="r-loc" label="Locality" value={loc} set={setLoc} options={LOCS} />
        <Pick id="r-size" label="Home size" value={size} set={setSize} options={SIZES} />
        <Pick id="r-budget" label="Budget per month" value={budget} set={setBudget} options={BUDGETS} />
        <Pick id="r-move" label="Move in" value={move} set={setMove} options={moveOptions} />
        <div className="lg:col-span-2"><TextField id="r-name" label="Your name" value={name} setValue={setName} error={errors.name} autoComplete="name" /></div>
        <div className="lg:col-span-2"><PhoneField id="r-phone" cc={cc} setCc={setCc} value={phone} setValue={setPhone} error={errors.phone} /></div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={state === "sending"} aria-busy={state === "sending"} className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 font-medium disabled:opacity-70">
          {state === "sending" ? "Sending…" : <><Bell className="size-4" />Notify me of matching homes</>}
        </button>
        <p role="status" className={cn("text-sm font-medium", state === "done" ? "text-brand" : "text-destructive")}>
          {state === "done" ? <><Check className="mr-1 inline size-4 align-[-3px]" />Thank you, {sentName}. We’ll message you when a matching home opens up.</> : state === "failed" ? "We couldn’t save this just now. Please try again in a moment." : ""}
        </p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">By signing up, you agree we may message you about matching homes, as set out in our <a href={PRIVACY_URL} className="underline">Privacy Policy</a>. Reply STOP at any time.</p>
    </form>
  );
}
