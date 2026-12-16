"""Build 1200x630 social preview images for /toolkit and /tools.

Run from the repo root: python3 scripts/toolkit/build_social_images.py
Uses the existing sheet previews in public/toolkit. The calculator image is an
illustration with fictional values, labelled as such.
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
NAVY, INK, MUTED, LINE, BG = (22, 36, 64), (22, 36, 64), (88, 99, 120), (210, 216, 227), (248, 249, 252)
FD = "/usr/share/fonts/opentype/inter/"


def font(name, size):
    return ImageFont.truetype(FD + name, size)


def frame(title, subtitle, footer):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 10], fill=NAVY)
    d.text((60, 52), "LORVEXAI", font=font("Inter-Bold.otf", 22), fill=MUTED)
    d.text((60, 92), title, font=font("Inter-Bold.otf", 52), fill=INK)
    d.text((60, 160), subtitle, font=font("Inter-Regular.otf", 28), fill=MUTED)
    d.text((60, H - 56), footer, font=font("Inter-Regular.otf", 22), fill=MUTED)
    return im, d


def toolkit():
    im, d = frame(
        "AI governance toolkit",
        "Three free Excel templates with sample rows for a fictional bank",
        "lorvexai.com/toolkit  |  Fictional data. Not professional advice.",
    )
    sheet = Image.open("public/toolkit/awb-ai-model-inventory.png").convert("RGB")
    crop = sheet.crop((0, 0, 824, sheet.height))
    scale = 1080 / crop.width
    crop = crop.resize((1080, round(crop.height * scale)), Image.LANCZOS)
    x, y = 60, 212
    d.rectangle([x - 2, y - 2, x + crop.width + 1, y + crop.height + 1], outline=LINE, width=2)
    im.paste(crop, (x, y))
    im.save("public/toolkit/og-toolkit.png", optimize=True)


def tools():
    im, d = frame(
        "Risk tiering calculator",
        "Score nine factors and see a suggested tier. Runs in your browser.",
        "lorvexai.com/tools  |  Illustrative values. Not professional advice.",
    )
    x, y, w, h = 60, 250, 1080, 270
    d.rounded_rectangle([x, y, x + w, y + h], radius=16, fill=(255, 255, 255), outline=LINE, width=2)
    d.text((x + 36, y + 30), "ILLUSTRATIVE RESULT", font=font("Inter-Bold.otf", 18), fill=MUTED)
    d.text((x + 36, y + 66), "Suggested tier: Tier 2", font=font("Inter-Bold.otf", 46), fill=INK)
    d.text((x + 36, y + 136), "Impact score 2    Complexity score 2", font=font("Inter-Regular.otf", 26), fill=MUTED)
    d.text((x + 36, y + 190), "Impact is the highest of four scores. Complexity is the rounded average of five.", font=font("Inter-Regular.otf", 20), fill=MUTED)
    # matrix
    mx, my, cs = x + w - 36 - 3 * 64, y + 40, 64
    tiers = [["1", "1", "2"], ["2", "2", "3"], ["3", "3", "3"]]
    for r in range(3):
        for c in range(3):
            hit = r == 1 and c == 1
            x0, y0 = mx + c * cs, my + r * cs
            d.rectangle([x0, y0, x0 + cs - 4, y0 + cs - 4], fill=NAVY if hit else (236, 239, 245))
            d.text((x0 + cs // 2 - 2, y0 + cs // 2 - 2), "T" + tiers[r][c], font=font("Inter-Bold.otf", 22),
                   fill=(255, 255, 255) if hit else INK, anchor="mm")
    im.save("public/toolkit/og-tools.png", optimize=True)


toolkit()
tools()
