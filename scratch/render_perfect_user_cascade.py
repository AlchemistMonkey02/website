import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

def make_clean_scene():
    """Prepares the clean base scene and foreground tub layer at native 896x1200."""
    orig = Image.open('public/schemes-cascade-3d.png').convert('RGBA')
    arr = np.array(orig)
    
    # 1. Base clean scene with smooth white conveyor ribbon
    mask = np.zeros(arr.shape[:2], dtype=np.uint8)
    roi_y1, roi_y2 = 240, 780
    roi_x1, roi_x2 = 420, 700
    
    roi = arr[roi_y1:roi_y2, roi_x1:roi_x2]
    is_feature = (roi[:, :, 0] < 205) | (roi[:, :, 1] < 205) | (roi[:, :, 2] < 205)
    is_basket = (roi[:, :, 0] < 50) & (roi[:, :, 2] > 70)
    mask_roi = is_feature & (~is_basket)
    mask[roi_y1:roi_y2, roi_x1:roi_x2] = mask_roi.astype(np.uint8) * 255
    
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))
    mask_dilated = cv2.dilate(mask, kernel)
    
    inpainted_rgb = cv2.inpaint(arr[:, :, :3], mask_dilated, 15, cv2.INPAINT_NS)
    base_clean = np.dstack([inpainted_rgb, arr[:, :, 3]])
    
    # 2. Foreground Tub & Hands Layer (Y >= 772, X: 520 to 765)
    fg_tub = np.zeros_like(arr)
    fg_tub[772:1020, 520:765] = arr[772:1020, 520:765]
    
    return Image.fromarray(base_clean), Image.fromarray(fg_tub)

