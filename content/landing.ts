// La landing B2C: los 12 bloques del documento "ARCHITECTURE & COPYWRITING WEB B2C", en el orden
// del boceto de Gerardo (15-dic-2026). Los textos van TAL CUAL los escribió él.
//
// Lo que está en el boceto pero no en el documento está marcado `// BOCETO`.
// Lo que el boceto inventó y no se publicó (15 sucursales en 12 países) está en
// DUDAS-PARA-GERARDO.md.

import type { NombreImagen } from "@/lib/imagenes";

// ---------- 2 · Portada: el video y los cuatro tiempos del boceto ----------
export const portada = {
  alt: "Clase de Pilates Reformer en el salón de Fosque Reformer",
  // Cada tiempo es una pantalla de texto sobre el video; pasan solos o con un clic (como en el boceto).
  tiempos: [
    {
      id: "esencia",
      nombre: "Esencia",
      titulo: "¿Qué es lo más importante de tu vida?",
      texto:
        "En Fosque Reformer alcanzás tu mejor versión. Disfrutá la nueva dimensión del movimiento para cuidar y vivir plenamente lo que más valorás.",
    },
    {
      id: "proposito",
      nombre: "Propósito",
      etiqueta: "La nueva dimensión del movimiento",
      titulo: "Pilates Moderno, profesionales capacitados, equipamiento exclusivo y confort absoluto.",
      // BOCETO
      texto: "Cada detalle está pensado para mujeres de 20 a 60 años que eligen sentirse plenas, fuertes y acompañadas en cada sesión.",
    },
    {
      id: "experiencia",
      nombre: "Experiencia",
      etiqueta: "Conexión, energía y automotivación",
      titulo: "Aumentá tu fuerza física e interior, aliviá dolores de espalda, mejorá tu ánimo y dormí mejor.",
      // BOCETO
      texto: "Viví una experiencia que transforma tu cuerpo y renueva tu energía vital desde el primer encuentro.",
    },
    {
      id: "tu-vida",
      nombre: "Tu vida",
      etiqueta: "Tu momento Fosque",
      titulo: "En Fosque Reformer alcanzás tu mejor versión.",
      texto:
        "Pilates Moderno, profesionales capacitados, equipamiento exclusivo y confort absoluto. Viví una experiencia de conexión, energía y automotivación.",
    },
  ],
  seguir: "Seguí bajando",
  // Indicadores de confianza: rodean al sol cuando el video se cierra.
  confianza: [
    { titulo: "Método Fosque", texto: "Resultados garantizados en cada sesión." },
    { titulo: "Reformers Disponibles", texto: "Cupos reales en el horario que necesitás." },
    { titulo: "4 Niveles", texto: "Adaptados a tu ritmo y energía." },
    { titulo: "24 Años de Experiencia", texto: "Amabilidad y cuidado integral." },
  ],
};

// ---------- 3 · El Método Fosque ----------
export const metodo = {
  etiqueta: "El Método Fosque · Pilates Moderno",
  cita: "Ni un esfuerzo de más, ni un esfuerzo de menos: cada movimiento te da resultados.",
  texto:
    "Adaptamos cada ejercicio a tu cuerpo, tu energía y tus objetivos. Lográs resultados rápidos y sostenibles sin sobreexigencias: moverte, pasarla bien y transformar tu calidad de vida.",
  foto: { nombre: "b2c-metodo" as NombreImagen, alt: "Una profesora ajusta el Reformer de una alumna en plena clase" },
  // BOCETO: el selector por edad no está en el documento.
  selector: {
    etiqueta: "Experiencia interactiva · 20 a 60 años",
    titulo: "Descubrí cómo se adapta el Método a vos hoy",
    campos: { enfoque: "Enfoque personalizado", calibracion: "Calibración Reformer", resultado: "Resultado en tu vida" },
    etapas: [
      {
        id: "20s",
        edad: "20s – 30s",
        nombre: "Energía & Tono",
        enfoque: "Energía, Tono & Alivio Anti-Estrés",
        calibracion: "Resistencia Dinámica Media-Alta",
        resultado: "Liberás tensiones de pantalla, tonificás tu centro y salís con endorfinas altas y mejor humor.",
        // Tensión del resorte del dibujo (0 a 1). Sólo acompaña la «calibración» del texto.
        tension: 0.85,
      },
      {
        id: "40s",
        edad: "40s",
        nombre: "Postura & Equilibrio",
        enfoque: "Fuerza Interior, Postura & Descanso Profundo",
        calibracion: "Precisión Biomecánica Equilibrada",
        resultado: "Aliviás dolores de espalda, fortalecés todo tu cuerpo sin impacto y volvés a dormir profundamente.",
        tension: 0.55,
      },
      {
        id: "50s",
        edad: "50s – 60s",
        nombre: "Vitalidad Sin Dolor",
        enfoque: "Vitalidad, Movilidad & Plenitud Sin Dolor",
        calibracion: "Asistencia Suave & Protección Articular",
        resultado: "Ganás agilidad, equilibrio y fuerza ósea y muscular disfrutando cada movimiento con seguridad.",
        tension: 0.25,
      },
    ],
  },
};

