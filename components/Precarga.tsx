"use client";

// Preloader de la B2C, sólo en la primera visita de la sesión: el script inline del <head> decide
// si se muestra (clase `precargando`) y tiene su propio respaldo por si esto no corre.
//
// La escena: el isotipo de Fosque flota en el centro como un objeto (tiene espesor y se mece en
// 3D), y alrededor giran en órbita las fotos del estudio: las de atrás pasan por arriba y por
// detrás de la marca, las de adelante por abajo y por delante. El fondo es papel con luz tibia
// que se mueve. Abajo, el porcentaje.
//
// El porcentaje NO es un adorno: sigue lo que de verdad tiene que estar para que la portada se
// vea bien (las fuentes, el cuadro inicial y el video listo para correr). Tiene un piso, para que
// la escena se alcance a ver aunque todo esté en caché, y un tope, para que nunca quede trabado
// (conexión mala, iPhone en ahorro de batería que no deja cargar el video sin un toque).
//
// La salida: al llegar a 100 las fotos se abren hacia afuera, la cortina (franjas de papel) sube
// y deja ver el video de la portada, y el isotipo viaja hasta su lugar en la cápsula del header,
// donde se queda. `avisarPrecargaLista()` se llama cuando la cortina empieza a subir, así la
// portada ya está animando cuando aparece.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Isotipo from "./Isotipo";
import { imagen, type NombreImagen } from "@/lib/imagenes";
import { avisarPrecargaLista } from "@/lib/precarga";
import { movimientoReducido } from "@/lib/motion";

const PISO = 2.2; // segundos mínimos que tarda el porcentaje en llegar a 100
const TOPE = 5; // segundos máximos de espera por la carga
const CAPAS = 7; // copias del isotipo que le dan espesor
const FRANJAS = 5; // franjas de la cortina (en celular se usan 3)

