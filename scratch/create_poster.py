import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def make_poster():
    # Load pristine cleaned card
    base_bgr = cv2.imread('scratch/card_pristine_cleaned.png')
    # Scale to 640x640 for high crispness
    base_bgr = cv2.resize(base_bgr, (640, 640), interpolation=cv2.INTER_LANCZOS4)
    base = Image.fromarray(cv2.cvtColor(base_bgr, cv2.COLOR_BGR2RGB)).convert('RGBA')
    W, H = base.size

    # 1. Add VenturesNodes Logo & Brand Text at Top Right
    logo = Image.open('public/logo.png').convert('RGBA')
    logo = logo.resize((60, 63), Image.Resampling.LANCZOS)

    # Create brand badge
    badge = Image.new('RGBA', (190, 70), (0, 0, 0, 0))
    badge.paste(logo, (0, 3), logo)

    b_draw = ImageDraw.Draw(badge)
    font_logo = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 16)
    font_sub = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 10)

    b_draw.text((68, 14), 'Ventures', fill=(14, 23, 60, 255), font=font_logo)
    b_draw.text((135, 14), 'Nodes', fill=(4, 147, 177, 255), font=font_logo)
    b_draw.text((68, 34), 'Advisory & DPR', fill=(71, 85, 105, 230), font=font_sub)

    base.paste(badge, (435, 35), badge)

    # 2. Typography inside question mark cutout
    draw = ImageDraw.Draw(base)

    font_sm = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 15)
    font_med = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 18)
    font_lg = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 22)
    font_script = ImageFont.truetype('C:/Windows/Fonts/segoeuii.ttf', 13)
    font_footer = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 11)

    dark_emerald = (8, 53, 48, 255)
    sub_green = (50, 80, 75, 240)

    lines = [
        ('WORRIED', font_sm, 340, dark_emerald),
        ('WHERE TO GET', font_sm, 362, dark_emerald),
        ('GOVERNMENT', font_med, 385, dark_emerald),
        ('GRANTS?', font_lg, 410, dark_emerald),
        ("Well, we've got you covered...", font_script, 440, sub_green)
    ]

    right_x = 282
    for text, font, y_pos, color in lines:
        bbox = draw.textbbox((0, 0), text, font=font)
        text_w = bbox[2] - bbox[0]
        draw.text((right_x - text_w, y_pos), text, fill=color, font=font)

    # 3. Bottom Footer Strip
    footer_text = '📍 312, Mansarovar Plaza, Jaipur   •   📞 +91 70231 49122   •   100% Non-Dilutive'
    bbox_f = draw.textbbox((0, 0), footer_text, font=font_footer)
    f_w = bbox_f[2] - bbox_f[0]
    f_x = (W - f_w) // 2
    draw.text((f_x, 595), footer_text, fill=(45, 65, 60, 230), font=font_footer)

    base_rgb = base.convert('RGB')
    base_rgb.save('scratch/test_poster_640.png')
    print('Successfully generated scratch/test_poster_640.png!')

if __name__ == '__main__':
    make_poster()
