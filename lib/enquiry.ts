// Enquiry helpers, ported from the live site (phoneOf, toSupa, the viewing day list).
import { SUPABASE, VIEWING } from "./data";

export const COUNTRY_CODES = [
  ["+91", "IN"], ["+974", "QA"], ["+971", "AE"], ["+966", "SA"], ["+965", "KW"], ["+968", "OM"],
  ["+973", "BH"], ["+44", "UK"], ["+1", "US/CA"], ["+61", "AU"], ["+65", "SG"], ["+49", "DE"],
] as const;

/** Country code + number → "+91 9876543210". India: 10 digits starting 6–9; elsewhere 6–14 digits.
 *  A number typed with its own +code (or 00code) wins over the dropdown. */
export function phoneOf(ccIn: string, raw: string) {
  raw = raw.trim();
  let cc = ccIn, d = raw.replace(/\D/g, "");
  if (raw.startsWith("+") || raw.startsWith("00")) {
    d = d.replace(/^00/, "");
    const m = ["974", "971", "966", "965", "968", "973", "91", "44", "61", "65", "49", "1"].find((c) => d.startsWith(c));
    if (m) { cc = "+" + m; d = d.slice(m.length); }
  }
  d = d.replace(/^0+/, "");
  if (cc === "+91" && d.length === 12 && d.startsWith("91")) d = d.slice(2);
  const ok = cc === "+91" ? /^[6-9]\d{9}$/.test(d) : /^\d{6,14}$/.test(d);
  return { ok, value: `${cc} ${d}` };
}

export const isEmail = (s: string) => /^\S+@\S+\.\S+$/.test(s);

/** Columns the publishable key may insert into public.enquiries (see mativio-website supabase/migrations). */
export type EnquiryRow = {
  form: "enquiry" | "notify" | "requirement" | "contact";
  home?: string; ref?: string; kind?: string; viewing_type?: string; viewing_date?: string; slot?: string;
  name: string; phone?: string; email?: string; message?: string; locality?: string; size?: string; budget?: string; move_in?: string; page?: string;
};

/** Insert one row (insert-only for the publishable key; the table can't be read back). Returns true on success. */
export async function sendEnquiry(row: EnquiryRow): Promise<boolean> {
  const clean = Object.fromEntries(Object.entries(row).filter(([, v]) => v != null && v !== ""));
  try {
    const r = await fetch(`${SUPABASE.url}/rest/v1/enquiries`, {
      method: "POST",
      headers: { apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(clean),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export const newRef = () => "MNK-" + String(Math.floor(1000 + Math.random() * 9000));

/* ---- viewing days and times (VIEWING in lib/data.ts: days shown, closed weekdays, times, taken "YYYY-MM-DD HH:MM") ---- */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const t12 = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
export type ViewingDay = { date: string; dt: Date; closed: boolean; slots: { time: string; available: boolean }[] };
/** The next VIEWING.days days, starting tomorrow. */
export function viewingDays(from = new Date()): ViewingDay[] {
  const out: ViewingDay[] = [], d = new Date(from);
  d.setHours(0, 0, 0, 0);
  for (let i = 1; out.length < VIEWING.days && i < 60; i++) {
    const x = new Date(d); x.setDate(d.getDate() + i);
    out.push({ date: iso(x), dt: x, closed: (VIEWING.closed as number[]).includes(x.getDay()),
      slots: VIEWING.times.map((t) => ({ time: t, available: !(VIEWING.taken as string[]).includes(`${iso(x)} ${t}`) })) });
  }
  return out;
}
export const freeCount = (day: ViewingDay) => (day.closed ? 0 : day.slots.filter((s) => s.available).length);
export const longDate = (dt: Date) => dt.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
export const shortDate = (date: string) => new Date(date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
