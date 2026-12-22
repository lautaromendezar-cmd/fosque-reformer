// La forma del isotipo como trazo, para usarla de ventana o de recorte. Sale de los vectores de
// marca (lib/marca.generado.ts): son los bordes de sus dos arcos, unidos en una sola figura.
// Coordenadas en unidades del viewBox del isotipo; `trazar` las lleva a píxeles.

type Forma = [string, number[]][];

const CX = 187.595;
const CY = 182.05;
/** Ancho del isotipo en sus propias unidades. */
export const ANCHO_ISOTIPO = 142.07;

/** El borde de adentro del aro: el hueco. */
export const HUECO: Forma = [
  ["M", [191.71, 144.2]],
  ["L", [170.77, 144.2]],
  ["C", [152.0, 144.2, 133.96, 159.5, 130.57, 178.31]],
  ["L", [128.99, 187.45]],
  ["C", [127.39, 196.34, 129.31, 204.59, 134.42, 210.7]],
  ["C", [139.39, 216.64, 146.86, 219.92, 155.47, 219.92]],
  ["L", [203.25, 219.92]],
  ["C", [221.84, 219.92, 239.72, 204.61, 243.11, 185.81]],
  ["L", [245.04, 176.64]],
  ["C", [246.7, 167.42, 244.94, 159.38, 239.95, 153.41]],
  ["C", [234.84, 147.3, 228.0, 144.2, 219.6, 144.2]],
];

/** El borde de afuera del aro: la silueta entera. */
export const SILUETA: Forma = [
  ["M", [193.88, 134.73]],
  ["L", [170.77, 134.73]],
  ["C", [147.63, 134.73, 125.41, 153.54, 121.24, 176.66]],
  ["L", [119.66, 185.81]],
  ["C", [117.56, 197.48, 120.22, 208.47, 127.15, 216.77]],
  ["C", [133.95, 224.91, 144.01, 229.39, 155.47, 229.39]],
  ["L", [203.95, 229.39]],
  ["C", [227.09, 229.39, 249.31, 210.58, 253.48, 187.47]],
  ["L", [255.41, 178.31]],
  ["C", [257.63, 166.02, 255.28, 155.31, 248.62, 147.34]],
  ["C", [241.82, 139.2, 231.76, 134.72, 220.3, 134.72]],
];

/** El `d` de la forma centrada en (x, y), con `k` píxeles por unidad. */
export function trazar(forma: Forma, x: number, y: number, k: number) {
  let d = "";
  for (const [c, n] of forma) {
    d += c;
    for (let i = 0; i < n.length; i += 2) d += `${(x + (n[i] - CX) * k).toFixed(1)} ${(y + (n[i + 1] - CY) * k).toFixed(1)} `;
  }
  return `${d}Z`;
}
