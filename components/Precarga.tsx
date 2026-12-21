"use client";

// Preloader de cine (~3 s), sólo en la primera visita de la sesión: el script inline del <head>
// decide si se muestra (clase `precargando`) y tiene su propio respaldo por si esto no corre.
//
// La idea: una sala a oscuras antes de la película. Fondo noche con el Follaje (las mismas sombras
// de palmas de las secciones) respirando, y en el centro el isotipo mientras la línea tricolor y
// el contador cargan. (Hubo un sol que latía detrás de la marca y bandas negras de cine: Lautaro
// pidió sacar las dos cosas.)
// La salida es la transición a la película: la marca se va, la pantalla se llena de luz tibia y
// esa luz se disuelve sobre el video de la portada, que arranca sobreexpuesto y se asienta
// (components/landing/Portada.tsx). `avisarPrecargaLista()` se llama justo antes de disolver, así
// la portada ya está animando cuando aparece.
//
// Terminada la salida, la capa se desmonta (lleva dos Follaje con sus tweens: no tienen que
// quedar vivos debajo del sitio).

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Isotipo from "./Isotipo";
import Follaje from "./Follaje";
import { avisarPrecargaLista } from "@/lib/precarga";
import { movimientoReducido } from "@/lib/motion";

export default function Precarga() {
  const capa = useRef<HTMLDivElement>(null);
  const [fin, setFin] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("precargando")) {
      avisarPrecargaLista();
      // Sin preloader: la capa (con sus dos Follaje) se desmonta en el próximo cuadro
      const id = requestAnimationFrame(() => setFin(true));
      return () => cancelAnimationFrame(id);
    }
    window.clearTimeout((window as unknown as { __precargaRespaldo?: number }).__precargaRespaldo);
    try {
      sessionStorage.setItem("frp-visto", "1");
    } catch {}

    let terminado = false;
    const terminar = () => {
      if (terminado) return;
      terminado = true;
      html.classList.remove("precargando");
      avisarPrecargaLista();
      setFin(true);
    };
    if (movimientoReducido()) {
      const t = window.setTimeout(terminar, 300);
      return () => window.clearTimeout(t);
    }

    const el = capa.current!;
    const q = (s: string) => el.querySelector<HTMLElement>(s);
    const cuenta = q("[data-precarga-cuenta]")!;
    const n = { v: 0 };

    const tl = gsap.timeline({ onComplete: terminar });
    tl
      // 1 · Se arma la sala: el follaje
      .fromTo(q("[data-precarga-follaje]"), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" }, 0)
      // 2 · La marca entra enfocando, y carga
      .fromTo(q("[data-precarga-iso]"), { opacity: 0, scale: 0.86, filter: "blur(18px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.1, ease: "expo.out" }, 0.3)
      .fromTo(q("[data-precarga-pie]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.55)
      .to(q(".precarga-linea"), { scaleX: 1, duration: 1.45, ease: "power2.inOut" }, 0.55)
      .to(n, { v: 100, duration: 1.45, ease: "power2.inOut", onUpdate: () => (cuenta.textContent = String(Math.round(n.v)).padStart(3, "0")) }, 0.55)
      // 3 · La transición a la película: la marca se va y la pantalla se llena de luz
      .to(q("[data-precarga-marca]"), { opacity: 0, y: -18, filter: "blur(10px)", duration: 0.4, ease: "power2.in" }, 2.05)
      .to(q("[data-precarga-follaje]"), { opacity: 0, scale: 1.2, duration: 0.8, ease: "power2.in" }, 2.15)
      .to(q("[data-precarga-luz]"), { opacity: 1, duration: 0.85, ease: "power2.in" }, 2.2)
      // 4 · La luz se disuelve sobre el video
      .call(avisarPrecargaLista, undefined, 2.95)
      .to(el, { opacity: 0, duration: 0.85, ease: "power2.out" }, 3.0);

    return () => {
      tl.kill();
      terminar();
    };
  }, []);

  if (fin) return null;

  return (
    <div ref={capa} className="precarga oscuro" aria-hidden="true">
      {/* El fondo que respira: las sombras de palmas de las secciones, en su versión de noche */}
      <div data-precarga-follaje className="absolute inset-0 isolate">
        <div className="precarga-respira absolute inset-0 isolate">
          <Follaje composicion="hero" tono="oscuro" intensidad={2.6} luz={false} />
          <Follaje composicion="pie" tono="oscuro" intensidad={2.2} luz={false} />
        </div>
      </div>

      {/* La luz de la salida: sube pareja hasta llenar la pantalla y se disuelve sobre el video */}
      <div data-precarga-luz className="absolute inset-0 bg-[#ffd9a0] opacity-0" />

      <div data-precarga-marca className="relative flex flex-col items-center gap-7 text-hueso">
        <div data-precarga-iso>
          <Isotipo className="h-20 w-auto md:h-24" />
        </div>
        <div data-precarga-pie className="flex flex-col items-center gap-3">
          <div className="precarga-linea" />
          <span data-precarga-cuenta className="cifra text-[0.6875rem] tracking-[0.3em] text-hueso/60">
            000
          </span>
        </div>
      </div>

    </div>
  );
}
