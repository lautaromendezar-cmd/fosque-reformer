"use client";

// El umbral del Método (prototipo del 21-dic-2026): dos transiciones encadenadas con el scroll.
//
//   1. VENTANA. Sobre papel, el isotipo es una ventana chica: adentro ya se ve la clase. Con el
//      scroll la silueta crece hasta salirse de la pantalla y la foto queda a sangre.
//   2. NUBE. La foto se achica hasta ser una lámina más, llegan otras desde afuera de la pantalla
//      y entre todas rodean la frase del Método, que se enciende palabra por palabra.
//
// No se muestra el edificio en continuidad: son fotos sueltas, no un recorrido.
//
// Cómo está hecho:
// - Pista alta (`.umbral`, 400svh) con un escenario `sticky`, igual que la portada. Sin pin.
// - La ventana es un SVG del tamaño del escenario: un rectángulo de papel con un agujero (la
//   hueco del isotipo, de los vectores de marca). El agujero se recalcula en cada
//   cuadro: son treinta números, y así no depende de `clip-path: url()` ni de máscaras.
// - Sin JS o con «reducir movimiento» queda sólo el rótulo y la frase (CSS: `html:not(.umbral-vivo)`).

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { metodo } from "@/content/landing";
import Imagen from "@/components/Imagen";
import Isotipo from "@/components/Isotipo";
import { imagen, SIZES_PANTALLA_16_9, type NombreImagen } from "@/lib/imagenes";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

// El hueco del isotipo: el borde de ADENTRO de sus dos arcos, unidos, en unidades del viewBox.
// Sale de lib/marca.generado.ts. El aro queda sobre el papel, en tinta; las letras, sobre la foto.
const CX = 187.595;
const CY = 182.05;
const ANCHO_ISO = 142.07;
const SILUETA: [string, number[]][] = [
  ["M", [191.71, 144.2]],
  ["L", [170.77, 144.2]],
  ["C", [152.0, 144.2, 133.96, 159.5, 130.57, 178.31]],
  ["L", [128.99, 187.45]],
  ["C", [127.39, 196.34, 129.31, 204.59, 134.42, 210.7]],
  ["C", [139.39, 216.64, 146.86, 219.92, 155.47, 219.92]],
  ["L", [203.25, 219.92]],
  ["C", [221.84, 219.92, 239.72, 204.61, 243.11, 185.81]],
  ["L", [245.04, 176.64]],
  ["C", [246.7, 167.42, 244.94, 159.38, 239.95, 153.41]],
  ["C", [234.84, 147.3, 228.0, 144.2, 219.6, 144.2]],
];

function agujero(w: number, h: number, k: number) {
  let d = `M0 0H${w}V${h}H0Z`;
  for (const [c, n] of SILUETA) {
    d += c;
    for (let i = 0; i < n.length; i += 2) {
      d += `${(w / 2 + (n[i] - CX) * k).toFixed(1)} ${(h / 2 + (n[i + 1] - CY) * k).toFixed(1)} `;
    }
  }
  return `${d}Z`;
}

// La foto de la ventana (simétrica, con la profesora en el centro) y las láminas de la nube.
const FOTO: NombreImagen = "b2c-pilar-sesiones";
type Lamina = {
  nombre: NombreImagen;
  /** ancho en vw y lugar final (desde el centro, en vw y vh): escritorio y celular */
  e: { w: number; x: number; y: number };
  m: { w: number; x: number; y: number } | null;
  giro: number;
};
const LAMINAS: Lamina[] = [
  { nombre: "b2c-nivel-2", e: { w: 13, x: -37, y: -13 }, m: { w: 27, x: -25, y: -31 }, giro: -3 },
  { nombre: "b2c-equipo-atmosfera", e: { w: 18, x: -27, y: 28 }, m: { w: 42, x: -20, y: 29 }, giro: 2 },
  { nombre: "b2c-pilar-acompanamiento", e: { w: 15, x: -6, y: -34 }, m: null, giro: 2 },
  { nombre: "b2c-nivel-4", e: { w: 12, x: 37, y: 24 }, m: { w: 25, x: 28, y: 34 }, giro: 3 },
  { nombre: "b2c-academia", e: { w: 17, x: 8, y: 37 }, m: null, giro: -2 },
];
// Dónde queda la foto grande al achicarse (escala y lugar desde el centro)
const FINAL = { e: { s: 0.26, x: 32, y: -17 }, m: { s: 0.27, x: 27, y: -31 } };

const chica = (n: NombreImagen, ancho: number) => imagen(n).src.replace(/-\d+\.webp/, `-${ancho}.webp`);

