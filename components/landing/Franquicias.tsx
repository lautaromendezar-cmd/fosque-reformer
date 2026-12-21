// Bloque pre-franquicias (portal B2B): el único bloque que no le habla a la alumna. Va en
// corteza (el tono de negocio de la landing B2B) con la foto de negocios en la recepción:
// regla de Gerardo, los negocios no se mezclan con el salón ni con la clase.
// El botón lleva a la landing B2B (content/landing.ts → franquicias.href).

import { franquicias } from "@/content/landing";
import Imagen from "@/components/Imagen";

export default function Franquicias() {
  return (
    <section id="franquicias" className="oscuro relative isolate overflow-clip bg-corteza" aria-labelledby="franquicias-titulo">
      <div className="grid lg:min-h-[100svh] lg:grid-cols-2">
        <div className="franquicias-texto bloque pantalla">
          <p className="rotulo" data-revelar>
            {franquicias.etiqueta}
          </p>
          <h2 id="franquicias-titulo" className="mt-4 max-w-[16ch] text-[length:var(--text-h2)]" data-revelar="palabras">
            {franquicias.titulo}
          </h2>
          <p className="suave mt-6 max-w-[44ch]" data-revelar>
            {franquicias.texto}
          </p>
          <ul className="mt-[clamp(1rem,2.5vh,2rem)]" data-escalonar>
            {franquicias.puntos.map((p) => (
              <li key={p.titulo} className="grid gap-x-6 gap-y-1 border-t py-5 regla sm:grid-cols-2">
                <strong className="titulo text-[length:var(--text-h3)] leading-[1.1]">{p.titulo}</strong>
                <span className="suave text-[length:var(--text-chico)]">{p.texto}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8" data-revelar>
            <a href={franquicias.href} target="_blank" rel="noopener" className="boton boton-luz boton-grande" data-magnetico>
              {franquicias.cta}
            </a>
          </div>
        </div>
        <div className="franquicias-foto" data-foto>
          <Imagen nombre={franquicias.foto.nombre} alt={franquicias.foto.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
