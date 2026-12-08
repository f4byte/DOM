import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bell, Check, ChevronDown, Minus, Moon, Plus, Search, Send, Star, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import "./micro.css";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* ---------- Controls ---------- */

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300", focusRing, checked ? "bg-primary" : "bg-input")}>
      <span className={cn("absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ease-out", checked && "translate-x-5")} />
    </button>
  );
}

export function AnimatedCheckbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn("flex h-7 w-7 items-center justify-center rounded-md border-2 transition-all duration-200 active:scale-90", focusRing, checked ? "border-primary bg-primary" : "border-input bg-card")}>
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" style={{ strokeDasharray: 24, strokeDashoffset: checked ? 0 : 24, transition: "stroke-dashoffset 250ms ease-out 80ms" }} />
      </svg>
    </button>
  );
}

export function RadioGroup({ options, value, onChange }: { options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" className="flex flex-col gap-2">
      {options.map((o) => {
        const on = o === value;
        return (
          <button key={o} type="button" role="radio" aria-checked={on} onClick={() => onChange(o)} className={cn("flex items-center gap-2 rounded-md text-sm", focusRing)}>
            <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors duration-200", on ? "border-primary" : "border-input")}>
              <span className={cn("h-2.5 w-2.5 rounded-full bg-primary transition-transform duration-200", on ? "scale-100" : "scale-0")} />
            </span>
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div role="radiogroup" aria-label="Rating" className="flex gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onMouseEnter={() => setHover(n)} onClick={() => onChange(n === value ? 0 : n)}
          className={cn("rounded transition-transform duration-150 hover:scale-125 active:scale-90", focusRing)}>
          <Star className={cn("h-6 w-6 transition-colors duration-200", n <= shown ? "fill-warning text-warning" : "text-input")} />
        </button>
      ))}
    </div>
  );
}

export function Stepper({ value, onChange, min = 0, max = 99 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-muted p-1">
      <button type="button" aria-label="Decrease" disabled={value <= min} onClick={() => onChange(value - 1)}
        className={cn("flex h-8 w-8 items-center justify-center rounded-full transition active:scale-90 disabled:opacity-40", focusRing)}>
        <Minus className="h-4 w-4" />
      </button>
      <span key={value} className="mc-pop w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase" disabled={value >= max} onClick={() => onChange(value + 1)}
        className={cn("flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition active:scale-90 disabled:opacity-40", focusRing)}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function RangeSlider({ value, onChange, min = 0, max = 100 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative w-full pt-6">
      <span className="pointer-events-none absolute top-0 -translate-x-1/2 rounded bg-foreground px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-background"
        style={{ left: `calc(${pct}% + ${8 - pct * 0.16}px)` }}>{value}</span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label="Value" className="w-full cursor-pointer accent-primary" />
    </div>
  );
}

export function TabSwitch<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  const idx = Math.max(0, options.indexOf(value));
  return (
    <div role="tablist" className="relative grid w-full rounded-full bg-muted p-1" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      <span aria-hidden className="absolute bottom-1 left-1 top-1 rounded-full bg-card shadow-card transition-transform duration-300 ease-out"
        style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${idx * 100}%)` }} />
      {options.map((o) => (
        <button key={o} type="button" role="tab" aria-selected={o === value} onClick={() => onChange(o)}
          className={cn("relative z-10 rounded-full px-3 py-1 text-xs font-medium transition-colors", focusRing, o === value ? "text-foreground" : "text-muted-foreground")}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function DayNightToggle({ night, onChange }: { night: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={night} aria-label="Night mode" onClick={() => onChange(!night)}
      className={cn("relative h-8 w-16 rounded-full transition-colors duration-500", focusRing, night ? "bg-slate-800" : "bg-sky-300")}>
      <span className={cn("absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full shadow transition-all duration-500", night ? "translate-x-8 bg-slate-200 text-slate-800" : "bg-amber-300 text-amber-700")}>
        {night ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

/* ---------- Buttons ---------- */

type SendState = "idle" | "sending" | "sent";

/** Idle -> sending -> sent -> idle. Pass `onSend` (async) to wrap a real action such as clock in or submit report. */
export function SendButton({ idleLabel = "Send", sentLabel = "Sent", onSend }: { idleLabel?: string; sentLabel?: string; onSend?: () => Promise<unknown> | void }) {
  const [state, setState] = useState<SendState>("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const click = async () => {
    if (state !== "idle") return;
    setState("sending");
    try {
      if (onSend) await onSend();
      else await new Promise((r) => window.setTimeout(r, 1100));
      setState("sent");
      timer.current = window.setTimeout(() => setState("idle"), 1600);
    } catch {
      setState("idle");
    }
  };

  return (
    <button type="button" onClick={() => void click()} disabled={state === "sending"} aria-live="polite"
      className={cn("inline-flex h-10 min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-primary-foreground transition-all duration-300 active:scale-95", focusRing, state === "sent" ? "bg-success text-success-foreground" : "bg-primary")}>
      {state === "idle" && (<><Send className="h-4 w-4" />{idleLabel}</>)}
      {state === "sending" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-label="Sending" />}
      {state === "sent" && (<><Check className="mc-pop h-4 w-4" />{sentLabel}</>)}
    </button>
  );
}

interface Ripple { id: number; x: number; y: number; size: number }

export function RippleButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);
  return (
    <button type="button" className={cn("relative overflow-hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground", focusRing)}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        const id = nextId.current++;
        setRipples((r) => [...r, { id, x: cx - rect.left - size / 2, y: cy - rect.top - size / 2, size }]);
        onClick?.();
      }}>
      {children}
      {ripples.map((r) => (
        <span key={r.id} aria-hidden className="mc-ripple pointer-events-none absolute rounded-full bg-white"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          onAnimationEnd={() => setRipples((list) => list.filter((x) => x.id !== r.id))} />
      ))}
    </button>
  );
}

export function MenuCloseButton() {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
      className={cn("relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300", focusRing, open ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground")}>
      <span className={cn("absolute h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-1.5")} />
      <span className={cn("absolute h-0.5 w-5 rounded bg-current transition-opacity duration-200", open && "opacity-0")} />
      <span className={cn("absolute h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-1.5")} />
    </button>
  );
}

export function SearchExpand({
  value,
  onChange,
  placeholder = "Search tasks",
  label = "Search",
  expandedWidth = "w-44",
}: {
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  label?: string;
  expandedWidth?: string;
}) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState("");
  const q = value ?? inner;
  const setQ = (v: string) => (onChange ? onChange(v) : setInner(v));
  const isOpen = open || q.length > 0;
  const ref = useRef<HTMLInputElement>(null);

  const toggle = () => {
    if (isOpen) {
      setOpen(false);
      setQ("");
    } else {
      setOpen(true);
      window.setTimeout(() => ref.current?.focus(), 150);
    }
  };

  return (
    <div className={cn("flex h-9 items-center overflow-hidden rounded-md border bg-card transition-[width] duration-300 ease-out", isOpen ? cn(expandedWidth, "max-w-full border-primary") : "w-9 border-input")}>
      <button type="button" aria-label={isOpen ? `Clear and close ${label.toLowerCase()}` : `Open ${label.toLowerCase()}`} onClick={toggle}
        className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground", focusRing)}>
        <Search className="h-4 w-4" />
      </button>
      <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} tabIndex={isOpen ? 0 : -1} placeholder={placeholder} aria-label={label}
        onKeyDown={(e) => { if (e.key === "Escape") toggle(); }}
        className={cn("w-full min-w-0 bg-transparent pr-3 text-sm outline-none transition-opacity duration-200", isOpen ? "opacity-100" : "opacity-0")} />
    </div>
  );
}

export function NotificationBell() {
  const [count, setCount] = useState(2);
  const [ringKey, setRingKey] = useState(0);
  return (
    <button type="button" aria-label={`Notifications, ${count} unread`} className={cn("relative rounded-full p-2", focusRing)}
      onClick={() => { setCount((c) => c + 1); setRingKey((k) => k + 1); }}>
      <span key={ringKey} className={cn("block", ringKey > 0 && "mc-ring")}><Bell className="h-7 w-7" /></span>
      <span key={count} className="mc-pop absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-semibold text-destructive-foreground">{count}</span>
    </button>
  );
}

/* ---------- Progress and loading ---------- */

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>{label}</span><span className="tabular-nums">{Math.round(v)}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
        <div className={cn("h-full rounded-full transition-[width] duration-300 ease-out", v >= 100 ? "bg-success" : "bg-primary")} style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function ProgressRing({ value, size = 64 }: { value: number; size?: number }) {
  const v = Math.max(0, Math.min(100, value));
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }} role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" className="stroke-muted" />
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" strokeLinecap="round" className={v >= 100 ? "stroke-success" : "stroke-primary"}
          style={{ strokeDasharray: c, strokeDashoffset: c * (1 - v / 100), transition: "stroke-dashoffset 300ms ease-out" }} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold tabular-nums">{Math.round(v)}%</span>
    </div>
  );
}

export function RingSpinner() {
  return <span role="status" aria-label="Loading" className="block h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />;
}

export function DotLoader() {
  return (
    <div role="status" aria-label="Loading" className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (<span key={i} className="mc-dot h-2.5 w-2.5 rounded-full bg-primary" style={{ animationDelay: `${i * 160}ms` }} />))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div aria-hidden className="flex w-full items-center gap-3">
      <div className="mc-shimmer h-10 w-10 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2"><div className="mc-shimmer h-3 w-3/4 rounded" /><div className="mc-shimmer h-3 w-1/2 rounded" /></div>
    </div>
  );
}

/** Demo helper: counts 0 -> 100, pauses briefly, then loops. */
export function useDemoProgress(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setV((x) => (x >= 118 ? 0 : x + 4)), 140);
    return () => window.clearInterval(id);
  }, []);
  return Math.min(100, v);
}

/* ---------- Panels ---------- */

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full rounded-lg border bg-card text-sm">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cn("flex w-full items-center justify-between rounded-lg px-3 py-2 font-medium", focusRing)}>
        {title}
        <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: open ? "1fr" : "0fr" }} aria-hidden={!open}>
        <div className="overflow-hidden"><div className="px-3 pb-3 text-muted-foreground">{children}</div></div>
      </div>
    </div>
  );
}

export function MicroModal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="mc-fade fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="mc-pop w-full max-w-sm rounded-2xl border bg-card p-5 shadow-pop">
        <h3 className="text-base font-semibold">{title}</h3>
        <div className="mt-2 text-sm text-muted-foreground">{children}</div>
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={onClose} className={cn("rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground", focusRing)}>Done</button>
        </div>
      </div>
    </div>
  );
}
