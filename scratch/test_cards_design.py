import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_horizontal_card(label, width=128, height=72):
    """Creates a horizontal scheme card matching media_1794850536031_faea4688.jpg."""
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    # Soft realistic paper drop shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(14, 23, 60, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    # White card surface with crisp border
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(210, 218, 235, 255), width=3)
    
    # Small dot / circle emblem at top-left
    navy = (14, 23, 60, 255)
    c_draw.ellipse([pad + 12, pad + 12, pad + 26, pad + 26], fill=navy)
    
    try:
        font_main = ImageFont.truetype('arialbd.ttf', 38)
    except:
        font_main = ImageFont.load_default()
        
    bbox = c_draw.textbbox((0, 0), label, font=font_main)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    c_draw.text(((w2 - tw) // 2 + 4, (h2 - th) // 2), label, fill=navy, font=font_main)
    
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def create_vertical_card(doc_type='avatar', width=74, height=114):
    """Creates a vertical document card matching media_1794850536031_faea4688.jpg."""
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    # Soft drop shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(14, 23, 60, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    # White card surface
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(210, 218, 235, 255), width=3)
    
    navy = (14, 23, 60, 255)
    
    if doc_type == 'avatar':
        # Dark circle with white avatar
        cx, cy, r = w2 // 2, pad + 38, 26
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        c_draw.ellipse([cx - 10, cy - 14, cx + 10, cy + 6], fill=(255, 255, 255, 255))
        c_draw.chord([cx - 18, cy - 2, cx + 18, cy + 24], start=0, end=180, fill=(255, 255, 255, 255))
        
        # 3 horizontal lines beneath avatar
        for ly in [pad + 82, pad + 104, pad + 126]:
            c_draw.rounded_rectangle([pad + 18, ly, w2 - pad - 18, ly + 8], radius=4, fill=navy)
            
    elif doc_type == 'star':
        # Star badge in circle
        cx, cy, r = w2 // 2, pad + 38, 26
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        # Draw 5-pointed star inside
        c_draw.text((cx - 10, cy - 16), "★", fill=(255, 255, 255, 255), font=ImageFont.truetype('arialbd.ttf', 24) if os.path.exists('C:/Windows/Fonts/arialbd.ttf') else None)
        
        for ly in [pad + 82, pad + 104, pad + 126]:
            c_draw.rounded_rectangle([pad + 18, ly, w2 - pad - 18, ly + 8], radius=4, fill=navy)
            
    elif doc_type == 'barcode':
        # Document with top circle and vertical barcode stripes at bottom
        cx, cy, r = w2 // 2, pad + 34, 20
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        
        # 2 lines
        for ly in [pad + 72, pad + 90]:
            c_draw.rounded_rectangle([pad + 18, ly, w2 - pad - 18, ly + 7], radius=3, fill=navy)
            
        # Vertical barcode lines at bottom
        bar_y1 = pad + 116
        bar_y2 = h2 - pad - 18
        bx = pad + 18
        while bx < w2 - pad - 18:
            bw = 4 if (bx % 3 == 0) else 6
            c_draw.rectangle([bx, bar_y1, bx + bw, bar_y2], fill=navy)
            bx += bw + 5
            
    elif doc_type == 'chart':
        # Analytics bar chart
        bar_w = 9
        spacing = 15
        start_x = (w2 - (4 * spacing)) // 2
        heights = [22, 42, 32, 54]
        for i, bh in enumerate(heights):
            bx = start_x + i * spacing
            by = pad + 78 - bh
            c_draw.rounded_rectangle([bx, by, bx + bar_w, pad + 78], radius=3, fill=navy)
            
        for ly in [pad + 96, pad + 116]:
            c_draw.rounded_rectangle([pad + 18, ly, w2 - pad - 18, ly + 7], radius=3, fill=navy)
            
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def create_pill_card(label, width=68, height=26):
    """Creates a miniature pill badge matching media_1794850536031_faea4688.jpg."""
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 4
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = h2 // 2 - pad
    
    # Shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+1, pad+4, w2-pad+1, h2-pad+4], radius=radius, fill=(14, 23, 60, 80))
    shadow = shadow.filter(ImageFilter.GaussianBlur(3))
    img.paste(shadow, (0, 0), shadow)
    
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(14, 23, 60, 255), width=3)
    
    # Left dot
    c_draw.ellipse([pad + 8, (h2 - 12) // 2, pad + 20, (h2 + 12) // 2], fill=(14, 23, 60, 255))
    
    try:
        font_sm = ImageFont.truetype('arialbd.ttf', 18)
    except:
        font_sm = ImageFont.load_default()
        
    bbox = c_draw.textbbox((0, 0), label, font=font_sm)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    c_draw.text((pad + 26, (h2 - th) // 2 - 2), label, fill=(14, 23, 60, 255), font=font_sm)
    
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

import os
# Test save all cards to scratch/
h_card = create_horizontal_card("SISFS")
h_card.save("scratch/test_card_h.png")
v_card = create_vertical_card("avatar")
v_card.save("scratch/test_card_v.png")
p_card = create_pill_card("PMEGP")
p_card.save("scratch/test_card_p.png")
print("Card designs generated successfully!")
