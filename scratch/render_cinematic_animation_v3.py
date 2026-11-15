import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def make_clean_scene():
    """Prepares the clean base scene and foreground tub layer."""
    orig = Image.open('public/schemes-cascade-3d.png').convert('RGBA')
    arr = np.array(orig)
    
    # 1. Base clean scene with smooth white conveyor ribbon
    mask = np.zeros(arr.shape[:2], dtype=np.uint8)
    roi_y1, roi_y2 = 240, 800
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
    
    return Image.fromarray(base_clean), Image.fromarray(fg_tub), orig

def create_3d_card(label, width=140, height=84):
    """Creates a high-definition 3D-styled white card with deep navy typography."""
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    
    pad = 12
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 20
    
    # 1. Soft Ambient Occlusion Shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(16, 29, 73, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(8))
    img.paste(shadow, (0, 0), shadow)
    
    # 2. Card Body: Pure White with beveled metallic border
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(220, 226, 240, 255), width=3)
    c_draw.rounded_rectangle([pad+4, pad+4, w2-pad-4, h2-pad-4], radius=radius-4, fill=None, outline=(245, 248, 255, 255), width=2)
    c_draw.ellipse([pad + 14, pad + 14, pad + 32, pad + 32], fill=(16, 29, 73, 220))
    
    # 3. Typography
    try:
        font = ImageFont.truetype('arialbd.ttf', 36)
        sub_font = ImageFont.truetype('arialbd.ttf', 13)
    except:
        font = ImageFont.load_default()
        sub_font = font
        
    bbox = c_draw.textbbox((0, 0), label, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    
    c_draw.text(((w2 - tw) // 2 + 1, (h2 - th) // 2 - 3), label, fill=(120, 135, 170, 140), font=font)
    c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 4), label, fill=(16, 29, 73, 255), font=font)
    
    sub = 'FLAGSHIP CAPITAL' if label == 'SEED FUND' else 'SOVEREIGN GRANT'
    s_bbox = c_draw.textbbox((0, 0), sub, font=sub_font)
    sw = s_bbox[2] - s_bbox[0]
    c_draw.text(((w2 - sw) // 2, h2 - pad - 24), sub, fill=(125, 140, 170, 255), font=sub_font)
    
    img = Image.alpha_composite(img, card_surf)
    final = img.resize((width, height), Image.Resampling.LANCZOS)
    return final

def main():
    print("Starting Perfected Studio 3D Funding Journey Video Pipeline...")
    
    width, height = 1920, 1080
    fps = 30
    duration_sec = 12
    total_frames = fps * duration_sec  # 360 frames
    
    base_clean, fg_tub, orig_full = make_clean_scene()
    
    scale = 0.86
    base_w = int(base_clean.width * scale)
    base_h = int(base_clean.height * scale)
    
    base_resized = base_clean.resize((base_w, base_h), Image.Resampling.LANCZOS)
    fg_tub_resized = fg_tub.resize((base_w, base_h), Image.Resampling.LANCZOS)
    orig_resized = orig_full.resize((base_w, base_h), Image.Resampling.LANCZOS)
    
    offset_x = (width - base_w) // 2
    offset_y = (height - base_h) // 2
    
    card_labels = ["SISFS", "PMEGP", "RKVY", "80-IAC", "SEED FUND"]
    cards = {lbl: create_3d_card(lbl) for lbl in card_labels}
    
    pts_896 = np.array([
        [375, 255],  # Inside bucket
        [405, 260],  # Bucket mouth opening
        [450, 280],  # Crest of upper slide
        [500, 340],  # Upper curve
        [535, 437],  # PMEGP zone
        [530, 540],  # RKVY zone
        [565, 636],  # 80-IAC zone
        [605, 715],  # Entering tub mouth
        [635, 755]   # Settle inside tub
    ], dtype=float)
    
    path_pts = pts_896.copy()
    path_pts[:, 0] = path_pts[:, 0] * scale + offset_x
    path_pts[:, 1] = path_pts[:, 1] * scale + offset_y
    
    t_samples = np.linspace(0, 1, 400)
    dists = np.sqrt(np.sum(np.diff(path_pts, axis=0)**2, axis=1))
    cum_dist = np.insert(np.cumsum(dists), 0, 0)
    cum_dist /= cum_dist[-1]
    
    from scipy.interpolate import interp1d
    fx = interp1d(cum_dist, path_pts[:, 0], kind='cubic')
    fy = interp1d(cum_dist, path_pts[:, 1], kind='cubic')
    
    spline_x = fx(t_samples)
    spline_y = fy(t_samples)
    
    travel_frames = 110
    depart_delays = [55, 80, 105, 130, 155]
    
    settle_offsets = [
        (-18, 12, -8),   # SISFS in base of tub
        (16, 10, 10),    # PMEGP beside it
        (-8, 2, -4),     # RKVY stacked on top
        (10, 0, 5),      # 80-IAC stacked on top
        (0, -8, 0)       # SEED FUND resting prominently on top!
    ]
    
    temp_avi = "public/temp_render_v3.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} cinematic frames (30 FPS, {width}x{height}) on pure studio white...")
    
    for frame_idx in range(total_frames):
        # 1. Studio Canvas: Pure Crisp White #FFFFFF (no dark vignette)
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        
        # Soft reveal at start
        current_base = base_resized
        canvas.paste(current_base, (offset_x, offset_y), current_base)
        
        # 2. Render Cards Along Journey
        for c_idx, label in enumerate(card_labels):
            start_f = depart_delays[c_idx]
            if frame_idx < start_f:
                continue
                
            elapsed = frame_idx - start_f
            card_img = cards[label]
            
            if elapsed < travel_frames:
                raw_p = elapsed / float(travel_frames)
                progress = raw_p * raw_p * (3 - 2 * raw_p)
                
                s_idx = int(progress * (len(t_samples) - 1))
                pos_x = spline_x[s_idx]
                pos_y = spline_y[s_idx]
                
                if s_idx < len(t_samples) - 2:
                    dx = spline_x[s_idx + 2] - spline_x[s_idx]
                    dy = spline_y[s_idx + 2] - spline_y[s_idx]
                    angle = np.degrees(np.arctan2(dy, dx)) - 25.0
                    angle = np.clip(angle, -18, 22)
                else:
                    angle = 0
                    
                card_scale = min(1.0, 0.65 + 0.35 * min(1.0, elapsed / 25.0))
                cw = int(card_img.width * card_scale)
                ch = int(card_img.height * card_scale)
                scaled_card = card_img.resize((cw, ch), Image.Resampling.LANCZOS)
                
                rotated_card = scaled_card.rotate(-angle, expand=True, resample=Image.Resampling.BICUBIC)
                paste_x = int(pos_x - rotated_card.width // 2)
                paste_y = int(pos_y - rotated_card.height // 2)
                canvas.paste(rotated_card, (paste_x, paste_y), rotated_card)
                
            else:
                # Settle cleanly inside tub
                ox, oy, o_angle = settle_offsets[c_idx]
                pos_x = spline_x[-1] + ox
                pos_y = spline_y[-1] + oy
                
                rotated_card = card_img.rotate(-o_angle, expand=True, resample=Image.Resampling.BICUBIC)
                paste_x = int(pos_x - rotated_card.width // 2)
                paste_y = int(pos_y - rotated_card.height // 2)
                canvas.paste(rotated_card, (paste_x, paste_y), rotated_card)
        
        # 3. Composite Foreground Tub & Hands Layer
        # Keeps cards inside basket
        canvas.paste(fg_tub_resized, (offset_x, offset_y), fg_tub_resized)
            
        # 4. Scene 5: Subtle Radiant Success Aura around Tub (Frames 290 to 360)
        if frame_idx >= 290:
            glow_intensity = min(1.0, (frame_idx - 290) / 40.0)
            pulse = (1.0 + 0.12 * np.sin((frame_idx - 290) * 0.2)) * glow_intensity
            glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
            g_draw = ImageDraw.Draw(glow_surf)
            
            tub_cx = int(spline_x[-1])
            tub_cy = int(spline_y[-1]) + 20
            r_glow = int(130 * pulse)
            # Gentle soft royal blue aura (#101D49)
            g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(16, 29, 73, int(35 * glow_intensity)))
            glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(30))
            canvas.paste(glow_surf, (0, 0), glow_surf)
            
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
    video_writer.release()
    print("Raw render completed! Compressing with FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered pristine pure white 1080p video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()

