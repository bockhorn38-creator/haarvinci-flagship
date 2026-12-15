import { useEffect, useRef } from "react";

const VERT = `attribute vec2 uv;attribute vec2 position;varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}`;

const FRAG = `precision highp float;
uniform float uZeit;
uniform float uReveal;
uniform vec2 uAufl;
uniform sampler2D uBild;
uniform float uBereit;
varying vec2 vUv;

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main(){
  float aspect = uAufl.x / max(uAufl.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float reveal = clamp(uReveal, 0.0, 1.0);
  float amp = mix(0.17, 0.055, smoothstep(0.62, 1.0, reveal));
  float t = uZeit * 0.12;
  float d = 1.0;
  float band = 0.0;
  for(int i = 1; i < 6; i++){
    float fi = float(i);
    float y = p.y + amp * sin(p.x * (1.3 + fi * 0.28) + t * (0.55 + fi * 0.08) + fi * 1.7);
    float target = (fi - 3.0) * 0.11;
    float dist = abs(y - target);
    d = min(d, dist);
    band += 0.055 / (0.018 + dist);
  }

  vec3 night = vec3(0.063, 0.055, 0.047);
  vec3 champagne = vec3(0.77, 0.64, 0.45);
  vec3 foam = vec3(0.93, 0.88, 0.78);
  float glow = clamp(band * 0.18, 0.0, 1.0);
  vec3 ribbons = mix(night, champagne, glow);
  ribbons = mix(ribbons, foam, smoothstep(0.78, 1.0, glow) * 0.28);
  float vig = smoothstep(1.22, 0.16, length(vUv - 0.5));
  ribbons *= vig;

  float sa = aspect;
  float ia = 0.75;
  vec2 uv = vUv;
  float lift = (1.0 - smoothstep(0.18, 0.86, reveal)) * 0.05;
  if(sa > ia){
    float ySpan = ia / sa;
    uv.y = (vUv.y - 0.5) * ySpan + 0.78 + lift;
    uv.x = vUv.x;
  }else{
    float xSpan = sa / ia;
    uv.x = (vUv.x - 0.5) * xSpan + 0.5;
    uv.y = vUv.y + lift;
  }

  vec3 photo = texture2D(uBild, clamp(uv, 0.002, 0.998)).rgb;
  float luma = dot(photo, vec3(0.299, 0.587, 0.114));
  photo = mix(photo, photo * vec3(1.05, 0.96, 0.86), 0.32);
  photo = mix(night, photo, smoothstep(0.02, 0.24, luma) * 0.88 + 0.12);

  float thin = mix(0.0012, 0.012, smoothstep(0.08, 0.34, reveal));
  float streak = (1.0 - smoothstep(thin * 0.2, thin, d)) * smoothstep(0.05, 0.18, reveal);

  float wide = mix(0.0, 0.7, smoothstep(0.32, 0.8, reveal));
  float slit = (1.0 - smoothstep(max(wide * 0.18, 0.0008), max(wide, 0.001), d)) * smoothstep(0.28, 0.42, reveal);

  float partAmt = smoothstep(0.4, 0.9, reveal);
  float center = 0.05 * sin(p.y * 2.2 + t);
  float curtain = 1.0 - smoothstep(mix(0.012, 1.7, partAmt), mix(0.0, 0.12, partAmt), abs(p.x - center));

  float openY = mix(0.04, 0.62, smoothstep(0.1, 0.84, reveal));
  float barY = smoothstep(0.0, 0.11, abs(vUv.y - 0.5) - openY);
  float openX = mix(0.07, 0.62, smoothstep(0.36, 0.92, reveal));
  float barX = smoothstep(0.0, 0.16, abs(vUv.x - 0.5) - openX);
  float gate = (1.0 - barY) * (1.0 - barX);

  float assembled = clamp(max(slit, curtain * smoothstep(0.4, 0.55, reveal)), 0.0, 1.0) * gate;
  float mask = clamp(max(streak, assembled), 0.0, 1.0) * uBereit;

  vec3 col = mix(ribbons, photo, mask);
  col += champagne * glow * mix(0.62, 0.14, mask);
  col += foam * pow(glow, 3.0) * 0.07;

  float sweep = smoothstep(0.3, 0.74, reveal);
  float beam = exp(-pow((vUv.x - sweep) * 7.5, 2.0));
  float beamLife = smoothstep(0.28, 0.4, reveal) * (1.0 - smoothstep(0.74, 0.9, reveal));
  col += champagne * beam * beamLife * (0.22 + mask * 0.45);

  float grain = hash(vUv * uAufl.xy + fract(uZeit * 0.37) * 19.0);
  col += (grain - 0.5) * 0.045;
  col *= vig * 0.9 + 0.1;
  gl_FragColor = vec4(col, 1.0);
}`;