// ---------- 4 · Niveles & Evolución ----------
export const niveles = {
  etiqueta: "Niveles & Evolución",
  titulo: "Evolucioná a tu propio ritmo y disfrutá cada movimiento.",
  probar: "Probar",
  items: [
    {
      n: 1,
      rotulo: "Nivel 1",
      nombre: "Inicia",
      foco: "Movilidad & Postura",
      titulo: "Movilidad, respiración y postura.",
      texto: "Reconectá con tu eje y liberá tensiones con suavidad.",
      resortes: "Resortes suaves · Enfoque postural y respiratorio", // BOCETO
      foto: { nombre: "b2c-nivel-1" as NombreImagen, alt: "Alumnas recostadas en el Reformer, respirando con los ojos cerrados" },
    },
    {
      n: 2,
      rotulo: "Nivel 2",
      nombre: "Activa",
      foco: "Fuerza & Coordinación",
      titulo: "Fuerza, tono y coordinación.",
      texto: "Desafiá tu resistencia y elevá tu energía vital.",
      resortes: "Resortes intermedios · Ritmo dinámico y tonificación", // BOCETO
      foto: { nombre: "b2c-nivel-2" as NombreImagen, alt: "Cuatro alumnas de rodillas en el Reformer con los brazos extendidos" },
    },
    {
      n: 3,
      rotulo: "Nivel 3",
      nombre: "Avanzada",
      foco: "Fluidez & Control",
      titulo: "Fluidez, control e intensidad.",
      texto: "Secuencias dinámicas para potenciar tu Powerhouse.",
      resortes: "Transiciones continuas · Control profundo de centro", // BOCETO
      foto: { nombre: "b2c-nivel-3" as NombreImagen, alt: "Alumnas de pie sobre el Reformer en una estocada, con el sol del salón detrás" },
    },
    {
      n: 4,
      rotulo: "Nivel 4 · Signature",
      nombre: "Master",
      foco: "Contrología & Potencia",
      titulo: "Contrología moderna y potencia.",
      texto: "Máxima destreza física, fuerza y conexión cuerpo-mente.",
      resortes: "Desafío integral · Máxima expresión del Método Fosque", // BOCETO
      foto: { nombre: "b2c-nivel-4" as NombreImagen, alt: "Alumnas sosteniendo una plancha sobre el Reformer" },
    },
  ],
};

