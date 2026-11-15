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

def create_3d_card(label, width=146, height=88):
    """Creates a high-definition 3D-styled white card with deep navy typography."""
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    
    pad = 12
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 22
    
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
    c_draw.ellipse([pad + 16, pad + 16, pad + 34, pad + 34], fill=(16, 29, 73, 220))
    
    # 3. Typography
    try:
        font = ImageFont.truetype('arialbd.ttf', 38)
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
    print("Starting Continuous Flow 3D Animation Video Pipeline...")
    
    # 30 FPS, 5 cards, 48 frames per card = 240 frames total loop (exactly 8.00 seconds)
    fps = 30
    card_labels = ["SISFS", "PMEGP", "RKVY", "80-IAC", "SEED FUND"]
    num_cards = len(card_labels)
    card_period = 48       # One card every 1.6s
    total_frames = num_cards * card_period  # 240 frames = 8.0 seconds
    travel_frames = 120    # Each card takes 4.0s to travel the entire slide
    
    width, height = 1920, 1080
    
    base_clean, fg_tub = make_clean_scene()
    
    scale = 0.86
    base_w = int(base_clean.width * scale)
    base_h = int(base_clean.height * scale)
    
    base_resized = base_clean.resize((base_w, base_h), Image.Resampling.LANCZOS)
    fg_tub_resized = fg_tub.resize((base_w, base_h), Image.Resampling.LANCZOS)
    
    offset_x = (width - base_w) // 2
    offset_y = (height - base_h) // 2
    
    cards = {lbl: create_3d_card(lbl) for lbl in card_labels}
    
    # Spline Path
    pts_896 = np.array([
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
    
    temp_avi = "public/temp_continuous_render.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} continuous frames (30 FPS, {width}x{height}) on pure studio white...")
    
    for frame_idx in range(total_frames):
        # 1. Studio Canvas: Pure Crisp White #FFFFFF
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        
        # Base Clean 3D Scene
        canvas.paste(base_resized, (offset_x, offset_y), base_resized)
        
        # 2. Continuous Card Stream:
        # Determine all cards currently on the path
        # In a cyclical timeline, check cycles k in [-2, -1, 0, 1, 2]
        active_cards = []
        for c_idx in range(num_cards):
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + c_idx * card_period
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    p = elapsed / float(travel_frames)
                    active_cards.append((c_idx, elapsed, p))
                    
        # Sort cards by progress so lower cards render first, upper cards overlap from behind
        active_cards.sort(key=lambda x: x[2], reverse=True)
        
        for c_idx, elapsed, raw_p in active_cards:
            label = card_labels[c_idx]
            card_img = cards[label].copy()
            
            # Smooth ease-in-out movement
            progress = raw_p * raw_p * (3 - 2 * raw_p)
            s_idx = int(progress * (len(t_samples) - 1))
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            # Dynamic 3D rotation based on spline slope tangent
            if s_idx < len(t_samples) - 2:
                dx = spline_x[s_idx + 2] - spline_x[s_idx]
                dy = spline_y[s_idx + 2] - spline_y[s_idx]
                angle = np.degrees(np.arctan2(dy, dx)) - 25.0
                angle = np.clip(angle, -18, 22)
            else:
                angle = 0
                
            # Emerge & enter alpha transitions:
            # Emerge from bucket: fade in over first 14 frames
            # Settle into tub: fade out slightly over last 14 frames as it sinks into basket base
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif elapsed > travel_frames - 14:
                alpha_mult = (travel_frames - elapsed) / 14.0
                
            # Scale: emerges from bucket slightly smaller (0.68) to full size (1.0)
            card_scale = min(1.0, 0.68 + 0.32 * min(1.0, elapsed / 22.0))
            cw = int(card_img.width * card_scale)
            ch = int(card_img.height * card_scale)
            scaled_card = card_img.resize((cw, ch), Image.Resampling.LANCZOS)
            
            # Apply alpha multiplier
            if alpha_mult < 0.98:
                r, g, b, a = scaled_card.split()
                a_arr = np.array(a, dtype=float) * alpha_mult
                a = Image.fromarray(a_arr.astype(np.uint8))
                scaled_card = Image.merge('RGBA', (r, g, b, a))
                
            rotated_card = scaled_card.rotate(-angle, expand=True, resample=Image.Resampling.BICUBIC)
            paste_x = int(pos_x - rotated_card.width // 2)
            paste_y = int(pos_y - rotated_card.height // 2)
            canvas.paste(rotated_card, (paste_x, paste_y), rotated_card)
            
        # 3. Composite Foreground Tub & Hands Layer
        # Guarantees that any card reaching the tub is INSIDE the basket and behind the front wall!
        canvas.paste(fg_tub_resized, (offset_x, offset_y), fg_tub_resized)
        
        # 4. Subtle, continuous sovereign grant radiant aura around client success tub
        pulse = 1.0 + 0.08 * np.sin(frame_idx * (2 * np.pi / card_period))
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx = int(spline_x[-1]) - 5
        tub_cy = int(spline_y[-1]) + 15
        r_glow = int(125 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(16, 29, 73, 28))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(32))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
    video_writer.release()
    print("Raw continuous render complete! Converting to web-optimized MP4 with FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered non-stop continuous 1080p video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()

