import { createFileRoute } from "@tanstack/react-router";
import { worlds } from "@/content/site";
import { HairWorlds } from "@/components/worlds";
import { Page } from "@/components/page";

export const Route = createFileRoute("/welten")({
  component: Welten,
});

function Welten() {
  return (
    <Page
      kicker="Kapitel 05"
      title="Haarwelten"
      lede="Vier Felder, die sich später mit Arbeiten füllen. Auf der Startseite liegen sie nebeneinander, hier untereinander."
    >
      <HairWorlds />
      <section className="section day">
        <div className="frame">
          <ol className="steps">
            {worlds.map((world) => (
              <li key={world.num}>
                <span className="kicker">{world.num}</span>
                <div>
                  <strong>{world.title}</strong>
                  <p>{world.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Page>
  );
}
