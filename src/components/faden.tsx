import { useEffect, useRef, useState } from "react";

type Frame = {
  kicker: string;
  title: string;
  text: string;
  kind: "wort" | "film" | "bild";
  src?: string;
  alt?: string;
};

const frames: Frame[] = [
  {
    kind: "wort",
    kicker: "Heute",
    title: "Der Raum hält noch Licht.",
    text: "Kein Feed. Ein Faden durch das, was im Atelier gerade da ist.",
  },
  {
    kind: "film",
    kicker: "Film",
    title: "Eine Bewegung.",
    text: "Kurz, stumm, nur solange dieser Knoten hält.",
    src: "/einblick/film.mp4",
  },
  {
    kind: "bild",
    kicker: "Person",
    title: "Conny, ohne Straße.",
    text: "Haltung, nicht Plakat. Demobild aus dem Kampagnenversuch.",
    src: "/einblick/person.jpg",
    alt: "Conny mit Kapuze und verschränkten Armen vor einer dunklen Wand.",
  },
  {
    kind: "bild",
    kicker: "Material",
    title: "Das Haar, bevor es fällt.",
    text: "Makro, kein Vorher-Nachher.",
    src: "/film/strands.jpg",
    alt: "Nahaufnahme dunkler Haarsträhnen im Champagnerlicht.",
  },
  {
    kind: "wort",
    kicker: "Draussen",
    title: "So käme es an.",
    text: "Ein Satz, kein Herz, keine Zahl. Instagram ist hier nur die leise Form, nicht die Galerie.",
  },
];

const last = frames.length - 1;

export function Faden() {
  const pos = useRef(0);
  const drag = useRef<{ y: number; pos: number } | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState(0);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setQuiet(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const active = Math.round(at) === 1 && !quiet;
    if (active) node.play().catch(() => {});
    else node.pause();
  }, [at, quiet]);

  function go(next: number) {
    const clamped = Math.min(last, Math.max(0, next));
    pos.current = clamped;
    setAt(clamped);
  }

  function move(clientY: number) {
    const start = drag.current;
    if (!start) return;
    const next = Math.min(last, Math.max(0, start.pos + (start.y - clientY) / 160));
    pos.current = next;
    setAt(next);
  }

  const lower = Math.floor(at);
  const upper = Math.min(last, lower + 1);
  const mix = at - lower;
  const shown = frames[Math.round(at)];
  const visible = mix > 0.02 ? [lower, upper] : [lower];

  return (
    <main className="faden">
      <div
        className="faden-stage"
        data-quiet={quiet ? "1" : undefined}
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest("button")) return;
          drag.current = { y: event.clientY, pos: pos.current };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => move(event.clientY)}
        onPointerUp={() => {
          drag.current = null;
          go(Math.round(pos.current));
        }}
        onPointerCancel={() => {
          drag.current = null;
          go(Math.round(pos.current));
        }}
      >
        {[...new Set(visible)].map((index) => {
          const frame = frames[index];
          const open = index === lower ? 1 : mix;
          return (
            <article
              key={frame.kicker}
              className="faden-layer"
              style={{
                clipPath: `inset(${(1 - open) * 100}% 0 0 0)`,
                zIndex: index,
              }}
              aria-hidden={open < 0.5}
            >
              {frame.kind === "bild" && (
                <img src={frame.src} alt="" draggable={false} />
              )}
              {frame.kind === "film" && (
                <video
                  ref={video}
                  src={frame.src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/einblick/person.jpg"
                />
              )}
              {frame.kind === "wort" && index === last && (
                <img src="/film/conny.jpg" alt="" draggable={false} />
              )}
              <div className="faden-shade" />
              <div className="faden-copy">
                <p className="kicker">{frame.kicker}</p>
                <h1>{frame.title}</h1>
                <p>{frame.text}</p>
              </div>
            </article>
          );
        })}
        <div className="faden-thread" aria-hidden={false}>
          {frames.map((frame, index) => (
            <button
              key={frame.kicker}
              type="button"
              className="faden-knot"
              style={{ top: `${8 + (index / last) * 84}%` }}
              aria-current={Math.round(at) === index}
              aria-label={`${frame.kicker}: ${frame.title}`}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => go(index)}
            >
              <i />
            </button>
          ))}
        </div>
        <p className="faden-hint">Faden ziehen</p>
      </div>
      <p className="faden-live" aria-live="polite">
        {shown.kicker}. {shown.title}
      </p>
      <p className="faden-note">
        Entwurf, nicht in der Hauptseite. Demomaterial: kein Live-Instagram, keine Follower, keine
        erfundenen Ateliernotizen. Der Film lädt erst hier und spielt nur auf diesem Knoten.
      </p>
    </main>
  );
}
