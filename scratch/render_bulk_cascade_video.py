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

def create_card(card_type, label='', width=118, height=70):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    # Soft Drop Shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+6, w2-pad+2, h2-pad+6], radius=radius, fill=(16, 29, 73, 110))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    # White Glossy Card
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(215, 222, 238, 255), width=3)
    c_draw.rounded_rectangle([pad+4, pad+4, w2-pad-4, h2-pad-4], radius=radius-4, fill=None, outline=(245, 248, 255, 255), width=2)
    
    try:
        font_lg = ImageFont.truetype('arialbd.ttf', 36)
        font_md = ImageFont.truetype('arialbd.ttf', 24)
        font_sm = ImageFont.truetype('arialbd.ttf', 11)
    except:
        font_lg = font_md = font_sm = ImageFont.load_default()
        
    navy = (16, 29, 73, 255)
    navy_soft = (110, 125, 160, 255)
    
    if card_type == 'text':
        c_draw.ellipse([pad + 10, pad + 10, pad + 24, pad + 24], fill=navy)
        bbox = c_draw.textbbox((0, 0), label, font=font_lg)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 3), label, fill=navy, font=font_lg)
        sub = 'SOVEREIGN' if label != 'SEED FUND' else 'CAPITAL'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 18), sub, fill=navy_soft, font=font_sm)
        
    elif card_type == 'doc_avatar':
        c_draw.ellipse([pad + 18, (h2 - 42) // 2, pad + 60, (h2 + 42) // 2], fill=navy)
        c_draw.ellipse([pad + 32, (h2 - 24) // 2, pad + 46, (h2 - 10) // 2], fill=(255, 255, 255, 255))
        line_x = pad + 76
        for ly in [h2 // 2 - 14, h2 // 2, h2 // 2 + 14]:
            c_draw.rounded_rectangle([line_x, ly, w2 - pad - 18, ly + 6], radius=3, fill=navy)
            
    elif card_type == 'doc_chart':
        bar_w = 10
        spacing = 16
        start_x = (w2 - (4 * spacing)) // 2
        heights = [24, 42, 32, 52]
        for i, bh in enumerate(heights):
            bx = start_x + i * spacing
            by = h2 - pad - 20 - bh
            c_draw.rounded_rectangle([bx, by, bx + bar_w, h2 - pad - 20], radius=3, fill=navy)
        c_draw.text(((w2 - 45) // 2, pad + 12), 'SCHEME', fill=navy, font=font_sm)
        
    elif card_type == 'amount':
        c_draw.ellipse([pad + 10, pad + 10, pad + 24, pad + 24], fill=navy)
        bbox = c_draw.textbbox((0, 0), label, font=font_md)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 3), label, fill=navy, font=font_md)
        sub = 'SANCTIONED'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 18), sub, fill=navy_soft, font=font_sm)
        
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def main():
    print("Initializing Studio Bulk Flow Video Pipeline...")
    
    fps = 30
    width, height = 1920, 1080
    
    # 240 frames = 8.00 seconds continuous loop
    # Spawn interval = 4 frames
    # Travel frames = 100 frames (~3.33 seconds)
    # Exactly 25 cards visible on screen simultaneously in bulk!
    total_frames = 240
    travel_frames = 100
    spawn_interval = 4
    num_slots = total_frames // spawn_interval  # 60 slots in one cyclic period
    
    base_clean, fg_tub = make_clean_scene()
    
    scale = 0.86
    base_w = int(base_clean.width * scale)
    base_h = int(base_clean.height * scale)
    base_resized = base_clean.resize((base_w, base_h), Image.Resampling.LANCZOS)
    fg_tub_resized = fg_tub.resize((base_w, base_h), Image.Resampling.LANCZOS)
    
    offset_x = (width - base_w) // 2
    offset_y = (height - base_h) // 2
    
    # Rich variety of 10 card prototypes
    card_protos = [
        create_card('text', 'SISFS'),
        create_card('doc_avatar'),
        create_card('text', 'PMEGP'),
        create_card('doc_chart'),
        create_card('text', 'RKVY'),
        create_card('amount', '₹50L GRANT'),
        create_card('text', '80-IAC'),
        create_card('doc_avatar'),
        create_card('text', 'SEED FUND'),
        create_card('amount', '100% TAX FREE'),
    ]
    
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
    
    # Generate deterministic track, jitter, and prototype assignments for all 60 slots
    np.random.seed(42)
    tracks = [-20, -7, 7, 20]
    slot_configs = []
    for i in range(num_slots):
        track_x = tracks[i % len(tracks)] + np.random.uniform(-3, 3)
        tilt_jitter = np.random.uniform(-7, 7)
        scale_jitter = np.random.uniform(0.92, 1.04)
        proto_idx = i % len(card_protos)
        slot_configs.append((track_x, tilt_jitter, scale_jitter, proto_idx))
        
    temp_avi = "public/temp_bulk_render.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} continuous bulk frames (30 FPS, {width}x{height}, 25 simultaneous cards)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_resized, (offset_x, offset_y), base_resized)
        
        # Identify active cards
        active_cards = []
        for slot_id in range(num_slots):
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + slot_id * spawn_interval
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    p = elapsed / float(travel_frames)
                    active_cards.append((slot_id, elapsed, p))
                    
        # Sort so lower cards on the slide render first, upper cards overlap from behind
        active_cards.sort(key=lambda x: x[2], reverse=True)
        
        for slot_id, elapsed, raw_p in active_cards:
            track_x, tilt_jitter, scale_jitter, proto_idx = slot_configs[slot_id]
            card_img = card_protos[proto_idx]
            
            # Ease-in-out progress along spline
            progress = raw_p * raw_p * (3 - 2 * raw_p)
            s_idx = int(progress * (len(t_samples) - 1))
            
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            # Normal vector shift for width tracks
            if s_idx < len(t_samples) - 2:
                dx = spline_x[s_idx + 2] - spline_x[s_idx]
                dy = spline_y[s_idx + 2] - spline_y[s_idx]
                tangent_angle = np.degrees(np.arctan2(dy, dx)) - 25.0
                tangent_angle = np.clip(tangent_angle, -18, 22)
                
                norm_len = np.sqrt(dx*dx + dy*dy) + 1e-6
                nx = -dy / norm_len
                ny = dx / norm_len
                # Narrow track width near bucket mouth and tub opening
                track_scale = np.sin(np.pi * progress) ** 0.5
                pos_x += nx * (track_x * track_scale)
                pos_y += ny * (track_x * track_scale)
            else:
                tangent_angle = 0
                pos_x += track_x * 0.4
                
            final_angle = tangent_angle + tilt_jitter
            
            # Emerge & enter alpha
            alpha_mult = 1.0
            if elapsed < 8:
                alpha_mult = elapsed / 8.0
            elif elapsed > travel_frames - 8:
                alpha_mult = (travel_frames - elapsed) / 8.0
                
            emerge_scale = min(1.0, 0.74 + 0.26 * min(1.0, elapsed / 16.0)) * scale_jitter
            cw = int(card_img.width * emerge_scale)
            ch = int(card_img.height * emerge_scale)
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
        canvas.paste(fg_tub_resized, (offset_x, offset_y), fg_tub_resized)
        
        # Subtle gentle sovereign grant radiance at tub base
        pulse = 1.0 + 0.08 * np.sin(frame_idx * (2 * np.pi / 24))
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx = int(spline_x[-1]) - 5
        tub_cy = int(spline_y[-1]) + 15
        r_glow = int(120 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(16, 29, 73, 26))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(30))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 60 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames...")
            
    video_writer.release()
    print("Raw bulk render complete! Compressing to MP4 via FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered bulk continuous 1080p video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()

