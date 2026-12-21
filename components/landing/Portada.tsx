"use client";

// La portada: el video de la clase a pantalla completa y, con el scroll, los cuatro tiempos del
// boceto de Gerardo (Esencia, Propósito, Experiencia, Tu vida). Al final el video se cierra en
// un círculo: es EL SOL del salón, y alrededor quedan los cuatro indicadores de confianza.
// Ese es el momento del sitio; el resto de la página es más quieto a propósito.
//
// Cómo está hecho:
// - Pista alta (`.portada`, 560svh) con un escenario `sticky` de una pantalla. Sin pin de GSAP.
// - Un solo timeline con scrub recorre la pista: cambia de tiempo, y en el último tramo achica
//   el recorte circular del video (clip-path), apaga el velo y enciende el halo tricolor.
// - El radio y el centro del sol se calculan en píxeles según la pantalla (más chico y más
//   arriba en celular) y se recalculan en cada refresh.
// - Sin JS o con "reducir movimiento" la pista mide una pantalla y se ve sólo el primer tiempo,
//   con los indicadores debajo (CSS: `html:not(.portada-viva)`).
//
// La entrada (cuando se levanta el preloader) va por momentos, como en la B2B: el video aparece
// sobreexpuesto y se asienta → la pregunta palabra por palabra → la bajada → cae el menú → el
// botón. Hasta entonces header y texto están ocultos por la clase `entrada` del <html>.
//
// El video es el montaje de seis planos de la landing B2B (provisorio para el B2C).

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { portada } from "@/content/landing";
import { cta } from "@/content/sitio";
import { linkWhatsApp } from "@/lib/whatsapp";
import { movimientoReducido } from "@/lib/motion";
import { precargaLista } from "@/lib/precarga";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Tramos del timeline (0 a 1 de la pista). Cada tiempo se queda quieto para leerlo.
const CAMBIOS = [0.17, 0.37, 0.57]; // dónde se pasa al tiempo siguiente
const CIERRE = 0.76; // el último tiempo se va y el video empieza a cerrarse
const SOL = 0.93; // el sol ya está formado

