import type { Locale } from "@/i18n/config";
import { day } from "@/i18n/format";
import type { SessionDay } from "@/db/schema";

/** All days of a session with their hours, and the address. Falls back to the start date. */
export function Schedule({ date, days, venue, city, lang }: { date: string; days: SessionDay[] | null; venue: string | null; city: string; lang: Locale }) {
  return (
    <div className="schedule small">
      <ul>
        {(days ?? [{ date, start: null, end: null }]).map((d) => (
          <li key={d.date}>
            <span>{day(d.date, lang)}</span>
            {d.start && <span>{d.start}–{d.end}</span>}
          </li>
        ))}
      </ul>
      <span className="mute">{venue ?? city}</span>
    </div>
  );
}