function ramp(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

function paintProgress(host: HTMLElement, progress: number) {
  const reveal = Math.min(1, Math.max(0, progress));
  host.style.setProperty("--reveal", reveal.toFixed(4));
  host.style.setProperty("--brand", (1 - ramp(reveal, 0.34, 0.58)).toFixed(4));
  host.style.setProperty("--intro", ramp(reveal, 0.58, 0.96).toFixed(4));
  host.style.setProperty("--l1", ramp(reveal, 0.58, 0.66).toFixed(4));
  host.style.setProperty("--l2", ramp(reveal, 0.64, 0.74).toFixed(4));
  host.style.setProperty("--l3", ramp(reveal, 0.72, 0.88).toFixed(4));
  host.style.setProperty("--l4", ramp(reveal, 0.86, 0.96).toFixed(4));
}

export function FilmHero() {
  const host = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    let dead = false;
    let localDisconnect = () => {};
    let reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = { value: reduce ? 1 : 0 };

    if (reduce) {
      el.dataset.still = "true";
      paintProgress(el, 1);
    }

    (async () => {
      try {
        const [{ Renderer, Program, Mesh, Triangle, Texture }, gsapMod, stMod] = await Promise.all([
          import("ogl"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (dead) return;
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);

        const renderer = new Renderer({
          canvas,
          dpr: Math.min(window.devicePixelRatio || 1, 1.75),
          antialias: false,
          alpha: false,
        });
        const gl = renderer.gl;
        const texture = new Texture(gl, {
          generateMipmaps: false,
          minFilter: gl.LINEAR,
          magFilter: gl.LINEAR,
          wrapS: gl.CLAMP_TO_EDGE,
          wrapT: gl.CLAMP_TO_EDGE,
        });
        const program = new Program(gl, {
          vertex: VERT,
          fragment: FRAG,
          uniforms: {
            uZeit: { value: 2.4 },
            uReveal: { value: reveal.value },
            uAufl: { value: [1, 1] },
            uBild: { value: texture },
            uBereit: { value: 0 },
          },
        });
        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
        let raf = 0;
        let visible = true;
        let killScroll: (() => void) | null = null;

        const draw = () => {
          if (!host.current) return;
          renderer.setSize(host.current.clientWidth, host.current.clientHeight);
          program.uniforms.uAufl.value = [host.current.clientWidth, host.current.clientHeight];
          program.uniforms.uReveal.value = reveal.value;
          renderer.render({ scene: mesh });
        };

        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (dead) return;
          texture.image = image;
          program.uniforms.uBereit.value = 1;
          draw();
        };
        image.src = "/film/conny.jpg";

        const onResize = () => {
          draw();
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize);
        const ro = new ResizeObserver(() => draw());
        ro.observe(el);
        const io = new IntersectionObserver(([entry]) => {
          visible = entry?.isIntersecting ?? false;
        });
        io.observe(el);

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const applyMotion = () => {
          reduce = motion.matches;
          if (reduce) {
            killScroll?.();
            killScroll = null;
            reveal.value = 1;
            el.dataset.still = "true";
            paintProgress(el, 1);
            draw();
            return;
          }
          delete el.dataset.still;
          if (killScroll) return;
          const trigger = ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 760 ? 1.75 : 2.55))}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              reveal.value = self.progress;
              paintProgress(el, self.progress);
            },
          });
          killScroll = () => {
            trigger.kill();
            killScroll = null;
          };
        };
        applyMotion();
        motion.addEventListener("change", applyMotion);

        const loop = (now: number) => {
          raf = requestAnimationFrame(loop);
          if (!visible || document.hidden) return;
          if (!reduce) program.uniforms.uZeit.value = 2.4 + now / 1000;
          program.uniforms.uReveal.value = reveal.value;
          renderer.render({ scene: mesh });
        };
        raf = requestAnimationFrame(loop);
        draw();

        const status = ((window as unknown as { __fx?: { effekte: Record<string, unknown> } }).__fx ??= {
          effekte: {},
        });
        status.effekte["webgl-hero"] = { aktiv: !reduce, fehler: null };

        localDisconnect = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          ro.disconnect();
          motion.removeEventListener("change", applyMotion);
          io.disconnect();
          killScroll?.();
          localDisconnect = () => {};
        };
        if (dead) localDisconnect();
      } catch (error) {
        if (!dead) {
          el.dataset.webgl = "off";
          el.dataset.still = "true";
          paintProgress(el, 1);
        }
        const status = ((window as unknown as { __fx?: { effekte: Record<string, unknown> } }).__fx ??= {
          effekte: {},
        });
        status.effekte["webgl-hero"] = { aktiv: false, fehler: String(error) };
      }
    })();

    return () => {
      dead = true;
      localDisconnect();
    };
  }, []);

  return (
    <section id="film" className="film night" ref={host} aria-label="Filmischer Einstieg">
      <canvas ref={canvasRef} aria-hidden="true" />
      <img
        className="film-fallback"
        src="/film/conny.jpg"
        alt=""
      />
      <div className="film-scrim" aria-hidden="true" />
      <div className="film-stage">
        <div className="film-brand">
          <p className="kicker">Atelier · Kiel</p>
          <h1>
            HAAR<span>VINCI</span>
          </h1>
          <div className="film-meta">
            <p className="lede">Länge und Dichte, gewebt ins eigene Haar.</p>
            <p className="mute">Hair extensions, woven.</p>
          </div>
        </div>
        <div className="film-person">
          <p className="kicker">Das Gesicht</p>
          <h2>Conny</h2>
          <p className="lede">
            Ich bin Conny. Bevor ich Länge verspreche, lese ich das Haar, das schon da ist.
            HAARVINCI ist mein Atelier in Kiel — nah in der Arbeit, international im Anspruch.
          </p>
          <p className="film-note mute">Filmstudie · erfundene Figur, kein dokumentarisches Porträt</p>
        </div>
      </div>
      <p className="film-cue">
        <i aria-hidden="true" />
        Rollen
      </p>
    </section>
  );
}
