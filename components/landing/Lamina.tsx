"use client";

// La lámina: el paso del Método a los Niveles. El bloque del selector se queda quieto, se
// inclina hacia atrás y se aleja, mientras la sección oscura de Niveles sube como una hoja de
// puntas redondeadas y lo tapa. Sin fundidos: una cosa cubre a la otra.
//
// Cómo está hecho: con JS (`html.lamina-viva`) el Método gana una pantalla de aire abajo, el
// selector pasa a `sticky` y Niveles sube esa misma pantalla con margen negativo. Si el bloque
// es más alto que la pantalla (celular), se pega cuando ya se vio entero (`--pegado`).
// No dibuja nada: opera sobre [data-lamina-base] y #niveles.

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Lamina() {
  useLayoutEffect(() => {
    const base = document.querySelector<HTMLElement>("[data-lamina-base]");
    // se inclina la tarjeta, no el bloque: el fondo desenfocado queda quieto detrás
    const tarjeta = base?.querySelector<HTMLElement>(".selector");
    const hoja = document.getElementById("niveles");
    const html = document.documentElement;
    if (!base || !tarjeta || !hoja || movimientoReducido()) return;
    html.classList.add("lamina-viva");
    const medir = () => base.style.setProperty("--pegado", `${Math.min(0, window.innerHeight - base.offsetHeight)}px`);
    medir();
    ScrollTrigger.addEventListener("refreshInit", medir);

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hoja, start: "top bottom", end: "top top", scrub: true } })
        .to(tarjeta, { scale: 0.88, rotationX: 9, transformPerspective: 1400, transformOrigin: "50% 100%", duration: 1 }, 0)
        .fromTo(hoja, { "--punta": "3.5rem" }, { "--punta": "0rem", duration: 0.22 }, 0.78);
    });
    return () => {
      ScrollTrigger.removeEventListener("refreshInit", medir);
      ctx.revert();
      html.classList.remove("lamina-viva");
    };
  }, []);
  return null;
}
