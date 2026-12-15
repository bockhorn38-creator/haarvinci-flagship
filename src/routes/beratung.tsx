import { createFileRoute } from "@tanstack/react-router";
import { ContactForm, TicketForm } from "@/components/forms";
import { Page } from "@/components/page";

export const Route = createFileRoute("/beratung")({
  component: Beratung,
});

function Beratung() {
  return (
    <Page
      kicker="Kapitel 12"
      title="Beratung"
      lede="Ein persönliches Ticket für den Wunsch. Es bleibt auf diesem Gerät, bis ein Versand an das Atelier angeschlossen ist."
      tone="day"
    >
      <section className="section day" style={{ paddingTop: 0 }}>
        <div className="frame">
          <TicketForm />
        </div>
      </section>
      <section className="section night">
        <div className="frame split top">
          <div>
            <p className="kicker">Direkt</p>
            <h2 className="display" style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}>
              WhatsApp, E-Mail, Instagram
            </h2>
            <div className="channels" style={{ marginTop: "1.5rem" }}>
              <div className="channel" style={{ borderColor: "var(--color-line)" }}>
                <strong>WhatsApp</strong>
                <span className="mute">Nummer folgt. Kein Blindlink.</span>
              </div>
              <div className="channel" style={{ borderColor: "var(--color-line)" }}>
                <strong>E-Mail</strong>
                <span className="mute">Adresse folgt.</span>
              </div>
              <div className="channel" style={{ borderColor: "var(--color-line)" }}>
                <strong>Instagram</strong>
                <span className="mute">Profil folgt.</span>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </Page>
  );
}