export default function Portada() {
  const raiz = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Que el video corra siempre: iPhone con ahorro de batería bloquea el autoplay; se reintenta
  // al primer toque o scroll y al volver a la pestaña.
  useEffect(() => {
    const v = video.current;
    if (!v || movimientoReducido()) return;
    v.muted = true;
    v.defaultMuted = true;
    const intentar = () => {
      if (v.paused) v.play().catch(() => {});
    };
    const alVolver = () => {
      if (document.visibilityState === "visible") intentar();
    };
    const eventos = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    eventos.forEach((e) => window.addEventListener(e, intentar, { passive: true }));
    document.addEventListener("visibilitychange", alVolver);
    window.addEventListener("pageshow", intentar);
    v.addEventListener("canplay", intentar);
    intentar();
    return () => {
      eventos.forEach((e) => window.removeEventListener(e, intentar));
      document.removeEventListener("visibilitychange", alVolver);
      window.removeEventListener("pageshow", intentar);
      v.removeEventListener("canplay", intentar);
    };
  }, []);

  useLayoutEffect(() => {
    const el = raiz.current;
    const html = document.documentElement;
    if (!el) return;
    if (movimientoReducido()) {
      html.classList.remove("entrada");
      video.current?.pause();
      return;
    }
    const splits: SplitText[] = [];
    const limpiar: (() => void)[] = [];
    let vivo = true;
    // El header vive fuera de esta sección (app/layout.tsx): se anima desde acá y se limpia al salir
    const barra = gsap.utils.toArray<HTMLElement>("header > div > *");

    const ctx = gsap.context(() => {
      const escena = el.querySelector<HTMLElement>("[data-portada-escena]")!;
      const tiempos = gsap.utils.toArray<HTMLElement>("[data-tiempo]");
      const pasos = gsap.utils.toArray<HTMLElement>("[data-paso]");
      const confianza = gsap.utils.toArray<HTMLElement>("[data-confianza] > *");
      const titulo = tiempos[0].querySelector<HTMLElement>("h1")!;
      const resto = gsap.utils.toArray<HTMLElement>("[data-entra]", tiempos[0]);

      // ---- El sol: radio y centro del recorte, en píxeles ----
      const sol = { r: 0, cx: 0, cy: 0 };
      const medidas = () => {
        const w = escena.clientWidth,
          h = escena.clientHeight;
        const movil = w < 768;
        return {
          lleno: Math.hypot(w, h) / 2 + 4,
          r: movil ? Math.min(w * 0.3, h * 0.17) : Math.min(w * 0.19, h * 0.36),
          cx: w / 2,
          cy: movil ? h * 0.27 : h * 0.5,
          cy0: h / 2,
        };
      };
      const pintar = () => {
        escena.style.setProperty("--sol-r", `${sol.r.toFixed(1)}px`);
        escena.style.setProperty("--sol-x", `${sol.cx.toFixed(1)}px`);
        escena.style.setProperty("--sol-y", `${sol.cy.toFixed(1)}px`);
      };
      const m0 = medidas();
      Object.assign(sol, { r: m0.lleno, cx: m0.cx, cy: m0.cy0 });
      pintar();
      // El halo mide según el sol ya formado; se recalcula si cambia la pantalla
      const medirHalo = () => escena.style.setProperty("--halo", `${medidas().r.toFixed(1)}px`);
      medirHalo();
      ScrollTrigger.addEventListener("refreshInit", medirHalo);
      limpiar.push(() => ScrollTrigger.removeEventListener("refreshInit", medirHalo));
      html.classList.add("portada-viva");

      // ---- El recorrido con el scroll ----
      gsap.set(tiempos.slice(1), { autoAlpha: 0, y: 60 });
      gsap.set(confianza, { autoAlpha: 0, y: 30 });
      gsap.set("[data-sol-halo]", { opacity: 0, scale: 0.6 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const i = CAMBIOS.filter((c) => s.progress >= c).length;
            pasos.forEach((p, k) => p.classList.toggle("activo", k === i));
          },
        },
      });
      CAMBIOS.forEach((c, i) => {
        tl.to(tiempos[i], { autoAlpha: 0, y: -70, filter: "blur(10px)", duration: 0.05, ease: "power2.in" }, c - 0.05)
          .fromTo(tiempos[i + 1], { autoAlpha: 0, y: 70, filter: "blur(10px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.07, ease: "power2.out" }, c)
          .fromTo(`[data-paso]:nth-child(${i + 1}) i`, { scaleX: 0 }, { scaleX: 1, duration: c - (CAMBIOS[i - 1] ?? 0) }, CAMBIOS[i - 1] ?? 0);
      });
      tl.fromTo("[data-paso]:nth-child(4) i", { scaleX: 0 }, { scaleX: 1, duration: CIERRE - CAMBIOS[2] }, CAMBIOS[2])
        // el último tiempo y la botonera se van
        .to([tiempos[3], "[data-pasos]"], { autoAlpha: 0, y: -50, duration: 0.05, ease: "power2.in" }, CIERRE - 0.04)
        // el video se cierra en el sol
        .to(
          sol,
          {
            r: () => medidas().r,
            cx: () => medidas().cx,
            cy: () => medidas().cy,
            duration: SOL - CIERRE,
            ease: "power2.inOut",
            onUpdate: pintar,
          },
          CIERRE,
        )
        .to("[data-portada-velo]", { opacity: 0, duration: 0.1 }, CIERRE + 0.02)
        .to(video.current, { scale: 1.18, duration: SOL - CIERRE, ease: "power2.inOut" }, CIERRE)
        .to("[data-sol-halo]", { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out" }, CIERRE + 0.07)
        .to(confianza, { autoAlpha: 1, y: 0, duration: 0.06, stagger: 0.012, ease: "power2.out" }, SOL - 0.07)
        .to({}, { duration: 1 - SOL - 0.01 });

      // ---- La entrada, cuando se levanta el preloader ----
      gsap.set(titulo, { opacity: 0 });
      gsap.set(resto, { opacity: 0, y: 30 });
      gsap.set("[data-pasos]", { opacity: 0 });
      gsap.set(video.current, { scale: 1.2, filter: "brightness(1.7) saturate(1.15)" });
      gsap.set("[data-portada-velo]", { opacity: 0.3 });

      precargaLista.then(() => {
        if (!vivo) return;
        const st = SplitText.create(titulo, { type: "words" });
        splits.push(st);
        gsap.set(titulo, { opacity: 1 });
        gsap
          .timeline()
          .to(video.current, { scale: 1, filter: "brightness(1) saturate(1)", duration: 2.6, ease: "power2.out", clearProps: "filter" }, 0)
          .to("[data-portada-velo]", { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.1)
          .from(st.words, { yPercent: 70, opacity: 0, filter: "blur(18px)", duration: 1.5, ease: "expo.out", stagger: 0.09 }, 0.55)
          .to(resto, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.16 }, 1.5)
          .to(barra, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 1.9)
          .to("[data-pasos]", { opacity: 1, duration: 0.9, ease: "power2.out" }, 2.3);
      });
    }, el);

    gsap.set(barra, { y: -44, opacity: 0 });
    html.classList.remove("entrada");

    return () => {
      vivo = false;
      splits.forEach((s) => s.revert());
      limpiar.forEach((f) => f());
      ctx.revert();
      html.classList.remove("portada-viva");
      gsap.killTweensOf(barra);
      gsap.set(barra, { clearProps: "transform,opacity" });
    };
  }, []);

  return (
    <section ref={raiz} id="inicio" className="portada" aria-labelledby="portada-titulo">
      <div data-portada-escena className="portada-escena">
        {/* El halo del sol: el tricolor de la fachada, detrás del círculo */}
        <div data-sol-halo className="sol-halo" aria-hidden="true" />

        {/* El video y su velo comparten el recorte circular */}
        <div data-portada-video className="portada-video oscuro">
          <video
            ref={video}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            data-video-fondo
            preload="auto"
            poster="/video/portada-cine8.jpg"
            aria-label={portada.alt}
          >
            <source media="(max-width: 767px)" src="/video/portada-cine8-movil.mp4" type="video/mp4" />
            <source src="/video/portada-cine8.mp4" type="video/mp4" />
          </video>
          <div data-portada-velo aria-hidden="true" className="portada-velo" />
        </div>

        {/* Los cuatro tiempos */}
        <div data-portada-texto className="portada-texto oscuro contenedor contenedor-ancho">
          <div className="portada-tiempos">
            {portada.tiempos.map((t, i) => (
              <div key={t.id} data-tiempo className="portada-tiempo">
                {"etiqueta" in t && t.etiqueta ? <p className="rotulo text-luz">{t.etiqueta}</p> : null}
                {i === 0 ? (
                  <h1 id="portada-titulo" className="max-w-[13ch] text-[length:var(--text-hero)] text-hueso">
                    {t.titulo}
                  </h1>
                ) : (
                  <h2 className="mt-3 max-w-[22ch] text-[length:var(--text-h2)] text-hueso">{t.titulo}</h2>
                )}
                <p data-entra className="mt-[clamp(1rem,2.6vh,1.75rem)] max-w-[46ch] text-hueso/90">
                  {t.texto}
                </p>
                {i === 0 || i === 3 ? (
                  <div data-entra className="mt-[clamp(1.25rem,3.5vh,2.25rem)]">
                    <a href={linkWhatsApp()} target="_blank" rel="noopener" className="boton boton-amanecer boton-grande" data-magnetico>
                      {cta.hero}
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          {/* En qué tiempo estás: cuatro tramos que se van llenando */}
          <ol data-pasos className="portada-pasos" aria-hidden="true">
            {portada.tiempos.map((t, i) => (
              <li key={t.id} data-paso className={i === 0 ? "activo" : ""}>
                <i />
                <span>{t.nombre}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Los indicadores de confianza, alrededor del sol */}
        <ul data-confianza className="portada-confianza contenedor">
          {portada.confianza.map((c) => (
            <li key={c.titulo}>
              <strong className="titulo block text-[clamp(1.35rem,0.9rem+1.5vw,2.6rem)] leading-[1.05]">{c.titulo}</strong>
              <span className="suave mt-2 block">{c.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
