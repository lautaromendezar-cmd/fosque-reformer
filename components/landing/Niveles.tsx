"use client";

// Niveles & Evolución: el bloque verde. Cuatro filas con el nombre del nivel en grande; la
// activa se abre (acordeón por CSS, `grid-template-rows`) y muestra el detalle. A la derecha,
// en escritorio, una foto alta que cambia con el nivel; en celular la foto va dentro de la fila.
// Se elige con clic, foco o pasando el mouse (sólo con puntero fino). Nada depende del hover.
//
// El medidor de cada fila son cuatro barras: se llenan tantas como el número del nivel, en el
// tricolor de la fachada. Acá los números SÍ son una secuencia (1 a 4).

import { useState } from "react";
import { niveles } from "@/content/landing";
import Imagen from "@/components/Imagen";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Niveles() {
  const [activo, setActivo] = useState(0);

  return (
    <section id="niveles" className="oscuro bloque pantalla relative isolate overflow-clip bg-selva" aria-labelledby="niveles-titulo">
      <div className="niveles-luz" aria-hidden="true" />
      <div className="contenedor grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-12">
        <div className="col-span-12 lg:col-span-7">
          <p className="rotulo" data-revelar>
            {niveles.etiqueta}
          </p>
          <h2 id="niveles-titulo" className="mt-4 max-w-[24ch] text-[length:var(--text-h2)]" data-revelar="palabras">
            {niveles.titulo}
          </h2>

          <div className="mt-[clamp(1.5rem,4vh,3rem)]" data-escalonar>
            {niveles.items.map((n, i) => {
              const abierto = i === activo;
              return (
                <div key={n.n} className="nivel" data-abierto={abierto} data-nivel={n.n}>
                  <button
                    type="button"
                    className="nivel-cabeza"
                    aria-expanded={abierto}
                    aria-controls={`nivel-${n.n}`}
                    onClick={() => setActivo(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActivo(i)}
                  >
                    <span className="nivel-rotulo">{n.rotulo}</span>
                    <span className="nivel-nombre titulo">{n.nombre}</span>
                    <span className="nivel-foco">{n.foco}</span>
                    <span className="nivel-medidor" aria-hidden="true">
                      {[1, 2, 3, 4].map((b) => (
                        <i key={b} data-lleno={b <= n.n} />
                      ))}
                    </span>
                  </button>
                  <div id={`nivel-${n.n}`} className="nivel-cuerpo" inert={!abierto}>
                    <div>
                      <div className="nivel-interior">
                        <div className="nivel-foto lg:hidden">
                          <Imagen nombre={n.foto.nombre} alt={n.foto.alt} sizes="92vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
                        </div>
                        <p className="titulo text-[length:var(--text-h3)] leading-[1.1]">{n.titulo}</p>
                        <p className="suave mt-2 max-w-[38ch]">{n.texto}</p>
                        <p className="acento mt-4 text-[length:var(--text-chico)] font-semibold">{n.resortes}</p>
                        <a
                          href={linkWhatsApp(`Hola, quiero probar el ${n.rotulo.split(" ·")[0]} – ${n.nombre.toUpperCase()} en Fosque Reformer.`)}
                          target="_blank"
                          rel="noopener"
                          className="boton boton-amanecer mt-6"
                        >
                          {niveles.probar} {n.rotulo.split(" ·")[0]} – {n.nombre.toUpperCase()}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* La foto del nivel elegido (escritorio) */}
        <div className="col-span-5 hidden lg:block">
          <div className="niveles-marco" data-foto>
            <div className="h-full w-full">
              {niveles.items.map((n, i) => (
                <div key={n.n} className="niveles-foto" data-activa={i === activo} aria-hidden={i !== activo}>
                  <Imagen nombre={n.foto.nombre} alt={n.foto.alt} sizes="40vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
                </div>
              ))}
              <p className="niveles-numero titulo" aria-hidden="true">
                {niveles.items[activo].n}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
