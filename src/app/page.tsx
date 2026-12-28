import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import DaySchedule from "@/components/DaySchedule";
import { NEWS } from "@/content/news";
import Viewpoint from "./Viewpoint";
import Voices from "./Voices";
import s from "./home.module.css";

export const metadata: Metadata = { title: "Головна" };

const TOUR = "https://forms.gle/tfUm17FznhabyiYv7";
const APPLY = "https://school-today.com/Forms/Client/104-14b1c2e2-0c89-4138-90ae-d2ad5d47578e";

const QUICK = [
  ["/programs#online", "Дистанційна школа", "1–4 класи\u00a0— вечірні уроки в\u00a0Zoom і\u00a0субота; 5–11\u00a0— дистанційний формат і\u00a0екстернат"],
  ["https://school-today.com/", "Кабінет батьків", "Вхід до School Today\u00a0— шкільної системи управління навчанням"],
  ["/parents#pay", "Оплата онлайн", "Навчання й\u00a0додаткове харчування через Приват24. Комісія\u00a0— 1 грн"],
  ["/parents#handbook", "Довідник для батьків", "Розклад дня, харчування, безпека й\u00a0традиції\u00a0— в\u00a0одному місці"],
];
const YEARS = ["4 роки", "5 років", ...Array.from({ length: 11 }, (_, i) => `${i + 1} клас`)];
const HABITS = [
  "Я проактивний",
  "Я знаю свою мету",
  "Я роблю спочатку важливе, а\u00a0потім термінове",
  "Я думаю в\u00a0стилі «win-win»",
  "Я спочатку слухаю іншого, а\u00a0потім пояснюю своє",
  "Я створюю синергію",
  "Я вчасно загострюю пилку",
];
const [story, ...stories] = ["tournament_majorette_sports", "biology", "news_novoshkola", "September_1st"].map(
  (slug) => NEWS.find((n) => n.slug === slug)!,
);

// → stays on the site, ↗ opens a new tab
const Arrow = ({ out }: { out?: boolean }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={out ? "M7 7h10v10M7 17 17 7" : "M5 12h14m-7-7 7 7-7 7"} />
  </svg>
);
const NewTab = () => <span className="sr"> (відкриється в новій вкладці)</span>;

type WinProps = {
  src: string;
  alt: string;
  paint: "sun" | "coral" | "mint" | "lilac";
  sizes: string; // of the uncropped photo: windows crop hard
  at?: string; // object-position
  className?: string;
  i?: number; // turn in the opening sequence
  eager?: boolean;
  href?: string;
  children?: ReactNode;
};

// A window in the façade: the photo behind a painted reveal (.win). A linked one carries its name on the sill.
function Win({ src, alt, paint, sizes, at, className = "", i, eager, href, children }: WinProps) {
  const frame = { "data-win": "", className: `${s.win} ${s[paint]} ${className}`, style: { "--i": i } as CSSProperties };
  const view = (
    <>
      <span className={s.pane}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          style={{ objectPosition: at }}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      </span>
      {children}
    </>
  );
  return href ? (
    <Link href={href} {...frame}>
      {view}
    </Link>
  ) : (
    <div {...frame}>{view}</div>
  );
}

