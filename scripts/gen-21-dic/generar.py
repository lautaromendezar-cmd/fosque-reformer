# Imágenes de la landing B2C (21-dic-2026) + cuadros iniciales del video de portada.
# Nano Banana Pro por la CLI de Higgsfield (2 créditos por imagen 2k). Reanudable.
# Uso (desde la raíz del repo): python -I fotos-nuevas/b2c-21-dic/generar.py [nombre ...]
import json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

AQUI = os.path.dirname(os.path.abspath(__file__))
B2B = os.path.normpath(os.path.join(AQUI, "..", "..", "..", "fosque-reformer-partners"))
RENDERS = os.path.join(B2B, "material-22-nov", "devolucion-2-dic", "FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)")
REF = {
    "sol": os.path.join(RENDERS, "0bdf53cc-b381-44ce-9b61-1cee1dd9583b.jpg"),          # sala del sol, vacía
    "palmas": os.path.join(B2B, "assets", "gen", "out", "portada-20-dic", "a-concentradas.png"),  # sala del vidrio verde
    "recepcion": os.path.join(RENDERS, "a3216c8c-6098-4da1-bc4b-e297f7a2fa04.jpg"),
    "social": os.path.join(RENDERS, "ec160c30-3a56-4335-b699-35050ce401c4.jpg"),
    "arcos": os.path.join(RENDERS, "33c2961e-6924-44e8-a401-cacfb22ee3d3.jpg"),
    "reformer": os.path.join(B2B, "assets", "gen", "out", "metodo-23-nov", "referencias", "D-reformer.jpg"),
    "logo": os.path.join(B2B, "assets", "gen", "out", "metodo-23-nov", "referencias", "E-logo-FR-blanco.png"),
}

FOTO = ("It must look like a real documentary photograph taken during an actual class with a full-frame camera and an 85mm f/1.8 lens, not a photoshoot and not a render: "
        "warm golden 2700K light, light haze, subtle film grain, natural skin texture with pores and small imperfections, shallow depth of field. "
        "Do not add any text, letters, signage, watermark or overlay. ")
GENTE = ("Casting (very important): ordinary real people, not models and not fitness influencers, Argentine/Latin look, ages between 30 and 50, nobody with grey or white hair, "
         "normal varied bodies (not all thin). Every person is clearly DIFFERENT from the others: different faces, different hair (short dark bob, curly hair in a messy bun, dark-blonde low ponytail, long dark braid, loose clip), "
         "different plain modest activewear in muted earthy tones (charcoal, olive, sand, black, terracotta), no matching outfits, no sports bras as only top. "
         "Expressions: natural, concentrated or relaxed; a small spontaneous closed-mouth smile at most. NOBODY grins, nobody shows a catalog smile, nobody looks at the camera. "
         "Never a single woman alone as the subject: always a group, and movements slightly out of sync like a real class. ")
SOL = ("Recreate the exact interior of the first reference image: the golden rippled ceiling, the backlit palm-leaf mural wall, the big glowing sun disc on the back wall, the floor and the lighting exactly as they are. No wood panels. "
       "Every Reformer is exactly the black machine of the second reference image (same carriage, footbar, frame and straps). ")
PALMAS = ("Keep exactly the room of the first reference image: the golden curved ceiling, the glowing round sun lamps, the smooth backlit green palm-leaf glass wall (no wood, no columns), "
          "and the row of black Reformer machines with the white lettering 'FOSQUE REFORMER' on the side rail. Replace the people completely. ")
LOGO = "The instructor wears a regular black t-shirt with the small white logo of the last reference image on the chest, reproduced exactly. Nobody else wears a logo. "

