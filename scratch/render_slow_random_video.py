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

def create_card(card_type, label='', sub_label='', width=122, height=72):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 10
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 18
    
    # Soft Realistic Drop Shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+8, w2-pad+2, h2-pad+8], radius=radius, fill=(14, 23, 60, 95))
    shadow = shadow.filter(ImageFilter.GaussianBlur(7))
    img.paste(shadow, (0, 0), shadow)
    
    # Crisp Card Surface with subtle border
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(215, 222, 238, 255), width=3)
    c_draw.rounded_rectangle([pad+4, pad+4, w2-pad-4, h2-pad-4], radius=radius-4, fill=None, outline=(245, 248, 255, 255), width=2)
    
    try:
        font_lg = ImageFont.truetype('arialbd.ttf', 34)
        font_md = ImageFont.truetype('arialbd.ttf', 24)
        font_sm = ImageFont.truetype('arialbd.ttf', 12)
    except:
        font_lg = font_md = font_sm = ImageFont.load_default()
        
    navy = (14, 23, 60, 255)
    cyan = (4, 147, 177, 255)
    navy_soft = (100, 116, 145, 255)
    
    if card_type == 'scheme':
        c_draw.ellipse([pad + 12, pad + 12, pad + 28, pad + 28], fill=navy)
        c_draw.ellipse([pad + 17, pad + 17, pad + 23, pad + 23], fill=cyan)
        
        bbox = c_draw.textbbox((0, 0), label, font=font_lg)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2 + 6, (h2 - th) // 2 - 6), label, fill=navy, font=font_lg)
        
        sub = sub_label if sub_label else 'SOVEREIGN'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 20), sub, fill=navy_soft, font=font_sm)
        
    elif card_type == 'doc_avatar':
        c_draw.ellipse([pad + 18, (h2 - 46) // 2, pad + 64, (h2 + 46) // 2], fill=navy)
        c_draw.ellipse([pad + 33, (h2 - 28) // 2, pad + 49, (h2 - 12) // 2], fill=(255, 255, 255, 255))
        line_x = pad + 80
        for ly in [h2 // 2 - 16, h2 // 2, h2 // 2 + 16]:
            c_draw.rounded_rectangle([line_x, ly, w2 - pad - 22, ly + 7], radius=3, fill=navy)
            
    elif card_type == 'doc_chart':
        bar_w = 11
        spacing = 18
        start_x = (w2 - (4 * spacing)) // 2
        heights = [24, 44, 34, 56]
        for i, bh in enumerate(heights):
            bx = start_x + i * spacing
            by = h2 - pad - 20 - bh
            c_draw.rounded_rectangle([bx, by, bx + bar_w, h2 - pad - 20], radius=3, fill=navy if i < 3 else cyan)
        c_draw.text(((w2 - 52) // 2, pad + 14), 'SANCTION', fill=navy, font=font_sm)
        
    elif card_type == 'amount':
        c_draw.ellipse([pad + 12, pad + 12, pad + 28, pad + 28], fill=cyan)
        bbox = c_draw.textbbox((0, 0), label, font=font_md)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 6), label, fill=navy, font=font_md)
        sub = sub_label if sub_label else '100% NON-DILUTIVE'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 20), sub, fill=navy_soft, font=font_sm)
        
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def main():
    print("Initializing Slow & Organically Random 896x1200 Video Pipeline...")
    
    fps = 30
    total_frames = 360     # 12.00s seamless loop
    travel_frames = 190    # 6.33s per card travel time (nearly 2x slower!)
    num_cards = 44         # ~23 cards on screen simultaneously
    
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size  # Exactly 896 x 1200
    
    # 14 Diverse Card Prototypes (including BIRAC BIG from user's image)
    card_protos = [
        create_card('scheme', 'BIRAC BIG', '100% TAX FREE'),
        create_card('scheme', 'SISFS', 'UPTO ₹50 LAKHS'),
        create_card('doc_avatar'),
        create_card('scheme', 'PMEGP', '35% SUBSIDY'),
        create_card('amount', '₹50L GRANT', 'NON-DILUTIVE'),
        create_card('doc_chart'),
        create_card('scheme', '80-IAC', 'TAX HOLIDAY'),
        create_card('scheme', 'CGTMSE', 'CREDIT GUARANTEE'),
        create_card('doc_avatar'),
        create_card('scheme', 'RKVY', 'AGRI-TECH GRANT'),
        create_card('amount', '100% GRANT', 'ZERO DILUTION'),
        create_card('scheme', 'SEED FUND', 'INCUBATOR SEED'),
        create_card('doc_chart'),
        create_card('scheme', 'STARTUP IND', 'SOVEREIGN BACKED')
    ]
    
    # Curved Conveyor Spline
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
    
    # Precompute spline tangents & normals
    tangents_x = np.gradient(spline_x)
    tangents_y = np.gradient(spline_y)
    angles_deg = np.degrees(np.arctan2(tangents_y, tangents_x))
    
    # Pre-configure 44 cards with rich, organic, natural randomness
    np.random.seed(1337)
    
    # Generate pseudo-random organic spawn frames that tile seamlessly across [0, total_frames)
    spawn_intervals = []
    # Mix of cluster pairs (4-6 frames) and gentle pauses (9-12 frames)
    for _ in range(num_cards):
        spawn_intervals.append(np.random.choice([5.0, 6.0, 7.5, 9.0, 11.0, 12.5]))
    spawn_intervals = np.array(spawn_intervals)
    # Scale exactly to 360 frames
    spawn_intervals = spawn_intervals * (float(total_frames) / np.sum(spawn_intervals))
    spawn_frames = np.cumsum(spawn_intervals) - spawn_intervals[0]
    
    card_configs = []
    for i in range(num_cards):
        s_frame = spawn_frames[i]
        
        # Organic lateral drift across the ribbon
        base_track = np.random.uniform(-23.0, 23.0)
        sway_amp = np.random.uniform(5.0, 12.0) * np.random.choice([-1, 1])
        sway_freq = np.random.uniform(1.3, 2.3)
        sway_phase = np.random.uniform(0, 2 * math.pi)
        
        # Organic rotation & fluttering
        base_tilt = np.random.uniform(-13.0, 13.0)
        flutter_amp = np.random.uniform(3.5, 7.5) * np.random.choice([-1, 1])
        flutter_freq = np.random.uniform(1.8, 2.8)
        flutter_phase = np.random.uniform(0, 2 * math.pi)
        
        # Depth scale jitter
        scale_jitter = np.random.uniform(0.91, 1.07)
        
        # Individual speed aerodynamic personality
        speed_exponent = np.random.uniform(0.95, 1.05)
        
        # Prototype
        proto_idx = i % len(card_protos)
        
        card_configs.append({
            'spawn_frame': s_frame,
            'base_track': base_track,
            'sway_amp': sway_amp,
            'sway_freq': sway_freq,
            'sway_phase': sway_phase,
            'base_tilt': base_tilt,
            'flutter_amp': flutter_amp,
            'flutter_freq': flutter_freq,
            'flutter_phase': flutter_phase,
            'scale_jitter': scale_jitter,
            'speed_exponent': speed_exponent,
            'proto_idx': proto_idx
        })
        
    temp_avi = "public/temp_slow_random_render.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} frames (Slow Animation, 30 FPS, {width}x{height}, Organic Randomness)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active_cards = []
        for card_id, cfg in enumerate(card_configs):
            # Check cycles -2, -1, 0, 1, 2 to guarantee 100% loop seam continuity
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + cfg['spawn_frame']
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    active_cards.append((card_id, cfg, elapsed, raw_p))
                    
        # Sort so lower cards (higher progress) render first, upper cards overlap from behind
        active_cards.sort(key=lambda x: x[3], reverse=True)
        
        for card_id, cfg, elapsed, raw_p in active_cards:
            card_img = card_protos[cfg['proto_idx']]
            
            # Slow, graceful progression with individual aerodynamic weight
            progress = raw_p ** cfg['speed_exponent']
            # Smooth ease-in-out
            progress = progress * progress * (3 - 2 * progress)
            progress = np.clip(progress, 0.0, 1.0)
            
            s_idx = int(progress * (len(t_samples) - 1))
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            # Tangent and Normal vectors
            tan_x = tangents_x[s_idx]
            tan_y = tangents_y[s_idx]
            tan_len = math.hypot(tan_x, tan_y) + 1e-6
            norm_x = -tan_y / tan_len
            norm_y = tan_x / tan_len
            
            # Organic lateral drift with ribbon boundary envelope
            envelope = math.sin(math.pi * progress) ** 0.55
            sway = cfg['base_track'] + cfg['sway_amp'] * math.sin(cfg['sway_freq'] * math.pi * progress + cfg['sway_phase'])
            drift_offset = sway * envelope
            
            pos_x += norm_x * drift_offset
            pos_y += norm_y * drift_offset
            
            # Rotational trajectory + natural flutter
            base_angle = angles_deg[s_idx] - 25.0
            base_angle = np.clip(base_angle, -20.0, 24.0)
            
            flutter = cfg['base_tilt'] + cfg['flutter_amp'] * math.sin(cfg['flutter_freq'] * math.pi * progress + cfg['flutter_phase'])
            final_angle = base_angle + flutter
            
            # Smooth emergence from bucket and immersion into tub
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif elapsed > travel_frames - 14:
                alpha_mult = (travel_frames - elapsed) / 14.0
                
            emerge_scale = min(1.0, 0.72 + 0.28 * min(1.0, elapsed / 22.0)) * cfg['scale_jitter']
            cw = max(10, int(card_img.width * emerge_scale))
            ch = max(10, int(card_img.height * emerge_scale))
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
        
        # Subtle ambient sovereign grant radiance at tub base
        pulse = 1.0 + 0.08 * math.sin(frame_idx * (2 * math.pi / 30))
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx = int(spline_x[-1]) - 5
        tub_cy = int(spline_y[-1]) + 15
        r_glow = int(120 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(14, 23, 60, 26))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(30))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 60 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames ({((frame_idx+1)/total_frames)*100:.0f}%)...")
            
    video_writer.release()
    print("Raw frame rendering complete! Compressing to high-efficiency MP4 via FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered slow & organic 896x1200 video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
