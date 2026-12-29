import type { Locale } from "@/i18n/config";
import { day } from "@/i18n/format";
import type { SessionDay } from "@/db/schema";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = {
  session: { date: string; days: SessionDay[] | null; extraDays: SessionDay[] | null; venue: string | null };
  /** Shown when the address is not known. */
  city: string;
  lang: Locale;
  t: Pick<Dictionary, "course">;
};

/** All days of a session with their hours, and the address. Falls back to the start date. */
export function Schedule({ session: { date, days, extraDays, venue }, city, lang, t }: Props) {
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
      {extraDays && extraDays.length > 0 && (
        <p>
          <b>{t.course.extraDays}</b> {extraDays.map((d) => day(d.date, lang)).join(", ")}
          <br />
          <span className="mute">{t.course.extraDaysNote}</span>
        </p>
      )}
      <span className="mute">{venue ?? city}</span>
    </div>
  );
}
