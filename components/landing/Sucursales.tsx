"use client";

// Sucursales F: la fachada de Núñez de noche, a pantalla completa. Son dos fotos alineadas al
// píxel (apagada y encendida, las de la película del sitio anterior): al llegar con el scroll,
// la fachada SE ENCIENDE. Entra recortada con la silueta del isotipo (lib/isotipo-forma.ts). Arriba el título; abajo, la ficha de la sede.
//
// El boceto lista 15 sucursales en 12 países que todavía no existen: va la primera sede.
// Para sumar otra hay que pasar `sede` a una lista (ver DUDAS-PARA-GERARDO.md).

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sucursales } from "@/content/landing";
import Imagen from "@/components/Imagen";
import { SIZES_PANTALLA_16_9 } from "@/lib/imagenes";
import { linkWhatsApp } from "@/lib/whatsapp";
import { movimientoReducido } from "@/lib/motion";
import { ANCHO_ISOTIPO, SILUETA, trazar } from "@/lib/isotipo-forma";

gsap.registerPlugin(ScrollTrigger);

export default function Sucursales() {
  const raiz = useRef<HTMLElement>(null);
  const { sede, fotos } = sucursales;

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el || movimientoReducido()) return;
    const ctx = gsap.context(() => {
      // La fachada entra recortada con la silueta del isotipo, que crece hasta soltar la foto
      const marco = el.querySelector<HTMLElement>("[data-fachada-marco]")!;
      const forma = { p: 0 };
      const recortar = () => {
        const w = marco.clientWidth;
        const h = marco.clientHeight;
        const k0 = (Math.min(w * 0.78, h * 1.05)) / ANCHO_ISOTIPO;
        const k1 = Math.max(w / 62, h / 43);
        marco.style.clipPath = forma.p >= 1 ? "none" : `path("${trazar(SILUETA, w / 2, h / 2, k0 * Math.pow(k1 / k0, forma.p))}")`;
      };
      recortar();
      gsap.to(forma, { p: 1, ease: "power2.in", onUpdate: recortar, scrollTrigger: { trigger: el, start: "top 55%", end: "top top", scrub: 0.5, onRefresh: recortar } });
      gsap.fromTo("[data-fachada-encendida]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 45%", end: "top -5%", scrub: 0.8 } });
      gsap.fromTo("[data-fachada]", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={raiz} id="sucursales" className="oscuro sucursales relative isolate overflow-clip bg-noche" aria-labelledby="sucursales-titulo">
      <div data-fachada-marco className="absolute inset-0 -z-10">
      <div data-fachada className="absolute inset-0">
        <Imagen nombre={fotos.apagada.nombre} alt="" sizes={SIZES_PANTALLA_16_9} className="absolute inset-0 block" imgClassName="h-full w-full object-cover" />
        <div data-fachada-encendida className="absolute inset-0">
          <Imagen nombre={fotos.encendida.nombre} alt={fotos.encendida.alt} sizes={SIZES_PANTALLA_16_9} className="absolute inset-0 block" imgClassName="h-full w-full object-cover" />
        </div>
      </div>
      </div>
      <div className="sucursales-sombra" aria-hidden="true" />

      <div className="contenedor contenedor-ancho relative flex min-h-[inherit] flex-col justify-between gap-16 pb-[clamp(1.5rem,5vh,3.5rem)] pt-[clamp(6.5rem,16vh,10rem)]">
        <div>
          <p className="rotulo" data-revelar>
            {sucursales.etiqueta}
          </p>
          <h2 id="sucursales-titulo" className="mt-3 max-w-[12ch] text-[length:var(--text-hero)] leading-[0.98]" data-revelar="palabras">
            {sucursales.titulo}
          </h2>
          <p className="mt-5 max-w-[34ch] text-hueso/85" data-revelar>
            {sucursales.texto}
          </p>
        </div>

        <div className="claro sede" data-revelar>
          <div>
            <p className="rotulo">
              {sede.pais} · {sede.estado}
            </p>
            <p className="titulo mt-1 text-[length:var(--text-h3)] leading-[1.05]">{sede.nombre}</p>
            <p className="suave mt-1 text-[length:var(--text-chico)]">{sede.direccion}</p>
          </div>
          <a href={linkWhatsApp(sede.mensaje)} target="_blank" rel="noopener" className="boton boton-amanecer">
            {sede.boton}
          </a>
        </div>
      </div>
    </section>
  );
}
