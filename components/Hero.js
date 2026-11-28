import { PETALS } from "@/components/Logo";
import CallButton from "@/components/CallButton";
import { services, carPackages, PHONE } from "@/lib/data";

const FROM = Math.min(...services.map((s) => s.price));
const CAR_FROM = Math.min(...carPackages.map((p) => p.price)).toLocaleString("cs-CZ");

const overview = [
  { href: "#auto", title: "Interiér auta", price: `od ${CAR_FROM} Kč`, text: "Tři balíčky s pevnou cenou" },
  { href: "#cenik", title: "Úklid domácností", price: `od ${FROM} Kč/h`, text: "Pravidelný i generální úklid, okna, po stavbě" },
  { href: "#tepovani", title: "Koberce a sedačky", price: "od 60 Kč/m²", text: "Tepování koberců, sedaček a židlí" },
];

// Koláž: jedna fotka za každou službu.
const collage = [
  { label: "Mytí oken", img: "/img/uvod.webp", alt: "Ruce v růžových rukavicích myjí okno", pos: "50% 55%" },
  { label: "Tepování", img: "/img/gauc.webp", alt: "Ruka v rukavici vysává čalounění", pos: "80% 90%" },
  { label: "Interiér auta", img: "/img/auto.webp", alt: "Ruka v rukavici čistí palubní desku auta", pos: "55% 35%" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__panel">
        <div className="hero__copy">
          <p className="eyebrow">Nové Strašecí a okolí</p>
          <h1>
            Čisto doma
            <br />i v&nbsp;autě.
          </h1>
          <p className="hero__lead">
            Uklízíme domácnosti, čistíme interiéry aut a tepujeme koberce a sedačky. Ceny znáte předem.
          </p>
          <div className="hero__cta">
            <CallButton className="btn btn--primary" label={`Zavolat ${PHONE}`} deskLabel="Domluvit termín" />
            <a className="btn btn--ghost" href="#sluzby">
              Služby a ceny
            </a>
          </div>
          <ul className="perks">
            <li>Ceny předem</li>
            <li>Přijedeme k vám</li>
            <li>Úklid od {FROM} Kč/h</li>
          </ul>
        </div>

        <div className="collage">
          {collage.map((c, i) => (
            <figure className={`collage__item collage__item--${i + 1}`} key={c.label}>
              <img
                src={c.img}
                alt={c.alt}
                style={{ objectPosition: c.pos }}
                fetchPriority={i === 0 ? "high" : undefined}
              />
              <figcaption>{c.label}</figcaption>
            </figure>
          ))}
          <svg className="collage__lotus" viewBox="0 0 64 32" aria-hidden="true">
            {PETALS.map((d, i) => (
              <path key={d} d={d} className={`petal petal--${i + 1}`} />
            ))}
          </svg>
        </div>
      </div>

      <ul className="overview" id="sluzby">
        {overview.map((o) => (
          <li key={o.href}>
            <a href={o.href}>
              <span className="overview__title">{o.title}</span>
              <b className="overview__price">{o.price}</b>
              <span className="overview__text">{o.text}</span>
              <span className="overview__arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
