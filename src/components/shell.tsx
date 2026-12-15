import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { chapters } from "@/content/site";
import { FxBoot } from "@/components/fx-boot";

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    dialog.current?.close();
  }, [path]);

  const solid = path !== "/" || scrolled;

  return (
    <>
      <FxBoot />
      <a className="skip" href="#inhalt">
        Zum Inhalt
      </a>
      {!reduce && <motion.div className="progress" style={{ scaleX }} aria-hidden />}
      <header className={solid ? "topbar solid" : "topbar"}>
        <Link to="/" className="wordmark">
          HAARVINCI
        </Link>
        <button type="button" className="index-btn" onClick={() => dialog.current?.showModal()}>
          Index
        </button>
      </header>
      <dialog ref={dialog} className="index-dialog" aria-label="Index">
        <div className="index-sheet">
          <div className="sprocket" aria-hidden />
          <div className="index-body">
            <div className="index-head">
              <p className="kicker">Nachtfilm · 13 Kapitel</p>
              <button type="button" className="index-btn" onClick={() => dialog.current?.close()}>
                Schließen
              </button>
            </div>
            <ol className="index-list">
              {chapters.map((chapter, index) => (
                <li key={chapter.num}>
                  <Link
                    to={chapter.to}
                    hash={chapter.hash}
                    onClick={() => dialog.current?.close()}
                  >
                    <small>{chapter.num}</small>
                    <span>
                      <motion.strong
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduce ? 0 : index * 0.03, duration: 0.45 }}
                      >
                        {chapter.title}
                      </motion.strong>
                      <em>{chapter.note}</em>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </dialog>
      <main id="inhalt">{children}</main>
      <footer className="footer night">
        <span>HAARVINCI · Kiel</span>
        <span>Entwurf 001 · nicht veröffentlicht</span>
        <span>Bilder mit Platzhalter sind kein Kundenmaterial</span>
      </footer>
    </>
  );
}
