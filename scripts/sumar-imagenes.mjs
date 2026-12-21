// Suma fotos sueltas a public/img y al manifiesto SIN regenerar las demás (para eso está
// `npm run imagenes`, que necesita assets/source/renders completo y cambia todos los hashes).
// Mismo formato de salida que optimizar-imagenes.mjs.
//
// Uso:  node scripts/sumar-imagenes.mjs <archivo> [<archivo> ...]
//       node scripts/sumar-imagenes.mjs ../fosque-reformer-partners/assets/img/metodo-1-clase.jpg
// El nombre de la imagen es el del archivo. Si ya existe en el manifiesto, la pisa.

import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const DESTINO = "public/img";
const MANIFIESTO = "lib/imagenes.generado.json";
const ANCHOS = [480, 960, 1440, 1920];

const archivos = process.argv.slice(2);
if (!archivos.length) {
  console.error("Falta al menos un archivo.");
  process.exit(1);
}

await mkdir(DESTINO, { recursive: true });
const manifiesto = JSON.parse(await readFile(MANIFIESTO, "utf8"));

for (const archivo of archivos) {
  const nombre = path.basename(archivo).replace(/\.[^.]+$/, "");
  const entrada = sharp(archivo);
  const meta = await entrada.metadata();
  // Tope 2752: es el mayor ancho que ya tienen las fotos del sitio; más no se ve y pesa
  const tope = Math.min(meta.width, 2752);
  const unicos = [...new Set(ANCHOS.filter((w) => w < tope).concat([tope]))].sort((a, b) => a - b);

  for (const w of unicos) {
    const base = path.join(DESTINO, `${nombre}-${w}`);
    await entrada.clone().resize({ width: w }).avif({ quality: 55, effort: 6 }).toFile(`${base}.avif`);
    await entrada.clone().resize({ width: w }).webp({ quality: 78, effort: 5 }).toFile(`${base}.webp`);
  }
  const blur = await entrada.clone().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  manifiesto[nombre] = {
    width: tope,
    height: Math.round((meta.height * tope) / meta.width),
    anchos: unicos,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    v: createHash("md5").update(await readFile(archivo)).digest("hex").slice(0, 8),
  };
  console.log(`✓ ${nombre} ${meta.width}×${meta.height} → ${unicos.join(", ")}`);
}

await writeFile(MANIFIESTO, JSON.stringify(manifiesto, null, 2));
console.log(`\n${archivos.length} imágenes sumadas a ${MANIFIESTO}`);