export default function HomePage() {
  return (
    <main id="main" className={s.home}>
      <Viewpoint />
      <section aria-labelledby="hero-title">
        <h1 id="hero-title" className={s.sign}>
          Школа, де дитина хоче знати більше
        </h1>
        <div className={s.facade}>
          <div className={s.bay}>
            <div className={s.lead}>
              <p>
                13-й навчальний рік на Новопечерських липках у&nbsp;Києві. Українська програма, канадський диплом
                у&nbsp;старшій школі, 37&nbsp;гуртків і&nbsp;секцій&nbsp;— і&nbsp;день до 18:00, де навчання чергується з&nbsp;рухом
                і&nbsp;творчістю.
              </p>
              <a className={s.btn} href={TOUR} target="_blank" rel="noopener">
                Записатися на екскурсію
                <NewTab />
                <Arrow out />
              </a>
              <Link className={s.link} href="/enrolment">
                Умови вступу
              </Link>
            </div>
            <Win
              className={s.senior}
              src="/photos/secondary.jpg"
              alt="Старшокласники у вишиванках, дівчина дзвонить у дзвоник"
              paint="coral"
              sizes="(max-width: 999px) 80vw, 640px"
              at="43% 0"
              i={0}
              href="/programs#secondary"
            >
              <span className={s.cap}>
                Старша школа <Arrow />
              </span>
            </Win>
          </div>
          <div className={s.bay}>
            <Win
              className={s.clubs}
              src="/photos/news/talents.jpg"
              alt="Учень у бузковому поло школи грає на барабанах"
              paint="sun"
              sizes="(max-width: 999px) 160vw, 1040px"
              at="56% 0"
              i={1}
              eager
              href="/programs#clubs"
            >
              <span className={s.cap}>
                37 гуртків і&nbsp;секцій <Arrow />
              </span>
            </Win>
          </div>
          <div className={s.bay}>
            <Win
              className={s.first}
              src="/photos/first-grader.jpg"
              alt="Першокласниця з букетами на подвір’ї школи"
              paint="mint"
              sizes="(max-width: 999px) 150vw, 900px"
              at="49% 0"
              i={2}
              href="/enrolment#grade-1"
            >
              <span className={s.cap}>
                Вступ до 1 класу <Arrow />
              </span>
            </Win>
            <Win
              className={s.kdp}
              src="/photos/kdp.jpg"
              alt="Діти дошкільної групи з вихователями за спільним столом"
              paint="lilac"
              sizes="(max-width: 999px) 80vw, 560px"
              at="42% 0"
              i={3}
              href="/programs#kdp"
            >
              <span className={s.cap}>
                КДП, з&nbsp;4 років <Arrow />
              </span>
            </Win>
          </div>
          <div className={s.bay}>
            <Link className={`${s.tile} ${s.violet} ${s.hUcan}`} href="/programs#ucan">
              <span className={s.top}>
                <span>
                  <span className="nw">U-CAN</span>, 8–11 класи
                </span>
                <span className={s.go}>
                  <Arrow />
                </span>
              </span>
              <span className={s.h3}>Українське свідоцтво і&nbsp;канадський диплом&nbsp;— в&nbsp;одному розкладі</span>
            </Link>
            <div className={`${s.tile} ${s.dates}`}>
              <div className={s.top}>
                <h2 className={s.h3}>Вступ 2027/2028</h2>
                <Link className={s.go} href="/enrolment#steps" aria-label="Як проходить вступ">
                  <Arrow />
                </Link>
              </div>
              <dl>
                <div>
                  <dt>Зараз</dt>
                  <dd>Екскурсії школою та анкета на вступ</dd>
                </div>
                <div>
                  <dt>З&nbsp;лютого</dt>
                  <dd>Співбесіди до 1 класу</dd>
                </div>
                <div>
                  <dt>З&nbsp;травня</dt>
                  <dd>
                    <span className="nw">КДП-4, КДП-5 і 2–10 класи</span>{" "}
                    <span className="nw">(за наявності місць)</span>
                  </dd>
                </div>
                <div>
                  <dt>Вартість, ціни 2026/2027</dt>
                  <dd>
                    <Link href="/enrolment#cost">
                      <span className="nw">1–11 класи — $13&nbsp;750 на рік,</span>{" "}
                      <span className="nw">КДП&nbsp;— від&nbsp;$11&nbsp;000</span>
                    </Link>
                  </dd>
                </div>
              </dl>
              <a className={s.link} href={APPLY} target="_blank" rel="noopener">
                Заповнити анкету
                <NewTab />
                <Arrow out />
              </a>
            </div>
          </div>
        </div>
        <nav aria-label="Швидкий доступ" className={s.quick}>
          {QUICK.map(([href, name, text]) => {
            const out = href.startsWith("http");
            return (
              <Link key={href} href={href} {...(out && { target: "_blank", rel: "noopener" })}>
                <strong>
                  {name}
                  <Arrow out={out} />
                </strong>
                <span>{text}</span>
                {out && <NewTab />}
              </Link>
            );
          })}
        </nav>
      </section>

      <section aria-labelledby="programs-title">
        <div className={s.head}>
          <h2 id="programs-title" className={s.h2}>
            Від перших кроків у&nbsp;4&nbsp;роки&nbsp;— до двох документів про освіту
          </h2>
          <Link className={`${s.btn} ${s.white}`} href="/programs">
            Усі програми
          </Link>
        </div>
        <div className={s.years}>
          {YEARS.map((y) => (
            <span key={y} aria-hidden="true" className={s.tick}>
              {y}
            </span>
          ))}
          <Link className={s.stage} href="/programs#kdp" style={{ gridColumn: "1 / 3" }}>
            <Win
              src="/photos/kdp.jpg"
              alt="Діти за столом у навчальному осередку КДП"
              paint="lilac"
              sizes="760px"
              at="55% 0"
              className={s.y1}
            />
            <div>
              <h3 className={s.h3}>Дошкільна підготовка (КДП), 4–5&nbsp;років</h3>
              <p className={s.text}>
                Дворічна програма для дітей 4 і&nbsp;5 років: навчальні осередки, сенсорний куточок і&nbsp;півтори години
                англійської щодня.
              </p>
            </div>
          </Link>
          <Link className={s.stage} href="/programs#primary" style={{ gridColumn: "3 / 7" }}>
            <Win
              src="/photos/primary.jpg"
              alt="Учениці початкової школи працюють у міні-групі"
              paint="mint"
              sizes="760px"
              at="20% 0"
              className={s.y2}
            />
            <div>
              <h3 className={s.h3}>Початкова школа, 1–4&nbsp;класи</h3>
              <p className={s.text}>
                Монтессорі й&nbsp;Дальтон-план, власний темп кожної дитини, англійська з&nbsp;носіями в&nbsp;міні-групах і&nbsp;щонайменше
                5&nbsp;годин спорту на тиждень.
              </p>
            </div>
          </Link>
          <Link className={s.stage} href="/programs#secondary" style={{ gridColumn: "7 / 14" }}>
            <Win
              src="/photos/lesson-screen.jpg"
              alt="Учні показують однокласникам свій проєкт на екрані"
              paint="coral"
              sizes="(max-width: 999px) 660px, 760px"
              at="50% 62%"
              className={s.y3}
            />
            <div className={s.beside}>
              <h3 className={s.h3}>Середня і&nbsp;старша школа, 5–11&nbsp;класи</h3>
              <p className={s.text}>
                Проєктне навчання, друга іноземна з&nbsp;5&nbsp;класу, профорієнтація з&nbsp;8-го і&nbsp;4&nbsp;профілі з&nbsp;10-го.
              </p>
            </div>
          </Link>
          <Link className={`${s.tile} ${s.violet} ${s.para}`} href="/programs#ucan">
            <div className={s.top}>
              <h3 className={s.h3}>
                <span className="nw">U-CAN</span>: канадський диплом, 8–11&nbsp;класи
              </h3>
              <span className={s.go}>
                <Arrow />
              </span>
            </div>
            <p>
              10 додаткових предметів і&nbsp;1100&nbsp;годин англійською за 4&nbsp;роки&nbsp;— паралельно з&nbsp;українською програмою.
            </p>
          </Link>
        </div>
      </section>

      <DaySchedule
        heading={
          <h2 id="day-title" className={s.h2}>
            Розумове навантаження чергується з&nbsp;рухом і&nbsp;творчістю
          </h2>
        }
      />

      <section aria-labelledby="ucan-title" className={s.pair}>
        <div className={`${s.tile} ${s.violet} ${s.docs}`}>
          <h2 id="ucan-title" className={s.h2}>
            Українське свідоцтво і&nbsp;<span lang="en">Manitoba High School Diploma</span>&nbsp;— одночасно
          </h2>
          <p>
            З&nbsp;8 по 11 клас учні <span className="nw">U-CAN</span> опановують 10 додаткових предметів канадської
            програми&nbsp;— винятково англійською. Кредити диплома зараховують іноземні університети без додаткових
            підтверджень.
          </p>
          <dl className={s.facts}>
            {[
              ["4 роки", "з\u00a08 по 11 клас"],
              ["10", "додаткових предметів"],
              ["1100", "додаткових навчальних годин"],
              ["2019", "меморандум з\u00a0урядом Манітоби"],
            ].map(([n, label]) => (
              <div key={n}>
                <dt>{label}</dt>
                <dd className={s.num}>{n}</dd>
              </div>
            ))}
          </dl>
          <div className={s.acts}>
            <Link className={`${s.btn} ${s.onDark}`} href="/programs#ucan">
              <span>
                Про програму <span className="nw">U-CAN</span>
              </span>
            </Link>
            <a className={`${s.btn} ${s.line} ${s.onDark}`} href={APPLY} target="_blank" rel="noopener">
              Заповнити анкету
              <NewTab />
              <Arrow out />
            </a>
          </div>
        </div>
        <Win
          className={s.lesson}
          src="/photos/ucan.jpg"
          alt="Урок англійською за програмою U-CAN"
          paint="lilac"
          sizes="(max-width: 599px) 120vw, 520px"
          at="50% 30%"
        />
        <div className={`${s.tile} ${s.need}`}>
          <h3 className={s.h3}>
            Як вступити на <span className="nw">U-CAN</span>
          </h3>
          <ul>
            <li>Старт&nbsp;— у&nbsp;8 класі [вступ у&nbsp;9 клас&nbsp;— уточнити]</li>
            <li>Есе</li>
            <li>Не нижче 8 балів (65%) з&nbsp;ключових предметів</li>
            <li>Англійська&nbsp;— не нижче 10 балів</li>
          </ul>
          <div className={s.acts}>
            <Link className={s.link} href="/enrolment#grade-ucan">
              Усі умови вступу
            </Link>
          </div>
        </div>
        <div className={`${s.tile} ${s.firsts}`}>
          <h3 className={s.h3}>Чим пишаємося</h3>
          <ul>
            <li>
              <span className={s.num}>Перша</span>{" "}
              <span>школа в&nbsp;Україні з&nbsp;ліцензією на українсько-канадську програму</span>
            </li>
            <li>
              <span className={s.num}>Перша</span>{" "}
              <span>в&nbsp;Україні школа, що працює за програмою «Лідер у&nbsp;мені»</span>
            </li>
            <li>
              <span className={s.num}>Перші</span>{" "}
              <span>
                10 випускників <span className="nw">U-CAN</span> отримали два документи в&nbsp;червні 2022
              </span>
            </li>
          </ul>
        </div>
        <Link className={`${s.tile} ${s.habits}`} href="/about#leader">
          <div className={s.top}>
            <h3 className={s.h3}>«Лідер у&nbsp;мені»: 7&nbsp;звичок Стівена Кові мовою шкільного життя</h3>
            <span className={s.go}>
              <Arrow />
            </span>
          </div>
          <ol>
            {HABITS.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
        </Link>
      </section>

      <section aria-labelledby="campus-title">
        <div className={s.head}>
          <h2 id="campus-title" className={s.h2}>
            Простір для навчання, руху і&nbsp;безпеки&nbsp;— в&nbsp;центрі Києва
          </h2>
          <p aria-hidden="true" className={s.scale}>
            <i />
            100&nbsp;м² у&nbsp;масштабі
            <br />
            цих плиток
          </p>
          <Link className={`${s.btn} ${s.white}`} href="/about#campus">
            Кампус і&nbsp;безпека
          </Link>
        </div>
        <div className={s.plan}>
          <Win
            className={s.house}
            src="/photos/news/fair-4.jpg"
            alt="Концерт в атріумі школи: біла стіна з круглими кольоровими нішами"
            paint="lilac"
            sizes="(max-width: 999px) 150vw, 1080px"
            at="50% 40%"
          >
            <div className={s.label}>
              <span className={s.num}>9585&nbsp;м²</span>
              <p>Сучасна будівля, спроєктована зарубіжними архітекторами</p>
              <a
                className={`${s.btn} ${s.white}`}
                href="https://my.matterport.com/show/?m=hb9i8JMQQMh"
                target="_blank"
                rel="noopener"
              >
                3D-тур класами
                <NewTab />
                <Arrow out />
              </a>
            </div>
          </Win>
          <Win
            className={s.yard}
            src="/photos/building.jpg"
            alt="В’їзд на територію школи: арка, огорожа, дерева"
            paint="mint"
            sizes="(max-width: 999px) 120vw, 720px"
            at="50% 100%"
          >
            <div className={s.label}>
              <span className={s.num}>3426,5&nbsp;м²</span>
              <p>Зелена територія, охороняється по всьому периметру</p>
            </div>
          </Win>
          <div className={`${s.tile} ${s.spot} ${s.stadium}`}>
            <h3>Стадіон</h3>
            <ol aria-hidden="true" className={s.lanes}>
              {[1, 2, 3, 4, 5].map((lane) => (
                <li key={lane}>{lane}</li>
              ))}
            </ol>
            <div>
              <span className={s.num}>1280&nbsp;м²</span>
              <p>5 бігових доріжок і&nbsp;футбольне поле</p>
            </div>
          </div>
          <div className={`${s.tile} ${s.spot} ${s.gym}`}>
            <h3>Спортивна зала</h3>
            <div>
              <span className={s.num}>649&nbsp;м²</span>
              <p>Зі скеледромом і&nbsp;трибуною для вболівальників</p>
            </div>
          </div>
          <div className={`${s.tile} ${s.spot} ${s.shelter}`}>
            <h3>Укриття</h3>
            <span className={s.num}>500&nbsp;м²</span>
          </div>
        </div>
        <div className={s.rooms}>
          {[
            ["Безпека", "Сертифіковане укриття для всіх дітей: завжди світло, тепло та інтернет."],
            ["Студії", "Хореографічна й\u00a0музична студії, гончарна майстерня та художня студія."],
            [
              "Їдальня",
              "Власне виробництво і\u00a0шеф, що спеціалізується на дитячому харчуванні. Обід включено у\u00a0вартість.",
            ],
            [
              "Медичний блок і\u00a0доступність",
              "Повноцінний медичний блок. Пандуси та ліфт\u00a0— для людей, які пересуваються на кріслі колісному.",
            ],
          ].map(([name, text]) => (
            <div key={name}>
              <h3 className={s.h3}>{name}</h3>
              <p className={s.text}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="news-title">
        <div className={s.head}>
          <h2 id="news-title" className={s.h2}>
            Новини
          </h2>
          <Link className={`${s.btn} ${s.white}`} href="/news">
            Усі новини
          </Link>
        </div>
        <div className={s.news}>
          <Link className={s.story} href={`/news/${story.slug}`}>
            <Win
              src={story.cover}
              alt="Команда мажореток школи на чемпіонаті світу"
              paint="sun"
              sizes="(max-width: 999px) 110vw, 960px"
            />
            <span className={s.meta}>
              <b>{story.cat}</b>
              <time dateTime={story.dt}>{story.date}</time>
            </span>
            <h3 className={s.h3}>{story.title}</h3>
            <p className={s.text}>
              1 і&nbsp;3 місця в&nbsp;сольних виступах, 2–5 місця в&nbsp;групових&nbsp;— хоча понад половину тренувань дівчата провели
              в&nbsp;шкільному укритті.
            </p>
          </Link>
          <div className={s.more}>
            {stories.map((n, i) => (
              <Link key={n.slug} href={`/news/${n.slug}`}>
                <Win src={n.cover} alt="" paint={(["mint", "coral", "lilac"] as const)[i]} sizes="260px" />
                <div>
                  <span className={s.meta}>
                    <b>{n.cat}</b>
                    <time dateTime={n.dt}>{n.date}</time>
                  </span>
                  <h3 className={s.h3}>{n.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Voices />

      <section aria-labelledby="cta-title" className={s.door}>
        <div className={`${s.tile} ${s.enter}`}>
          <h2 id="cta-title" className={s.h2}>
            Почніть з&nbsp;анкети&nbsp;— ми зателефонуємо і&nbsp;запросимо на зустріч
          </h2>
          <p>
            Анкета на 2027/2028 навчальний рік&nbsp;— перший етап відбору, кількість місць обмежена. Під час дзвінка
            домовимося про зустріч та екскурсію школою.
          </p>
          <div className={s.acts}>
            <a className={s.btn} href={APPLY} target="_blank" rel="noopener">
              Заповнити анкету
              <NewTab />
              <Arrow out />
            </a>
            <a className={`${s.btn} ${s.line}`} href="tel:+380503733973">
              +38 (050) 373-39-73
            </a>
            <a className={`${s.btn} ${s.line}`} href="https://t.me/NovopecherskaShoolAdmission" target="_blank" rel="noopener">
              Telegram
              <NewTab />
              <Arrow out />
            </a>
          </div>
        </div>
        <a className={s.tourLink} href={TOUR} target="_blank" rel="noopener">
          <Win
            className={s.tour}
            src="/photos/first-day.jpg"
            alt="Двоє першокласників усміхаються в перший день навчання"
            paint="sun"
            sizes="(max-width: 999px) 210vw, 1120px"
            at="56% 0"
          >
            <span className={s.cap}>
              <span>
                Записатися на екскурсію
                <NewTab />
              </span>
              <Arrow out />
            </span>
          </Win>
        </a>
      </section>
    </main>
  );
}
