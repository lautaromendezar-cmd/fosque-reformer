"use client";

// El barrido: Franquicias no sube, entra de costado. El bloque corteza barre la pantalla de
// derecha a izquierda con el borde de ataque redondeado, y su contenido llega un poco después.
// No dibuja nada: recorta #franquicias con clip-path mientras entra.

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Barrido() {
  useLayoutEffect(() => {
    const el = document.getElementById("franquicias");
    if (!el || movimientoReducido()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 92%", end: "top 12%", scrub: 0.5 } })
        .fromTo(
          el,
          { clipPath: "inset(0% 0% 0% 100% round 12rem 0rem 0rem 12rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 0rem 0rem 0rem 0rem)", duration: 1, ease: "power2.inOut" },
          0,
        )
        .fromTo(el.firstElementChild, { x: () => window.innerWidth * 0.22 }, { x: 0, duration: 1, ease: "power2.out" }, 0);
    });
    return () => ctx.revert();
  }, []);
  return null;
}
