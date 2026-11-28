import CallButton from "@/components/CallButton";
import { carPackages, carHandover, PHONE } from "@/lib/data";

const fmt = (n) => n.toLocaleString("cs-CZ");

export default function CarCare() {
  return (
    <section className="section wrap" id="auto">
      <div className="section__head">
        <div>
          <p className="eyebrow">Interiér auta</p>
          <h2>Čištění interiéru auta</h2>
        </div>
        <p>Tři balíčky s pevnou cenou. Doba trvání závisí na velikosti auta a míře znečištění.</p>
      </div>

      <div className="pkgs">
        {carPackages.map((p) => (
          <article className={`pkg ${p.featured ? "pkg--featured" : ""}`} key={p.id}>
            <div className="pkg__head">
              <h3>{p.name}</h3>
              {p.featured && <span className="pkg__badge">Nejvýhodnější</span>}
            </div>
            <p className="pkg__price">
              <b>{fmt(p.price)}</b> Kč
            </p>
            <p className="pkg__time">{p.time}</p>
            {p.deal && <p className="pkg__deal">{p.deal}</p>}
            <ul className="checks">
              {p.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="handover">
        <h3>Jak se k autu dostaneme</h3>
        <ol>
          {carHandover.map((h) => (
            <li key={h.title}>
              <b>{h.title}</b>
              <span>{h.text}</span>
            </li>
          ))}
        </ol>
        <CallButton className="btn btn--primary" label={`Zavolat ${PHONE}`} deskLabel="Domluvit termín" />
      </div>
    </section>
  );
}
