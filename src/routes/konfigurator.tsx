import { createFileRoute } from "@tanstack/react-router";
import { Configurator } from "@/components/configurator";
import { Page } from "@/components/page";

export const Route = createFileRoute("/konfigurator")({
  component: KonfiguratorPage,
});

function KonfiguratorPage() {
  return (
    <Page
      kicker="Kapitel 07"
      title="Konfigurator"
      lede="Länge in Zentimetern, Dichte in drei Stufen, neun Farbrichtungen, drei Strukturen. Ein Schema für das Gespräch, keine Zusage."
    >
      <section className="section night" style={{ paddingTop: 0 }}>
        <div className="frame">
          <Configurator />
        </div>
      </section>
    </Page>
  );
}
