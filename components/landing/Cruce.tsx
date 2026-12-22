"use client";

// El cruce: la entrada a Profesionales. El título de la sección, partido en dos renglones
// enormes que llenan la pantalla, cruza con el scroll: el de arriba hacia la izquierda y el de
// abajo hacia la derecha. Las letras son ventanas: por ellas se ve la foto de la recepción, que
// está quieta detrás. Al final los dos renglones se separan como una compuerta (uno sube, el otro
// baja) y la foto queda entera.
//
// Cómo está hecho: la foto a sangre y encima dos hojas de papel (mitad de arriba y mitad de
// abajo) con `mix-blend-mode: lighten` y el texto en negro. Donde hay papel gana el papel; donde
// hay letra se ve la foto. Sólo se mueven transforms, así que no se repinta nada.
// Es decorativo (aria-hidden): el título de verdad es el <h2> de Profesionales.
// Sin JS o con «reducir movimiento» no se muestra.

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profesionales } from "@/content/landing";
import Imagen from "@/components/Imagen";
import { SIZES_PANTALLA_16_9 } from "@/lib/imagenes";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

// «Cultura de Amabilidad» → «Cultura de» / «Amabilidad»: se parte en el último espacio
const corte = profesionales.titulo.lastIndexOf(" ");
const renglones = corte > 0 ? [profesionales.titulo.slice(0, corte), profesionales.titulo.slice(corte + 1)] : [profesionales.titulo, profesionales.titulo];

export default function Cruce() {
  const raiz = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    const html = document.documentElement;
    if (!el || movimientoReducido()) return;
    html.classList.add("cruce-vivo");
    const ctx = gsap.context(() => {
      const [arriba, abajo] = gsap.utils.toArray<HTMLElement>("[data-cruce-hoja]");
      const t1 = arriba.querySelector<HTMLElement>("p")!;
      const t2 = abajo.querySelector<HTMLElement>("p")!;
      const ancho = () => window.innerWidth;
      const fin = (t: HTMLElement, lado: number) =>
        t.offsetWidth <= ancho() ? (ancho() - t.offsetWidth) / 2 : lado < 0 ? ancho() * 0.96 - t.offsetWidth : ancho() * 0.04;
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 70%", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } })
        // los renglones cruzan en sentidos opuestos; si entran en la pantalla terminan centrados
        // (se lee el título entero justo antes de la compuerta), si no, con su final a la vista
        .fromTo(t1, { x: () => ancho() * 0.9 }, { x: () => fin(t1, -1), duration: 0.72, ease: "power1.out" }, 0)
        .fromTo(t2, { x: () => -t2.offsetWidth * 0.92 }, { x: () => fin(t2, 1), duration: 0.72, ease: "power1.out" }, 0)
        .fromTo("[data-cruce-foto]", { scale: 1.2 }, { scale: 1, duration: 1 }, 0)
        // la compuerta
        .to(arriba, { yPercent: -101, duration: 0.26, ease: "power2.inOut" }, 0.72)
        .to(abajo, { yPercent: 101, duration: 0.26, ease: "power2.inOut" }, 0.72);
    }, el);
    return () => {
      ctx.revert();
      html.classList.remove("cruce-vivo");
    };
  }, []);

  return (
    <div ref={raiz} className="cruce" aria-hidden="true">
      <div className="cruce-escena">
        <div data-cruce-foto className="cruce-foto">
          <Imagen nombre="b2c-pilar-calidez" alt="" sizes={SIZES_PANTALLA_16_9} className="block h-full w-full" imgClassName="h-full w-full object-cover" />
        </div>
        {renglones.map((r, i) => (
          <div key={r} data-cruce-hoja className={`cruce-hoja ${i === 0 ? "cruce-hoja-arriba" : "cruce-hoja-abajo"}`}>
            <p className="cruce-texto titulo">{r}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
