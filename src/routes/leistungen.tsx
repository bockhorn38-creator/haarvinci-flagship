import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/content/site";
import { Page } from "@/components/page";

export const Route = createFileRoute("/leistungen")({
  component: Leistungen,
});

function Leistungen() {
  return (
    <Page
      kicker="Kapitel 08"
      title="Leistungen"
      lede="Die Struktur steht. Preise bleiben auf Anfrage, bis das Atelier sie nennt. Keine erfundenen Beträge."
      tone="day"
    >
      <section className="section day" style={{ paddingTop: 0 }}>
        <div className="frame">
          <ul className="price-list">
            {services.map((service) => (
              <li key={service.title}>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
                <p className="kicker">auf Anfrage</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
