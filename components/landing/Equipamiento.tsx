"use client";

// Equipamiento & Espacios: el «recorrido sensorial interactivo» del boceto. Una foto grande y
// tres zonas para elegir (Diseño Exclusivo, Salas Boutique, Atmósfera Sensorial).
//
// Lo propio de esta sección es EL INTERRUPTOR de la luz (también del boceto: «Atmósfera 2700K:
// Encendida / Luz Natural»). No hay dos fotos: la «luz natural» es la misma foto enfriada por
// CSS (un filtro y una capa azulada en soft-light) y el fondo de la sección pasa de tibio a
// frío. Encendida es la foto tal cual, que ya está a 2700K.

import { useState } from "react";
import { equipamiento } from "@/content/landing";
import Imagen from "@/components/Imagen";

export default function Equipamiento() {
  const [zona, setZona] = useState(0);
  const [encendida, setEncendida] = useState(true);
  const { zonas, luz } = equipamiento;

  return (
    <section id="equipamiento" className="equipamiento bloque pantalla relative isolate" data-luz={encendida ? "encendida" : "natural"} aria-labelledby="equipamiento-titulo">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="rotulo" data-revelar>
              {equipamiento.etiqueta}
            </p>
            <h2 id="equipamiento-titulo" className="mt-4 max-w-[26ch] text-[length:var(--text-h2)]" data-revelar="palabras">
              {equipamiento.titulo}
            </h2>
          </div>
          <div data-revelar>
            <button type="button" role="switch" aria-checked={encendida} className="interruptor" onClick={() => setEncendida((v) => !v)}>
              <span className="interruptor-pista" aria-hidden="true">
                <i />
              </span>
              <span className="text-left">
                <span className="block font-semibold">{encendida ? luz.encendida : luz.natural}</span>
                <span className="suave block text-[length:var(--text-dato)]">{luz.accion}</span>
              </span>
            </button>
          </div>
        </div>

        <div className="equipamiento-marco mt-[clamp(1.5rem,3.5vh,2.5rem)]" data-foto>
          <div className="h-full w-full">
            {zonas.map((z, i) => (
              <div key={z.id} className="equipamiento-foto" data-activa={i === zona} aria-hidden={i !== zona}>
                <Imagen nombre={z.foto.nombre} alt={z.foto.alt} sizes="(min-width: 1500px) 1400px, 94vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
              </div>
            ))}
            <div className="equipamiento-frio" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-6 grid gap-x-6 gap-y-2 md:grid-cols-3" role="tablist" aria-label={equipamiento.titulo}>
          {zonas.map((z, i) => (
            <button
              key={z.id}
              type="button"
              role="tab"
              aria-selected={i === zona}
              className="zona"
              onClick={() => setZona(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setZona(i)}
            >
              <span className="titulo block text-[length:var(--text-h3)]">{z.titulo}</span>
              <span className="suave mt-2 block text-[length:var(--text-chico)]">{z.texto}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
