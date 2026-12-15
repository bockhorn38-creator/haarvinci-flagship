import { useEffect, useRef, useState } from "react";
import { worlds } from "@/content/site";

export function HairWorlds() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;
    const onWheel = (event: WheelEvent) => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && event.deltaY > 0;
      if (atStart || atEnd) return;
      el.scrollLeft += event.deltaY;
      event.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const panels = [...el.querySelectorAll<HTMLElement>("[data-world]")];
      const left = el.scrollLeft;
      let best = 0;
      let dist = Number.POSITIVE_INFINITY;
      panels.forEach((panel, index) => {
        const d = Math.abs(panel.offsetLeft - left);
        if (d < dist) {
          dist = d;
          best = index;
        }
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (index: number) => {
    const el = scroller.current;
    const panel = el?.querySelectorAll<HTMLElement>("[data-world]")[index];
    panel?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section id="welten" className="section night" aria-labelledby="welten-title">
      <div className="frame worlds-head">
        <div>
          <p className="kicker">Horizontal</p>
          <h2 id="welten-title" className="display" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
            Haarwelten
          </h2>
        </div>
        <div className="dots" role="tablist" aria-label="Haarwelten">
          {worlds.map((world, index) => (
            <button
              key={world.num}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-current={active === index ? "true" : undefined}
              onClick={() => go(index)}
            >
              <i />
              <span className="sr-only">{world.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div
        className="worlds-scroller"
        ref={scroller}
        tabIndex={0}
        aria-label="Haarwelten, seitlich scrollbar"
      >
        {worlds.map((world) => (
          <article key={world.num} className="world" data-world>
            <p className="kicker">{world.num}</p>
            <div>
              <h3>{world.title}</h3>
              <p className="lede">{world.text}</p>
            </div>
            <p className="mute">Platzhalter · die Welt wird mit echten Arbeiten gefüllt.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
