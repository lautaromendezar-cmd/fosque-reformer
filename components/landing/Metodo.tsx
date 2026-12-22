"use client";

// El Método Fosque: la frase de Gerardo en grande (se enciende palabra por palabra con el
// scroll), el texto principal junto a una foto de clase, y el selector por edad del boceto.
//
// El selector es lo interactivo de la sección: las etapas pasan solas con el scroll (el bloque
// queda quieto mientras tanto) y también se elige una etapa con clic: y cambian el enfoque, la
// calibración del Reformer y el resultado. La calibración se dibuja como un RESORTE (lo que en
// un Reformer regula de verdad la resistencia): más tensión, más estirado. El número de tensión
// sólo acompaña al texto del boceto (media-alta, equilibrada, suave); no es un dato técnico.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { metodo } from "@/content/landing";
import Imagen from "@/components/Imagen";
import Follaje from "@/components/Follaje";
import Umbral from "@/components/landing/Umbral";
import { imagen, type NombreImagen } from "@/lib/imagenes";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

// El fondo del selector: una foto de clase por etapa, muy desenfocada, para que la pantalla no
// quede en papel liso mientras el bloque está quieto. Es color y luz, no se llega a leer la foto.
const FONDOS: NombreImagen[] = ["b2c-nivel-4", "b2c-nivel-2", "b2c-nivel-1"];
const fondo = (n: NombreImagen) => imagen(n).src.replace(/-\d+\.webp/, "-480.webp");

const ANCHO = 600; // unidades del SVG
const ESPIRAS = 11;

/** El `d` de un resorte horizontal: gancho, espiras y gancho. `t` es la tensión (0 a 1). */
function resorte(t: number) {
  const largo = 250 + 270 * t; // estirado
  const alto = 30 - 14 * t; // las espiras se afinan al estirarse
  const paso = largo / ESPIRAS;
  let d = `M0 40 H22`;
  for (let i = 0; i < ESPIRAS; i++) {
    const x = 22 + i * paso;
    d += ` C${(x + paso * 0.55).toFixed(1)} ${(40 - alto * 1.6).toFixed(1)} ${(x + paso * 0.95).toFixed(1)} ${(40 - alto * 1.6).toFixed(1)} ${(x + paso * 0.5).toFixed(1)} 40`;
    d += ` C${(x + paso * 0.05).toFixed(1)} ${(40 + alto * 1.6).toFixed(1)} ${(x + paso * 0.45).toFixed(1)} ${(40 + alto * 1.6).toFixed(1)} ${(x + paso).toFixed(1)} 40`;
  }
  const fin = 22 + largo;
  return { d: `${d} H${(fin + 22).toFixed(1)}`, fin: fin + 22 };
}

