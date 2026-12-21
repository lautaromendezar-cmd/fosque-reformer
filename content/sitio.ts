// Contenido general: marca, contacto, navegación y CTA.
// Todo el copy vive en content/. Los componentes no tienen texto propio.
// Fuente: el Google Doc "ARCHITECTURE & COPYWRITING WEB B2C" y el boceto de Gerardo del
// 15-dic-2026 (los dos en material-20-dic/, fuera de git). Ver DUDAS-PARA-GERARDO.md.
//
// "TODO(cliente)" marca un dato que el cliente todavía no definió (ver PENDIENTES.md).

export const marca = {
  nombre: "Fosque Reformer",
  lema: "La evolución del Pilates Moderno",
  descripcion:
    "Pilates Moderno, profesionales capacitados, equipamiento exclusivo y confort absoluto. Viví una experiencia de conexión, energía y automotivación.",
  // El documento nombra fosquereformer.com. TODO(cliente): confirmar el dominio comprado.
  dominio: "https://fosquereformer.com",
  // Base de las URLs absolutas (Open Graph) mientras no haya dominio.
  dominioActual: "https://fosque-reformer.vercel.app",
};

export const contacto = {
  // TODO(cliente): WhatsApp real. Formato internacional sin "+" ni espacios.
  whatsapp: "5491100000000",
  mensajePrearmado: "Hola, quiero mi Semana de Experiencia en Fosque Reformer.",
  instagram: "https://www.instagram.com/fosquereformer", // TODO(cliente): confirmar usuario
  usuarioInstagram: "@fosquereformer",
};

// El menú del documento, en su orden. Todo es una sola página: cada ítem lleva a su bloque.
export const navegacion = [
  { href: "/#metodo", etiqueta: "El Método Fosque" },
  { href: "/#niveles", etiqueta: "Niveles & Clases" },
  { href: "/#experiencia", etiqueta: "Experiencia" },
  { href: "/#equipamiento", etiqueta: "Equipamiento" },
  { href: "/#sucursales", etiqueta: "Sucursales F" },
  { href: "/#membresias", etiqueta: "Membresías F" },
  { href: "/#academia", etiqueta: "Academia F" },
  { href: "/#profesionales", etiqueta: "Profesionales Fosque" },
  { href: "/#franquicias", etiqueta: "Franquicias" },
] as const;

export const cta = {
  principal: "Reclamar mi Semana de Experiencia",
  hero: "Quiero mi Semana de Experiencia",
  corto: "Reclamar mi semana",
  aria: "Reclamar la Semana de Experiencia por WhatsApp",
  menu: "Menú",
  cerrar: "Cerrar",
};

// Música ambiente del header (nota técnica del documento). Apagada por defecto: el botón la
// prende. TODO(cliente): elegir un tema chill-out/ambient CON LICENCIA para uso comercial en web,
// dejarlo en public/audio/ y poner acá la ruta. Mientras sea null, el botón no aparece.
export const musica = {
  src: null as string | null,
  volumen: 0.35,
};

export const pie = {
  aviso: "© 2026 Fosque Reformer · 24 Años de Experiencia.",
  links: [
    { href: "/terminos", etiqueta: "Términos y condiciones" },
    { href: "/privacidad", etiqueta: "Políticas de privacidad" },
  ],
};
