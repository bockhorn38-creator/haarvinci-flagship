import { useEffect, useState } from "react";

type Ticket = {
  id: string;
  name: string;
  reach: string;
  wish: string;
  when: string;
};

const KEY = "haarvinci-ticket";

export function TicketForm() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    try {
      setTicket(JSON.parse(raw) as Ticket);
    } catch {
      localStorage.removeItem(KEY);
    }
  }, []);

  return (
    <div className="split top">
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const name = String(data.get("name") || "").trim();
          const reach = String(data.get("reach") || "").trim();
          const wish = String(data.get("wish") || "").trim();
          const when = String(data.get("when") || "").trim();
          if (name.length < 2 || reach.length < 3 || wish.length < 3) {
            setError("Name, Erreichbarkeit und Wunsch brauchen jeweils ein paar Zeichen.");
            return;
          }
          const next: Ticket = {
            id: `HV-${String(Date.now()).slice(-4)}`,
            name,
            reach,
            wish,
            when: when || "offen",
          };
          localStorage.setItem(KEY, JSON.stringify(next));
          setTicket(next);
          setError("");
          event.currentTarget.reset();
        }}
      >
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Erreichbarkeit
          <input name="reach" autoComplete="email" placeholder="E-Mail oder Telefon" required />
        </label>
        <label>
          Wunsch
          <textarea name="wish" required placeholder="Länge, Dichte, Anlass" />
        </label>
        <label>
          Wunschzeit
          <input name="when" placeholder="Zum Beispiel dienstags nach 16 Uhr" />
        </label>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="submit" type="submit">
          Ticket legen
        </button>
        <p className="note mute">
          Bleibt nur auf diesem Gerät. Es wird noch nichts an das Atelier gesendet.
        </p>
      </form>
      <div aria-live="polite">
        {ticket ? (
          <article className="ticket">
            <p className="kicker">Beratungsticket</p>
            <strong>{ticket.id}</strong>
            <p>
              {ticket.name} · {ticket.when}
            </p>
            <p>{ticket.wish}</p>
            <p className="mute">Erreichbar über {ticket.reach}</p>
          </article>
        ) : (
          <p className="mute">Noch kein Ticket in diesem Browser.</p>
        )}
      </div>
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = String(data.get("message") || "").trim();
        const name = String(data.get("name") || "").trim();
        if (name.length < 2 || message.length < 4) return;
        setSent(true);
        event.currentTarget.reset();
      }}
    >
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Nachricht
        <textarea name="message" required />
      </label>
      <button className="submit" type="submit">
        Notiz behalten
      </button>
      {sent && (
        <p role="status">
          Notiz angenommen, nur in dieser Ansicht. Ein Versand ist noch nicht angeschlossen.
        </p>
      )}
    </form>
  );
}
