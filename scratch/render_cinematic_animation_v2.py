import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def make_clean_scene():
    """Prepares the clean base scene and foreground tub layer."""
    orig = Image.open('public/schemes-cascade-3d.png').convert('RGBA')
    arr = np.array(orig)
    
    # 1. Base clean scene with smooth white conveyor ribbon
    # Using Navier-Stokes inpaint to remove existing text and card edges on the ribbon
    mask = np.zeros(arr.shape[:2], dtype=np.uint8)
    roi_y1, roi_y2 = 240, 800
    roi_x1, roi_x2 = 420, 700
    
    roi = arr[roi_y1:roi_y2, roi_x1:roi_x2]
    # Identify non-white features (text, borders, icons)
    is_feature = (roi[:, :, 0] < 205) | (roi[:, :, 1] < 205) | (roi[:, :, 2] < 205)
    # Don't touch the blue tub body (Y > 770, blue pixels)
    is_basket = (roi[:, :, 0] < 50) & (roi[:, :, 2] > 70)
    mask_roi = is_feature & (~is_basket)
    mask[roi_y1:roi_y2, roi_x1:roi_x2] = mask_roi.astype(np.uint8) * 255
    
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))
    mask_dilated = cv2.dilate(mask, kernel)
    
    inpainted_rgb = cv2.inpaint(arr[:, :, :3], mask_dilated, 15, cv2.INPAINT_NS)
    base_clean = np.dstack([inpainted_rgb, arr[:, :, 3]])
    
    # 2. Foreground Tub & Hands Layer (Y >= 772, X: 520 to 765)
    fg_tub = np.zeros_like(arr)
    # Restore original pristine tub, Client Success label, and client's hands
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
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(16, 29, 73, 95))
    shadow = shadow.filter(ImageFilter.GaussianBlur(8))
    img.paste(shadow, (0, 0), shadow)
    
    # 2. Card Body: Pure White with beveled metallic border
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(220, 226, 240, 255), width=3)
    
    # Inner rim highlight
    c_draw.rounded_rectangle([pad+4, pad+4, w2-pad-4, h2-pad-4], radius=radius-4, fill=None, outline=(245, 248, 255, 255), width=2)
    
    # Official circular seal in top corner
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
    
    # Embossed text effect
    c_draw.text(((w2 - tw) // 2 + 1, (h2 - th) // 2 - 3), label, fill=(120, 135, 170, 140), font=font)
    c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 4), label, fill=(16, 29, 73, 255), font=font)
    
    # Subtitle
    sub = 'FLAGSHIP CAPITAL' if label == 'SEED FUND' else 'SOVEREIGN GRANT'
    s_bbox = c_draw.textbbox((0, 0), sub, font=sub_font)
    sw = s_bbox[2] - s_bbox[0]
    c_draw.text(((w2 - sw) // 2, h2 - pad - 24), sub, fill=(125, 140, 170, 255), font=sub_font)
    
    img = Image.alpha_composite(img, card_surf)
    final = img.resize((width, height), Image.Resampling.LANCZOS)
    return final

def main():
    print("Initializing Studio 3D Funding Journey Video Pipeline...")
    
    # Video Specifications
    width, height = 1920, 1080
    fps = 30
    duration_sec = 12
    total_frames = fps * duration_sec  # 360 frames
    
    base_clean, fg_tub, orig_full = make_clean_scene()
    
    # Scale base scene to fit comfortably inside 1920x1080
    scale = 0.86
    base_w = int(base_clean.width * scale)
    base_h = int(base_clean.height * scale)
    
    base_resized = base_clean.resize((base_w, base_h), Image.Resampling.LANCZOS)
    fg_tub_resized = fg_tub.resize((base_w, base_h), Image.Resampling.LANCZOS)
    orig_resized = orig_full.resize((base_w, base_h), Image.Resampling.LANCZOS)
    
    offset_x = (width - base_w) // 2
    offset_y = (height - base_h) // 2
    
    # 5 Funding Opportunity Cards in order
    card_labels = ["SISFS", "PMEGP", "RKVY", "80-IAC", "SEED FUND"]
    cards = {lbl: create_3d_card(lbl) for lbl in card_labels}
    
    # Continuous Curved Spline Path (from inside bucket mouth to tub interior)
    # Pixel coordinates on 896x1200:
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
    
    # Map to 1920x1080
    path_pts = pts_896.copy()
    path_pts[:, 0] = path_pts[:, 0] * scale + offset_x
    path_pts[:, 1] = path_pts[:, 1] * scale + offset_y
    
    # Spline interpolation
    t_samples = np.linspace(0, 1, 400)
    dists = np.sqrt(np.sum(np.diff(path_pts, axis=0)**2, axis=1))
    cum_dist = np.insert(np.cumsum(dists), 0, 0)
    cum_dist /= cum_dist[-1]
    
    from scipy.interpolate import interp1d
    fx = interp1d(cum_dist, path_pts[:, 0], kind='cubic')
    fy = interp1d(cum_dist, path_pts[:, 1], kind='cubic')
    
    spline_x = fx(t_samples)
    spline_y = fy(t_samples)
    
    # Journey Timing:
    # Frame 0 to 50: Scene reveal / pause
    # Frame 50 to 190: Sequential card departures
    # Cards take 120 frames (4.0s) each to travel from bucket mouth into tub
    travel_frames = 110
    depart_delays = [55, 80, 105, 130, 155]
    
    # Settled positions inside the tub (slight stacking offsets)
    settle_offsets = [
        (-18, 12, -8),   # SISFS in base of tub
        (16, 10, 10),    # PMEGP beside it
        (-8, 2, -4),     # RKVY stacked on top
        (10, 0, 5),      # 80-IAC stacked on top
        (0, -8, 0)       # SEED FUND resting prominently on top!
    ]
    
    temp_avi = "public/temp_render_v2.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} cinematic frames (30 FPS, {width}x{height})...")
    
    for frame_idx in range(total_frames):
        # 1. Studio Canvas: Pure White
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        
        # Subtle ambient radial floor glow
        floor_glow = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(floor_glow)
        cx, cy = width // 2 + 50, height // 2 + 100
        g_draw.ellipse([cx - 480, cy - 260, cx + 480, cy + 260], fill=(240, 244, 252, 160))
        floor_glow = floor_glow.filter(ImageFilter.GaussianBlur(80))
        canvas.paste(floor_glow, (0, 0), floor_glow)
        
        # Scene 1: Introduction fade-in (Frames 0 to 45)
        scene_alpha = min(255, int(frame_idx / 30.0 * 255)) if frame_idx < 30 else 255
        
        # In Scene 5 (Frames 310 to 360), smoothly cross-fade to the final masterpiece
        if frame_idx >= 310:
            fade_to_final = min(1.0, (frame_idx - 310) / 35.0)
            # Interpolate between base and original full render
            current_base = Image.blend(base_resized, orig_resized, fade_to_final)
        else:
            current_base = base_resized
            
        canvas.paste(current_base, (offset_x, offset_y), current_base)
        
        # 2. Render Cards Along Journey
        for c_idx, label in enumerate(card_labels):
            start_f = depart_delays[c_idx]
            if frame_idx < start_f:
                continue  # Card has not yet emerged from bucket
                
            elapsed = frame_idx - start_f
            card_img = cards[label]
            
            if elapsed < travel_frames:
                # Travelling along the spline
                # Smooth ease-in-out progress
                raw_p = elapsed / float(travel_frames)
                # Easing curve: smoothstep
                progress = raw_p * raw_p * (3 - 2 * raw_p)
                
                # Spline index
                s_idx = int(progress * (len(t_samples) - 1))
                pos_x = spline_x[s_idx]
                pos_y = spline_y[s_idx]
                
                # Dynamic 3D rotation based on spline tangent
                if s_idx < len(t_samples) - 2:
                    dx = spline_x[s_idx + 2] - spline_x[s_idx]
                    dy = spline_y[s_idx + 2] - spline_y[s_idx]
                    angle = np.degrees(np.arctan2(dy, dx)) - 25.0
                    angle = np.clip(angle, -18, 22)
                else:
                    angle = 0
                    
                # Emerge scale: starts slightly smaller in bucket mouth, reaches full size
                card_scale = min(1.0, 0.65 + 0.35 * min(1.0, elapsed / 25.0))
                cw = int(card_img.width * card_scale)
                ch = int(card_img.height * card_scale)
                scaled_card = card_img.resize((cw, ch), Image.Resampling.LANCZOS)
                
                # Rotate card
                rotated_card = scaled_card.rotate(-angle, expand=True, resample=Image.Resampling.BICUBIC)
                
                paste_x = int(pos_x - rotated_card.width // 2)
                paste_y = int(pos_y - rotated_card.height // 2)
                canvas.paste(rotated_card, (paste_x, paste_y), rotated_card)
                
            else:
                # Card has entered and settled in the tub!
                # If we have not yet transitioned to full orig scene:
                if frame_idx < 320:
                    ox, oy, o_angle = settle_offsets[c_idx]
                    pos_x = spline_x[-1] + ox
                    pos_y = spline_y[-1] + oy
                    
                    rotated_card = card_img.rotate(-o_angle, expand=True, resample=Image.Resampling.BICUBIC)
                    paste_x = int(pos_x - rotated_card.width // 2)
                    paste_y = int(pos_y - rotated_card.height // 2)
                    canvas.paste(rotated_card, (paste_x, paste_y), rotated_card)
        
        # 3. Composite Foreground Tub & Hands Layer
        # Keeps cards cleanly INSIDE the basket, behind the front rim and client hands!
        if frame_idx < 320:
            canvas.paste(fg_tub_resized, (offset_x, offset_y), fg_tub_resized)
            
        # 4. Scene 5 Success Radiant Aura (Frames 310 to 360)
        if frame_idx >= 300:
            glow_intensity = min(1.0, (frame_idx - 300) / 40.0)
            # Pulsing golden/cyan energy around client success tub
            pulse = (1.0 + 0.15 * np.sin((frame_idx - 300) * 0.2)) * glow_intensity
            glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
            g_draw = ImageDraw.Draw(glow_surf)
            
            tub_cx = int(spline_x[-1])
            tub_cy = int(spline_y[-1]) + 20
            r_glow = int(140 * pulse)
            g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(36, 61, 120, int(45 * glow_intensity)))
            glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(35))
            canvas.paste(glow_surf, (0, 0), glow_surf)
            
        # Convert to BGR OpenCV format and write frame
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 60 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames ({(frame_idx+1)/fps:.1f}s)...")
            
    video_writer.release()
    print("Raw render completed! Converting to web-optimized MP4 with FFmpeg...")
    
    # Fast H.264 web compression
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered pristine 1080p video -> {final_mp4} ({os.path.getsize(final_mp4)} bytes)")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()

