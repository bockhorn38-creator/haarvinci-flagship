import { useState } from "react";

export function Compare() {
  const [value, setValue] = useState(56);

  return (
    <section id="vergleich" className="section day" aria-labelledby="vergleich-title">
      <div className="frame split top">
        <div>
          <p className="kicker">Schieberegler</p>
          <h2 id="vergleich-title" className="display" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
            Vorher, nachher
          </h2>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Zwei Studien vom selben Rücken, kein Kundenfoto. Der Regler zeigt nur das Prinzip.
            Echte Paare folgen aus dem Atelier.
          </p>
        </div>
        <figure>
          <div className="compare">
            <img src="/film/before.jpg" alt="Platzhalter. Kürzeres Haar, Rückenansicht, kein Kundenfoto." />
            <img
              src="/film/after.jpg"
              alt=""
              style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
            />
            <div className="compare-bar" style={{ left: `${value}%` }} aria-hidden>
              <span />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              aria-label="Vergleich zwischen kürzerem und längerem Haar"
              aria-valuetext={`${value} Prozent langes Haar`}
              onChange={(event) => setValue(Number(event.target.value))}
              suppressHydrationWarning
            />
          </div>
          <div className="tags">
            <span>Vorher · Platzhalter</span>
            <span>Nachher · Platzhalter</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
