import { upholstery } from "@/lib/data";

export default function Upholstery() {
  return (
    <section className="section wrap" id="tepovani">
      <div className="section__head">
        <div>
          <p className="eyebrow">Domácnost</p>
          <h2>Tepování koberců, sedaček a&nbsp;čalounění</h2>
        </div>
        <p>Vyčistíme koberce, sedačky, čalouněné židle i další čalouněný nábytek.</p>
      </div>

      <ul className="rates">
        {upholstery.map((u) => (
          <li key={u.id}>
            <h3>{u.name}</h3>
            <p className="rates__price">{u.price}</p>
            <p className="rates__unit">{u.unit}</p>
          </li>
        ))}
      </ul>
      <p className="note">Jiné čalounění naceníme po domluvě.</p>
    </section>
  );
}
