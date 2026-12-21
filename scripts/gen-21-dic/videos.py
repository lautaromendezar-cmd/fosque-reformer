# Video de portada de la B2C (21-dic-2026): 5 planos en Seedance 2.5 desde los cuadros video-*.png.
# 720p, 5 s, sin audio; reescalado a 1080p sólo con --hd, después de revisar el crudo.
# Uso (desde la raíz del repo): python -I fotos-nuevas/b2c-21-dic/videos.py [--hd] [nombre ...]
import os, re, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

AQUI = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(AQUI, "hd"), exist_ok=True)
HF = "higgsfield.cmd" if os.name == "nt" else "higgsfield"

CIERRE = (
    "【Maintain Consistency】 Continue exactly from the first frame: same room, same architecture, same light, same people, same faces, same hair, same clothes. "
    "Do not recast, do not beautify, keep natural skin texture. The black Reformer machines are rigid steel and never bend or morph; any lettering 'FOSQUE REFORMER' stays identical and readable. "
    "Hands have five fingers. No new people or objects enter. Nobody looks at the camera, nobody grins. One continuous take, no cuts, no text, no subtitles, no logos added. "
    "【Camera and Sound】 Real cinema footage: 24 fps, natural motion blur, shallow depth of field as in the first frame with a gentle focus breathing, subtle film grain, light haze. No music, no audio."
)

PLANOS = {
    "video-1-llegada": (
        "【Generation Goal】 A warm cinematic shot of three friends arriving at their pilates studio, documentary feeling. "
        "【Subjects】 Exactly three different women seen from behind, walking away from the camera through a corridor of illuminated arches, gym bags on their shoulders. "
        "【Event Script】 They keep walking at a relaxed pace toward the warm light at the end of the corridor; the one in the middle turns her head slightly to the woman on her right and says something, the other answers with a small nod; a bag strap gets adjusted on a shoulder; hair and clothes move naturally with each step. Their faces are never fully visible. "
        "【Camera】 The camera follows them from behind at hip height, moving forward slowly at their pace, with the slight bob and micro sway of an operator walking; the arches slide past with parallax. The shot never becomes perfectly smooth or stabilized. "),
    "video-2-brazos": (
        "【Generation Goal】 A warm cinematic detail shot of a real Reformer pilates class, the rhythm of arms and straps, documentary feeling. "
        "【Subjects】 A row of five different women lying on their backs on black Reformer machines, arms raised toward the ceiling holding black straps, exactly as in the first frame. "
        "【Event Script】 Slowly and with control, each woman lowers her straight arms down toward her hips against the resistance of the ropes and raises them again, one slow cycle. They are NOT synchronized: the movement travels along the row like a slow wave, each one a fraction of a second after the previous. Forearms tense a little, fingers adjust their grip on the loops, the ropes stay taut. Faces stay in soft focus. "
        "【Camera】 A slow lateral dolly of about 40 centimeters along the row at carriage height, handheld-like micro sway, the glowing round lamp sliding behind the arms with parallax and flaring softly. No feet enter the frame. "),
    "video-3-grupo": (
        "【Generation Goal】 A warm cinematic shot of a real Reformer pilates class in progress, backlit by the big sun disc, documentary feeling, real women working, not posing. "
        "【Subjects】 The same women as in the first frame, standing on black Reformer machines in a wide lunge with arms open to the sides. "
        "【Event Script】 Each woman slowly bends the front knee deeper as the carriage under her back foot glides a few centimeters away, holds, and comes back up with control; arms stay open and long, wobbling slightly for balance. They are NOT perfectly synchronized. They breathe out through the mouth on the effort, eyes fixed ahead, one presses her lips together and then relaxes. Loose strands of hair catch the backlight. "
        "【Camera】 A slow arc of about 50 centimeters to the right at chest height, with a handheld-like micro sway, so the glowing sun disc slides behind the bodies and flares softly between them. "),
    "video-4-instructora": (
        "【Generation Goal】 A warm cinematic moment between an instructor and a member during a real Reformer pilates class, documentary feeling. "
        "【Subjects】 The instructor in the black t-shirt with the small white FR logo, crouching next to the member in the terracotta top who kneels on the carriage holding the straps; other members behind them, exactly as in the first frame. "
        "【Event Script】 Start: the instructor's hand rests on the member's shoulder. Main action: she gently presses the shoulder down and back, says a couple of words; the member adjusts, lengthens her spine, exhales, and both share a short natural laugh, looking at each other, lips mostly closed. End: the instructor gives a small nod and takes her hand away while the member pulls the straps forward again. Behind them, out of focus, the others keep doing the exercise at their own pace. "
        "【Camera】 A very slow push-in of about 30 centimeters at chest height with a handheld-like micro sway; the round lamp glows behind them. The small white logo on the t-shirt stays identical. "),
    "video-5-sol": (
        "【Generation Goal】 A calm cinematic closing shot: the end of a Reformer pilates class, everyone resting, the big sun disc glowing at the end of the room. "
        "【Subjects】 Two long rows of black Reformer machines, each with a person lying on their back resting, arms relaxed, exactly as in the first frame. "
        "【Event Script】 Almost nothing happens: chests rise and fall slowly with deep breathing, a hand relaxes and opens, someone slightly turns her head. The sun disc glows a little brighter, like a slow sunrise, and its warm reflection shimmers on the rippled golden ceiling and on the floor. "
        "【Camera】 A very slow, perfectly centered push-in along the central aisle toward the sun disc, which stays exactly in the center of the frame the whole time; smooth like a slider, with only a hint of natural micro sway. "),
}


