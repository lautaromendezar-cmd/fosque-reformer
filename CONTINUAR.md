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

## Hecho el 21-dic (segunda sesión)

- Preloader propio de la B2C (antes era el mismo de la B2B). La primera versión (papel, línea que
  se abría en la lámina) no le alcanzó a Lautaro: pidió algo más complejo, con referencia (objeto
  flotando + porcentaje + cortina). Versión actual: el isotipo flota en el centro con espesor,
  7 fotos del estudio giran en órbita, fondo papel con luz tibia en movimiento, porcentaje de la
  carga real (piso 2,2 s, tope 5 s); al llegar a 100 la cortina de franjas sube y el isotipo viaja
  hasta la cápsula del header. Todo en `components/Precarga.tsx`. Publicado en el link de abajo y aprobado por Lautaro.

## Pendiente

- Que Lautaro vea el video en movimiento y la tanda de la noche (equipo, Equipamiento, pilares).
- En la foto del equipo quedó una línea fina de la viga sobre el vidrio; avisar si molesta.
- Celular (390 px) repasado el 21-dic a la noche, con Chrome emulado: sin desborde horizontal ni
  errores de consola; preloader, portada en 4 tiempos, pilares y pie bien. También con
  `prefers-reduced-motion` (la portada queda en una pantalla) y escritorio 1440×900 (cada sección
  mide 1 pantalla). Único detalle: en el pilar 1 el isotipo de la pared queda cortado contra el
  borde derecho (la foto 16:9 no da para que entren la recepcionista y el isotipo a la vez).
- **URL pública para Gerardo: https://fosque-reformer-b2c.vercel.app** (21-dic, noindex, sin login).
  Es un proyecto de Vercel aparte (`fosque-reformer-b2c`, `prj_Pa1FKbBdQKOmXMzW92yrxQr32qCZ`); el
  `.vercel/` del repo sigue apuntando al proyecto original. Para volver a publicar ahí, desde esta rama:
  `VERCEL_ORG_ID=team_L0j0G63bpw9TEydWSb2mQPL3 VERCEL_PROJECT_ID=prj_Pa1FKbBdQKOmXMzW92yrxQr32qCZ
  vercel deploy --prod --yes --scope lautaro-mendez-s-projects`. No se actualiza sola con el push.
- Mandarle `DUDAS-PARA-GERARDO.md`. WhatsApp real. Precio de la B2C sin cerrar.
- No probado: Safari/Mac con trackpad ni un iPhone real.

## Prototipo «estudio sin paredes» (21-dic)

Lautaro quiere sensación de cine, pero sin video del edificio (Gerardo discutiría paredes, plantas
y cuadros). Referencias que pasó: voyeurverite.com, indigo-laboratory.it, 108.supply, tesoroxp.com,
omaya-yachts.com, lettra.dev. La idea acordada: la forma del isotipo como ventana, nube de fotos,
una línea que se transforma y una lámina de color por capítulo; después, fotos de personas en
estudio sobre telón liso (Nano Banana, ~130 créditos en total).

Hecho: `components/landing/Umbral.tsx`, la entrada del Método (ventana del isotipo → foto a sangre →
nube de fotos alrededor de la frase). La frase salió del bloque de Método y vive en el Umbral.
Lautaro lo aprobó («se siente un poco 3D») y pidió que no sean todas iguales. Sumadas el mismo día:
`components/landing/Lamina.tsx` (Método → Niveles: el selector se inclina hacia atrás y Niveles sube
como hoja) y la línea del tricolor que se abre hasta ser la foto del primer pilar (en Experiencia.tsx).
Con el «seguí dale» de Lautaro se sumaron cuatro más: `Cruce.tsx` (antes de Profesionales, el título
gigante cruza la pantalla y sus letras son ventanas a la foto de recepción; el <h2> queda sólo para
lectores), naipes en Equipamiento (las tres fotos se reparten y caen sobre el marco, por tiempo, una
vez), la fachada de Sucursales entra recortada con la silueta del isotipo (`lib/isotipo-forma.ts`) y
`Barrido.tsx` (Franquicias entra de costado). Membresías y Academia quedan quietas a propósito.
Falta: que Lautaro los vea en movimiento (sólo capturas, nada en Safari ni iPhone real); fotos de estudio sin generar. Sólo lo vi en capturas (escritorio 1440 y celular 390), no en Safari.

Fotos de estudio (21-dic, tarde): DESCARTADAS por Lautaro el mismo día («ese fondo no existe», «no sé si
van a estar aprobadas»). Regla: las fotos se mantienen en la línea del salón (sol, palmeras, techo
dorado) y el público es de mujeres de 30 a 50. Se reemplazaron por 4 fotos propias del Umbral en el
salón (`scripts/gen-21-dic/umbral.py` → `fotos-nuevas/umbral-21-dic/`): `umbral-clase` (ventana),
`umbral-remo`, `umbral-cierre`, `umbral-guia` (nube). Gasto del día en esto: 18 créditos.

Selector por edad: Lautaro notó que al scrollear no se entendía que tenía tres partes. Ahora el bloque
queda quieto (`.lamina-aire`, 250svh) y las etapas pasan solas con el scroll, con una línea que se
llena bajo la etapa activa; el clic sigue andando. Después lo tapa Niveles.

Fondo del selector (21-dic, noche): Lautaro pidió que mientras el bloque está quieto el fondo no sea
blanco liso. Va una foto de clase muy desenfocada por etapa (`.selector-fondo`, b2c-nivel-4/2/1) que
cambia con la etapa; la lámina ahora inclina la tarjeta `.selector` y no el bloque entero.

Cruce de Profesionales potenciado (21-dic, noche): Lautaro pidió más («esa sección hay que potenciar»,
mucho blanco). Ahora son dos renglones gigantes («Cultura de» / «Amabilidad») que cruzan en sentidos
opuestos, terminan centrados y se abren como compuerta dejando la foto de recepción entera.

## Portada y preloader (21-dic, cierre del día)

- **Portada:** los cuatro tiempos ya no pasan con el scroll (había que bajar 4 pantallas, pista de
  560svh). Ahora pasan solos cada 7 s y con un clic en la botonera, que es como lo hace el boceto
  (una pantalla con pestañas 01–04 y avance automático). Pista de 210svh: el scroll sólo saca el
  texto y asienta el video en su marco. El reloj se frena al scrollear y con la pestaña oculta.
- **Preloader:** se veía la portada un instante antes de la escena, porque las franjas de la
  cortina no tenían ancho hasta que corría el JS. La primera franja ahora tapa todo por CSS.
- **Cruce en dos colores:** la mitad de arriba va en noche (`darken`, letra blanca) y la de abajo
  en papel (`lighten`). Al revés no sirve: abajo la foto es oscura y sobre noche no se lee.
- **Profesionales:** `ProfesEntrada.tsx` mueve las dos fotos con el scroll (la grande llega
  inclinada desde la izquierda, la chica cruza desde la derecha y queda apenas torcida).
