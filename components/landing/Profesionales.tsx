// Profesionales Fosque: «Cultura de Amabilidad». Composición editorial: el título enorme arriba,
// la foto del equipo grande a la izquierda (sangra al borde en escritorio) y la cita de Gerardo
// a la derecha, encendiéndose con el scroll. Una segunda foto, chica, flota sobre la esquina de
// la grande con parallax. Los dos roles van abajo, separados por una regla.

import { profesionales } from "@/content/landing";
import Imagen from "@/components/Imagen";

export default function Profesionales() {
  const { fotos } = profesionales;
  return (
    <section id="profesionales" className="bloque pantalla relative isolate overflow-clip bg-papel" aria-labelledby="profesionales-titulo">
      <div className="contenedor">
        <p className="rotulo" data-revelar>
          {profesionales.etiqueta}
        </p>
        <h2 id="profesionales-titulo" className="profes-titulo mt-3 text-[length:var(--text-gigante)] leading-[0.9]" data-revelar="palabras">
          {profesionales.titulo}
        </h2>

        <div className="mt-[clamp(2rem,5vh,3.5rem)] grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-12">
          <div className="relative col-span-12 md:col-span-6 lg:col-span-5">
            <div className="profes-foto" data-foto>
              <Imagen nombre={fotos.equipo.nombre} alt={fotos.equipo.alt} sizes="(min-width: 768px) 46vw, 92vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
            </div>
            <div className="profes-foto-chica" data-parallax="-34">
              <Imagen nombre={fotos.sala.nombre} alt={fotos.sala.alt} sizes="(min-width: 768px) 24vw, 46vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
            </div>
          </div>

          <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <blockquote className="titulo text-[length:var(--text-cita)] leading-[1.12]" data-leer>
              {`“${profesionales.cita}”`}
            </blockquote>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2" data-escalonar>
              {profesionales.roles.map((r) => (
                <div key={r.titulo} className="border-t pt-5 regla">
                  <p className="rotulo">{r.rotulo}</p>
                  <h3 className="mt-2 text-[length:var(--text-h3)]">{r.titulo}</h3>
                  <p className="suave mt-3 text-[length:var(--text-chico)]">{r.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
