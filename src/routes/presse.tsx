import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/page";

const clips = [
  { num: "01", line: "Ein Zeitungsbericht, sobald er gedruckt und freigegeben ist." },
  { num: "02", line: "Ein Magazin, ohne erfundenen Titel und ohne Logo." },
  { num: "03", line: "Ein Porträt über Conny, wenn sie es so wollen." },
];

export const Route = createFileRoute("/presse")({
  component: Presse,
});

function Presse() {
  return (
    <Page
      kicker="Kapitel 09"
      title="Presse"
      lede="Der Satzspiegel ist vorbereitet. Die Artikel nicht. Was hier steht, ist der leere Rahmen."
    >
      <section className="section night" style={{ paddingTop: 0 }}>
        <div className="frame press-grid">
          {clips.map((clip) => (
            <article key={clip.num} className="clip">
              <span className="chip">Platzhalter</span>
              <div>
                <p className="kicker">{clip.num}</p>
                <p>{clip.line}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