// ---------- 5 · Experiencia F ----------
export const experiencia = {
  etiqueta: "Experiencia F",
  titulo: "Los 3 Pilares de la Experiencia Fosque",
  pilares: [
    {
      rotulo: "Pilar 1",
      titulo: "Calidez Humana",
      texto: "Te recibimos siempre con una sonrisa y atención cercana.",
      remate: "Un espacio donde te sentís cuidada desde el primer saludo.", // BOCETO
      foto: { nombre: "b2c-pilar-calidez" as NombreImagen, alt: "La recepción de Fosque: dos alumnas recién llegadas conversan junto a la barra" },
    },
    {
      rotulo: "Pilar 2",
      titulo: "Sesiones Coreografiadas",
      texto: "Clases diseñadas como obras de arte para despertar tu fuerza física e interior.",
      remate: "Fluidez musical y precisión biomecánica en cada movimiento.", // BOCETO
      foto: { nombre: "b2c-pilar-sesiones" as NombreImagen, alt: "El salón completo en una secuencia coreografiada, con el sol al fondo" },
    },
    {
      rotulo: "Pilar 3",
      titulo: "Acompañamiento Semanal",
      texto: "Tu Ejecutiva y Coordinadora te guían semana a semana para que sostener el hábito sea natural.",
      remate: "Motivación real para que nunca abandones tu bienestar.", // BOCETO
      foto: { nombre: "b2c-pilar-acompanamiento" as NombreImagen, alt: "Una coordinadora repasa el plan de la semana con dos alumnas" },
    },
  ],
};

// ---------- 6 · Profesionales Fosque ----------
export const profesionales = {
  etiqueta: "Profesionales Fosque",
  titulo: "Cultura de Amabilidad",
  cita: "Un equipo enfocado en acompañarte y motivarte para que disfrutes plenamente lo más importante de tu vida.",
  roles: [
    {
      rotulo: "En sala",
      titulo: "Profes Fosque",
      texto: "Instructores certificados en Academia F que combinan precisión técnica y calidez humana.",
    },
    {
      rotulo: "Tu guía semanal",
      titulo: "Coordinadoras y Ejecutivas F",
      texto: "Tus aliadas desde el primer día. Diseñan tu plan personalizado e impulsan tu constancia semanal.",
    },
  ],
  fotos: {
    equipo: { nombre: "b2c-equipo" as NombreImagen, alt: "El equipo de Fosque Reformer en el salón" },
    sala: { nombre: "salon-sol-clase-valen" as NombreImagen, alt: "Una profesora camina entre los Reformers durante la clase" },
  },
};

// ---------- 7 · Equipamiento & Espacios ----------
export const equipamiento = {
  etiqueta: "Recorrido sensorial interactivo",
  titulo: "Equipo F Reformer · Espacios de Autor",
  // BOCETO: el interruptor de la luz.
  luz: { encendida: "Atmósfera 2700K: Encendida", natural: "Atmósfera 2700K: Luz Natural", accion: "Cambiar la luz" },
  zonas: [
    {
      id: "diseno",
      titulo: "Diseño Exclusivo",
      texto: "Reformers de estándar internacional con biomecánica de precisión y máximo confort.",
      foto: { nombre: "b2c-equipo-diseno" as NombreImagen, alt: "Una profesora ajusta el Reformer de una alumna en el salón" },
    },
    {
      id: "salas",
      titulo: "Salas Boutique",
      texto: "Espacios exclusivos diseñados para que cada movimiento sea único.",
      foto: { nombre: "b2c-equipo-salas" as NombreImagen, alt: "Una clase reducida en el salón, con el sol al fondo" },
    },
    {
      id: "atmosfera",
      titulo: "Atmósfera Sensorial",
      texto: "Iluminación cálida indirecta (2700K), acústica envolvente y aromaterapia Signature para desconectar y renovarte.",
      foto: { nombre: "b2c-equipo-atmosfera" as NombreImagen, alt: "Alumnas tomando una infusión en la zona social después de clase" },
    },
  ],
};

// ---------- 8 · Sucursales F ----------
// El boceto lista 15 sucursales en 12 países con «cupos reales hoy»: ninguna existe todavía.
// Va la primera sede. Ver DUDAS-PARA-GERARDO.md.
export const sucursales = {
  etiqueta: "Red internacional · Sucursales F",
  titulo: "Encontrá tu Sucursal F",
  texto: "Argentina, Uruguay y expansión regional.",
  sede: {
    pais: "Argentina",
    nombre: "Buenos Aires · Núñez",
    // TODO(cliente): dirección pendiente de confirmar (sale del manual de arquitectura).
    direccion: "11 de Septiembre 3635",
    estado: "Primera sede",
    boton: "Reclamar Semana Aquí",
    mensaje: "Hola, quiero mi Semana de Experiencia en Fosque Reformer Núñez.",
  },
  fotos: {
    apagada: { nombre: "fachada-calle-noche-apagada" as NombreImagen, alt: "" },
    encendida: { nombre: "fachada-calle-noche" as NombreImagen, alt: "La fachada de Fosque Reformer en Núñez, encendida de noche" },
  },
};