# nombre: (formato, [referencias], prompt)
IMAGENES = {
    # ---- estáticas ----
    "b2c-metodo": ("3:2", ["sol", "reformer", "logo"], SOL + FOTO + GENTE + LOGO +
        "Scene: seen from the side of one row, a female instructor in her late thirties crouches next to a Reformer and adjusts the springs under the carriage with one hand while talking to the member on it, "
        "a woman of about 45 who listens kneeling on the carriage holding the straps; they share a brief relaxed look. Behind them, out of focus, four more members continue the exercise on their own machines, the sun disc glowing in the background. "
        "The feeling: the exercise is adapted to each body."),
    "b2c-nivel-1": ("4:5", ["palmas", "logo"], PALMAS + FOTO + GENTE +
        "Vertical photograph. Scene (beginner level: mobility, breathing, posture): four members lie on their backs on the carriages in a diagonal row, knees bent, feet resting on the footbar, one hand on the ribs and one on the belly, breathing slowly with eyes closed or looking up; "
        "calm, soft faces. Camera low at carriage height, focus on the second person, the others softly blurred, one sun lamp glowing behind."),
    "b2c-nivel-2": ("4:5", ["palmas", "logo"], PALMAS + FOTO + GENTE +
        "Vertical photograph. Scene (intermediate level: strength and coordination): The round lamps on the wall are plain glowing discs of light with NO logo, no letters and no symbol on them, and there is no logo anywhere on the walls. four members kneel upright on the carriages in a diagonal row and open their arms to the sides pulling the black straps, each at a slightly different point of the movement, faces of real effort, exhaling. "
        "Camera at chest height, three-quarter view, focus on the second and third person."),
    "b2c-nivel-3": ("4:5", ["sol", "reformer", "logo"], SOL + FOTO + GENTE +
        "Vertical photograph. Scene (advanced level: fluidity and control): three members stand on their Reformers in a wide lunge, front foot on the fixed platform and back foot on the moving carriage, arms extended to the sides for balance, torso tall, concentrated faces looking ahead. "
        "Seen in three-quarter view from the aisle, the sun disc glowing behind them, backlight on shoulders and arms."),
    "b2c-nivel-4": ("4:5", ["sol", "reformer", "logo"], SOL + FOTO + GENTE +
        "Vertical photograph. Scene (master level: power and control): three members hold a strong plank on the Reformers, hands on the footbar and toes on the carriage, bodies in a straight line, arms and shoulders tense, faces of effort looking down at the floor, hair falling. "
        "Low side angle along the row, focus on the nearest pair of arms and shoulders, the sun disc glowing far behind."),
    "b2c-pilar-calidez": ("16:9", ["recepcion", "logo"], FOTO + GENTE +
        "Recreate the exact reception of the first reference image: the backlit palm-leaf mural, the curved counter with green stools, the round ceiling light, the FR logo on the wall, the arched turnstiles. Keep it exactly. "
        "Scene: a receptionist of about 35 in a black t-shirt with the small white logo of the last reference image on the chest stands behind the counter and greets two members who just arrived (two different women around 40, gym bags on their shoulders, light jackets); "
        "one of them leans on the counter and says something, the receptionist answers with a warm small smile. In the background, another two members walk through the turnstiles, blurred. Composition: people on the right two thirds, the left third calmer and darker for text."),
    "b2c-pilar-sesiones": ("16:9", ["sol", "reformer", "logo"], SOL + FOTO + GENTE + LOGO +
        "Scene: wide symmetrical view from the central aisle at low height, looking straight to the sun disc, which is perfectly centered. Two long rows of Reformers, all occupied: about sixteen members seated tall on the carriages reaching one arm overhead in a side stretch toward the aisle, like a choreography but with small natural differences. "
        "At the far end, small and backlit by the sun, the instructor stands leading with one arm raised. Faces mostly in profile or soft focus. Bottom third darker and calmer for text."),
    "b2c-pilar-acompanamiento": ("16:9", ["social", "logo"], FOTO + GENTE +
        "Recreate the exact lounge of the first reference image: the backlit palm-leaf mural with the curved bar and green stools on the right, the round sofa, the terracotta carved wall panel, the warm indirect ceiling light. Keep it exactly. "
        "Scene: after class, a coordinator of about 40 in a black t-shirt with the small white logo of the last reference image on the chest sits on a stool at the bar next to two members (two different women around 35 and 48, small towels on their shoulders, water bottles) and shows them a weekly plan on a slim tablet; "
        "one member points at the screen, the other listens with a relaxed half-smile. Nobody looks at the camera. Composition: the group on the right half, the left half calmer for text."),
    "b2c-academia": ("21:9", ["palmas", "logo"], PALMAS + FOTO +
        "Very wide panoramic photograph. Scene: an instructor training session. Four instructors (three women and one man, ages 28 to 45, all clearly different people, nobody with grey hair), each on a Reformer in a row, practice the same kneeling arm exercise with the straps while a senior trainer, a woman of about 48 with dark hair, walks along the row and corrects the shoulder of one of them with her hand. "
        "All five wear regular black t-shirts with the small white logo of the last reference image on the chest, reproduced exactly. Concentrated faces, no grins, nobody looks at the camera."),
    # ---- cuadros iniciales del video de portada ----
    "video-1-llegada": ("16:9", ["arcos"], FOTO + GENTE +
        "Recreate the exact corridor of the first reference image: the sequence of illuminated arches, the tree, the textured sand-colored walls, the polished floor. Keep it exactly. "
        "Scene: three members seen FROM BEHIND walk away from the camera through the arches toward the warm light at the end, gym bags on their shoulders, one turns her head slightly to talk to the one next to her. No faces visible. Camera at hip height, slightly low, cinematic frame of a moving shot."),
    "video-2-brazos": ("16:9", ["palmas"], PALMAS + FOTO + GENTE +
        "Scene: close low side shot along a row of five members lying on their backs on the carriages, arms straight up toward the ceiling holding the black straps, each arm at a slightly different height like a slow wave. "
        "Focus on the hands and forearms of the second person; faces only in soft profile at the bottom of the frame, mostly out of focus; a sun lamp glowing behind, strong backlight on the arms. No feet in frame."),
    "video-3-grupo": ("16:9", ["sol", "reformer"], SOL + FOTO + GENTE +
        "Scene: five members standing on their Reformers in a wide lunge, seen in three-quarter front view from the aisle, arms opening to the sides, torsos tall, faces of real effort and concentration looking ahead (not at the camera), the big sun disc glowing right behind them, rim light on hair and shoulders. The people occupy the right two thirds of the frame; the left third is darker and calmer."),
    "video-4-instructora": ("16:9", ["palmas", "logo"], PALMAS + FOTO + GENTE + LOGO +
        "Scene: medium shot. A female instructor of about 38 crouches beside a Reformer and gently repositions the shoulder of a member of about 44 who kneels on the carriage holding the straps; both share a brief, natural, small laugh, looking at each other. "
        "Behind them, two more members keep exercising, out of focus. The group is on the right half of the frame."),
    "video-5-sol": ("16:9", ["sol", "reformer"], SOL + FOTO + GENTE +
        "Scene: the end of the class. Perfectly symmetrical wide shot from the central aisle, camera at standing height, the big sun disc exactly in the center of the frame. Two long rows of Reformers, all occupied: the members lie on their backs resting, arms relaxed at their sides, eyes closed. "
        "The room is slightly darker than usual so the sun disc is the brightest thing in the image, with a soft warm glow around it. No faces recognizable, no feet prominent in the foreground."),
}


def generar(nombre):
    formato, refs, prompt = IMAGENES[nombre]
    destino = os.path.join(AQUI, nombre + ".png")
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
    json.dump(datos, open(os.path.join(AQUI, nombre + ".json"), "w", encoding="utf-8"), indent=2, ensure_ascii=False)
    if not trabajo.get("result_url"):
        return "SIN RESULTADO %s %s" % (nombre, trabajo.get("status"))
    urllib.request.urlretrieve(trabajo["result_url"], destino)
    return "ok " + nombre


if __name__ == "__main__":
    for ruta in REF.values():
        assert os.path.exists(ruta), ruta
    nombres = sys.argv[1:] or list(IMAGENES)
    with ThreadPoolExecutor(3) as ex:
        for linea in ex.map(generar, nombres):
            sys.stdout.buffer.write((linea + "\n").encode("utf-8"))
            sys.stdout.flush()