def url_de(texto):
    m = re.findall(r'https://[^\s"]+', texto)
    mp4 = [u for u in m if ".mp4" in u]
    return (mp4 or m or [None])[0]


def plano(nombre, hd=False):
    crudo = os.path.join(AQUI, nombre + ".mp4")
    if not (os.path.exists(crudo) and os.path.getsize(crudo) > 0):
        r = subprocess.run([HF, "generate", "create", "seedance_2_5", "--mode", "omni_reference", "--prompt", PLANOS[nombre] + CIERRE,
                            "--start-image", os.path.join(AQUI, nombre + ".png"), "--duration", "5", "--resolution", "720p", "--aspect_ratio", "16:9",
                            "--generate_audio", "false", "--wait", "--wait-timeout", "25m", "--wait-interval", "10s"], capture_output=True, text=True, encoding="utf-8")
        open(os.path.join(AQUI, nombre + ".log"), "w", encoding="utf-8").write(r.stdout + r.stderr)
        u = url_de(r.stdout)
        if not u:
            return "%s FALLÓ %s" % (nombre, (r.stdout + r.stderr)[-400:])
        urllib.request.urlretrieve(u, crudo)
    if not hd:
        return nombre + " video ok"
    dest = os.path.join(AQUI, "hd", nombre + ".mp4")
    if not (os.path.exists(dest) and os.path.getsize(dest) > 0):
        r = subprocess.run([HF, "generate", "create", "bytedance_video_upscale", "--video", crudo, "--resolution", "1080p", "--wait", "--wait-timeout", "20m", "--wait-interval", "8s"],
                           capture_output=True, text=True, encoding="utf-8")
        u = url_de(r.stdout)
        if not u:
            return "%s reescalado FALLÓ %s" % (nombre, (r.stdout + r.stderr)[-400:])
        urllib.request.urlretrieve(u, dest)
    return nombre + " hd ok"


if __name__ == "__main__":
    hd = "--hd" in sys.argv
    nombres = [a for a in sys.argv[1:] if a != "--hd"] or list(PLANOS)
    with ThreadPoolExecutor(2) as ex:  # de a 2: con más a la vez Higgsfield rechaza por créditos
        for linea in ex.map(lambda n: plano(n, hd), nombres):
            sys.stdout.buffer.write((linea + "\n").encode("utf-8"))
            sys.stdout.flush()
