import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/page";

export const Route = createFileRoute("/atelier")({
  component: Atelier,
});

function Atelier() {
  return (
    <Page
      kicker="Kapitel 13"
      title="Atelier"
      lede="Kiel ist der Ort. Die genaue Tür wird eingetragen, sobald sie feststeht. Bis dahin keine Karte mit einer erfundenen Hausnummer."
    >
      <section className="section night" style={{ paddingTop: 0 }}>
        <div className="frame split top">
          <figure className="portrait">
            <img
              src="/film/atelier.jpg"
              alt="Platzhalter. Leeres Atelier bei Nacht, Stuhl und Licht, kein Foto des echten Raums."
            />
            <figcaption>
              <span className="chip">KI-Platzhalter</span>
              <span className="mute">Stimmung, nicht der Standort</span>
            </figcaption>
          </figure>
          <div>
            <ul className="steps">
              <li>
                <span className="kicker">Stadt</span>
                <p>Kiel</p>
              </li>
              <li>
                <span className="kicker">Adresse</span>
                <p>Folgt</p>
              </li>
              <li>
                <span className="kicker">Öffnung</span>
                <p>Folgt. Beratung nach Vereinbarung ist die Absicht, noch nicht der Aushang.</p>
              </li>
              <li>
                <span className="kicker">Anfahrt</span>
                <p>
                  Öffentliche Beschreibung der Strecke kommt mit der Adresse. Eine Karte ohne Tür
                  würde nur so tun, als wüsste sie den Weg.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </Page>
  );
}
