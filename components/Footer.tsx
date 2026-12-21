// El cierre y el pie, en una sola pieza: «Empezá hoy» con el CTA, la bio oficial, el menú y el
// lockup (la única vez que aparece completo en el sitio). Detrás, el sol se pone: el mismo
// tricolor del halo de la portada, medio disco apoyado en el borde de abajo. La página abre con
// el sol saliendo del video y cierra con el sol bajando.

import Link from "next/link";
import Lockup from "./Lockup";
import { cierre } from "@/content/landing";
import { contacto, cta, marca, navegacion, pie } from "@/content/sitio";
import { linkWhatsApp } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="oscuro pie relative isolate overflow-clip bg-noche">
      <div className="pie-sol" aria-hidden="true" />
      <div className="contenedor pantalla relative pb-8 pt-[clamp(4.5rem,10vh,6.5rem)]">
        <p className="rotulo" data-revelar>
          {cierre.etiqueta}
        </p>
        <p className="titulo mt-4 max-w-[26ch] text-[length:var(--text-hero)] leading-[0.98]" data-revelar="palabras">
          {cierre.titulo}
        </p>
        <div className="mt-10" data-revelar>
          <a href={linkWhatsApp()} target="_blank" rel="noopener" className="boton boton-amanecer boton-grande" data-magnetico>
            {cta.principal}
          </a>
        </div>

        <div className="mt-[clamp(2.5rem,7vh,5rem)] grid grid-cols-12 gap-x-6 gap-y-10 border-t pt-10 regla">
          <div className="col-span-12 md:col-span-5">
            <Lockup className="h-9 w-auto text-hueso" />
            <p className="mt-5 font-semibold">{marca.lema}</p>
            <ul className="suave mt-2 space-y-1 text-[length:var(--text-chico)]">
              {cierre.bio.lineas.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--text-chico)] font-semibold">
              <a href={contacto.instagram} target="_blank" rel="noopener" className="enlace-menu">
                {contacto.usuarioInstagram}
              </a>
              <a href={linkWhatsApp()} target="_blank" rel="noopener" className="enlace-menu">
                WhatsApp
              </a>
            </p>
          </div>
          {cierre.columnas.map((c) => (
            <nav key={c.titulo} aria-label={c.titulo} className="col-span-6 md:col-span-3 lg:col-span-3 lg:first-of-type:col-start-7">
              <p className="rotulo">{c.titulo}</p>
              <ul className="mt-3 space-y-1 text-[length:var(--text-chico)]">
                {navegacion.slice(c.desde, c.hasta).map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="enlace-menu inline-block">
                      {n.etiqueta}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="suave mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[length:var(--text-dato)]">
          <p>{pie.aviso}</p>
          <p className="flex flex-wrap gap-x-6">
            {pie.links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-hueso">
                {l.etiqueta}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
