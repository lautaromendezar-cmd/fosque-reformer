// Academia F: una foto panorámica del salón de palmeras a todo el ancho, con el título montado
// sobre su borde de arriba, y los dos programas debajo. Sección quieta: viene después de las
// membresías y antes del bloque de franquicias.

import { academia } from "@/content/landing";
import Imagen from "@/components/Imagen";

export default function Academia() {
  return (
    <section id="academia" className="relative isolate overflow-clip pantalla bg-lino pt-[clamp(4.5rem,10vh,6.5rem)]" aria-labelledby="academia-titulo">
      <div className="contenedor relative z-10">
        <p className="rotulo" data-revelar>
          {academia.etiqueta}
        </p>
        <h2 id="academia-titulo" className="academia-titulo mt-4 max-w-[26ch] text-[length:var(--text-hero)] leading-[0.98]" data-revelar="palabras">
          {academia.titulo}
        </h2>
      </div>

      <div className="academia-foto" data-foto>
        <Imagen nombre={academia.foto.nombre} alt={academia.foto.alt} sizes="100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
      </div>

      <div className="contenedor grid grid-cols-12 gap-x-6 gap-y-10 py-[clamp(2rem,5vh,3.5rem)]">
        <p className="col-span-12 max-w-[30ch] text-[length:var(--text-h3)] leading-[1.25] lg:col-span-5" data-revelar>
          {academia.texto}
        </p>
        <div className="col-span-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7" data-escalonar>
          {academia.programas.map((p) => (
            <div key={p.titulo} className="border-t pt-5 regla">
              <p className="rotulo">{p.rotulo}</p>
              <h3 className="mt-2 text-[length:var(--text-h3)]">{p.titulo}</h3>
              <p className="suave mt-3 text-[length:var(--text-chico)]">{p.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
