import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/page";
import { WeavingModel } from "@/components/weaving-model";

export const Route = createFileRoute("/methode")({
  component: Methode,
});

function Methode() {
  return (
    <Page
      kicker="Kapitel 03"
      title="Weaving"
      lede="Sechs Bewegungen, als Atelierstudie. Drehen, Schritte wählen oder den Ablauf laufen lassen. Connys Worte stehen noch aus."
    >
      <WeavingModel />
      <section className="section day">
        <div className="frame split top">
          <div>
            <p className="chip">Noch offen</p>
            <h2 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", marginTop: "1rem" }}>
              Was das Modell nicht ersetzt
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
              <span className="mute">Sechs Sekunden Licht im Haar, kein Erklärfilm</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </Page>
  );
}
