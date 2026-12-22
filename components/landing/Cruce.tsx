"use client";

// El cruce: la entrada a Profesionales. El título de la sección, enorme, atraviesa la pantalla
// de derecha a izquierda con el scroll, y sus letras son ventanas: por ellas se ve la foto de
// la recepción, que está quieta detrás.
//
// Cómo está hecho: la foto a sangre y encima una tapa de papel con `mix-blend-mode: lighten` y
// el texto en negro. Donde hay papel gana el papel; donde hay letra se ve la foto. Sólo se mueve
// el texto (transform), así que no se repinta nada.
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

export default function Cruce() {
  const raiz = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    const html = document.documentElement;
    if (!el || movimientoReducido()) return;
    html.classList.add("cruce-vivo");
    const ctx = gsap.context(() => {
      const texto = el.querySelector<HTMLElement>("[data-cruce-texto]")!;
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 60%", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } })
        .fromTo(texto, { x: () => window.innerWidth * 1.02 }, { x: () => -texto.offsetWidth * 1.02, duration: 1 }, 0)
        .fromTo("[data-cruce-foto]", { scale: 1.18 }, { scale: 1, duration: 1 }, 0);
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
        <div className="cruce-tapa">
          <p data-cruce-texto className="cruce-texto titulo">
            {profesionales.titulo}
          </p>
        </div>
      </div>
    </div>
  );
}
