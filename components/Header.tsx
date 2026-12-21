"use client";

// Header: tres cápsulas de vidrio que se leen sobre cualquier fondo (video, foto, papel o verde),
// así no hace falta saber qué hay debajo. Marca a la izquierda; a la derecha la música (sólo si
// hay tema cargado), el CTA y el botón Menú.
//
// El menú es a pantalla completa y vive FUERA del <header>: adentro, el backdrop-filter de las
// cápsulas recortaba el panel. Con el menú abierto se frena Lenis y el foco queda adentro.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Isotipo from "./Isotipo";
import Musica from "./Musica";
import { scroll } from "./Motor";
import { cta, marca, navegacion, contacto } from "@/content/sitio";
import { linkWhatsApp } from "@/lib/whatsapp";
import { movimientoReducido } from "@/lib/motion";

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const lenis = scroll();
    if (abierto) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      el.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      if (!movimientoReducido()) {
        gsap.fromTo(el.querySelectorAll("[data-menu-item]"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.045, delay: 0.15 });
      }
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape" && abierto) {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [abierto]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="contenedor contenedor-ancho flex items-center justify-between gap-3 pt-[clamp(0.75rem,1.6vw,1.5rem)]">
          <Link href="/" className="capsula pointer-events-auto gap-3 pl-3 pr-4" aria-label={`${marca.nombre}, inicio`}>
            <Isotipo className="h-8 w-auto md:h-9" />
            <span className="hidden text-[length:var(--text-chico)] font-semibold sm:inline">{marca.nombre}</span>
          </Link>
          <div className="pointer-events-auto flex items-center gap-2">
            <Musica />
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className="boton boton-amanecer min-h-12 px-5" aria-label={cta.aria}>
              <span className="hidden md:inline">{cta.principal}</span>
              <span className="md:hidden">{cta.corto}</span>
            </a>
            <button
              ref={boton}
              type="button"
              className="capsula px-5 font-semibold"
              aria-expanded={abierto}
              aria-controls="menu"
              onClick={() => setAbierto((v) => !v)}
            >
              <span className="text-[length:var(--text-chico)]">{abierto ? cta.cerrar : cta.menu}</span>
              <span className="menu-icono" data-abierto={abierto} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div ref={panel} id="menu" className="menu oscuro" data-abierto={abierto} inert={!abierto} role="dialog" aria-modal="true" aria-label="Menú principal">
        <div className="menu-sol" aria-hidden="true" />
        <nav className="contenedor contenedor-ancho relative flex h-full flex-col justify-end pb-[clamp(2rem,6vh,4rem)] pt-28">
          <ul className="grid gap-x-12 gap-y-1 md:grid-cols-2">
            {navegacion.map((item) => (
              <li key={item.href} className="overflow-clip">
                <Link href={item.href} data-menu-item className="menu-enlace titulo" onClick={() => setAbierto(false)}>
                  {item.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-[clamp(1.5rem,4vh,3rem)] flex flex-wrap items-center justify-between gap-4 border-t pt-6 regla">
            <a href={contacto.instagram} target="_blank" rel="noopener" className="suave text-[length:var(--text-chico)] hover:text-hueso">
              {contacto.usuarioInstagram}
            </a>
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className="boton boton-amanecer">
              {cta.principal}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
