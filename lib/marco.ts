// La lámina de la portada: los márgenes (en píxeles) del marco redondeado en el que el video se
// asienta al final del recorrido. El preloader abre el sitio con el gesto inverso, así que los
// dos toman la medida de acá.

export function medidasMarco(w: number, h: number) {
  const movil = w < 768;
  return {
    t: movil ? 76 : 88,
    x: Math.max(16, Math.min(w * 0.026, 48)),
    b: movil ? h * 0.44 : h * 0.27,
    r: movil ? 24 : 36,
  };
}
