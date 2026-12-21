"use client";

// Membresías F: el «selector interactivo de frecuencia» del documento. Se elige cuántas veces
// por semana y el precio cambia contando; detrás del número, el sol crece con la frecuencia
// (más clases, más sol). Los cuatro packs están siempre a la vista en el selector: no hay que
// adivinar que existen. El recomendado (Pack 8) es el que viene elegido.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { membresias } from "@/content/landing";
import Follaje from "@/components/Follaje";
import { linkWhatsApp } from "@/lib/whatsapp";
import { movimientoReducido } from "@/lib/motion";

export default function Membresias() {
  const { packs } = membresias;
  const [activo, setActivo] = useState(membresias.inicial);
  const numero = useRef<HTMLSpanElement>(null);
  const valor = useRef({ n: packs[membresias.inicial].precio });
  const pack = packs[activo];

  useEffect(() => {
    const el = numero.current;
    if (!el) return;
    if (movimientoReducido()) {
      el.textContent = String(pack.precio);
      return;
    }
    const tw = gsap.to(valor.current, { n: pack.precio, duration: 0.7, ease: "power3.out", onUpdate: () => (el.textContent = String(Math.round(valor.current.n))) });
    return () => {
      tw.kill();
    };
  }, [pack.precio]);

  return (
    <section id="membresias" className="bloque pantalla relative isolate overflow-clip bg-papel" aria-labelledby="membresias-titulo">
      <Follaje composicion="pie" />
      <div className="contenedor">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <p className="rotulo" data-revelar>
              {membresias.etiqueta}
            </p>
            <h2 id="membresias-titulo" className="mt-4 max-w-[22ch] text-[length:var(--text-hero)] leading-[0.98]" data-revelar="palabras">
              {membresias.titulo}
            </h2>
          </div>
          <p className="suave col-span-12 max-w-[36ch] lg:col-span-4" data-revelar>
            {membresias.texto}
          </p>
        </div>

        <div className="membresia mt-[clamp(1.5rem,4vh,3rem)]" style={{ "--paso": activo } as React.CSSProperties} data-revelar>
          <div className="membresia-selector" role="radiogroup" aria-label={membresias.titulo}>
            {packs.map((p, i) => (
              <button key={p.nombre} type="button" role="radio" aria-checked={i === activo} className="membresia-opcion" onClick={() => setActivo(i)}>
                <span className="font-semibold">{p.frecuencia}</span>
                <span className="membresia-opcion-pack">{p.nombre}</span>
              </button>
            ))}
          </div>

          <div className="membresia-escena" aria-live="polite">
            <div className="membresia-sol" aria-hidden="true" />
            <div className="relative">
              <p className="membresia-pack titulo">
                {pack.nombre}
                {pack.recomendado ? <span className="membresia-recomendado">{membresias.recomendado}</span> : null}
              </p>
              <p key={pack.nombre} className="selector-cambia mt-3 max-w-[30ch] text-[length:var(--text-h3)] leading-[1.2]">
                {pack.texto}
              </p>
              <a href={linkWhatsApp(`Hola, quiero el ${pack.nombre} (${pack.frecuencia}) de Fosque Reformer.`)} target="_blank" rel="noopener" className="boton boton-noche boton-grande mt-8">
                {membresias.elegir} {pack.nombre}
              </a>
            </div>
            <p className="membresia-precio cifra relative">
              <span className="membresia-moneda">{membresias.moneda}</span>
              <span ref={numero}>{packs[membresias.inicial].precio}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
