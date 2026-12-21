"use client";

// Preloader de la B2C, sólo en la primera visita de la sesión: el script inline del <head> decide
// si se muestra (clase `precargando`) y tiene su propio respaldo por si esto no corre.
//
// Papel, el isotipo en tinta y la línea tricolor. La línea NO es un adorno: avanza con lo que
// de verdad tiene que estar para que la portada se vea bien (las fuentes, el cuadro inicial y el
// video listo para correr). Dura lo que tarde eso, con un piso para que se alcance a leer la
// marca y un tope para que nunca quede trabado (conexión mala, iPhone en ahorro de batería que
// no deja cargar el video sin un toque).
//
// La salida es el gesto inverso al cierre de la portada: la línea se abre en la lámina redondeada
// (la misma en la que el video se asienta al final del recorrido, lib/marco.ts) y la lámina se
// abre hasta ocupar la pantalla. Es una ventana transparente con papel alrededor: lo que se ve
// adentro es el video real de la portada, que ya está corriendo debajo.
// `avisarPrecargaLista()` se llama cuando la lámina empieza a abrirse, así el título entra
// mientras termina de abrirse. En las páginas sin portada (términos, privacidad) sólo se disuelve.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Isotipo from "./Isotipo";
import { avisarPrecargaLista } from "@/lib/precarga";
import { medidasMarco } from "@/lib/marco";
import { movimientoReducido } from "@/lib/motion";

const PISO = 0.9; // segundos mínimos con la marca en pantalla
const TOPE = 4.5; // segundos máximos de espera por la carga

export default function Precarga() {
  const capa = useRef<HTMLDivElement>(null);
  const [fin, setFin] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("precargando")) {
      avisarPrecargaLista();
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
    const q = (s: string) => el.querySelector<HTMLElement>(s)!;
    const marca = q("[data-precarga-marca]");
    const linea = q(".precarga-linea");
    const riel = q(".precarga-riel");
    const ventana = q(".precarga-ventana");
    const limpiar: (() => void)[] = [];
    let salida: gsap.core.Timeline | null = null;
    let saliendo = false;

    // ---- La marca entra ----
    const entrada = gsap
      .timeline()
      .fromTo(q("[data-precarga-iso]"), { opacity: 0, y: 14, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "expo.out" }, 0.05)
      .fromTo(riel, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0.25);

    // ---- La carga real: cada cosa que llega empuja la línea ----
    const avance = gsap.quickTo(linea, "scaleX", { duration: 0.6, ease: "power2.out" });
    const video = document.querySelector<HTMLVideoElement>("video[data-video-fondo]");
    const partes = { fuentes: 0, cuadro: video ? 0 : 1, video: video ? 0 : 1 };
    const pintar = () => avance(0.06 + 0.94 * (partes.fuentes * 0.2 + partes.cuadro * 0.25 + partes.video * 0.55));
    pintar();

    const esperas: Promise<void>[] = [];
    esperas.push(
      document.fonts.ready.then(() => {
        partes.fuentes = 1;
        pintar();
      }),
    );
    if (video) {
      esperas.push(
        new Promise<void>((listo) => {
          const img = new Image();
          img.onload = img.onerror = () => {
            partes.cuadro = 1;
            pintar();
            listo();
          };
          img.src = video.poster;
        }),
      );
      esperas.push(
        new Promise<void>((listo) => {
          // HAVE_FUTURE_DATA alcanza para arrancar; `progress` va mostrando lo que baja mientras
          const mirar = () => {
            if (video.readyState >= 3) {
              partes.video = 1;
              pintar();
              quitar();
              listo();
              return;
            }
            const d = video.duration;
            if (d && video.buffered.length) partes.video = Math.max(partes.video, Math.min(0.9, video.buffered.end(video.buffered.length - 1) / Math.min(d, 3)));
            else if (video.readyState >= 1) partes.video = Math.max(partes.video, 0.25);
            pintar();
          };
          const eventos = ["loadedmetadata", "loadeddata", "progress", "canplay", "playing", "error"] as const;
          const quitar = () => eventos.forEach((e) => video.removeEventListener(e, mirar));
          eventos.forEach((e) => video.addEventListener(e, mirar));
          limpiar.push(quitar);
          mirar();
        }),
      );
    }

    // ---- La salida ----
    const salir = () => {
      if (saliendo || terminado) return;
      saliendo = true;
      avance(1);
      const w = el.clientWidth,
        h = el.clientHeight;
      const escena = document.querySelector("[data-portada-escena]");
      salida = gsap.timeline({ onComplete: terminar, delay: 0.2 });

      if (!escena) {
        // Página sin portada: la marca se va y el papel se disuelve
        salida
          .to(marca, { opacity: 0, y: -14, duration: 0.35, ease: "power2.in" }, 0)
          .call(avisarPrecargaLista, undefined, 0.3)
          .to(el, { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.3);
        return;
      }

      const r = riel.getBoundingClientRect();
      const m = medidasMarco(w, h);
      salida
        // El isotipo se va; queda la línea sola
        .to(q("[data-precarga-iso]"), { opacity: 0, y: -16, filter: "blur(8px)", duration: 0.35, ease: "power2.in" }, 0)
        // La línea pasa a ser la ventana: mismo lugar y tamaño, y de ahí se abre en la lámina
        .set(ventana, { visibility: "visible", left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: 2 }, 0.3)
        .set(el, { backgroundColor: "transparent" }, 0.3)
        .to(riel, { opacity: 0, duration: 0.3, ease: "power1.out" }, 0.34)
        .to(ventana, { left: m.x, top: m.t, width: w - m.x * 2, height: h - m.t - m.b, borderRadius: m.r, duration: 0.85, ease: "expo.inOut" }, 0.3)
        // Y la lámina se abre a pantalla completa mientras entra el título
        .call(avisarPrecargaLista, undefined, 1.0)
        .to(ventana, { left: 0, top: 0, width: w, height: h, borderRadius: 0, duration: 0.95, ease: "power3.inOut" }, 1.12);
    };

    const piso = new Promise<void>((r) => gsap.delayedCall(PISO, r));
    const tope = gsap.delayedCall(TOPE, salir);
    Promise.all([piso, ...esperas]).then(salir);

    return () => {
      tope.kill();
      entrada.kill();
      salida?.kill();
      limpiar.forEach((f) => f());
      terminar();
    };
  }, []);

  if (fin) return null;

  return (
    <div ref={capa} className="precarga" aria-hidden="true">
      <div className="precarga-ventana" />
      <div data-precarga-marca className="relative flex flex-col items-center gap-7">
        <div data-precarga-iso>
          <Isotipo className="h-20 w-auto md:h-24" />
        </div>
        <div className="precarga-riel">
          <div className="precarga-linea" />
        </div>
      </div>
    </div>
  );
}
