# Montaje del video de portada de la B2C: 5 planos con fundidos cortos, escritorio 1920x1080 y
# celular 720x1280 (recorte por plano). Reescalado local (lanczos + grano), sin gastar créditos.
# Uso (desde la raíz del repo): python -I fotos-nuevas/b2c-21-dic/montaje.py
import os, subprocess

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.normpath(os.path.join(AQUI, "..", "..", "public", "video"))
F = 0.25  # fundido entre planos
# (archivo, desde, duración, centro horizontal del recorte de celular 0-1)
PLANOS = [
    ("video-1-llegada", 0.6, 2.9, 0.50),
    ("video-2-brazos", 0.5, 2.8, 0.56),
    ("video-3-grupo", 3.0, 2.0, 0.62),  # el arranque muestra a una sola en primer plano: no va
    ("video-4-instructora", 1.4, 3.2, 0.62),
    ("video-5-sol", 0.5, 4.4, 0.50),
]


def armar(nombre, ancho, alto, movil):
    entradas, filtros = [], []
    for i, (n, desde, dur, cx) in enumerate(PLANOS):
        entradas += ["-ss", str(desde), "-t", str(dur), "-i", os.path.join(AQUI, n + ".mp4")]
        if movil:
            recorte = "crop=ih*9/16:ih:(iw-ih*9/16)*%s:0," % cx
        else:
            recorte = ""
        filtros.append("[%d:v]%sscale=%d:%d:flags=lanczos,fps=24,format=yuv420p,setsar=1,setpts=PTS-STARTPTS[v%d]" % (i, recorte, ancho, alto, i))
    previo, t = "v0", PLANOS[0][2]
    for i in range(1, len(PLANOS)):
        filtros.append("[%s][v%d]xfade=transition=fade:duration=%s:offset=%.3f[x%d]" % (previo, i, F, t - F, i))
        t += PLANOS[i][2] - F
        previo = "x%d" % i
    filtros.append("[%s]unsharp=5:5:0.5,noise=alls=3:allf=t,format=yuv420p[fin]" % previo)
    destino = os.path.join(SALIDA, nombre + ".mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", ";".join(filtros), "-map", "[fin]", "-an",
                    "-c:v", "libx264", "-preset", "slow", "-crf", "28" if movil else "27", "-profile:v", "high", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", "-g", "48", destino], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", destino, "-frames:v", "1", "-q:v", "3", os.path.join(SALIDA, nombre + ".jpg")], check=True)
    print(nombre, "%.2f s" % t, "%.1f MB" % (os.path.getsize(destino) / 1e6))


if __name__ == "__main__":
    armar("portada-b2c", 1920, 1080, False)
    armar("portada-b2c-movil", 720, 1280, True)
