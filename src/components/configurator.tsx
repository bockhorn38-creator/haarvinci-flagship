import { useMemo, useState } from "react";
import { densities, structures, tones, type DensityId, type StructureId, type ToneId } from "@/content/site";

export function Configurator({ compact = false }: { compact?: boolean }) {
  const [length, setLength] = useState(45);
  const [density, setDensity] = useState<DensityId>("mittel");
  const [structure, setStructure] = useState<StructureId>("gewellt");
  const [tone, setTone] = useState<ToneId>("honig");

  const count = densities.find((item) => item.id === density)?.count ?? 28;
  const toneClass = tones.find((item) => item.id === tone)?.tone ?? "tone-honig";
  const strands = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);

  return (
    <div className="curtain-wrap">
      <div className={`curtain ${toneClass}`} aria-hidden>
        {strands.map((strand) => (
          <span
            key={strand}
            className={`strand ${toneClass} ${structure === "glatt" ? "" : structure === "gewellt" ? "wellen" : "lockig"}`}
            style={{
              height: `${32 + length * 0.85}%`,
              animationDelay: `${(strand % 7) * 0.12}s`,
              ["--tilt" as string]: `${structure === "lockig" ? 7 : 3.5}deg`,
            }}
          />
        ))}
      </div>
      <form className="controls" onSubmit={(event) => event.preventDefault()}>
        {!compact && (
          <p className="note mute">
            Schema, keine Vorschau am eigenen Kopf. Länge, Menge und Farbe entscheiden sich im Atelier.
          </p>
        )}
        <label>
          <span className="control-label">
            Länge <span className="tabular-nums">{length} cm</span>
          </span>
          <input
            className="line"
            type="range"
            min={20}
            max={70}
            value={length}
            onChange={(event) => setLength(Number(event.target.value))}
            suppressHydrationWarning
          />
        </label>
        <div>
          <p className="control-label">Dichte</p>
          <div className="choices">
            {densities.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={density === item.id}
                onClick={() => setDensity(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="control-label">Struktur</p>
          <div className="choices">
            {structures.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={structure === item.id}
                onClick={() => setStructure(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="control-label">
            Farbe <span>{tones.find((item) => item.id === tone)?.name}</span>
          </p>
          <div className="swatches">
            {tones.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.tone}
                aria-pressed={tone === item.id}
                aria-label={item.name}
                onClick={() => setTone(item.id)}
              />
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