// ---------- 9 · Membresías F ----------
// Precios del documento del 15-dic (el sitio anterior tenía 40 / 72 / 99 / 119).
export const membresias = {
  etiqueta: "Membresías F",
  titulo: "Membresías F: Inversión Transparente",
  texto: "Administrás tus clases con total flexibilidad dentro del mes (valores de referencia en USD).",
  moneda: "USD",
  recomendado: "Recomendado",
  elegir: "Elegir",
  inicial: 1,
  packs: [
    { nombre: "Pack 4", frecuencia: "1 vez/semana", precio: 35, texto: "Ideal para comenzar a tu ritmo.", recomendado: false },
    { nombre: "Pack 8", frecuencia: "2 veces/semana", precio: 65, texto: "Constancia ideal para sostener tu bienestar todo el año.", recomendado: true },
    { nombre: "Pack 12", frecuencia: "3 veces/semana", precio: 90, texto: "Transformación rápida y semanas llenas de energía.", recomendado: false },
    { nombre: "Pack 16", frecuencia: "Pase Intensivo", precio: 110, texto: "Un estilo de vida para máximo rendimiento.", recomendado: false },
  ],
};

// ---------- 10 · Academia F ----------
export const academia = {
  etiqueta: "Academia F",
  titulo: "Formación Continua y Estándares de Red",
  texto: "El centro de capacitación permanente que garantiza la excelencia en cada sucursal.",
  programas: [
    { rotulo: "Programa CANE", titulo: "Excelencia Técnica", texto: "Capacitación, actualización y entrenamiento continuo para Profes Fosque." },
    { rotulo: "Formación Ejecutiva", titulo: "Gestión Humana", texto: "Especialización en atención y gestión humana para Coordinadoras y Ejecutivas F." },
  ],
  foto: { nombre: "b2c-academia" as NombreImagen, alt: "Instructores en formación sobre los Reformers, con una capacitadora que corrige la postura" },
};

// ---------- 11 · Bloque pre-franquicias ----------
export const franquicias = {
  etiqueta: "Portal B2B · fosquereformer.com/franquicias",
  titulo: "Sé parte de la red de Pilates Reformer N.º 1 de Latinoamérica",
  texto: "Invertí al costo operativo con el respaldo de 24 años de trayectoria, diseño industrial propio y un modelo asociativo de Co-Propiedad.",
  puntos: [
    { titulo: "Importación al Costo Directo", texto: "Equipamiento directo de fábrica, sin intermediarios." },
    { titulo: "Co-Propiedad del Staff", texto: "Hasta el 35 % de participación para retener al mejor talento." },
    { titulo: "Salas de 15 a 25 Reformers", texto: "Alta rentabilidad por metro cuadrado." },
  ],
  cta: "Conocer el modelo y solicitar dossier",
  // La landing B2B. TODO(cliente): pasar a fosquereformer.com/franquicias cuando haya dominio.
  href: "https://fosque-reformer-franquicias.vercel.app",
  foto: { nombre: "negocio-recepcion" as NombreImagen, alt: "Una reunión de negocios en la recepción de Fosque Reformer" },
};

// ---------- 12 · Cierre y bio oficial ----------
export const cierre = {
  etiqueta: "Empezá hoy",
  titulo: "Vení a vivir tu Semana de Experiencia y descubrí la nueva dimensión del movimiento.",
  // La bio oficial del documento, sin los emojis (son de Instagram, no de la web).
  bio: {
    rotulo: "Bio oficial",
    lineas: ["Movimiento + Motivación + Acompañamiento", "Ni un esfuerzo de más, ni uno de menos", "Argentina • Uruguay • Latinoamérica"],
  },
  columnas: [
    { titulo: "Experiencia", desde: 0, hasta: 4 },
    { titulo: "Comunidad", desde: 4, hasta: 9 },
  ],
};
