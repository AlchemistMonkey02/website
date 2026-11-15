import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def make_theme_poster():
    base_bgr = cv2.imread('scratch/test_rich_navy_card.png')
    base_bgr = cv2.resize(base_bgr, (640, 640), interpolation=cv2.INTER_LANCZOS4)
    base = Image.fromarray(cv2.cvtColor(base_bgr, cv2.COLOR_BGR2RGB)).convert('RGBA')
    W, H = base.size

    draw = ImageDraw.Draw(base)

    try:
        font_sm = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 15)
        font_med = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 18)
        font_lg = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 22)
        font_script = ImageFont.truetype('C:/Windows/Fonts/segoeuii.ttf', 13)
        font_footer = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 11)
    except:
        font_sm = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 15)
        font_med = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 18)
        font_lg = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 22)
        font_script = ImageFont.truetype('C:/Windows/Fonts/ariali.ttf', 13)
        font_footer = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 11)

    theme_navy = (14, 23, 60, 255) # Deep Navy #0E173C
    theme_cyan = (4, 147, 177, 255) # Brand Cyan #0493B1

    lines = [
        ('WORRIED', font_sm, 340, theme_navy),
        ('WHERE TO GET', font_sm, 362, theme_navy),
        ('GOVERNMENT', font_med, 385, theme_navy),
        ('GRANTS?', font_lg, 410, theme_navy),
        ("Well, we've got you covered...", font_script, 440, theme_cyan)
    ]

    right_x = 282
    for text, font, y_pos, color in lines:
        bbox = draw.textbbox((0, 0), text, font=font)
        text_w = bbox[2] - bbox[0]
        draw.text((right_x - text_w, y_pos), text, fill=color, font=font)

    footer_text = '📍 312, Mansarovar Plaza, Jaipur   •   📞 +91 70231 49122   •   100% Non-Dilutive'
    bbox_f = draw.textbbox((0, 0), footer_text, font=font_footer)
    f_w = bbox_f[2] - bbox_f[0]
    f_x = (W - f_w) // 2
    draw.text((f_x, 595), footer_text, fill=(20, 35, 75, 230), font=font_footer)

    base_rgb = base.convert('RGB')
    base_rgb.save('scratch/test_theme_poster_640.png')
    print('Successfully saved scratch/test_theme_poster_640.png!')

if __name__ == '__main__':
    make_theme_poster()
