#!/usr/bin/env python3
import os
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ASSETS = os.path.join(ROOT, "app", "src", "main", "assets")
RES = os.path.join(ROOT, "app", "src", "main", "res", "mipmap-xxxhdpi")
SRC = os.path.join(HERE, "icon-source.jpg")


def rounded_icon(size):
    im = Image.open(SRC).convert("RGB")
    w, h = im.size
    side = min(w, h)
    im = im.crop(((w - side) // 2, (h - side) // 2, (w + side) // 2, (h + side) // 2))
    im = im.resize((size, size), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=int(size * 0.88), fill=255)
    mask = mask.resize((size, size), Image.LANCZOS)
    im.putalpha(mask)
    return im


def make_banner():
    w, h = 320, 180
    canvas = Image.new("RGB", (w, h), (4, 4, 4))
    px = canvas.load()
    for y in range(h):
        for x in range(w):
            dx = (x - w * 0.5) / (w * 0.62)
            dy = (y - h * 0.5) / (h * 0.72)
            d = max(0.0, 1.0 - (dx * dx + dy * dy))
            glow = d * d
            base = 4 + int(10 * (y / h))
            px[x, y] = (base + int(66 * glow), base + int(48 * glow), base + int(14 * glow))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle([0, 0, w - 1, 1], fill=(242, 193, 78))
    draw.rectangle([0, h - 2, w - 1, h - 1], fill=(122, 88, 20))
    draw.line([(0, 6), (w, 6)], fill=(66, 48, 16), width=1)
    draw.line([(0, h - 7), (w, h - 7)], fill=(42, 31, 11), width=1)
    icon = rounded_icon(144)
    pos = ((w - 144) // 2, (h - 144) // 2 - 4)
    a = icon.split()[3].filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * 0.6))
    shadow = Image.new("RGBA", icon.size, (0, 0, 0, 0))
    shadow.putalpha(a)
    canvas.paste(shadow, (pos[0], pos[1] + 8), a)
    canvas.paste(icon, pos, icon)
    return canvas


def main():
    os.makedirs(ASSETS, exist_ok=True)
    os.makedirs(RES, exist_ok=True)
    rgb = Image.open(SRC).convert("RGB")
    w, h = rgb.size
    side = min(w, h)
    rgb = rgb.crop(((w - side) // 2, (h - side) // 2, (w + side) // 2, (h + side) // 2))
    rgb.resize((512, 512), Image.LANCZOS).save(os.path.join(ASSETS, "icon-512.png"), optimize=True)
    rgb.resize((192, 192), Image.LANCZOS).save(os.path.join(ASSETS, "icon-192.png"), optimize=True)
    rounded_icon(192).save(os.path.join(RES, "ic_launcher.png"), optimize=True)
    make_banner().save(os.path.join(ASSETS, "banner.png"), optimize=True)
    rounded_icon(192).save(os.path.join(ROOT, "icon.png"), optimize=True)
    print("icons written")


if __name__ == "__main__":
    main()
