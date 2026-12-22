"use client";

// La entrada de Profesionales, atada al scroll: la foto del equipo llega desde la izquierda,
// inclinada y chica, y se endereza en su lugar mientras la imagen de adentro se asienta; la foto
// chica cruza desde la derecha girando y queda apoyada, apenas torcida, sobre la esquina.
// No dibuja nada: sólo mueve lo que ya está en Profesionales.tsx. Sin JS o con «reducir
// movimiento» las fotos quedan en su lugar.

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function ProfesEntrada() {
  useLayoutEffect(() => {
    const seccion = document.getElementById("profesionales");
    if (!seccion || movimientoReducido()) return;
    const ctx = gsap.context(() => {
      const grande = seccion.querySelector<HTMLElement>(".profes-foto");
      const chica = seccion.querySelector<HTMLElement>(".profes-foto-chica");
      if (!grande || !chica) return;
      gsap
        .timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: grande.parentElement, start: "top 100%", end: "top 22%", scrub: 0.7, invalidateOnRefresh: true } })
        .fromTo(grande, { xPercent: -55, rotation: -10, scale: 0.74, transformOrigin: "50% 100%" }, { xPercent: 0, rotation: 0, scale: 1, duration: 0.8 }, 0)
        .fromTo(grande.firstElementChild, { scale: 1.4 }, { scale: 1, duration: 1, ease: "none" }, 0)
        .fromTo(
          chica,
          { x: () => window.innerWidth * 0.6, y: () => window.innerHeight * 0.22, rotation: 18, scale: 0.7 },
          { x: 0, y: 0, rotation: -3, scale: 1, duration: 0.7 },
          0.3,
        );
    }, seccion);
    return () => ctx.revert();
  }, []);
  return null;
}
