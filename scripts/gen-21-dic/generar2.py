# Segunda tanda (21-dic, noche): equipo sin la madera del fondo y las 3 escenas de Equipamiento
# con gente. Misma mecánica que generar.py. Uso: python -I fotos-nuevas/b2c-21-dic/generar2.py [nombre ...]
import importlib.util, os, sys
from concurrent.futures import ThreadPoolExecutor

AQUI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("generar", os.path.join(AQUI, "generar.py"))
g = importlib.util.module_from_spec(spec)
spec.loader.exec_module(g)

RAIZ = os.path.normpath(os.path.join(AQUI, "..", ".."))
g.REF.update({
    "equipo": os.path.join(RAIZ, "assets", "source", "renders", "equipo-salon-palmeras.jpg"),
    "sala1": os.path.join(RAIZ, "assets", "source", "renders", "reformer-sala-tres-cuartos.jpg"),
    "sala2": os.path.join(RAIZ, "assets", "source", "renders", "salon-sol-reformers-negros.jpg"),
    "social": os.path.join(g.B2B, "assets", "img", "render-zona-social.jpg"),
})

MISMA = "Edit the first reference image. Keep exactly the same room, camera position, lens, composition, light and colors; do not move or redesign anything that is not mentioned. "

g.IMAGENES.clear()
g.IMAGENES.update({
    # La gente NO se toca: después se compone sólo el fondo sobre la foto original (componer_equipo.py)
    "equipo-sin-madera": ("3:4", ["equipo"], MISMA +
        "Remove ALL the wood from the background: the two dark wooden columns, the horizontal wooden beam above the wall and their reflections on the ceiling. "
        "In their place continue the same smooth backlit green glass wall with blurred palm-leaf shadows, as one continuous seamless panel from left to right with no frames, no columns, no dividers and no mirrors, "
        "and continue the rippled reflective ceiling. The five people, their faces, bodies, clothes, pose and the floor stay pixel-identical. Do not add any text or logo."),
    "b2c-equipo-diseno": ("16:9", ["sala1", "logo"], MISMA + g.FOTO + g.GENTE +
        "Keep the black Reformer exactly identical, in the same place, fully visible and sharp, with its white lettering. Add people so the room feels alive, without hiding the machine: "
        "a member of about 40 kneels upright on the carriage of this Reformer holding the two black straps with her arms forward, seen in profile, concentrated; "
        "next to the machine, an instructor of about 38 in a regular black t-shirt with the small white logo of the last reference image on the chest crouches and adjusts the footbar while looking at the member's posture; "
        "in the background near the frosted glass, softly out of focus, a second member rolls up a small towel while waiting. Warm light from the round lamp on the right."),
    "b2c-equipo-salas": ("16:9", ["sala2"], MISMA + g.FOTO + g.GENTE +
        "Keep every black Reformer identical and in the same place, the golden rippled ceiling, the palm mural and the big sun disc. Add a small boutique class in progress: "
        "eight members, one per machine on the nearest Reformers of both rows, kneeling upright on the carriages with arms extended forward holding the straps, slightly out of sync; "
        "at the far end of the central aisle, small and backlit by the sun disc, an instructor in a black t-shirt walks toward them. Faces mostly in profile, the machines stay clearly visible."),
    "b2c-equipo-atmosfera": ("16:9", ["social", "logo"], MISMA + g.FOTO + g.GENTE +
        "Keep the lounge exactly: the palm-leaf mural, the bar with green stools, the sofa, the terracotta carved panel, the warm indirect light. Add people relaxing after class: "
        "two members of about 35 and 45 sit on the stools at the bar with small ceramic cups of herbal tea, talking quietly, one with a small towel around her neck; "
        "a third member sits back on the sofa with her eyes closed for a moment, a water bottle beside her; behind the bar a staff member in a black t-shirt with the small white logo of the last reference image on the chest pours an infusion. "
        "Calm, unhurried, nobody looks at the camera."),
})

if __name__ == "__main__":
    for ruta in g.REF.values():
        assert os.path.exists(ruta), ruta
    nombres = sys.argv[1:] or list(g.IMAGENES)
    with ThreadPoolExecutor(3) as ex:
        for linea in ex.map(g.generar, nombres):
            sys.stdout.buffer.write((linea + "\n").encode("utf-8"))
            sys.stdout.flush()
