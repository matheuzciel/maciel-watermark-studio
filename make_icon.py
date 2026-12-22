#!/usr/bin/env python3
# Copyright (C) 2026 Maciel — software livre sob a GNU GPL v3 ou posterior.
# Veja o arquivo LICENSE na raiz do projeto.
"""Ícone do Maciel Watermark Studio: fundo grafite neutro arredondado,
letra M em destaque e mini bandeira do Brasil integrada no canto."""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = os.path.dirname(os.path.abspath(__file__))
S = 1024  # canvas mestre
SS = 2    # supersampling
W = S * SS

img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# Fundo grafite com gradiente vertical sutil, cantos arredondados
top, bottom = (52, 58, 66), (26, 29, 34)
grad = Image.new("RGBA", (W, W))
gd = ImageDraw.Draw(grad)
for y in range(W):
    t = y / W
    gd.line([(0, y), (W, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,))
mask = Image.new("L", (W, W), 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle([0, 0, W - 1, W - 1], radius=int(W * 0.20), fill=255)
img.paste(grad, (0, 0), mask)
d = ImageDraw.Draw(img)
# Borda interna discreta
d.rounded_rectangle([int(W*0.012)]*2 + [W - int(W*0.012)]*2,
                    radius=int(W * 0.19), outline=(255, 255, 255, 46), width=int(W * 0.008))

# Letra M grande, branca, levemente deslocada para cima/esquerda
font_path = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
font = ImageFont.truetype(font_path, int(W * 0.66))
bbox = d.textbbox((0, 0), "M", font=font)
tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
x = (W - tw) / 2 - bbox[0] - W * 0.035
y = (W - th) / 2 - bbox[1] - W * 0.055
d.text((x + W*0.006, y + W*0.010), "M", font=font, fill=(0, 0, 0, 110))
d.text((x, y), "M", font=font, fill=(245, 246, 248, 255))

# Mini bandeira do Brasil em selo circular no canto inferior direito
cx, cy, r = int(W * 0.735), int(W * 0.735), int(W * 0.205)
# anel branco/grafite do selo
d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(245, 246, 248, 255))
ri = int(r * 0.90)
flag = Image.new("RGBA", (ri * 2, ri * 2), (0, 150, 57, 255))  # verde
fd = ImageDraw.Draw(flag)
fw = ri * 2
fd.polygon([(fw*0.50, fw*0.10), (fw*0.92, fw*0.50), (fw*0.50, fw*0.90), (fw*0.08, fw*0.50)],
           fill=(255, 223, 0, 255))  # losango amarelo
cr = fw * 0.205
fd.ellipse([fw/2 - cr, fw/2 - cr, fw/2 + cr, fw/2 + cr], fill=(1, 33, 105, 255))  # círculo azul
# faixa branca diagonal
fd.line([(fw*0.33, fw*0.60), (fw*0.67, fw*0.42)], fill=(255, 255, 255, 255), width=max(2, int(fw*0.055)))
# estrelinhas simplificadas
for sx, sy in [(0.44, 0.56), (0.52, 0.62), (0.58, 0.54), (0.50, 0.50)]:
    sr = max(2, int(fw * 0.016))
    fd.ellipse([fw*sx - sr, fw*sy - sr, fw*sx + sr, fw*sy + sr], fill=(255, 255, 255, 255))
cmask = Image.new("L", (ri * 2, ri * 2), 0)
ImageDraw.Draw(cmask).ellipse([0, 0, ri * 2 - 1, ri * 2 - 1], fill=255)
img.paste(flag, (cx - ri, cy - ri), cmask)

img = img.resize((S, S), Image.LANCZOS)
img.save(os.path.join(OUT, "icon.png"))
sizes = [(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]
img.save(os.path.join(OUT, "icon.ico"), format="ICO", sizes=sizes)
print("icon.png + icon.ico gerados")
