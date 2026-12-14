/*
 * Hero de Modify — cabeza central con un anillo de paneles de cristal curvados en órbita.
 * Mecánica: el anillo es un cilindro (R) cortado en tiras verticales; cada tira se coloca en 3D y
 * todo el conjunto gira (ringSeconds por vuelta). Escritorio: escenario fijo de 1440×810 escalado
 * al ancho. Móvil/tablet: texto real apilado + recorte del escenario centrado en la cabeza.
 */
import { useLayoutEffect, useRef } from "react";
import manImg from "../assets/hero/man.webp";
import tSilk from "../assets/hero/t_silk.jpg";
import tSphere from "../assets/hero/t_sphere.jpg";
import tWave from "../assets/hero/t_wave.jpg";
import tMount from "../assets/hero/t_mount.jpg";

const STAGE_W = 1440;
const STAGE_H = 810;
const DESKTOP_MIN = 1100; // ancho a partir del cual se usa el escenario completo
const M_FOCUS = 690; // x del escenario que queda centrado en móvil
const M_TOP = 330; // y a partir de la cual se muestra la escena en móvil
const M_REF_W = 660; // ancho de escenario visible en móvil (móvil estrecho)

const ICON = {
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m14 4-4 16"/></svg>',
  apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  bars: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="12" width="4" height="9" rx="1.2"/><rect x="10" y="7" width="4" height="14" rx="1.2"/><rect x="17" y="3" width="4" height="18" rx="1.2"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 3c.7 5 2.600 7.300 7.500 8-4.900.7-6.800 3-7.500 8-.7-5-2.600-7.300-7.500-8C7.400 10.300 9.300 8 10 3Z"/><path d="M19 14c.3 2 1 2.700 3 3-2 .3-2.700 1-3 3-.3-2-1-2.700-3-3 2-.3 2.700-1 3-3Z"/></svg>',
};
const ARROW =
  '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 9 3M4 3h5v5"/></svg>';

type Panel = [number, number, number, number, string, any?];
// [ángulo, arco, y, alto, tipo, extra]
const BASE: Panel[] = [
  [-35.9, 12.4, -111, 130, "card", ["code", "Desarrollo web", "Experiencias digitales que convierten."]],
  [-25.2, 7.8, -91, 96, "tile", "silk"],
  [-31, 5.6, 67, 88, "tile", "wave"],
  [-21.9, 12, 82, 130, "card", ["bars", "Automatización", "Optimiza procesos, ahorra tiempo."]],
  [32.3, 12.2, -95, 130, "card", ["apps", "Aplicaciones a medida", "Herramientas que se adaptan a ti."]],
  [43.5, 8.2, -68, 100, "tile", "mount"],
  [16.5, 7, 61, 90, "tile", "sphere"],
  [28, 12, 93, 130, "card", ["spark", "Inteligencia artificial", "Lleva tu negocio un paso más allá."]],
];
// El mismo recorrido repetido cada 90° para que el anillo nunca quede vacío al girar.
const TILE_SWAP: Record<string, string> = { silk: "mount", mount: "silk", wave: "sphere", sphere: "wave" };
const P: Panel[] = [0, 90, 180, 270].flatMap((off, i) =>
  BASE.map((p): Panel => [((p[0] + off + 540) % 360) - 180, p[1], p[2], p[3], p[4], p[4] === "tile" && i % 2 ? TILE_SWAP[p[5]] : p[5]])
);

function inner(k: string, x: any, W: number, H: number) {
  if (k === "card")
    return (
      '<div class="pn glass" style="width:' + W.toFixed(1) + "px;height:" + H + "px;font-size:" + (W / 16.4).toFixed(2) + 'px"><div class="ct cd">' +
      '<span class="ci">' + (ICON as any)[x[0]] + "</span><b>" + x[1] + "</b><small>" + x[2] + '</small><span class="ar">' + ARROW + "</span></div></div>"
    );
  return '<div class="pn tile t-' + x + '" style="width:' + W.toFixed(1) + "px;height:" + H + 'px"></div>';
}

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;overflow:hidden;background:#fbfbfb;color:#111;font-family:Inter,-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.oh::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 55% at 88% 6%,#ececec 0,transparent 70%),radial-gradient(55% 50% at 6% 30%,#f1f1f1 0,transparent 72%);pointer-events:none}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}
.oh .stage{position:absolute;left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;transform-origin:0 0}
.oh.d{height:calc(${STAGE_H}px * var(--oh-s,1))}
.oh.d .stage{transform:scale(var(--oh-s,1))}
.oh.d .mtxt{display:none}
.oh .dtxt>*{z-index:5}
.oh.m .dtxt{display:none}
.oh.m .mscene{position:relative;width:100%;height:calc(${STAGE_H - M_TOP}px * var(--oh-s,1));overflow:hidden}
.oh.m .stage{transform:translate(var(--oh-tx,0px),calc(${-M_TOP}px * var(--oh-s,1))) scale(var(--oh-s,1))}

