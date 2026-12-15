import { AlarmClock, CalendarDays, Hourglass } from "lucide-react";
import { site } from "@/data/site";
import { latePickup } from "@/data/pricing";

export default function HoursCard() {
  const rows = [
    { icon: CalendarDays, title: "Business hours", lines: site.hours.rows.map((r) => `${r.days}: ${r.time}`) },
    { icon: Hourglass, title: "Half day", lines: [site.hours.halfDay] },
    { icon: AlarmClock, title: "Late pickup", lines: [latePickup.grace, latePickup.fee] },
  ];
  return (
    <div className="grid gap-px overflow-hidden rounded-sm bg-forest/10 md:grid-cols-3">
      {rows.map(({ icon: I, title, lines }) => (
        <div key={title} className="bg-ivory p-8">
          <I className="h-6 w-6 text-gold" strokeWidth={1.3} aria-hidden />
          <h3 className="mt-5 font-serif text-2xl">{title}</h3>
          <ul className="mt-3 space-y-1 text-sm text-ink/70">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
