# Foto del equipo sin la madera del fondo: de la edición de IA se toma SÓLO lo que cambió mucho
# (columnas y viga); las personas quedan con los píxeles de la foto original.
import os
import numpy as np
from PIL import Image, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__))
o = Image.open(os.path.join(AQUI, "..", "..", "assets", "source", "renders", "equipo-salon-palmeras.jpg")).convert("RGB")
e = Image.open(os.path.join(AQUI, "equipo-sin-madera.png")).convert("RGB").resize(o.size, Image.LANCZOS)
a, b = np.asarray(o).astype(int), np.asarray(e).astype(int)
dif = np.abs(a - b).max(2)
h, w = dif.shape
# zona de las personas (medida sobre la foto): ahí no se toca nada
gente = np.zeros_like(dif, bool)
gente[int(h * 0.42):int(h * 0.84), int(w * 0.235):int(w * 0.775)] = True
print("diferencia media en la gente: %.1f / 255" % dif[gente].mean())
m = Image.fromarray(((dif > 38) & ~gente).astype(np.uint8) * 255)
m = m.filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.GaussianBlur(14))
Image.composite(e, o, m).save(os.path.join(AQUI, "b2c-equipo.png"))
m.save(os.path.join(AQUI, "_equipo-mascara.png"))