/* texto escritorio */
.oh .eyebrow{left:0;right:0;top:112px;display:flex;align-items:center;justify-content:center;gap:22px;font-size:11.5px;font-weight:500;letter-spacing:.34em;color:#555;text-transform:uppercase}
.oh .eyebrow i{display:block;width:150px;height:1px;background:linear-gradient(90deg,transparent,#bdbdbd)}
.oh .eyebrow i:last-child{background:linear-gradient(270deg,transparent,#bdbdbd)}
.oh .h1{left:0;right:0;top:142px;text-align:center;font-weight:500;color:#101010;font-size:66px;line-height:59px;letter-spacing:-.058em}
.oh .h1 span{display:block}
.oh .h1 .l3{color:#8a8a8a;font-weight:300;letter-spacing:-.06em;font-size:56px}
.oh .btn{top:339px;height:42px;border-radius:21px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:13.5px;font-weight:500;letter-spacing:-.01em;white-space:nowrap}
.oh .b1{left:506px;width:211px;background:#111;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .b2{left:737px;width:194px;background:transparent;color:#111;box-shadow:inset 0 0 0 1px #111}
.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .b1:hover svg{transform:translateX(3px)}
.oh .b1,.oh .b2{transition:background .25s,color .25s}
.oh .b2:hover{background:#111;color:#fff}
.oh .corner-t{left:58px;top:722px;padding-left:16px;border-left:1px solid #9a9a9a;font-size:15px;line-height:21px;color:#666;letter-spacing:-.01em}
.oh .down{left:1262px;top:714px;width:45px;height:45px;border-radius:50%;box-shadow:inset 0 0 0 1px #bdbdbd;display:grid;place-items:center;transition:background .25s,color .25s}
.oh .down svg{width:16px;height:16px;animation:oh-bob 2.4s ease-in-out infinite}
.oh .down:hover{background:#111;color:#fff}
@keyframes oh-bob{0%,100%{transform:translateY(-1px)}50%{transform:translateY(3px)}}

/* texto móvil */
.oh .mtxt{position:relative;padding:112px 20px 4px;text-align:center}
.oh .mtxt .ey{display:flex;align-items:center;justify-content:center;gap:12px;font-size:10.5px;font-weight:500;letter-spacing:.3em;color:#555;text-transform:uppercase}
.oh .mtxt .ey i{display:block;width:34px;height:1px;background:#bdbdbd}
.oh .mtxt h1{margin-top:16px;font-weight:500;color:#101010;font-size:clamp(38px,11.2vw,66px);line-height:.98;letter-spacing:-.055em;text-wrap:balance}
.oh .mtxt h1 span{display:block}
.oh .mtxt h1 .l3{margin-top:6px;color:#8a8a8a;font-weight:400;letter-spacing:-.055em}
.oh .mtxt .cta{margin:26px auto 0;display:grid;gap:10px;max-width:360px}
.oh .mtxt .cta a{min-height:50px;border-radius:25px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:15px;font-weight:600}
.oh .mtxt .cta .p{background:#111;color:#fff}
.oh .mtxt .cta .s{box-shadow:inset 0 0 0 1px #111}
.oh .mtxt .cta svg{width:14px;height:14px}
@media (min-width:640px){.oh .mtxt .cta{display:flex;justify-content:center;max-width:none}.oh .mtxt .cta a{padding:0 28px}}

/* escena 3D */
.oh .scene{left:0;top:0;width:${STAGE_W}px;height:${STAGE_H}px;perspective:4500px;perspective-origin:720px 500px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d;transform-origin:720px 520px;will-change:transform}
.oh .man{position:absolute;left:370px;top:384px;width:542px;height:426px;max-width:none;transform:translateZ(0);user-select:none}
.oh .ringwrap{position:absolute;left:720px;top:582px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(7deg) rotateZ(-2.2deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.2)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:16px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#fefefe,#f7f7f6 55%,#e8e8e6);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background-color:#222;background-size:cover;background-position:center;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
.oh .t-silk{background-image:url(${tSilk})}.oh .t-sphere{background-image:url(${tSphere})}.oh .t-wave{background-image:url(${tWave})}.oh .t-mount{background-image:url(${tMount})}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile{background:#f0f0ee!important;box-shadow:none}
.oh .bk{opacity:.4}
.oh .cd{display:flex;flex-direction:column;justify-content:flex-end;padding:0 1.8em 1.6em}
.oh .cd .ci{position:absolute;left:1.8em;top:1.5em;width:2.1em;height:2.1em;color:#151515}
.oh .cd .ci svg{width:100%;height:100%;display:block}
.oh .cd b{display:block;font-size:1.6em;line-height:1.1;font-weight:600;letter-spacing:-.03em;color:#141414;max-width:9em}
.oh .cd small{display:block;margin-top:.55em;font-size:1.08em;line-height:1.3;color:#8a8a8a;letter-spacing:-.005em;max-width:12em}
.oh .cd .ar{position:absolute;right:1.4em;bottom:1.4em;width:1.2em;height:1.2em;color:#222}
.oh .cd .ar svg{width:100%;height:100%;display:block}

/* movimiento */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}
.oh .eyebrow,.oh .mtxt .ey{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .15s both}
.oh .h1 .l1,.oh .mtxt h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2,.oh .mtxt h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .38s both}
.oh .h1 .l3,.oh .mtxt h1 .l3{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .52s both}
.oh .b1,.oh .mtxt .cta .p{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .72s both}
.oh .b2,.oh .mtxt .cta .s{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .82s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh.still *,.oh.still *::before{animation:none!important}
@media (prefers-reduced-motion:reduce){.oh *{animation:none!important}}
`;

const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" />
  </svg>
);

export default function Hero({ ringSeconds = 46 }: { ringSeconds?: number }) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Escala el escenario al ancho y elige escritorio / móvil.
  useLayoutEffect(() => {
    const el = root.current!;
    const apply = (w: number) => {
      const desktop = w >= DESKTOP_MIN;
      el.classList.toggle("d", desktop);
      el.classList.toggle("m", !desktop);
      if (desktop) {
        el.style.setProperty("--oh-s", String(w / STAGE_W));
      } else {
        const s = Math.min(w / M_REF_W, 1.05);
        el.style.setProperty("--oh-s", String(s));
        el.style.setProperty("--oh-tx", `${w / 2 - M_FOCUS * s}px`);
      }
    };
    apply(el.clientWidth || window.innerWidth);
    const ro = new ResizeObserver(([e]) => apply(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Anillo de paneles curvados alrededor de la cabeza.
  useLayoutEffect(() => {
    const rootEl = root.current!, spin = spinRef.current!;
    if (/[?&]still/.test(location.search)) rootEl.classList.add("still");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = 800, RP = 600, MAXSTEP = 3.4, SPEED = 360 / ringSeconds, rad = Math.PI / 180;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText =
      "width:" + 2 * RP + "px;height:" + 2 * RP + "px;left:" + -RP + "px;top:" + -RP + "px;transform:translateY(24px) rotateX(71deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = P.map((p) => {
      const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4];
      const n = Math.ceil(arc / MAXSTEP), d = arc / n, W = R * arc * rad, slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          '<div class="st" style="width:' + chord.toFixed(2) + "px;height:" + H + "px;left:" + (-chord / 2).toFixed(2) + "px;top:" + (y - H / 2) +
          "px;transform:rotateY(" + a.toFixed(3) + "deg) translateZ(" + (R * Math.cos((d * rad) / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' +
          (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], W, H) + "</div></div>";
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, top: y < 0, back: null as boolean | null, o: "" };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => {
        const th = ((((p.phi + a) % 360) + 540) % 360) - 180; // 0 = frente
        const b = Math.cos((th * Math.PI) / 180) < 0.02;
        if (b !== p.back) { p.back = b; p.el.classList.toggle("bk", b); }
        // las tarjetas altas se desvanecen al cruzar por detrás del titular
        const q = Math.min(1, Math.max(0, (Math.abs(th) - 9) / 16));
        const f = p.top && !b ? q * q * (3 - 2 * q) : 1;
        const o = (b ? 0.4 : f).toFixed(2);
        if (o !== p.o) { p.o = o; p.el.style.opacity = o; }
      });
    };
    place(0);
    if (reduce || rootEl.classList.contains("still")) return () => path.remove();
    // Movimiento orgánico: arranque con inercia, velocidad que respira, flotación individual
    // y paralaje suave hacia el puntero (o deriva lenta si no hay puntero).
    const world = rootEl.querySelector<HTMLElement>(".world")!;
    const smooth = (x: number) => x * x * (3 - 2 * x);
    const outCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    let raf = 0, visible = true, off = 0, t = 0, last = performance.now();
    let tx = 0, ty = 0, cx = 0, cy = 0, lastPtr = -1e9;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = rootEl.getBoundingClientRect();
      if (e.clientY < r.top - 80 || e.clientY > r.bottom + 80) return;
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      lastPtr = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(rootEl);
    const f = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        t += dt;
        const ramp = smooth(Math.min(1, t / 3.5)); // acelera desde el reposo
        const breathe = 1 + 0.12 * Math.sin(t * 0.37); // la velocidad respira
        off += dt * SPEED * ramp * breathe;
        const intro = (1 - outCubic(Math.min(1, t / 3.2))) * -34; // el anillo se asienta al entrar
        place(off + intro);
        panels.forEach((p, i) => {
          const y = Math.sin(t * (0.55 + (i % 4) * 0.08) + i * 1.7) * (3.5 + (i % 3));
          p.el.style.transform = "translate3d(0," + y.toFixed(2) + "px,0)";
        });
        if (now - lastPtr > 2500) { tx = Math.sin(t * 0.21) * 0.35; ty = Math.cos(t * 0.17) * 0.25; }
        const k = 1 - Math.exp(-dt * 2.6);
        cx += (tx - cx) * k; cy += (ty - cy) * k;
        world.style.transform = "rotateY(" + (cx * 3.6).toFixed(3) + "deg) rotateX(" + (-cy * 2.4).toFixed(3) + "deg)";
      }
      raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); path.remove(); };
  }, [ringSeconds]);

  return (
    <section id="inicio" ref={root} className="oh d" aria-label="Modify — soluciones digitales">
      <style>{CSS}</style>

      {/* móvil: texto real apilado */}
      <div className="mtxt">
        <p className="ey"><i />Soluciones digitales<i /></p>
        <h1>
          <span className="l1">Digitalizamos y</span>
          <span className="l2">optimizamos negocios.</span>
          <span className="l3">De la idea a la solución.</span>
        </h1>
        <div className="cta">
          <a className="p" href="#soluciones">Descubrir nuestros servicios <Arrow /></a>
          <a className="s" href="#solicitar">Hablemos de tu proyecto</a>
        </div>
      </div>

      <div className="mscene">
        <div className="stage">
          {/* escritorio: texto dentro del escenario */}
          <div className="dtxt">
            <p className="abs eyebrow"><i />Soluciones digitales<i /></p>
            <h1 className="abs h1">
              <span className="l1">Digitalizamos y</span>
              <span className="l2">optimizamos negocios.</span>
              <span className="l3">De la idea a la solución.</span>
            </h1>
            <a className="abs btn b1" href="#soluciones">Descubrir nuestros servicios <Arrow /></a>
            <a className="abs btn b2" href="#solicitar">Hablemos de tu proyecto</a>
            <p className="abs corner-t corner">Soluciones digitales<br />para un crecimiento real.</p>
            <a className="abs down corner" href="#filosofia" aria-label="Bajar">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" /></svg>
            </a>
          </div>

          <div className="abs scene">
            <div className="world">
              <img className="man" src={manImg} alt="" draggable={false} />
              <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