const FOTOS: NombreImagen[] = [
  "b2c-metodo",
  "b2c-nivel-2",
  "b2c-pilar-sesiones",
  "b2c-equipo-atmosfera",
  "b2c-nivel-4",
  "b2c-pilar-acompanamiento",
  "b2c-academia",
] as NombreImagen[];
const chica = (n: NombreImagen) => imagen(n).src.replace(/-\d+\.webp/, "-480.webp");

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
    const qq = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const centro = q("[data-precarga-centro]");
    const objeto = q("[data-precarga-objeto]");
    const sombra = q("[data-precarga-sombra]");
    const fotos = qq("[data-precarga-foto]");
    const franjas = qq("[data-precarga-franja]");
    const cifra = q("[data-precarga-cifra]");
    const barra = q("[data-precarga-barra]");
    const limpiar: (() => void)[] = [];
    let salida: gsap.core.Timeline | null = null;
    let saliendo = false;

    // ---- Medidas según la pantalla ----
    const w = el.clientWidth,
      h = el.clientHeight;
    const movil = w < 768;
    const fotoW = movil ? Math.min(96, w * 0.25) : Math.min(196, h * 0.21);
    const fotoH = fotoW * 1.3;
    const radioX = movil ? w * 0.4 : Math.min(w * 0.33, 540);
    const radioY = movil ? Math.min(h * 0.19, 170) : Math.min(h * 0.21, 190);
    fotos.forEach((f) => gsap.set(f, { width: fotoW, height: fotoH, xPercent: -50, yPercent: -50 }));

    // La cortina: franjas verticales de papel, apenas encimadas para que no se vea la junta
    const n = movil ? 3 : FRANJAS;
    franjas.forEach((f, i) => {
      if (i >= n) return gsap.set(f, { display: "none" });
      const x0 = Math.floor((w * i) / n);
      gsap.set(f, { left: x0, width: Math.ceil(w / n) + 1 });
    });
    const cortina = franjas.slice(0, n);

    // ---- Lo que flota y gira (un solo ticker) ----
    // `e` son los parámetros que la entrada y la salida animan; el ticker los lee en cada cuadro.
    const e = { radio: 0.55, luz: 0, giro: 0.55, mece: 1, vuelta: 0 };
    let t = 0;
    let visto = 0; // porcentaje mostrado, 0 a 1
    let forzar = false;
    const real = { fuentes: 0, cuadro: 0, video: 0 };
    const progresoReal = () => real.fuentes * 0.2 + real.cuadro * 0.25 + real.video * 0.55;

    const cuadro = (_: number, dtMs: number) => {
      const dt = Math.min(dtMs, 120) / 1000;
      t += dt;
      e.vuelta += e.giro * dt;

      // Las fotos en órbita: adelante pasan por abajo, atrás por arriba
      fotos.forEach((f, i) => {
        const a = e.vuelta + (i * Math.PI * 2) / fotos.length;
        const sen = Math.sin(a),
          prof = Math.cos(a); // 1 adelante, -1 atrás
        const cerca = (prof + 1) / 2;
        gsap.set(f, {
          x: sen * radioX * e.radio,
          y: prof * radioY * e.radio + Math.sin(t * 1.1 + i * 1.7) * 6,
          scale: 0.58 + 0.42 * cerca,
          // perspectiva propia de cada foto: con una compartida, las que se cruzan se cortan entre sí
          transformPerspective: 900,
          rotationY: -sen * 38,
          rotationZ: sen * 5,
          zIndex: prof > 0 ? 3 : 1,
          opacity: e.luz * (0.55 + 0.45 * cerca),
        });
      });

      // El isotipo se mece
      gsap.set(objeto, {
        rotationY: Math.sin(t * 0.9) * 24 * e.mece,
        rotationX: Math.cos(t * 0.7) * 11 * e.mece,
        y: Math.sin(t * 1.3) * 9 * e.mece,
      });
      gsap.set(sombra, { scaleX: 1 - Math.sin(t * 1.3) * 0.08 * e.mece });

      // El porcentaje: lo real, pero nunca más rápido que el piso
      const objetivo = forzar ? 1 : Math.min(progresoReal(), t / PISO);
      visto += (objetivo - visto) * Math.min(1, dt * (forzar ? 10 : 8));
      if (objetivo >= 1 && visto > 0.994) visto = 1;
      cifra.textContent = String(Math.round(visto * 100));
      barra.style.transform = `scaleX(${visto.toFixed(4)})`;
      if (visto >= 1) salir();
    };
    gsap.ticker.add(cuadro);
    limpiar.push(() => gsap.ticker.remove(cuadro));

    // ---- La entrada ----
    const entrada = gsap
      .timeline()
      .fromTo(centro, { opacity: 0, scale: 0.7, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "expo.out" }, 0.05)
      .to(e, { radio: 1, duration: 1.5, ease: "expo.out" }, 0.1)
      .to(e, { luz: 1, duration: 0.9, ease: "power2.out" }, 0.15)
      .fromTo(q("[data-precarga-pie]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.3);

    // ---- La carga real ----
    const video = document.querySelector<HTMLVideoElement>("video[data-video-fondo]");
    if (!video) real.cuadro = real.video = 1;
    document.fonts.ready.then(() => (real.fuentes = 1));
    if (video) {
      const img = new Image();
      img.onload = img.onerror = () => (real.cuadro = 1);
      img.src = video.poster;
      // HAVE_FUTURE_DATA alcanza para arrancar; `progress` va mostrando lo que baja mientras
      const mirar = () => {
        if (video.readyState >= 3) {
          real.video = 1;
          quitar();
          return;
        }
        const d = video.duration;
        if (d && video.buffered.length) real.video = Math.max(real.video, Math.min(0.9, video.buffered.end(video.buffered.length - 1) / Math.min(d, 3)));
        else if (video.readyState >= 1) real.video = Math.max(real.video, 0.25);
      };
      const eventos = ["loadedmetadata", "loadeddata", "progress", "canplay", "playing", "error"] as const;
      const quitar = () => eventos.forEach((ev) => video.removeEventListener(ev, mirar));
      eventos.forEach((ev) => video.addEventListener(ev, mirar));
      limpiar.push(quitar);
      mirar();
    }
    const tope = gsap.delayedCall(TOPE, () => (forzar = true));

    // ---- La salida: se abre la cortina y el isotipo va al header ----
    function salir() {
      if (saliendo || terminado) return;
      saliendo = true;
      tope.kill();

      // Dónde aterriza: el isotipo de la cápsula de marca. La portada tiene la cápsula corrida
      // hacia arriba y oculta hasta su entrada; se la deja en su lugar (sigue oculta) para medir.
      const capsula = document.querySelector<HTMLElement>("header a");
      const destino = capsula?.querySelector<SVGElement>("svg") ?? null;
      const ocultaAntes = capsula ? Number(gsap.getProperty(capsula, "opacity")) < 0.5 : false;
      if (capsula) gsap.set(capsula, { y: 0 });
      const de = objeto.getBoundingClientRect();
      const a = destino?.getBoundingClientRect();
      if (destino) gsap.set(destino, { visibility: "hidden" });
      const aterrizar = () => {
        if (destino) gsap.set(destino, { clearProps: "visibility" });
        if (capsula) gsap.set(capsula, { opacity: 1 });
        gsap.set(centro, { autoAlpha: 0 });
      };
      limpiar.push(aterrizar);

      salida = gsap.timeline({ onComplete: terminar, delay: 0.2 });
      salida
        // Todo lo de la escena suelta al isotipo
        .to(q("[data-precarga-pie]"), { opacity: 0, y: 14, duration: 0.35, ease: "power2.in" }, 0)
        .to(q(".precarga-riel"), { opacity: 0, duration: 0.35 }, 0)
        .to(e, { radio: 2.1, giro: 1.6, duration: 0.85, ease: "power3.in" }, 0)
        .to(e, { luz: 0, duration: 0.6, ease: "power2.in" }, 0.2)
        .to(e, { mece: 0, duration: 0.5, ease: "power2.out" }, 0)
        .to(qq("[data-precarga-capa]"), { opacity: 0, duration: 0.35, ease: "power1.out" }, 0.05)
        .to(sombra, { opacity: 0, duration: 0.3 }, 0)
        .to(q("[data-precarga-fondo]"), { opacity: 0, duration: 0.6, ease: "power1.out" }, 0.15)
        // La cortina sube, del centro hacia los costados
        .call(avisarPrecargaLista, undefined, 0.45)
        .to(cortina, { yPercent: -101, duration: 1.05, ease: "expo.inOut", stagger: { each: 0.07, from: "center" } }, 0.35);

      if (a && a.width > 0) {
        const escala = a.height / de.height;
        salida
          .to(
            centro,
            {
              x: a.left + a.width / 2 - (de.left + de.width / 2),
              y: a.top + a.height / 2 - (de.top + de.height / 2),
              scale: escala,
              duration: 1.1,
              ease: "power3.inOut",
            },
            0.35,
          )
          .call(aterrizar, undefined, 1.47);
        // La cápsula aparece debajo cuando el isotipo está llegando
        if (capsula && ocultaAntes) salida.fromTo(capsula, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.05);
        salida.to({}, { duration: 0.05 }, 1.5);
      } else {
        salida.to(centro, { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" }, 0.35);
      }
    }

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
      {/* La cortina */}
      {Array.from({ length: FRANJAS }, (_, i) => (
        <div key={i} data-precarga-franja className="precarga-franja" />
      ))}

      {/* La luz del fondo */}
      <div data-precarga-fondo className="precarga-fondo">
        <i />
        <i />
        <i />
      </div>

      {/* Las fotos en órbita y, en el medio, el isotipo */}
      <div className="precarga-escena">
        {FOTOS.map((n) => (
          <div key={n} data-precarga-foto className="precarga-foto" style={{ backgroundImage: `url(${imagen(n).blur})` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={chica(n)} alt="" decoding="async" />
          </div>
        ))}
        <div data-precarga-centro className="precarga-centro">
          <div data-precarga-objeto className="precarga-objeto">
            {Array.from({ length: CAPAS }, (_, i) => (
              <div key={i} data-precarga-capa={i === 0 ? undefined : ""} className="precarga-capa" style={{ transform: `translateZ(${-i * 2.2}px)` }}>
                <Isotipo className="h-20 w-auto md:h-28" />
              </div>
            ))}
          </div>
          <div data-precarga-sombra className="precarga-sombra" />
        </div>
      </div>

      {/* El porcentaje */}
      <div data-precarga-pie className="precarga-pie contenedor contenedor-ancho">
        <p className="precarga-numero titulo">
          <span data-precarga-cifra>0</span>
          <small>%</small>
        </p>
        <p className="precarga-leyenda">Preparando tu momento Fosque</p>
      </div>
      <div className="precarga-riel">
        <div data-precarga-barra className="precarga-linea" />
      </div>
    </div>
  );
}
