"use client";
// Country code + mobile number, shared by the notify and alert forms (India: 10 digits starting 6–9; see lib/enquiry.ts).
import { COUNTRY_CODES } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

export const fieldCls = "w-full rounded-xl border border-input bg-card px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive disabled:opacity-60";

export function PhoneField({ id, cc, setCc, value, setValue, error, disabled }: {
  id: string; cc: string; setCc: (v: string) => void; value: string; setValue: (v: string) => void; error?: string; disabled?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">Mobile number *</label>
      <div className="flex gap-2">
        <select aria-label="Country code" value={cc} onChange={(e) => setCc(e.target.value)} disabled={disabled} className={cn(fieldCls, "h-12 w-[7.5rem] shrink-0 px-2.5")}>
          {COUNTRY_CODES.map(([c, n]) => <option key={c} value={c}>{c} {n}</option>)}
        </select>
        <input id={id} type="tel" inputMode="tel" autoComplete="tel-national" value={value} onChange={(e) => setValue(e.target.value)} disabled={disabled}
          placeholder="Mobile number" className={cn(fieldCls, "h-12 min-w-0")} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} />
      </div>
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
}

export function TextField({ id, label, value, setValue, error, disabled, type = "text", autoComplete, optional }: {
  id: string; label: string; value: string; setValue: (v: string) => void; error?: string; disabled?: boolean; type?: string; autoComplete?: string; optional?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}{optional ? <span className="font-normal text-muted-foreground"> (optional)</span> : " *"}</label>
      <input id={id} type={type} autoComplete={autoComplete} value={value} onChange={(e) => setValue(e.target.value)} disabled={disabled}
        className={cn(fieldCls, "h-12")} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} />
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
}
