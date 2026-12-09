#!/usr/bin/env python3
"""
Build the LAMCED BEAUTY Instagram-style brand cards (assets/img/social/*.jpg, 1:1)
from the product photos in assets/img.

Each card is an HTML template rendered with headless Chrome, so it uses the real
brand web fonts.

Usage:    python3 tools/build_social.py
Requires: Google Chrome, Pillow, network access for Google Fonts.
"""
from __future__ import annotations

import html
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"
BUILD = ROOT / "tools" / ".build"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
S = 1080  # card size in px

# ---------------------------------------------------------------- brand
BRAND_CSS = """
:root{--dusty:#975854;--blush:#D9AAA5;--nude:#E8D1BF;--gold:#B98972;--ivory:#FAF5F0;--ink:#4a2f2d;--tile:#965752}
*{box-sizing:border-box}html,body{margin:0;width:%(w)dpx;height:%(h)dpx;overflow:hidden}
body{font-family:Montserrat,sans-serif;-webkit-font-smoothing:antialiased}
.serif{font-family:'Cormorant Garamond',serif}.script{font-family:'Great Vibes',cursive}
.caps{text-transform:uppercase;letter-spacing:.32em;font-weight:500}
"""
FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500'
         '&family=Great+Vibes&family=Montserrat:wght@400;500;600&display=block" rel="stylesheet">')

TONES = {  # background, text, accent
    "ivory": ("radial-gradient(70% 45% at 50% 30%, #f1dcd6 0%, var(--ivory) 70%)", "var(--dusty)", "var(--gold)"),
    "nude":  ("linear-gradient(180deg, var(--nude), #f4e6db)", "var(--dusty)", "var(--gold)"),
    "dusty": ("radial-gradient(80% 50% at 50% 30%, #a8645f 0%, var(--dusty) 70%)", "var(--ivory)", "var(--nude)"),
    "blush": ("linear-gradient(180deg, var(--blush), #e7c3bd)", "var(--ink)", "var(--dusty)"),
}


def doc(body: str, w: int = S, h: int = S) -> str:
    bg = ""
    return (f"<!doctype html><html><head><meta charset='utf-8'>{FONTS}"
            f"<style>{BRAND_CSS % {'w': w, 'h': h}}{bg}</style></head><body>{body}</body></html>")


def img_url(name: str) -> str:
    return (IMG / name).as_uri()


def fit(name: str, box_w: int, box_h: int, max_scale: float = 2.6) -> tuple[int, int]:
    """Size an image to fit a box without upscaling past max_scale (keeps crops sharp-ish)."""
    iw, ih = Image.open(IMG / name).size
    s = min(box_w / iw, box_h / ih, max_scale)
    return round(iw * s), round(ih * s)


def esc(s: str) -> str:
    return html.escape(s, quote=False)


# ---------------------------------------------------------------- rendering
def render(markup: str, out: Path, w: int = S, h: int = S) -> Path:
    out.parent.mkdir(parents=True, exist_ok=True)
    src = out.with_suffix(".html")
    src.write_text(markup, encoding="utf-8")
    cmd = [CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
           f"--window-size={w},{h}", "--virtual-time-budget=5000", f"--screenshot={out}"]
    subprocess.run(cmd + [src.as_uri()], check=True, capture_output=True)
    return out


# ---------------------------------------------------------------- content
SOCIAL = {  # 1080x1080 brand cards for the Instagram grid
    "quote": ("dusty", "<div class='caps' style='font-size:22px;color:var(--nude)'>LAMCED BEAUTY</div>"
              "<div class='serif' style='font-size:96px;line-height:1.05;margin:40px 0;font-style:italic'>Tu tiempo es valioso.<br>Tu belleza también.</div>"
              "<div class='script' style='font-size:64px;color:var(--blush)'>Six Women. One Beauty.</div>", None),
    "kiss": ("blush", "<div class='caps' style='font-size:22px;color:var(--dusty)'>Nuevos tonos</div>"
             "<div class='script' style='font-size:150px;line-height:1.25;color:var(--dusty)'>Kiss</div>"
             "<div class='caps' style='font-size:18px;color:var(--ink);margin-top:12px'>Color intenso · Hidratante</div>", "p-kiss.jpg"),
    "sculpt": ("nude", "<div class='caps' style='font-size:22px;color:var(--gold)'>Define · Realza · Alisa</div>"
               "<div class='script' style='font-size:150px;line-height:1.25;color:var(--dusty)'>Sculpt</div>"
               "<div class='caps' style='font-size:18px;color:var(--ink);margin-top:12px'>Contorno en dúo</div>", "p-sculpt.jpg"),
    "tip": ("ivory", "<div class='caps' style='font-size:22px;color:var(--gold)'>Tip LAMCED</div>"
            "<div class='serif' style='font-size:74px;line-height:1.08;color:var(--dusty);margin:34px 0'>Riza en la base, a mitad<br>y en las puntas.</div>"
            "<div class='script' style='font-size:72px;color:var(--gold)'>Lift</div>", None),
}


def social_html(tone: str, inner: str, image: str | None) -> str:
    bg, fg, accent = TONES[tone]
    s = S
    iw, ih = Image.open(IMG / image).size if image else (0, 0)
    if image and iw > ih:  # wide product: image on top, copy below
        w, h = fit(image, 760, 470, 2.4)
        body = (f"<img src='{img_url(image)}' style='position:absolute;left:{(s-w)//2}px;top:110px;width:{w}px;height:{h}px;"
                f"object-fit:cover;border-radius:24px;box-shadow:0 30px 60px -28px rgba(60,30,28,.5)'>"
                f"<div style='position:absolute;left:80px;right:80px;top:{130+h}px;bottom:60px;display:flex;flex-direction:column;"
                f"justify-content:center;align-items:center;text-align:center;color:{fg}'>{inner}</div>")
    elif image:  # tall product on the left, copy on the right
        w, h = fit(image, 430, 860, 2.7)
        body = (f"<img src='{img_url(image)}' style='position:absolute;left:90px;top:{(s-h)//2}px;width:{w}px;height:{h}px;"
                f"object-fit:cover;border-radius:24px;box-shadow:0 30px 60px -28px rgba(60,30,28,.5)'>"
                f"<div style='position:absolute;left:{90+w+60}px;right:70px;top:0;bottom:0;display:flex;flex-direction:column;"
                f"justify-content:center;color:{fg}'>{inner}</div>")
    else:
        body = (f"<div style='position:absolute;inset:70px;border:2px solid {accent};border-radius:540px 540px 24px 24px'></div>"
                f"<div style='position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;"
                f"align-items:center;text-align:center;padding:0 130px;color:{fg}'>{inner}</div>")
    return doc(f"<div style='position:absolute;inset:0;background:{bg}'></div>{body}", s, s)


# ---------------------------------------------------------------- builders
def save_jpg(png: Path, out: Path, size: tuple[int, int]) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    Image.open(png).convert("RGB").resize(size, Image.LANCZOS).save(out, quality=86, optimize=True)


def build_social() -> None:
    def one(item):
        name, (tone, inner, image) = item
        png = render(social_html(tone, inner, image), BUILD / "social" / f"{name}.png", 1080, 1080)
        save_jpg(png, IMG / "social" / f"{name}.jpg", (800, 800))
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(one, SOCIAL.items()))
    print(f"social cards: {len(SOCIAL)}")


def main() -> None:
    if not Path(CHROME).exists():
        sys.exit(f"Chrome not found at {CHROME}")
    build_social()


if __name__ == "__main__":
    main()