def create_horizontal_card(label, width=126, height=70):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    # Paper Drop Shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(14, 23, 60, 95))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    # White Surface
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(210, 218, 235, 255), width=3)
    
    navy = (14, 23, 60, 255)
    c_draw.ellipse([pad + 12, pad + 12, pad + 26, pad + 26], fill=navy)
    
    try:
        font_main = ImageFont.truetype('arialbd.ttf', 38)
    except:
        font_main = ImageFont.load_default()
        
    bbox = c_draw.textbbox((0, 0), label, font=font_main)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    c_draw.text(((w2 - tw) // 2 + 4, (h2 - th) // 2 - 2), label, fill=navy, font=font_main)
    
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def create_vertical_card(doc_type='avatar', width=72, height=110):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(14, 23, 60, 95))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(210, 218, 235, 255), width=3)
    
    navy = (14, 23, 60, 255)
    
    if doc_type == 'avatar':
        cx, cy, r = w2 // 2, pad + 38, 24
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        c_draw.ellipse([cx - 9, cy - 13, cx + 9, cy + 5], fill=(255, 255, 255, 255))
        c_draw.chord([cx - 16, cy - 1, cx + 16, cy + 22], start=0, end=180, fill=(255, 255, 255, 255))
        for ly in [pad + 78, pad + 98, pad + 118]:
            c_draw.rounded_rectangle([pad + 16, ly, w2 - pad - 16, ly + 8], radius=4, fill=navy)
            
    elif doc_type == 'star':
        cx, cy, r = w2 // 2, pad + 38, 24
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        # Star representation
        c_draw.polygon([
            (cx, cy - 12), (cx + 3, cy - 4), (cx + 12, cy - 4),
            (cx + 5, cy + 2), (cx + 8, cy + 10), (cx, cy + 5),
            (cx - 8, cy + 10), (cx - 5, cy + 2), (cx - 12, cy - 4),
            (cx - 3, cy - 4)
        ], fill=(255, 255, 255, 255))
        for ly in [pad + 78, pad + 98, pad + 118]:
            c_draw.rounded_rectangle([pad + 16, ly, w2 - pad - 16, ly + 8], radius=4, fill=navy)
            
    elif doc_type == 'barcode':
        cx, cy, r = w2 // 2, pad + 34, 18
        c_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=navy)
        for ly in [pad + 68, pad + 86]:
            c_draw.rounded_rectangle([pad + 16, ly, w2 - pad - 16, ly + 7], radius=3, fill=navy)
        bar_y1 = pad + 110
        bar_y2 = h2 - pad - 16
        bx = pad + 16
        while bx < w2 - pad - 16:
            bw = 4 if (bx % 3 == 0) else 6
            c_draw.rectangle([bx, bar_y1, bx + bw, bar_y2], fill=navy)
            bx += bw + 5
            
    elif doc_type == 'chart':
        bar_w = 9
        spacing = 14
        start_x = (w2 - (4 * spacing)) // 2
        heights = [20, 38, 28, 50]
        for i, bh in enumerate(heights):
            bx = start_x + i * spacing
            by = pad + 76 - bh
            c_draw.rounded_rectangle([bx, by, bx + bar_w, pad + 76], radius=3, fill=navy)
        for ly in [pad + 92, pad + 112]:
            c_draw.rounded_rectangle([pad + 16, ly, w2 - pad - 16, ly + 7], radius=3, fill=navy)
            
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def create_pill_card(label, width=66, height=25):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 4
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = h2 // 2 - pad
    
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+1, pad+4, w2-pad+1, h2-pad+4], radius=radius, fill=(14, 23, 60, 80))
    shadow = shadow.filter(ImageFilter.GaussianBlur(3))
    img.paste(shadow, (0, 0), shadow)
    
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(14, 23, 60, 255), width=3)
    c_draw.ellipse([pad + 8, (h2 - 12) // 2, pad + 20, (h2 + 12) // 2], fill=(14, 23, 60, 255))
    
    try:
        font_sm = ImageFont.truetype('arialbd.ttf', 17)
    except:
        font_sm = ImageFont.load_default()
        
    bbox = c_draw.textbbox((0, 0), label, font=font_sm)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    c_draw.text((pad + 25, (h2 - th) // 2 - 2), label, fill=(14, 23, 60, 255), font=font_sm)
    
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def main():
    print("Initializing Perfect Staggered Cascade Video Pipeline matching reference...")
    
    fps = 30
    total_frames = 360      # 12.0s seamless loop
    travel_frames = 210     # 7.00s slow, graceful descent per card
    
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size  # Exactly 896 x 1200
    
    # 20 distinct cards arranged in the exact staggered alternating pattern of media_1794850536031_faea4688.jpg:
    # (card_image, base_lateral_offset, base_tilt_degrees, scale_jitter)
    cards_pool = [
        # 1. SISFS horizontal card (left/center)
        (create_horizontal_card('SISFS'), -13, -4, 1.02),
        # 2. Mini pill floating on right
        (create_pill_card('PMEGP'), 16, 12, 0.98),
        # 3. Vertical avatar document (right)
        (create_vertical_card('avatar'), 20, 6, 1.0),
        # 4. PMEGP horizontal card (left)
        (create_horizontal_card('PMEGP'), -15, -2, 1.03),
        # 5. Mini pill floating near center
        (create_pill_card('SISFS'), -2, -8, 0.96),
        # 6. Vertical barcode document (right)
        (create_vertical_card('barcode'), 22, 5, 1.0),
        # 7. RKVY horizontal card (left)
        (create_horizontal_card('RKVY'), -16, -6, 1.02),
        # 8. Mini pill floating near RKVY
        (create_pill_card('RKVY'), -6, 9, 0.95),
        # 9. Vertical avatar document (right)
        (create_vertical_card('avatar'), 19, 6, 0.99),
        # 10. 80-IAC horizontal card (left)
        (create_horizontal_card('80-IAC'), -14, -3, 1.01),
        # 11. Vertical chart document (right)
        (create_vertical_card('chart'), 21, 4, 1.0),
        # 12. Vertical star document entering tub on left
        (create_vertical_card('star'), -16, -10, 1.0),
        # 13. SEED FUND horizontal card angled into basket
        (create_horizontal_card('SEED FUND'), 12, 9, 1.04),
        # 14. Mini pill floating at tub opening
        (create_pill_card('80-IAC'), 0, -5, 0.95),
        # 15. BIRAC BIG horizontal card (left)
        (create_horizontal_card('BIRAC BIG'), -13, -5, 1.02),
        # 16. Vertical avatar document (right)
        (create_vertical_card('avatar'), 18, 5, 0.99),
        # 17. Mini pill floating
        (create_pill_card('CGTMSE'), -8, 8, 0.96),
        # 18. CGTMSE horizontal card (left)
        (create_horizontal_card('CGTMSE'), -14, -3, 1.02),
        # 19. Vertical barcode document (right)
        (create_vertical_card('barcode'), 20, 6, 1.0),
        # 20. GRANT horizontal card (center)
        (create_horizontal_card('GRANT'), -8, 2, 1.0)
    ]
    
    N = len(cards_pool)
    # Staggered organic spawn timestamps across 360 frames
    spawn_times = np.linspace(0, total_frames, N, endpoint=False)
    
    # Ribbon guide spline
    path_pts = np.array([
        [375, 255],  # Inside bucket mouth
        [405, 260],  # Bucket lip
        [450, 280],  # Upper crest
        [500, 340],  # Upper slope
        [535, 437],  # PMEGP zone
        [530, 540],  # RKVY zone
        [565, 636],  # 80-IAC zone
        [605, 715],  # Entering tub opening
        [635, 770]   # Sinking into tub base
    ], dtype=float)
    
    t_samples = np.linspace(0, 1, 600)
    dists = np.sqrt(np.sum(np.diff(path_pts, axis=0)**2, axis=1))
    cum_dist = np.insert(np.cumsum(dists), 0, 0)
    cum_dist /= cum_dist[-1]
    
    from scipy.interpolate import interp1d
    fx = interp1d(cum_dist, path_pts[:, 0], kind='cubic')
    fy = interp1d(cum_dist, path_pts[:, 1], kind='cubic')
    
    spline_x = fx(t_samples)
    spline_y = fy(t_samples)
    
    tangents_x = np.gradient(spline_x)
    tangents_y = np.gradient(spline_y)
    angles_deg = np.degrees(np.arctan2(tangents_y, tangents_x))
    
    temp_avi = "public/temp_perfect_cascade.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 360 frames (Slow & Staggered, 30 FPS, {width}x{height}, 12-14 simultaneous cards)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active = []
        for i in range(N):
            card_img, base_track, tilt_offset, scale_mult = cards_pool[i]
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + spawn_times[i]
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    active.append((i, card_img, base_track, tilt_offset, scale_mult, elapsed, raw_p))
                    
        # Sort so lower cards (higher progress) render first, upper cards overlap from behind
        active.sort(key=lambda x: x[6], reverse=True)
        
        for i, card_img, base_track, tilt_offset, scale_mult, elapsed, raw_p in active:
            # Slow, graceful ease-in-out progress along spline
            progress = raw_p * raw_p * (3 - 2 * raw_p)
            s_idx = int(progress * (len(t_samples) - 1))
            
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            tan_x = tangents_x[s_idx]
            tan_y = tangents_y[s_idx]
            tan_len = math.hypot(tan_x, tan_y) + 1e-6
            norm_x = -tan_y / tan_len
            norm_y = tan_x / tan_len
            
            # Envelope to taper cards inside bucket mouth and basket opening
            envelope = math.sin(math.pi * progress) ** 0.55
            # Natural harmonic sway
            sway = base_track + 4.5 * math.sin(2.0 * math.pi * progress + i * 0.7)
            drift = sway * envelope
            
            pos_x += norm_x * drift
            pos_y += norm_y * drift
            
            base_angle = angles_deg[s_idx] - 25.0
            base_angle = np.clip(base_angle, -20.0, 24.0)
            final_angle = base_angle + tilt_offset + 3.0 * math.sin(2.5 * math.pi * progress + i)
            
            # Smooth emergence from bucket and immersion into tub
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif elapsed > travel_frames - 14:
                alpha_mult = (travel_frames - elapsed) / 14.0
                
            emerge_scale = min(1.0, 0.74 + 0.26 * min(1.0, elapsed / 22.0)) * scale_mult
            cw = max(8, int(card_img.width * emerge_scale))
            ch = max(8, int(card_img.height * emerge_scale))
            scaled = card_img.resize((cw, ch), Image.Resampling.LANCZOS)
            
            if alpha_mult < 0.98:
                r, g, b, a = scaled.split()
                a_arr = np.array(a, dtype=float) * alpha_mult
                scaled = Image.merge('RGBA', (r, g, b, Image.fromarray(a_arr.astype(np.uint8))))
                
            rotated = scaled.rotate(-final_angle, expand=True, resample=Image.Resampling.BICUBIC)
            px = int(pos_x - rotated.width // 2)
            py = int(pos_y - rotated.height // 2)
            canvas.paste(rotated, (px, py), rotated)
            
        # Composite foreground tub and hands
        canvas.paste(fg_tub, (0, 0), fg_tub)
        
        # Gentle sovereign radiance at tub
        pulse = 1.0 + 0.08 * math.sin(frame_idx * (2 * math.pi / 30))
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx = int(spline_x[-1]) - 5
        tub_cy = int(spline_y[-1]) + 15
        r_glow = int(120 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(14, 23, 60, 24))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(30))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 60 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames ({((frame_idx+1)/total_frames)*100:.0f}%)...")
            
    video_writer.release()
    print("Raw render complete! Encoding to high-quality MP4 via FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 19 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered perfect staggered cascade video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
