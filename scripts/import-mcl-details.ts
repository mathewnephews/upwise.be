/**
 * The calendar only shows the first day of a course. Each date links to a registration page that
 * also has the start and end time, the extra days and the address. This reads those pages into
 * seed/mcl-details.json, keyed by registration id.
 *
 * It only fetches dates that are new or whose first day moved, a few at a time, so the daily run
 * stays light for the registration server. To read everything again (after a change of times or
 * addresses): delete seed/mcl-details.json and run `npm run import:mcl`.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { McCourse } from "./import-mcl";

const FILE = "seed/mcl-details.json";
const PAGE = "https://atrium.puntoo.com/artinschrijven/index.php?compact=true&lang=nl&page=inschrijven&reseller=29&id=";
const PARALLEL = 3;
const GIVE_UP_AFTER = 5;

export type Day = { date: string; start: string; end: string };
export type McDetail = { days: Day[]; venue: string | null };
export type McDetails = Record<string, McDetail>;

export const readDetails = (): McDetails => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {});

const text = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** "8510 MARKE" to "8510 Marke". */
const unshout = (s: string) => s.replace(/\p{Lu}{3,}/gu, (w) => w[0] + w.slice(1).toLowerCase());

/** "16/01/2027" to "2027-01-16". */
const iso = (d: string) => d.split("/").reverse().join("-");

export function parseDetail(html: string): McDetail | null {
  const from = html.indexOf("<strong>Datum:</strong>");
  if (from < 0) return null;
  const block = html.slice(from, html.indexOf("<form", from));
  const first = /Datum:<\/strong>\s*(\d{2}\/\d{2}\/\d{4})[\s\S]*?Tijd:<\/strong>\s*(\d{2}:\d{2}) tot (\d{2}:\d{2})/.exec(block);
  if (!first) return null;
  const slots: Day[] = [{ date: iso(first[1]), start: first[2], end: first[3] }];
  for (const m of block.matchAll(/(\d{2}\/\d{2}\/\d{4}) (\d{2}:\d{2})-(\d{2}:\d{2})/g))
    slots.push({ date: iso(m[1]), start: m[2], end: m[3] });

  // The same day can be listed twice (for example a course part and an exam): make it one entry.
  const days = new Map<string, Day>();
  for (const x of slots) {
    const d = days.get(x.date);
    if (!d) days.set(x.date, { ...x });
    else {
      if (x.start < d.start) d.start = x.start;
      if (x.end > d.end) d.end = x.end;
    }
  }
  // "HAM<br>Truibroek 51<br>3945 Ham": the first line only names the training centre.
  const place = /Locatie:<\/strong>([\s\S]*?)<strong>/.exec(block)?.[1].split(/<br\s*\/?>/i).map(text).filter(Boolean) ?? [];
  const venue = unshout((place.length > 2 ? place.slice(1) : place).join(", ")) || null;
  return { days: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)), venue };
}

export async function importDetails(courses: McCourse[]) {
  const details = readDetails();
  const wanted = courses.flatMap((c) => c.sessions).filter((x) => x.registrationId);
  const ids = new Set(wanted.map((x) => x.registrationId!));
  for (const id of Object.keys(details)) if (!ids.has(id)) delete details[id];
  const queue = wanted.filter((x) => !details[x.registrationId!]?.days.some((d) => d.date === x.date)).map((x) => x.registrationId!);
  const total = queue.length;
  let failed = 0;
  let inARow = 0;

  async function worker() {
    for (let id = queue.shift(); id && inARow < GIVE_UP_AFTER; id = queue.shift()) {
      try {
        const res = await fetch(PAGE + id, { headers: { "User-Agent": "Upwise calendar import" }, signal: AbortSignal.timeout(20_000) });
        const detail = res.ok ? parseDetail(await res.text()) : null;
        if (!detail) throw new Error(`no details (${res.status})`);
        details[id] = detail;
        inARow = 0;
      } catch (e) {
        failed++;
        inARow++;
        console.warn(`Skipped the details of ${id}: ${e instanceof Error ? e.message : e}`);
      }
    }
  }
  await Promise.all(Array.from({ length: PARALLEL }, worker));

  const lines = Object.keys(details).sort().map((id) => `${JSON.stringify(id)}: ${JSON.stringify(details[id])}`);
  writeFileSync(FILE, `{\n${lines.join(",\n")}\n}\n`);
  console.log(`Details of ${Object.keys(details).length} of ${wanted.length} dates (${total} to fetch, ${failed} failed, ${queue.length} not tried)`);
}
