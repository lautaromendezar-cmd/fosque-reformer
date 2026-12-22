# Fotos propias de la entrada del Método (ventana + nube), ambientadas en el salón como el resto
# de la landing. Reemplazan a las «de estudio» sobre telón liso, que Lautaro descartó el 21-dic
# («ese fondo no existe»). Mismas referencias y mismas reglas que generar.py.
# Nano Banana Pro por la CLI de Higgsfield (2 créditos por imagen 2k). Reanudable.
# Uso (desde la raíz del repo): python scripts/gen-21-dic/umbral.py [nombre ...]
import json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generar import REF, FOTO, GENTE, SOL, PALMAS, LOGO  # noqa: E402

RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
SALIDA = os.path.join(RAIZ, "fotos-nuevas", "umbral-21-dic")
MUJERES = "All the members are women between 30 and 50 years old (the audience of the studio). No men among the members. "
SIN_LOGO = "The round lamps on the wall are plain glowing discs of light with NO logo, no letters and no symbol on them, and there is no logo anywhere on the walls. "

IMAGENES = {
    "umbral-clase": ("16:9", ["sol", "reformer", "logo"], SOL + FOTO + GENTE + MUJERES + LOGO +
        "Scene: wide symmetrical view from the central aisle at standing height, looking straight to the sun disc, which is perfectly centered in the frame. Two long rows of Reformers, all occupied: the members lie on their backs on the carriages with both feet in the black straps, legs extended up at about 45 degrees, "
        "like a slow choreography with small natural differences in the height of the legs. In the aisle, halfway to the sun, the instructor (a woman of about 40) walks between the rows watching them, seen from the front, backlit. The center of the frame is the brightest area."),
    "umbral-guia": ("4:5", ["palmas", "logo"], PALMAS + SIN_LOGO + FOTO + GENTE + MUJERES + LOGO +
        "Vertical photograph. Scene: a female instructor of about 38 kneels beside a Reformer and gently guides with both hands the foot position of a member of about 45 on the footbar; the member lies on her back on the carriage and looks at her feet, attentive. "
        "Behind them, softly out of focus, two more members continue the exercise on their own machines. Three-quarter view, camera at carriage height."),
    "umbral-remo": ("4:5", ["sol", "reformer", "logo"], SOL + FOTO + GENTE + MUJERES +
        "Vertical photograph. Scene: three members sit tall on the carriages of three Reformers in a diagonal row, legs extended forward, pulling the black straps back toward their ribs in a rowing movement, elbows bent, each at a slightly different point of the pull, concentrated faces in profile. "
        "Seen in three-quarter view from behind their shoulders, the big sun disc glowing ahead of them, rim light on hair and arms. Nobody wears a logo."),
    "umbral-cierre": ("16:9", ["palmas", "logo"], PALMAS + SIN_LOGO + FOTO + GENTE + MUJERES +
        "Scene: the end of the class. Four members sit cross-legged on the carriages in a row, backs tall, hands resting on their knees, eyes closed, breathing; one of them has a small relaxed closed-mouth smile. "
        "Side view at seated eye level, focus on the second person, the others softly blurred, a sun lamp glowing behind. Nobody wears a logo."),
}


def generar(nombre):
    formato, refs, prompt = IMAGENES[nombre]
    destino = os.path.join(SALIDA, nombre + ".png")
    if os.path.exists(destino):
        return "ya está " + nombre
    orden = ["higgsfield.cmd" if os.name == "nt" else "higgsfield", "generate", "create", "nano_banana_pro", "--prompt", prompt,
             "--aspect_ratio", formato, "--resolution", "2k", "--wait", "--wait-timeout", "15m", "--json"]
    for r in refs:
        orden += ["--image-references", REF[r]]
    r = subprocess.run(orden, capture_output=True, text=True, encoding="utf-8")
    try:
        datos = json.loads(r.stdout.strip())
    except Exception:
        return "FALLÓ %s %s %s" % (nombre, r.stdout[-400:], r.stderr[-400:])
    trabajo = datos[0] if isinstance(datos, list) else datos
    json.dump(datos, open(os.path.join(SALIDA, nombre + ".json"), "w", encoding="utf-8"), indent=2, ensure_ascii=False)
    if not trabajo.get("result_url"):
        return "SIN RESULTADO %s %s" % (nombre, trabajo.get("status"))
    urllib.request.urlretrieve(trabajo["result_url"], destino)
    return "ok " + nombre


if __name__ == "__main__":
    os.makedirs(SALIDA, exist_ok=True)
    for ruta in REF.values():
        assert os.path.exists(ruta), ruta
    nombres = sys.argv[1:] or list(IMAGENES)
    with ThreadPoolExecutor(4) as ex:
        for linea in ex.map(generar, nombres):
            sys.stdout.buffer.write((linea + "\n").encode("utf-8"))
            sys.stdout.flush()
