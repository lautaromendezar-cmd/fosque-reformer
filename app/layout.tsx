import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2, Figtree } from "next/font/google";
import "./globals.css";
import { marca } from "@/content/sitio";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motor from "@/components/Motor";
import Precarga from "@/components/Precarga";

// Baloo Bhaijaan 2 es la tipografía del manual de marca: sólo titulares, en 600.
const baloo = Baloo_Bhaijaan_2({ subsets: ["latin"], weight: ["600"], variable: "--font-baloo", display: "swap" });
// Figtree en cuerpo, interfaz y cifras (tabular-nums).
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-figtree", display: "swap" });

// true: el preloader sale en CADA carga (para mostrárselo al cliente). false: una vez por sesión.
const PRELOADER_SIEMPRE = false;

export const metadata: Metadata = {
  // Las URLs absolutas del Open Graph salen de acá. TODO(cliente): pasar a marca.dominio al publicar.
  metadataBase: new URL(marca.dominioActual),
  title: { default: `${marca.nombre} · ${marca.lema}`, template: `%s · ${marca.nombre}` },
  description: marca.descripcion,
  openGraph: {
    title: marca.nombre,
    description: marca.descripcion,
    locale: "es_AR",
    type: "website",
    images: [{ url: "/og.jpg?v=2", width: 1200, height: 630, type: "image/jpeg", alt: "Fosque Reformer: sala con dos filas de Reformers negros y el sol al fondo" }],
  },
  twitter: { card: "summary_large_image", title: marca.nombre, description: marca.descripcion, images: ["/og.jpg?v=2"] },
  // El dominio no está definido y el sitio todavía no se publica: no indexar hasta el go-live.
  robots: { index: false, follow: false }, // TODO(cliente): sacar al publicar en el dominio final
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${baloo.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        {/* Preloader sólo en la primera visita de la sesión. Inline y sin type=module: corre
            siempre, antes del primer pintado. Respaldo: si el JS no llega, se levanta a los 6 s.
            También marca `entrada` en la landing: oculta header y texto de la portada hasta que
            Portada.tsx los anima (respaldo a los 7 s). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var h=document.documentElement;if(${PRELOADER_SIEMPRE}||!sessionStorage.getItem('frp-visto')){h.classList.add('precargando');window.__precargaRespaldo=setTimeout(function(){h.classList.remove('precargando')},6000)}if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('entrada');setTimeout(function(){h.classList.remove('entrada')},7000)}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Precarga />
        <a href="#contenido" className="salto">
          Ir al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <Motor />
      </body>
    </html>
  );
}
