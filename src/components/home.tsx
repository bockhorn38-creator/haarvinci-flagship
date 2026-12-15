import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { reelStills, services } from "@/content/site";
import { Compare } from "@/components/compare";
import { Configurator } from "@/components/configurator";
import { FilmHero } from "@/components/film-hero";
import { Reveal } from "@/components/reveal";
import { HairWorlds } from "@/components/worlds";

const band = ["Weaving", "Länge", "Dichte", "Farbe", "Kiel", "Conny", "Atelier"];

export function Home() {
  const [reel, setReel] = useState<string | null>(null);

  return (
    <>
      <FilmHero />

      <section id="conny" className="section day">
        <div className="frame split">
          <Reveal>
            <p className="kicker">Persönlich</p>
            <h2 className="display" style={{ fontSize: "clamp(3.4rem, 8vw, 6.5rem)" }}>
              Conny
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Nach dem Film bleibt das Gesicht im Raum. Ich arbeite in Kiel am eigenen Haar —
              Länge und Dichte werden eingewebt, nicht darübergelegt.
            </p>
            <p className="note mute" style={{ marginTop: "1rem" }}>
              Filmstudie · erfundene Figur für diesen Entwurf, kein dokumentarisches Porträt.
            </p>
          </Reveal>
          <figure className="portrait">
            <img
              src="/film/conny.jpg"
              alt="Filmstudie: erfundene Figur als Conny, Nachtfilm mit Champagnerlicht. Kein dokumentarisches Porträt."
            />
            <figcaption>
              <span className="chip">Filmstudie</span>
              <span className="mute">Nachtfilm · nicht veröffentlicht</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee night" aria-hidden>
        <div className="marquee-track">
          {[...band, ...band].map((word, index) => (
            <span key={`${word}-${index}`}>{word}</span>
          ))}
        </div>
      </div>

      <section id="weaving" className="section night">
        <div className="frame split top">
          <Reveal>
            <p className="kicker">Methode</p>
            <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
              Weaving
            </h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Eigenhaar und Tresse werden ineinander gelegt. Die fachliche Beschreibung ist ein
              Entwurf, bis das Atelier sie freigibt.
            </p>
            <ol className="steps">
              <li>
                <span className="kicker">01</span>
                <div>
                  <strong>Lesen</strong>
                  <p>Haar, Wunsch, Alltag. Erst dann eine Länge.</p>
                </div>
              </li>
              <li>
                <span className="kicker">02</span>
                <div>
                  <strong>Legen</strong>
                  <p>Die Tresse kommt ins Eigenhaar, nicht darüber.</p>
                </div>
              </li>
              <li>
                <span className="kicker">03</span>
                <div>
                  <strong>Tragen</strong>
                  <p>Unsichtbar im Alltag, sichtbar in der Pflege.</p>
                </div>
              </li>
            </ol>
            <p style={{ marginTop: "1.5rem" }}>
              <Link to="/methode" className="text-link">
                Modell der Methode
              </Link>
            </p>
          </Reveal>
          <figure className="shot">
            <video controls poster="/film/strands.jpg" preload="metadata">
              <source src="/film/weaving.mp4" type="video/mp4" />
            </video>
            <figcaption>
              <span className="chip">KI-Platzhalter</span>
              <span className="mute">Bewegungsstudie, kein Erklärfilm</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="dichte" className="pair" aria-label="Verlängerung und Verdichtung">
        <article>
          <div className="frame">
            <p className="kicker">Verlängerung</p>
            <h2 className="display" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Mehr Länge
            </h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Für Haar, das tragen kann, was dazukommt. Die Menge bleibt eine Entscheidung am
              Kopf, nicht im Formular.
            </p>
          </div>
        </article>
        <article>
          <div className="frame">
            <p className="kicker">Verdichtung</p>
            <h2 className="display" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Mehr Dichte
            </h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Fülle an den Stellen, die dünn wirken. Oft kürzer als eine Verlängerung, und
              ehrlicher.
            </p>
          </div>
        </article>
      </section>

      <HairWorlds />
      <Compare />

      <section id="konfigurator" className="section night">
        <div className="frame">
          <p className="kicker">Schema</p>
          <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
            Konfigurator
          </h2>
          <p className="lede" style={{ margin: "1rem 0 2rem" }}>
            Ein Vorhang aus Strähnen. Er ersetzt keine Beratung und kein Foto von Conny.
          </p>
          <Configurator />
          <p style={{ marginTop: "1.5rem" }}>
            <Link to="/konfigurator" className="text-link">
              Eigene Seite
            </Link>
          </p>
        </div>
      </section>

      <section className="section day">
        <div className="frame">
          <p className="kicker">Leistungen</p>
          <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}>
            Auf Anfrage
          </h2>
          <ul className="price-list">
            {services.slice(0, 3).map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p className="mute">Preisrahmen folgt</p>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "1.5rem" }}>
            <Link to="/leistungen" className="text-link">
              Alle Leistungen
            </Link>
          </p>
        </div>
      </section>

      <section className="section night">
        <div className="frame">
          <p className="kicker">Presse</p>
          <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}>
            Noch ohne Schnitt
          </h2>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Zeitungs- und Presseberichte bekommen hier ihren Platz. Es gibt noch keinen
            freigegebenen Artikel, deshalb keine erfundenen Titel.
          </p>
          <p style={{ marginTop: "1.5rem" }}>
            <Link to="/presse" className="text-link">
              Presseseite
            </Link>
          </p>
        </div>
      </section>

      <section id="stimmen" className="section day">
        <div className="frame">
          <p className="kicker">Stimmen</p>
          <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}>
            Noch ohne Zitat
          </h2>
          <div className="voice-grid" style={{ marginTop: "2rem" }}>
            {["01", "02", "03"].map((num) => (
              <article key={num} className="voice">
                <span className="kicker">{num}</span>
                <p>Platzhalter. Eine Stimme wird erst gezeigt, wenn sie freigegeben ist.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reels" className="section night">
        <div className="frame">
          <p className="kicker">Instagram</p>
          <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}>
            Reels
          </h2>
          <p className="lede" style={{ margin: "1rem 0 1.5rem" }}>
            Das Profil folgt. Die Rahmen halten Studien, bis echte Reels da sind.
          </p>
          <div className="reel-grid">
            {reelStills.map((still) => (
              <button
                key={still.label}
                type="button"
                className="reel"
                onClick={() => setReel(still.label)}
              >
                <img src={still.src} alt="" style={{ objectPosition: still.pos }} />
                <span>
                  {still.label}
                  <br />
                  <em className="mute">Platzhalter</em>
                </span>
              </button>
            ))}
          </div>
          {reel && (
            <p role="status" style={{ marginTop: "1rem" }}>
              {reel} ist noch kein Film. Der Erklärfilm auf der Methodenseite ist eine
              KI-Bewegungsstudie.
            </p>
          )}
        </div>
      </section>

      <section className="section day">
        <div className="frame split top">
          <div>
            <p className="kicker">Kontakt</p>
            <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}>
              Drei Wege
            </h2>
            <div className="channels" style={{ marginTop: "1.5rem" }}>
              <div className="channel">
                <strong>WhatsApp</strong>
                <span className="mute">Nummer folgt</span>
              </div>
              <div className="channel">
                <strong>E-Mail</strong>
                <span className="mute">Adresse folgt</span>
              </div>
              <div className="channel">
                <strong>Instagram</strong>
                <span className="mute">Profil folgt</span>
              </div>
            </div>
          </div>
          <div>
            <p className="lede">Das Beratungsticket und das Formular liegen auf der eigenen Seite.</p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link to="/beratung" className="text-link">
                Beratungsticket
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section night">
        <div className="frame split">
          <figure className="portrait">
            <img src="/film/atelier.jpg" alt="Platzhalter. Leeres Atelier bei Nacht, kein Standortfoto." />
            <figcaption>
              <span className="chip">Platzhalter</span>
              <span className="mute">Nicht die Adresse</span>
            </figcaption>
          </figure>
          <div>
            <p className="kicker">Atelier</p>
            <h2 className="display" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
              Kiel
            </h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Die Stadt steht. Straße, Tür und Öffnungszeiten folgen. Bis dahin keine erfundene
              Hausnummer.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link to="/atelier" className="text-link">
                Anfahrt
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
