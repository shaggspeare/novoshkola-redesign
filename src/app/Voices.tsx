"use client";

import { useState } from "react";
import s from "./home.module.css";

const T = [
  {
    name: "Григорій Овчаренко",
    role: "Випускник 2021/2022, програма U-\u2060CAN",
    quote:
      "…мені вдалося вступити до двох найкращих університетів Канади: University of Toronto та The University of British Columbia.",
  },
  {
    name: "Кирил Гіловянц",
    role: "Випускник 2019/2020",
    quote:
      "Новопечерська школа навчила мене того, що спільнота, в\u00a0якій ти перебуваєш під час навчання, відіграє надважливу роль.",
  },
  {
    name: "Оксана Самусєва",
    role: "Мама учнів початкової, середньої школи та КДП",
    quote: "Я вдячна Школі за стійкі цінності, які не на папері, а\u00a0в\u00a0серцях і\u00a0головах професійної команди.",
  },
  {
    name: "Дар’я Місенг",
    role: "Тьютор програми «Лідер у\u00a0мені»",
    quote:
      "Новопечерська школа\u00a0— це той сприятливий простір для особистісного зростання, якого нам, дорослим, у\u00a0свій час так не вистачало.",
  },
  {
    name: "Марина Прокопенко",
    role: "Мама Івана",
    quote:
      "Ми обрали Новопечерську школу, тому що цілком поділяємо її філософію, яка базується на тому, що учні здобувають ґрунтовні академічні знання.",
  },
  {
    name: "Марина Нікіфорчук",
    role: "Мама Володимира",
    quote: "Для нашої родини Новопечерська школа\u00a0— це відкритий, розумний, розуміючий партнер.",
  },
  {
    name: "Олена Ігнат’єва",
    role: "Мама випускників Марії та Олександра",
    quote: "В\u00a0Школі прекрасна атмосфера, дуже доброзичлива і\u00a0дружня. Уроки проходять дуже цікаво, творчо, інтенсивно.",
  },
  {
    name: "Камілла Ружанська",
    role: "Випускниця 2015/2016",
    quote: "Як би я могла назвати своє навчання в\u00a0Новопечерській школі? Мабуть, другий шанс…",
  },
];

const Chevron = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Voices() {
  const [t, setT] = useState(0);
  const q = T[t];

  return (
    <section aria-labelledby="voices-title">
      <div className={s.head}>
        <h2 id="voices-title" className={s.h2}>
          Відгуки випускників, батьків і&nbsp;тьюторів
        </h2>
      </div>
      <div className={s.voices}>
        <ul className={`${s.tile} ${s.names}`}>
          {T.map((p, i) => (
            <li key={p.name}>
              <button type="button" className={s.name} aria-pressed={i === t} onClick={() => setT(i)}>
                <b>{p.name}</b>
                <span>{p.role}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={`${s.tile} ${s.quote}`}>
          <div aria-live="polite">
            <div key={t} className={s.said}>
              <blockquote>«{q.quote}»</blockquote>
              <div>
                <h3 className={s.h3}>{q.name}</h3>
                <p className={s.text}>{q.role}</p>
              </div>
            </div>
          </div>
          <div className={s.turn}>
            Відгук {t + 1} з {T.length}
            <div>
              <button type="button" aria-label="Попередній відгук" onClick={() => setT((t - 1 + T.length) % T.length)}>
                <Chevron d="m15 18-6-6 6-6" />
              </button>
              <button type="button" aria-label="Наступний відгук" onClick={() => setT((t + 1) % T.length)}>
                <Chevron d="m9 18 6-6-6-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
