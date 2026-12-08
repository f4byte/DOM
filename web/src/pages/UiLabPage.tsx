import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  Accordion, AnimatedCheckbox, DayNightToggle, DotLoader, MenuCloseButton, MicroModal, NotificationBell, ProgressBar, ProgressRing,
  RadioGroup, RangeSlider, RingSpinner, RippleButton, SearchExpand, SendButton, SkeletonCard, StarRating, Stepper, TabSwitch, Toggle, useDemoProgress,
} from "@/components/micro";

const RANGES = ["Day", "Week", "Month"] as const;
const STATUSES = ["To do", "In progress", "Done"] as const;

function Tile({ name, children, wide }: { name: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className={cn("flex min-h-[9.5rem] flex-col items-center justify-between gap-4 rounded-2xl border bg-card p-4 shadow-card", wide && "col-span-2 md:col-span-1")}>
      <div className="flex w-full flex-1 items-center justify-center">{children}</div>
      <h2 className="text-xs font-medium text-muted-foreground">{name}</h2>
    </section>
  );
}

export function UiLabPage() {
  const demo = useDemoProgress();
  const [toggle, setToggle] = useState(true);
  const [check, setCheck] = useState(false);
  const [status, setStatus] = useState<string>(STATUSES[1]);
  const [range, setRange] = useState<(typeof RANGES)[number]>("Week");
  const [stars, setStars] = useState(3);
  const [minutes, setMinutes] = useState(4);
  const [slider, setSlider] = useState(60);
  const [night, setNight] = useState(false);
  const [modal, setModal] = useState(false);

  return (
    <div className="space-y-5">
      <PageHeader title="UI lab" description="Animated controls to try before using them in DOM. Nothing on this page saves data." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        <Tile name="Toggle"><Toggle checked={toggle} onChange={setToggle} label="Demo toggle" /></Tile>
        <Tile name="Checkbox"><AnimatedCheckbox checked={check} onChange={setCheck} label="Demo checkbox" /></Tile>
        <Tile name="Radio group"><RadioGroup options={STATUSES} value={status} onChange={setStatus} /></Tile>
        <Tile name="Progress bar" wide><ProgressBar value={demo} label="Uploading" /></Tile>
        <Tile name="Progress ring"><ProgressRing value={demo} /></Tile>
        <Tile name="Spinner"><RingSpinner /></Tile>
        <Tile name="Dot loader"><DotLoader /></Tile>
        <Tile name="Skeleton" wide><SkeletonCard /></Tile>
        <Tile name="Send button"><SendButton /></Tile>
        <Tile name="Menu and close"><MenuCloseButton /></Tile>
        <Tile name="Search expand"><SearchExpand /></Tile>
        <Tile name="Notification (tap to add)"><NotificationBell /></Tile>
        <Tile name="Star rating"><StarRating value={stars} onChange={setStars} /></Tile>
        <Tile name="Range slider" wide><RangeSlider value={slider} onChange={setSlider} /></Tile>
        <Tile name="Tab switch" wide><TabSwitch options={RANGES} value={range} onChange={setRange} /></Tile>
        <Tile name="Accordion" wide><Accordion title="Task details">Estimate, priority and notes appear here.</Accordion></Tile>
        <Tile name="Ripple tap"><RippleButton>Tap me</RippleButton></Tile>
        <Tile name="Stepper"><Stepper value={minutes} onChange={setMinutes} min={0} max={20} /></Tile>
        <Tile name="Day and night"><DayNightToggle night={night} onChange={setNight} /></Tile>
        <Tile name="Modal pop">
          <button type="button" onClick={() => setModal(true)} className="rounded-lg border bg-card px-4 py-2 text-sm font-medium transition active:scale-95">Open modal</button>
        </Tile>
        <Tile name="Toast">
          <button type="button" onClick={() => toast.success("Saved")} className="rounded-lg border bg-card px-4 py-2 text-sm font-medium transition active:scale-95">Show toast</button>
        </Tile>
      </div>
      <MicroModal open={modal} onClose={() => setModal(false)} title="Mark task as done?">This is how a confirm dialog pops in. Nothing is saved.</MicroModal>
    </div>
  );
}
