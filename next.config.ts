import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
  },
  // Las páginas del sitio anterior (9 rutas, hasta el 20-dic-2026) llevan a su bloque de la
  // landing. Temporales (307): si el cliente vuelve a pedir páginas internas, no quedan cacheadas.
  async redirects() {
    const a = (source: string, destination: string) => ({ source, destination, permanent: false });
    return [
      a("/metodo", "/#metodo"),
      a("/experiencia", "/#experiencia"),
      a("/profesionales", "/#profesionales"),
      a("/equipamiento", "/#equipamiento"),
      a("/sucursales", "/#sucursales"),
      a("/membresias", "/#membresias"),
      a("/academia", "/#academia"),
      a("/franquicias", "/#franquicias"),
    ];
  },
  async headers() {
    return [
      // El video lleva la versión en el nombre (portada-cine8): una semana alcanza
      {
        source: "/video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
      // Las fotos llevan ?v=<hash> (lib/imagenes.ts): immutable
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