export default function Umbral() {
  const raiz = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    const html = document.documentElement;
    if (!el || movimientoReducido()) return;
    html.classList.add("umbral-vivo");
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      const escena = el.querySelector<HTMLElement>("[data-umbral-escena]")!;
      const tapa = el.querySelector<SVGSVGElement>("[data-umbral-tapa]")!;
      const hueco = tapa.querySelector<SVGPathElement>("path")!;
      const iso = el.querySelector<HTMLElement>("[data-umbral-iso]")!;
      const foto = el.querySelector<HTMLElement>("[data-umbral-foto]")!;
      const interior = foto.querySelector<HTMLElement>("picture")!;
      const laminas = gsap.utils.toArray<HTMLElement>("[data-umbral-lamina]");
      const cita = el.querySelector<HTMLElement>("[data-umbral-cita]")!;
      const rotulo = el.querySelector<HTMLElement>("[data-umbral-rotulo]")!;

      const movil = () => escena.clientWidth < 768 || escena.clientWidth < escena.clientHeight;
      const lugar = (i: number) => (movil() ? LAMINAS[i].m : LAMINAS[i].e);
      const vw = (n: number) => (escena.clientWidth * n) / 100;
      const vh = (n: number) => (escena.clientHeight * n) / 100;

      // ---- La ventana: escala de la silueta, de «isotipo» a «más grande que la pantalla» ----
      const ventana = { p: 0 };
      let k0 = 1;
      let k1 = 1;
      const medir = () => {
        const w = escena.clientWidth;
        const h = escena.clientHeight;
        k0 = iso.offsetWidth / ANCHO_ISO;
        k1 = Math.max(w / 54, h / 35);
        tapa.setAttribute("viewBox", `0 0 ${w} ${h}`);
      };
      const pintar = () => {
        const k = k0 * Math.pow(k1 / k0, ventana.p);
        hueco.setAttribute("d", agujero(escena.clientWidth, escena.clientHeight, k));
        iso.style.transform = `scale(${(k / k0).toFixed(4)})`;
      };
      medir();
      pintar();
      const alRefrescar = () => {
        medir();
        pintar();
      };
      ScrollTrigger.addEventListener("refreshInit", alRefrescar);

      // ---- Las láminas se ubican y esperan afuera de la pantalla ----
      gsap.set(laminas, { xPercent: -50, yPercent: -50 });
      split = SplitText.create(cita, { type: "words" });
      gsap.set(split.words, { opacity: 0.14 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true },
      });

      // 1. La ventana se abre
      tl.to(ventana, { p: 1, duration: 0.4, ease: "power1.in", onUpdate: pintar }, 0)
        .to(iso, { opacity: 0, duration: 0.1 }, 0.08)
        .fromTo(interior, { scale: 1.4 }, { scale: 1, duration: 0.44, ease: "power1.out" }, 0)
        .to("[data-umbral-velo]", { opacity: 0, duration: 0.22 }, 0.04)
        .set(tapa, { autoAlpha: 0 }, 0.41);

      // 2. La foto se achica y se suma a la nube
      tl.to(
        foto,
        {
          scale: () => (movil() ? FINAL.m.s : FINAL.e.s),
          x: () => vw(movil() ? FINAL.m.x : FINAL.e.x),
          y: () => vh(movil() ? FINAL.m.y : FINAL.e.y),
          borderRadius: () => `${24 / (movil() ? FINAL.m.s : FINAL.e.s)}px`,
          rotation: -2,
          duration: 0.3,
          ease: "power2.inOut",
        },
        0.5,
      );
      laminas.forEach((l, i) => {
        tl.fromTo(
          l,
          {
            x: () => vw((lugar(i)?.x ?? 0) * 3.1),
            y: () => vh((lugar(i)?.y ?? 0) * 3.1),
            scale: 1.7,
            rotation: LAMINAS[i].giro * 5,
          },
          {
            x: () => vw(lugar(i)?.x ?? 0),
            y: () => vh(lugar(i)?.y ?? 0),
            scale: 1,
            rotation: LAMINAS[i].giro,
            duration: 0.27,
            ease: "power3.out",
          },
          0.53 + i * 0.022,
        );
      });
      tl.fromTo(rotulo, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" }, 0.66)
        .to(split.words, { opacity: 1, duration: 0.04, stagger: 0.012 }, 0.68)
        // la nube sigue derivando mientras se lee: cada lámina a su ritmo
        .to(laminas, { y: (i) => `-=${vh(2 + (i % 3) * 2.2)}`, duration: 0.18 }, 0.82)
        .to(foto, { y: () => `-=${vh(3)}`, duration: 0.18 }, 0.82);

      return () => ScrollTrigger.removeEventListener("refreshInit", alRefrescar);
    }, el);

    return () => {
      split?.revert();
      ctx.revert();
      html.classList.remove("umbral-vivo");
    };
  }, []);

  return (
    <div ref={raiz} className="umbral">
      <div data-umbral-escena className="umbral-escena">
        {LAMINAS.map((l) => (
          <div
            key={l.nombre}
            data-umbral-lamina
            className={`umbral-lamina${l.m ? "" : " umbral-lamina-ancha"}`}
            style={{ "--w-e": `${l.e.w}vw`, "--w-m": `${l.m?.w ?? 0}vw` } as React.CSSProperties}
            aria-hidden="true"
          >
            <img src={chica(l.nombre, 960)} alt="" loading="lazy" decoding="async" width={imagen(l.nombre).width} height={imagen(l.nombre).height} />
          </div>
        ))}

        <div className="umbral-texto">
          <p data-umbral-rotulo className="rotulo">
            {metodo.etiqueta}
          </p>
          <blockquote id="metodo-titulo" data-umbral-cita className="titulo umbral-cita">
            {`“${metodo.cita}”`}
          </blockquote>
        </div>

        <div data-umbral-foto className="umbral-foto" aria-hidden="true">
          <Imagen nombre={FOTO} alt="" sizes={SIZES_PANTALLA_16_9} className="block h-full w-full" imgClassName="h-full w-full object-cover" />
          <div data-umbral-velo className="umbral-velo" />
        </div>

        <svg data-umbral-tapa className="umbral-tapa" preserveAspectRatio="none" aria-hidden="true">
          <path fillRule="evenodd" fill="var(--color-papel)" d="" />
        </svg>
        <div data-umbral-iso className="umbral-iso" aria-hidden="true">
          <Isotipo className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
