"use client";

// Experiencia F: los 3 pilares como tres pantallas de foto que se apilan. Cada panel es
// `sticky` arriba de todo; el siguiente sube y lo tapa (nunca queda una pantalla vacía ni un
// fundido). El primero se abre desde una línea del tricolor. Mientras lo tapan, el panel de abajo se aleja apenas, sin oscurecerse.
// El texto va sobre una franja de sombra SÓLO abajo, donde está la letra; la foto queda limpia.

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiencia } from "@/content/landing";
import Imagen from "@/components/Imagen";
import { SIZES_PANTALLA_16_9 } from "@/lib/imagenes";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Experiencia() {
  const raiz = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el || movimientoReducido()) return;
    const ctx = gsap.context(() => {
      const paneles = gsap.utils.toArray<HTMLElement>("[data-pilar]");
      paneles.forEach((p, i) => {
        const foto = p.querySelector("[data-pilar-foto]");
        // La foto entra un poco más cerca y se asienta mientras el panel sube
        gsap.fromTo(foto, { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top top", scrub: true } });
        // El primero no sube como hoja: nace de una línea del tricolor que se abre hasta ser la foto
        if (i === 0) {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: p, start: "top 45%", end: "top top", scrub: true } })
            .fromTo(
              p.querySelector("[data-pilar-interior]"),
              { clipPath: "inset(49.7% 10% 49.7% 10% round 99px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" },
              0,
            )
            .fromTo(p.querySelector("[data-pilar-linea]"), { opacity: 1 }, { opacity: 0, duration: 0.4 }, 0.12);
        }
        const sig = paneles[i + 1];
        if (!sig) return;
        // Y cuando el siguiente lo tapa, se aleja
        gsap.to(p.querySelector("[data-pilar-interior]"), {
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: sig, start: "top bottom", end: "top top", scrub: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={raiz} id="experiencia" className="relative bg-papel" aria-labelledby="experiencia-titulo">
      <div className="contenedor pb-[clamp(2rem,5vh,3.5rem)] pt-[clamp(4.5rem,10vh,6.5rem)]">
        <p className="rotulo" data-revelar>
          {experiencia.etiqueta}
        </p>
        <h2 id="experiencia-titulo" className="mt-4 max-w-[26ch] text-[length:var(--text-hero)]" data-revelar="palabras">
          {experiencia.titulo}
        </h2>
      </div>

      {experiencia.pilares.map((p, i) => (
        <article key={p.titulo} data-pilar className="pilar oscuro">
          <div data-pilar-interior className="pilar-interior">
            <div data-pilar-foto className="absolute inset-0">
              <Imagen nombre={p.foto.nombre} alt={p.foto.alt} sizes={SIZES_PANTALLA_16_9} className="block h-full w-full" imgClassName="h-full w-full object-cover" />
            </div>
            <div className="pilar-sombra" aria-hidden="true" />
            {i === 0 ? <div data-pilar-linea className="pilar-linea" aria-hidden="true" /> : null}
            <div className="contenedor contenedor-ancho relative flex h-full flex-col justify-end pb-[clamp(2rem,6vh,4.5rem)]">
              <div className="grid grid-cols-12 items-end gap-x-6 gap-y-5">
                <div className="col-span-12 lg:col-span-7">
                  <p className="pilar-rotulo">
                    {p.rotulo} <span aria-hidden="true">de {experiencia.pilares.length}</span>
                  </p>
                  <h3 className="mt-2 text-[length:var(--text-hero)] leading-[0.98] text-hueso">{p.titulo}</h3>
                </div>
                <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                  <p className="text-hueso">{p.texto}</p>
                  <p className="mt-3 text-[length:var(--text-chico)] text-hueso/75">{p.remate}</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
