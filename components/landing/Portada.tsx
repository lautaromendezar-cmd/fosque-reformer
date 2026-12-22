"use client";

// La portada: el video de la clase a pantalla completa y los cuatro tiempos del boceto de Gerardo
// (Esencia, Propósito, Experiencia, Tu vida), que pasan solos o con un clic en la botonera, como
// en el boceto (22-dic: antes pasaban con el scroll y había que bajar cuatro pantallas). Con el
// scroll, el video se asienta en
// una lámina redondeada y debajo quedan los cuatro indicadores de confianza. El preloader abre
// el sitio con el gesto inverso (la lámina se abre a pantalla completa): components/Precarga.tsx.
//
// Cómo está hecho:
// - Pista (`.portada`, 210svh) con un escenario `sticky` de una pantalla. Sin pin de GSAP.
// - Un timeline con scrub recorre la pista: saca el texto, achica el recorte del video
//   (clip-path) y apaga el velo.
// - Los márgenes del marco se calculan en píxeles según la pantalla (lib/marco.ts) y se
//   recalculan en cada refresh.
// - Sin JS o con "reducir movimiento" la pista mide una pantalla y se ve sólo el primer tiempo,
//   con los indicadores debajo (CSS: `html:not(.portada-viva)`).
//
// La entrada (cuando se levanta el preloader) va por momentos, como en la B2B: el video aparece
// sobreexpuesto y se asienta → la pregunta palabra por palabra → la bajada → cae el menú → el
// botón. Hasta entonces header y texto están ocultos por la clase `entrada` del <html>.
//
// El video es el propio de la B2C (`portada-b2c`, cinco planos).

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { portada } from "@/content/landing";
import { cta } from "@/content/sitio";
import { linkWhatsApp } from "@/lib/whatsapp";
import { movimientoReducido } from "@/lib/motion";
import { precargaLista } from "@/lib/precarga";
import { medidasMarco } from "@/lib/marco";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Los tiempos pasan con el reloj; el scroll (0 a 1 de la pista) sólo asienta el video.
const DURA = 7; // segundos que se queda cada tiempo antes de pasar solo al siguiente
const CIERRE = 0.1; // el video empieza a achicarse
const SOL = 0.78; // el video ya quedó en su marco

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

      // ---- El marco: al final el video se asienta en una lámina redondeada y debajo quedan
      //      los cuatro indicadores de confianza. Márgenes del recorte, en píxeles. ----
      const marco = { t: 0, x: 0, b: 0, r: 0 };
      const medidas = () => medidasMarco(escena.clientWidth, escena.clientHeight);
      const pintar = () => {
        escena.style.setProperty("--m-t", `${marco.t.toFixed(1)}px`);
        escena.style.setProperty("--m-x", `${marco.x.toFixed(1)}px`);
        escena.style.setProperty("--m-b", `${marco.b.toFixed(1)}px`);
        escena.style.setProperty("--m-r", `${marco.r.toFixed(1)}px`);
      };
      pintar();
      // El lugar de los indicadores se reserva con la medida final, no con la animada
      const medirPie = () => escena.style.setProperty("--pie", `${medidas().b.toFixed(1)}px`);
      medirPie();
      ScrollTrigger.addEventListener("refreshInit", medirPie);
      limpiar.push(() => ScrollTrigger.removeEventListener("refreshInit", medirPie));
      html.classList.add("portada-viva");

      // ---- Los cuatro tiempos pasan solos (como en el boceto: una pantalla, cuatro partes) ----
      // Cada tramo de la botonera se llena con el reloj y al completarse pasa al siguiente; un clic
      // salta a ese tiempo. El reloj se frena al scrollear o con la pestaña oculta.
      const barras = pasos.map((p) => p.querySelector<HTMLElement>("i")!);
      let actual = 0;
      let enPortada = true;
      let reloj: gsap.core.Tween | null = null;
      const debeCorrer = () => enPortada && document.visibilityState === "visible";
      const correr = () => {
        reloj?.kill();
        reloj = gsap.fromTo(barras[actual], { scaleX: 0 }, { scaleX: 1, duration: DURA, ease: "none", onComplete: () => mostrar((actual + 1) % tiempos.length) });
        if (!debeCorrer()) reloj.pause();
      };
      const mostrar = (i: number) => {
        if (i === actual) return correr();
        const sale = tiempos[actual];
        const entra = tiempos[i];
        gsap.killTweensOf(tiempos);
        tiempos.forEach((t) => t !== sale && t !== entra && gsap.set(t, { autoAlpha: 0 }));
        gsap.to(sale, { autoAlpha: 0, y: -50, filter: "blur(10px)", duration: 0.45, ease: "power2.in" });
        gsap.fromTo(entra, { autoAlpha: 0, y: 50, filter: "blur(10px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", delay: 0.4, clearProps: "filter" });
        actual = i;
        pasos.forEach((p, k) => p.classList.toggle("activo", k === i));
        barras.forEach((b, k) => k !== i && gsap.set(b, { scaleX: k < i ? 1 : 0 }));
        correr();
      };
      const alternar = () => (debeCorrer() ? reloj?.resume() : reloj?.pause());
      pasos.forEach((p, i) => {
        const clic = () => mostrar(i);
        p.addEventListener("click", clic);
        limpiar.push(() => p.removeEventListener("click", clic));
      });
      document.addEventListener("visibilitychange", alternar);
      limpiar.push(() => document.removeEventListener("visibilitychange", alternar), () => reloj?.kill());

      // ---- Con el scroll: el texto se va y el video se asienta en su marco ----
      gsap.set(tiempos.slice(1), { autoAlpha: 0, y: 50 });
      gsap.set(confianza, { autoAlpha: 0, y: 30 });
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              const antes = enPortada;
              enPortada = s.progress < 0.04;
              if (antes !== enPortada) alternar();
            },
          },
        })
        .to("[data-portada-texto]", { autoAlpha: 0, y: -60, duration: 0.2, ease: "power1.in" }, 0.03)
        .to(
          marco,
          {
            t: () => medidas().t,
            x: () => medidas().x,
            b: () => medidas().b,
            r: () => medidas().r,
            duration: SOL - CIERRE,
            ease: "power2.inOut",
            onUpdate: pintar,
          },
          CIERRE,
        )
        .to("[data-portada-velo]", { opacity: 0, duration: 0.2 }, CIERRE + 0.04)
        .to(video.current, { scale: 1.06, duration: SOL - CIERRE, ease: "power2.inOut" }, CIERRE)
        .to(confianza, { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.025, ease: "power2.out" }, SOL - 0.14)
        .to({}, { duration: 1 - SOL - 0.01 });

      // ---- La entrada, cuando se levanta el preloader ----
      gsap.set(titulo, { opacity: 0 });
      gsap.set(resto, { opacity: 0, y: 30 });
      gsap.set("[data-pasos]", { opacity: 0 });
      // Apenas subido de luz: se ve así dentro de la lámina del preloader, sobre papel
      gsap.set(video.current, { scale: 1.2, filter: "brightness(1.3) saturate(1.05)" });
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
          .to("[data-pasos]", { opacity: 1, duration: 0.9, ease: "power2.out" }, 2.3)
          .call(correr, undefined, 3.2);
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
        {/* El video y su velo comparten el recorte */}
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
            poster="/video/portada-b2c.jpg"
            aria-label={portada.alt}
          >
            <source media="(max-width: 767px)" src="/video/portada-b2c-movil.mp4" type="video/mp4" />
            <source src="/video/portada-b2c.mp4" type="video/mp4" />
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
          <ol data-pasos className="portada-pasos">
            {portada.tiempos.map((t, i) => (
              <li key={t.id} data-paso className={i === 0 ? "activo" : ""}>
                <button type="button" aria-label={`Ver: ${t.nombre}`}>
                  <i />
                  <span>{t.nombre}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Los indicadores de confianza, debajo del video ya enmarcado */}
        <ul data-confianza className="portada-confianza contenedor">
          {portada.confianza.map((c) => (
            <li key={c.titulo}>
              <strong className="titulo block text-[clamp(1.3rem,0.9rem+1.2vw,2.2rem)] leading-[1.05]">{c.titulo}</strong>
              <span className="suave mt-2 block">{c.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
