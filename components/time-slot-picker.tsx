"use client";
// Adapted from 21st.dev "Time Slot Picker" (klyv-ui) — https://21st.dev/@klyv-ui/components/time-slot-picker (id 43217),
// via the live site's port. Manek changes: days come from VIEWING (closed weekdays, taken slots), our tokens,
// radio semantics with roving focus (arrow keys move and choose; disabled slots are skipped), 44 px targets,
// time zone note, red outline when the field has an error.
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { VIEWING } from "@/lib/data";
import { freeCount, longDate, t12, viewingDays } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

export type Slot = { date: string; time: string };

export function TimeSlotPicker({ value, onChange, invalid, labelledBy, describedBy }: {
  value: Slot; onChange: (v: Slot) => void; invalid?: boolean; labelledBy: string; describedBy?: string;
}) {
  const days = useMemo(() => viewingDays(), []);
  const [di, setDi] = useState(() => {
    const i = value.date ? days.findIndex((d) => d.date === value.date) : days.findIndex((d) => freeCount(d) > 0);
    return i < 0 ? 0 : i;
  });
  const focusNext = useRef<"day" | "slot" | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const day = days[di];
  const slots = day.closed ? [] : day.slots;
  const checked = value.date === day.date ? slots.findIndex((s) => s.time === value.time) : -1;
  const stop = checked >= 0 ? checked : slots.findIndex((s) => s.available);

  useEffect(() => {
    const f = focusNext.current; focusNext.current = null;
    if (f === "day") strip.current?.querySelector<HTMLElement>(`[data-di="${di}"]`)?.focus();
    if (f === "slot") box.current?.querySelector<HTMLElement>('[data-si][aria-checked="true"]')?.focus();
    strip.current?.querySelector(`[data-di="${di}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  });

  const rove = (i: number, n: number, delta: number, ok: (j: number) => boolean) => {
    for (let k = 1; k <= n; k++) { const j = (((i + delta * k) % n) + n) % n; if (ok(j)) return j; }
    return -1;
  };
  const onDayKey = (e: React.KeyboardEvent, i: number) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (d === undefined) return;
    e.preventDefault();
    focusNext.current = "day"; setDi(rove(i, days.length, d, () => true));
  };
  const onSlotKey = (e: React.KeyboardEvent, i: number) => {
    const grid = box.current?.querySelector<HTMLElement>("[data-slots]");
    const cols = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 4;
    const d = ({ ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols } as Record<string, number>)[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const j = rove(i, slots.length, d, (k) => slots[k].available);
    if (j >= 0) { focusNext.current = "slot"; onChange({ date: day.date, time: slots[j].time }); }
  };

  const navBtn = "hidden size-11 shrink-0 place-items-center rounded-full border bg-card text-foreground hover:border-brand sm:grid";
  return (
    <div ref={box} className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3" role="group" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      <div className="flex items-center gap-1.5">
        <button type="button" className={navBtn} aria-label="Earlier days" onClick={() => strip.current?.scrollBy({ left: -220, behavior: "smooth" })}><ChevronLeft className="size-4" /></button>
        <div ref={strip} role="radiogroup" aria-label="Day" className="flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto px-0.5 pt-1 pb-1.5 [scrollbar-width:none]">
          {days.map((d, i) => {
            const n = freeCount(d), on = i === di;
            return (
              <button key={d.date} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} data-di={i}
                aria-label={`${longDate(d.dt)}, ${n ? `${n} ${n === 1 ? "time" : "times"} free` : d.closed ? "no viewings" : "fully booked"}`}
                onClick={() => setDi(i)} onKeyDown={(e) => onDayKey(e, i)}
                className={cn("grid w-16 shrink-0 snap-start justify-items-center gap-px rounded-2xl border bg-card py-2 transition-[background,border-color,transform] hover:border-brand",
                  on && "-translate-y-px border-secondary bg-secondary text-secondary-foreground hover:border-secondary",
                  !n && "opacity-55", invalid && !on && "border-destructive")}>
                <span className={cn("text-[11px] font-bold uppercase tracking-[.06em]", on ? "opacity-80" : "text-muted-foreground")}>{d.dt.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                <span className="text-xl font-bold leading-tight">{d.dt.getDate()}</span>
                <span className={cn("text-[11px]", on ? "opacity-80" : "text-muted-foreground")}>{d.dt.toLocaleDateString("en-IN", { month: "short" })}</span>
                <span aria-hidden className={cn("mt-0.5 size-1.5 rounded-full", n ? (on ? "bg-gold dark:bg-navy" : "bg-primary") : "bg-transparent")} />
              </button>
            );
          })}
        </div>
        <button type="button" className={navBtn} aria-label="Later days" onClick={() => strip.current?.scrollBy({ left: 220, behavior: "smooth" })}><ChevronRight className="size-4" /></button>
      </div>
      <p id={`${labelledBy}-day`} className="text-sm font-semibold text-muted-foreground">{longDate(day.dt)}</p>
      {freeCount(day) ? (
        <div data-slots role="radiogroup" aria-labelledby={`${labelledBy}-day`} className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {slots.map((s, i) => (
            <button key={s.time} type="button" role="radio" aria-checked={i === checked} disabled={!s.available} tabIndex={i === stop ? 0 : -1} data-si={i}
              onClick={() => onChange({ date: day.date, time: s.time })} onKeyDown={(e) => onSlotKey(e, i)}
              className={cn("min-h-11 rounded-full border bg-card text-sm font-semibold tabular-nums transition-colors hover:border-brand",
                i === checked && "border-transparent bg-primary font-bold text-primary-foreground hover:border-transparent",
                !s.available && "cursor-not-allowed border-transparent bg-transparent text-muted-foreground line-through opacity-70 hover:border-transparent",
                invalid && i !== checked && s.available && "border-destructive")}>
              {t12(s.time)}{!s.available && <span className="sr-only">, unavailable</span>}
            </button>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed p-4 text-center text-sm text-muted-foreground">{day.closed ? "No viewings on this day." : "No times left on this day."} Try another day.</p>
      )}
      <p className="text-xs text-muted-foreground">Times are in {VIEWING.zone}.</p>
    </div>
  );
}
