import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/page";

export const Route = createFileRoute("/methode")({
  component: Methode,
});

function Methode() {
  return (
    <Page
      kicker="Kapitel 03"
      title="Weaving"
      lede="Die Methode bekommt eine eigene Seite, damit der Film auf der Startseite nicht alles erklären muss. Der Text ist ein Gerüst."
    >
      <section className="section day">
        <div className="frame split top">
          <div>
            <p className="chip">Platzhalter</p>
            <h2 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", marginTop: "1rem" }}>
              Was noch fehlt
            </h2>
            <ul className="steps">
              <li>
                <span className="kicker">01</span>
                <p>Connys Worte zur Methode, nicht die eines Entwurfs.</p>
              </li>
              <li>
                <span className="kicker">02</span>
                <p>Ein echter Erklärfilm, mit Händen und Zustimmung.</p>
              </li>
              <li>
                <span className="kicker">03</span>
                <p>Pflege, Halt und was das Haar nicht verträgt.</p>
              </li>
            </ul>
          </div>
          <figure className="shot">
            <video controls poster="/film/strands.jpg" preload="metadata">
              <source src="/film/weaving.mp4" type="video/mp4" />
            </video>
            <figcaption>
              <span className="chip">KI-Platzhalter</span>
              <span className="mute">Sechs Sekunden Licht im Haar</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </Page>
  );
}
