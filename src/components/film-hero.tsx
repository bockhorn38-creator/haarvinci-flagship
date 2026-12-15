import { useEffect, useRef } from "react";

const VERT = `attribute vec2 uv;attribute vec2 position;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`;

const FRAG = `precision highp float;uniform float uZeit;uniform vec2 uAufl;varying vec2 vUv;
void main(){
  vec2 p=(vUv-0.5)*vec2(uAufl.x/max(uAufl.y,1.0),1.0);
  float t=uZeit*0.12;
  float band=0.0;
  for(int i=1;i<6;i++){
    float fi=float(i);
    float y=p.y+0.16*sin(p.x*(1.3+fi*0.28)+t*(0.55+fi*0.08)+fi*1.7);
    band+=0.055/(0.018+abs(y-(fi-3.0)*0.11));
  }
  vec3 night=vec3(0.063,0.055,0.047);
  vec3 champagne=vec3(0.77,0.64,0.45);
  vec3 foam=vec3(0.93,0.88,0.78);
  float glow=clamp(band*0.18,0.0,1.0);
  vec3 col=mix(night,champagne,glow);
  col=mix(col,foam,smoothstep(0.78,1.0,glow)*0.28);
  float vig=smoothstep(1.2,0.15,length(vUv-0.5));
  gl_FragColor=vec4(col*vig,1.0);
}`;

export function FilmHero() {
  const host = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    let dead = false;
    let cleanup = () => {};

    (async () => {
      try {
        const { Renderer, Program, Mesh, Triangle } = await import("ogl");
        if (dead) return;
        const renderer = new Renderer({
          canvas,
          dpr: Math.min(window.devicePixelRatio || 1, 2),
          antialias: false,
          alpha: false,
        });
        const gl = renderer.gl;
        const program = new Program(gl, {
          vertex: VERT,
          fragment: FRAG,
          uniforms: {
            uZeit: { value: 2.4 },
            uAufl: { value: [1, 1] },
          },
        });
        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
        const size = () => {
          if (!host.current) return;
          renderer.setSize(host.current.clientWidth, host.current.clientHeight);
          program.uniforms.uAufl.value = [host.current.clientWidth, host.current.clientHeight];
          renderer.render({ scene: mesh });
        };
        size();
        const onResize = () => size();
        window.addEventListener("resize", onResize);
        let visible = true;
        const io = new IntersectionObserver(([entry]) => {
          visible = entry?.isIntersecting ?? false;
        });
        io.observe(el);
        let raf = 0;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const loop = (t: number) => {
          raf = requestAnimationFrame(loop);
          if (!visible || document.hidden || reduce) return;
          program.uniforms.uZeit.value = 2.4 + t / 1000;
          renderer.render({ scene: mesh });
        };
        if (!reduce) raf = requestAnimationFrame(loop);
        const status = ((window as unknown as { __fx?: { effekte: Record<string, unknown> } }).__fx ??= {
          effekte: {},
        });
        status.effekte["webgl-hero"] = { aktiv: !reduce, fehler: null };
        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          io.disconnect();
        };
      } catch (error) {
        const status = ((window as unknown as { __fx?: { effekte: Record<string, unknown> } }).__fx ??= {
          effekte: {},
        });
        status.effekte["webgl-hero"] = { aktiv: false, fehler: String(error) };
      }
    })();

    return () => {
      dead = true;
      cleanup();
    };
  }, []);

  return (
    <section id="film" className="film night" ref={host} aria-label="Filmischer Einstieg">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="film-copy">
        <p className="kicker">Atelier · Kiel</p>
        <h1>
          HAAR<span>VINCI</span>
        </h1>
        <p className="film-conny">Conny</p>
        <div className="film-meta">
          <p className="lede">
            Länge und Dichte, gewebt ins eigene Haar. Ein internationales Atelier in Kiel.
            Conny ist das Gesicht — das Porträt folgt.
          </p>
          <p className="mute">Hair extensions, woven.</p>
        </div>
      </div>
    </section>
  );
}
