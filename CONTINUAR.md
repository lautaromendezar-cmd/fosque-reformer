# Cómo retomar — landing B2C (rama `landing-20-dic`)

Estado al cierre del **21-dic-2026** (PC MSI). Todo commiteado y pusheado; `main` y producción
(fosque-reformer.vercel.app) siguen con el sitio viejo hasta que Gerardo apruebe.

## En otra PC

```
git fetch && git checkout landing-20-dic && git pull
npm install && npm run build && npx next start -p 4317
```

El sitio compila sólo con lo que está en git (fotos en `public/img`, video en `public/video`).
Lo que **no** está en git y quedó sólo en la MSI: `fotos-nuevas/b2c-21-dic/` (PNG originales de las
imágenes generadas, los 5 planos crudos del video) y `material-20-dic/` (boceto, doc, referencias).
Los scripts con los prompts sí están: `scripts/gen-21-dic/` (corren desde
`fotos-nuevas/b2c-21-dic/`; las rutas a las referencias apuntan a `../fosque-reformer-partners`).

## Hecho el 21-dic

- Landing única de 10 secciones; cada sección mide una pantalla en escritorio (clase `.pantalla`,
  títulos y fotos limitados por el alto).
- Fotos propias (Nano Banana Pro, CLI de Higgsfield, 2 créditos c/u): Método, 4 niveles, 3 pilares,
  Academia, las 3 escenas de Equipamiento con gente, y el equipo sin la madera del fondo (ahí la IA
  sólo aporta el fondo: las personas son los píxeles de la foto original, `componer_equipo.py`).
- Video propio de portada `portada-b2c` (5 planos Seedance 2.5 a 720p, subido a 1080p con ffmpeg).
- Cierre de portada: el video se achica a una lámina con los 4 indicadores debajo (el círculo con
  halo se descartó). Bloques oscuros en `noche` con el atardecer del pie (el verde se descartó).
- Pilares: cada uno queda quieto 75svh antes de que el siguiente lo tape, y ya no se oscurece.

## Pendiente

- Que Lautaro vea el video en movimiento y la tanda de la noche (equipo, Equipamiento, pilares).
- En la foto del equipo quedó una línea fina de la viga sobre el vidrio; avisar si molesta.
- Repasar celular (390 px) después del ajuste de alto y de los pilares: no se volvió a capturar.
- URL pública para Gerardo (los previews de Vercel piden login): proyecto aparte con noindex, como
  la B2B. No se creó.
- Mandarle `DUDAS-PARA-GERARDO.md`. WhatsApp real. Precio de la B2C sin cerrar.
- No probado: Safari/Mac con trackpad, `prefers-reduced-motion`, primera visita con preloader.
