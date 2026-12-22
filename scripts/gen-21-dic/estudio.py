# Fotos «de estudio» para la landing B2C (21-dic-2026): la gente y el Reformer sobre un telón
# liso, sin arquitectura, para que nadie discuta paredes, plantas ni cuadros.
# Nano Banana Pro por la CLI de Higgsfield (2 créditos por imagen 2k). Reanudable.
# Uso (desde la raíz del repo): python -I scripts/gen-21-dic/estudio.py [nombre ...]
import json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

RAIZ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
SALIDA = os.path.join(RAIZ, "fotos-nuevas", "estudio-21-dic")
B2B = os.path.normpath(os.path.join(RAIZ, "..", "fosque-reformer-partners"))
REF = {
    "reformer": os.path.join(B2B, "assets", "gen", "out", "metodo-23-nov", "referencias", "D-reformer.jpg"),
    "logo": os.path.join(B2B, "assets", "gen", "out", "metodo-23-nov", "referencias", "E-logo-FR-blanco.png"),
}

TELON = ("Location: a photography studio with one seamless paper backdrop that curves from wall to floor in a single warm sand-terracotta tone, completely plain. "
         "There is NO architecture and NO decoration at all: no walls with texture, no windows, no plants, no lamps, no furniture, no pictures, no props, no logo on the backdrop. Only the people, the machines and their soft shadows on the seamless floor. "
         "Light: one large warm soft key light from the upper left like late afternoon sun (2700K), a gentle falloff to a darker warm tone on the right side of the backdrop, soft long shadows. "
         "Every Reformer is exactly the black machine of the first reference image (same carriage, footbar, frame and straps). ")
FOTO = ("It must look like a real editorial photograph shot on a full-frame camera with an 85mm lens, not a render and not an illustration: subtle film grain, natural skin texture with pores and small imperfections. "
        "Do not add any text, letters, signage, watermark or overlay. "
        "No studio equipment in frame: no softbox, no light stand, no reflector, no cables; the backdrop fills the whole frame edge to edge. The machines carry no lettering and no brand name. ")
GENTE = ("Casting (very important): ordinary real people, not models and not fitness influencers, Argentine/Latin look, ages between 30 and 50, nobody with grey or white hair, "
         "normal varied bodies (not all thin). Every person is clearly DIFFERENT from the others: different faces, different hair (short dark bob, curly hair in a messy bun, dark-blonde low ponytail, long dark braid), "
         "different plain modest activewear in muted earthy tones (charcoal, olive, sand, black, terracotta), no matching outfits, no sports bras as only top. "
         "Expressions: natural, concentrated or relaxed; a small spontaneous closed-mouth smile at most. Nobody grins, nobody looks at the camera. Never a single woman alone: always a group. ")
LOGO = "The instructor wears a regular black t-shirt with the small white logo of the last reference image on the chest, reproduced exactly. Nobody else wears a logo. "

# nombre: (formato, [referencias], prompt)
IMAGENES = {
    "estudio-clase": ("16:9", ["reformer", "logo"], TELON + FOTO + GENTE + LOGO +
        "Scene: wide, perfectly symmetrical frontal view. In the exact center, standing, the instructor (a man of about 40) leads with one arm raised overhead. On each side of him, three members sit tall on their Reformers, placed in a shallow V that opens toward the camera, "
        "each reaching one arm overhead in a side stretch, with small natural differences between them. Plenty of plain backdrop above their heads. The center of the frame is the brightest area."),
    "estudio-metodo": ("4:5", ["reformer", "logo"], TELON + FOTO + GENTE + LOGO +
        "Vertical photograph. Scene: a female instructor in her late thirties crouches next to a Reformer and adjusts the springs under the carriage with one hand while talking to the member on it, a woman of about 45 who kneels on the carriage holding the straps; "
        "they share a brief relaxed look. Behind them, slightly out of focus, a second member on another Reformer continues her exercise. Three-quarter view, camera at chest height."),
    "estudio-fuerza": ("4:5", ["reformer"], TELON + FOTO + GENTE +
        "Vertical photograph. Scene: three members kneel upright on the carriages of three Reformers placed in a diagonal row and open their arms to the sides pulling the black straps, each at a slightly different point of the movement, faces of real effort, exhaling. "
        "Camera at chest height, three-quarter view, focus on the nearest person, the other two softly blurred. Nobody wears a logo."),
    "estudio-calma": ("16:9", ["reformer"], TELON + FOTO + GENTE +
        "Scene: low side view at carriage height along a row of three Reformers. Three members lie on their backs on the carriages, knees bent, feet resting on the footbar, one hand on the ribs and one on the belly, breathing slowly with eyes closed; calm, soft faces. "
        "Focus on the second person. The upper half of the frame is plain empty backdrop. Nobody wears a logo."),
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