export default function Metodo() {
  const { selector } = metodo;
  const [activa, setActiva] = useState(0);
  const trazo = useRef<SVGPathElement>(null);
  const carro = useRef<SVGGElement>(null);
  const tension = useRef({ t: selector.etapas[0].tension });
  const etapa = selector.etapas[activa];

  // El resorte se estira o se afloja hasta la tensión de la etapa elegida, con rebote
  useEffect(() => {
    const dibujar = () => {
      const r = resorte(tension.current.t);
      trazo.current?.setAttribute("d", r.d);
      carro.current?.setAttribute("transform", `translate(${r.fin.toFixed(1)} 0)`);
    };
    if (movimientoReducido()) {
      tension.current.t = etapa.tension;
      dibujar();
      return;
    }
    const tw = gsap.to(tension.current, { t: etapa.tension, duration: 1.4, ease: "elastic.out(1, 0.45)", onUpdate: dibujar });
    return () => {
      tw.kill();
    };
  }, [etapa.tension]);

  // Las etapas pasan solas con el scroll: mientras el selector está quieto (queda `sticky`, ver
  // Lamina.tsx) la pista se reparte en tres tramos, uno por etapa. Así se ve que son tres aunque
  // nadie haga clic; el clic sigue funcionando. Cada botón muestra cuánto falta para la siguiente.
  const bloque = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = bloque.current;
    if (!el || movimientoReducido()) return;
    const n = selector.etapas.length;
    let ultima = 0;
    const st = ScrollTrigger.create({
      trigger: el,
      start: () => `top ${Math.min(0, window.innerHeight - el.offsetHeight)}px`,
      end: () => `+=${window.innerHeight * 1.5}`,
      invalidateOnRefresh: true,
      onUpdate: (s) => {
        const i = Math.min(n - 1, Math.floor(s.progress * n));
        el.style.setProperty("--tramo", String(Math.min(1, s.progress * n - i)));
        if (i !== ultima) {
          ultima = i;
          setActiva(i);
        }
      },
    });
    return () => st.kill();
  }, [selector.etapas.length]);

  const inicial = resorte(selector.etapas[0].tension);

  return (
    <section id="metodo" className="relative isolate overflow-clip bg-papel" aria-labelledby="metodo-titulo">
      {/* La entrada: la ventana del isotipo y la nube de fotos alrededor de la frase */}
      <Umbral />
      <Follaje composicion="esquina" />
      <div className="contenedor bloque pantalla">
        <div className="grid grid-cols-12 items-center gap-x-6 gap-y-10 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="titulo max-w-[24ch] text-[length:var(--text-h2)] leading-[1.08]" data-leer>
              {metodo.texto}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <div className="metodo-foto" data-foto>
              <Imagen nombre={metodo.foto.nombre} alt={metodo.foto.alt} sizes="(min-width: 1024px) 40vw, 92vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <div ref={bloque} data-lamina-base className="contenedor pantalla pb-[clamp(4rem,10vh,6.5rem)] lg:pt-[5.5rem]">
        <div className="selector-fondo" aria-hidden="true">
          {FONDOS.map((n, i) => (
            <img key={n} src={fondo(n)} alt="" loading="lazy" decoding="async" data-activa={i === activa} />
          ))}
        </div>
        {/* El selector por edad */}
        <div className="oscuro selector" data-revelar>
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="rotulo">{selector.etiqueta}</p>
              <h3 className="mt-3 max-w-[16ch] text-[length:var(--text-h2)] leading-[1.02]">{selector.titulo}</h3>
              <div className="mt-8 flex flex-col" role="tablist" aria-label={selector.titulo}>
                {selector.etapas.map((e, i) => (
                  <button
                    key={e.id}
                    type="button"
                    role="tab"
                    id={`etapa-${e.id}`}
                    aria-selected={i === activa}
                    aria-controls="etapa-panel"
                    className="selector-etapa"
                    onClick={() => setActiva(i)}
                  >
                    <span className="titulo">{e.edad}</span>
                    <span>{e.nombre}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div id="etapa-panel" role="tabpanel" aria-labelledby={`etapa-${etapa.id}`} className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-6 lg:col-start-7" aria-live="polite">
              <div>
                <p className="rotulo">{selector.campos.enfoque}</p>
                <p key={etapa.id} className="titulo selector-cambia mt-2 text-[length:var(--text-h3)] leading-[1.1]">
                  {etapa.enfoque}
                </p>
              </div>

              <div>
                <p className="rotulo">{selector.campos.calibracion}</p>
                <svg viewBox={`0 0 ${ANCHO} 80`} className="mt-3 block w-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="resorte-color" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0" stopColor="var(--color-naranja)" />
                      <stop offset="0.55" stopColor="var(--color-coral)" />
                      <stop offset="1" stopColor="var(--color-magenta)" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="40" x2={ANCHO} y2="40" stroke="var(--pista)" strokeWidth="1" />
                  <path ref={trazo} d={inicial.d} fill="none" stroke="url(#resorte-color)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="-6" y="18" width="12" height="44" rx="6" fill="var(--color-hueso)" />
                  <g ref={carro} transform={`translate(${inicial.fin} 0)`}>
                    <circle cx="14" cy="40" r="14" fill="var(--color-hueso)" />
                  </g>
                </svg>
                <p key={etapa.id} className="selector-cambia mt-3 font-semibold">
                  {etapa.calibracion}
                </p>
              </div>

              <div className="border-t pt-6 regla">
                <p className="rotulo">{selector.campos.resultado}</p>
                <p key={etapa.id} className="selector-cambia mt-2 max-w-[44ch] text-[length:var(--text-h3)] leading-[1.25]">
                  {etapa.resultado}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lamina-aire" aria-hidden="true" />
    </section>
  );
}
