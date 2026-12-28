"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import s from "./DaySchedule.module.css";

/* Розклад дня — одне джерело для головної та «Навчання» */
type Row = [from: string, to: string, kind: "lesson" | "meal" | "club" | "rest", label: string];

const DAYS: Record<Day, { title: string; note: string; club: string; pickup: string; rows: Row[] }> = {
  k: {
    title: "Дошкільна підготовка (КДП), 4–5 років",
    note: "Ранкове коло, робота в навчальних осередках, денний відпочинок і чотириразове харчування.",
    club: "Гуртки — з 14:15 (за розкладом групи)",
    pickup: "Забрати дитину: 17:45–18:00",
    rows: [
      ["8:30", "9:00", "rest", "Зустріч на вулиці й підготовка до дня"],
      ["9:00", "12:00", "lesson", "Активності, робота в осередках, прогулянка"],
      ["12:00", "12:30", "meal", "Обід"],
      ["12:30", "13:30", "rest", "Година відпочинку"],
      ["13:30", "14:00", "meal", "Активності на вулиці"],
      ["14:15", "15:00", "club", "Гуртки"],
      ["15:00", "15:30", "meal", "Підвечірок"],
      ["15:30", "17:00", "lesson", "Активності, проєкти, прогулянка"],
      ["17:00", "17:30", "meal", "Вечеря"],
      ["17:45", "18:00", "rest", "Діти йдуть додому"],
    ],
  },
  p: {
    title: "Початкова школа, 1–4 класи",
    note: "Шість уроків по 40 хвилин і три перерви на їжу й прогулянку.",
    club: "Гуртки — 16:10–18:00",
    pickup: "Забрати дитину: о 16:00 або о 17:00",
    rows: [
      ["8:30", "9:00", "rest", "Зустріч на вулиці, вхід до класів"],
      ["9:00", "9:40", "lesson", "1 урок"],
      ["9:55", "10:35", "lesson", "2 урок"],
      ["10:35", "11:10", "meal", "Прогулянка, бранч"],
      ["11:10", "11:50", "lesson", "3 урок"],
      ["12:05", "12:45", "lesson", "4 урок"],
      ["12:45", "13:40", "meal", "Обід, прогулянка"],
      ["13:40", "14:20", "lesson", "5 урок"],
      ["14:30", "15:10", "lesson", "6 урок"],
      ["15:10", "16:10", "meal", "Підвечірок, прогулянка"],
      ["16:10", "16:55", "club", "Гуртки"],
      ["17:10", "17:55", "club", "Гуртки"],
    ],
  },
  s: {
    title: "Середня і старша школа, 5–11 класи",
    note: "Сім уроків по 45 хвилин, легкий сніданок і обід з прогулянкою.",
    club: "Діяльність за вибором — 16:15–18:00",
    pickup: "Забрати дитину: [уточнити в школи]",
    rows: [
      ["9:00", "9:45", "lesson", "1 урок"],
      ["9:55", "10:40", "lesson", "2 урок"],
      ["10:40", "11:00", "meal", "Легкий сніданок, прогулянка"],
      ["11:00", "11:45", "lesson", "3 урок"],
      ["11:55", "12:40", "lesson", "4 урок"],
      ["12:50", "13:35", "lesson", "5 урок"],
      ["13:35", "14:20", "meal", "Обід, прогулянка"],
      ["14:20", "15:05", "lesson", "6 урок"],
      ["15:15", "16:00", "lesson", "7 урок"],
      ["16:15", "17:00", "club", "Діяльність за вибором"],
      ["17:00", "17:15", "meal", "Підвечірок"],
      ["17:15", "18:00", "club", "Діяльність за вибором"],
    ],
  },
};
const ORDER = ["k", "p", "s"] as const;
type Day = (typeof ORDER)[number];
const LABELS: Record<Day, string> = { k: "КДП, 4–5 років", p: "1–4 класи", s: "5–11 класи" };
// the score grid has one column per 5 minutes: 114 columns, 8:30–18:00
const col = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return (h * 60 + m - 510) / 5 + 1;
};
const track = (kind: Row[2]) => (kind === "rest" ? "meal" : kind);
// a label may run on until the next item of its track (after 18:00: 15 more minutes of panel padding)
const room = (rows: Row[], i: number) => {
  const next = rows.find((r, k) => k > i && track(r[2]) === track(rows[i][2]));
  return (next ? col(next[0]) : 118) - col(rows[i][0]);
};
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const TRACKS = ["Навчання", "Їжа, прогулянка, відпочинок", "Гуртки й діяльність за вибором"];

export default function DaySchedule({ id, heading }: { id?: string; heading: ReactNode }) {
  const [day, setDay] = useState<Day>("p");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cd = DAYS[day];

  // tabs pattern: arrows, Home, End move selection and focus
  const onKey = (e: KeyboardEvent) => {
    const i = ORDER.indexOf(day);
    const keys: Record<string, number> = {
      ArrowRight: (i + 1) % ORDER.length,
      ArrowLeft: (i - 1 + ORDER.length) % ORDER.length,
      Home: 0,
      End: ORDER.length - 1,
    };
    const n = keys[e.key];
    if (n === undefined) return;
    e.preventDefault();
    setDay(ORDER[n]);
    tabs.current[n]?.focus();
  };

  return (
    <section id={id} aria-labelledby="day-title" className={s.day}>
      <div className={s.head}>
        {heading}
        <div role="tablist" aria-label="Оберіть вік" onKeyDown={onKey} className={s.tabs}>
          {ORDER.map((k, i) => (
            <button
              key={k}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`day-tab-${k}`}
              aria-selected={k === day}
              aria-controls="day-panel"
              tabIndex={k === day ? 0 : -1}
              onClick={() => setDay(k)}
            >
              {LABELS[k]}
            </button>
          ))}
        </div>
      </div>
      <div id="day-panel" role="tabpanel" aria-labelledby={`day-tab-${day}`} className={s.panel}>
        <div className={s.about}>
          <div>
            <h3>{cd.title}</h3>
            <p>{cd.note}</p>
          </div>
          <p>
            {cd.club}
            <br />
            {cd.pickup}
          </p>
        </div>
        <div className={s.score}>
          <div aria-hidden="true" className={s.tracks}>
            {TRACKS.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
          <div aria-hidden="true" className={s.hours}>
            {HOURS.map((h) => (
              <span key={h} style={{ gridColumn: Math.min(col(`${h}:00`), 114) }}>
                {h}:00
              </span>
            ))}
          </div>
          <ol key={day}>
            {cd.rows.map(([from, to, kind, label], i) => (
              <li
                key={from}
                className={s[kind]}
                style={{ "--from": col(from), "--to": col(to), "--room": room(cd.rows, i) } as CSSProperties}
              >
                <time>
                  {from}
                  <span>–{to}</span>
                </time>
                <span className={s.label}>{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
