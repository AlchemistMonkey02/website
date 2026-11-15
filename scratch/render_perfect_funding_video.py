import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.interpolate import interp1d

def prepare_clean_base_and_foreground(spline_x, spline_y, t_samples):
    orig = Image.open('public/schemes-cascade-3d.png').convert('RGBA')
    arr = np.array(orig)
    h, w = arr.shape[:2]
    
    # 1. Eliminate 100% of the static background cards, including the 38px sliced avatar card at X: 615..655
    card_pixels = (arr[:, :, 0] < 225) | (arr[:, :, 1] < 225) | (arr[:, :, 2] < 225)
    y_mask = np.zeros(arr.shape[:2], dtype=bool)
    y_mask[245:770, 360:658] = True  # Extended to 658 to completely wipe out the sliced card!
    
    bucket_mask = np.zeros(arr.shape[:2], dtype=bool)
    bucket_mask[:320, :365] = True
    
    client_mask = np.zeros(arr.shape[:2], dtype=bool)
    client_mask[500:770, 658:] = True  # Client starts at X >= 661, so client is 100% safe
    
    static_cards = card_pixels & y_mask & (~bucket_mask) & (~client_mask)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
    static_cards_dilated = cv2.dilate(static_cards.astype(np.uint8), kernel).astype(bool)
    
    base_clean_arr = arr.copy()
    base_clean_arr[static_cards_dilated] = [255, 255, 255, 255]
    clean_base = Image.fromarray(base_clean_arr)
    
    # 2. Draw pristine, smooth 3D curved conveyor ribbon (zero static cards behind)
    left_pts = []
    right_pts = []
    for i in range(len(t_samples)):
        px, py = spline_x[i], spline_y[i]
        if i < len(t_samples) - 1:
            dx = spline_x[i+1] - spline_x[i]
            dy = spline_y[i+1] - spline_y[i]
        else:
            dx = spline_x[i] - spline_x[i-1]
            dy = spline_y[i] - spline_y[i-1]
            
        norm = np.sqrt(dx*dx + dy*dy) + 1e-6
        nx = -dy / norm
        ny = dx / norm
        
        prog = i / float(len(t_samples) - 1)
        half_w = 54.0 + 12.0 * np.sin(np.pi * prog)
        left_pts.append((px - nx * half_w, py - ny * half_w))
        right_pts.append((px + nx * half_w, py + ny * half_w))

    ribbon_poly = left_pts + right_pts[::-1]

    # Soft ambient drop shadow beneath the ribbon
    shadow_img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow_img)
    shadow_poly = [(pt[0] + 5, pt[1] + 10) for pt in ribbon_poly]
    s_draw.polygon(shadow_poly, fill=(16, 29, 73, 40))
    shadow_img = shadow_img.filter(ImageFilter.GaussianBlur(10))
    clean_base.paste(shadow_img, (0, 0), shadow_img)

    # Sleek white ribbon surface with subtle metallic blue border
    ribbon_img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    r_draw = ImageDraw.Draw(ribbon_img)
    r_draw.polygon(ribbon_poly, fill=(248, 250, 254, 255), outline=(215, 224, 240, 255), width=2)
    clean_base.paste(ribbon_img, (0, 0), ribbon_img)
    
    # 3. Foreground tub & hands layer: ONLY the navy tub front wall and client hands
    # This guarantees falling cards slide INSIDE the tub behind the front wall and hands,
    # while the client's shirt, chest, head, smile, and suit stay 100% visible and untouched!
    fg_tub = np.zeros((h, w, 4), dtype=np.uint8)
    tub_roi = arr[760:900, 520:745]
    
    is_navy_tub = (tub_roi[:, :, 0] < 55) & (tub_roi[:, :, 1] < 70) & (tub_roi[:, :, 2] > 60)
    is_hand = (tub_roi[:, :, 0] > 170) & (tub_roi[:, :, 1] > 130) & (tub_roi[:, :, 2] > 110) & (tub_roi[:, :, 0] > tub_roi[:, :, 2] + 15)
    
    is_fg = (is_navy_tub | is_hand)
    kernel_small = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    is_fg_dilated = cv2.dilate(is_fg.astype(np.uint8), kernel_small).astype(bool)
    
    fg_tub[760:900, 520:745, :3] = tub_roi[:, :, :3]
    fg_tub[760:900, 520:745, 3] = is_fg_dilated.astype(np.uint8) * 255
    fg_tub_img = Image.fromarray(fg_tub)
    
    return clean_base, fg_tub_img

def create_card(card_type, label='', width=116, height=68):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 16
    
    # Soft drop shadow
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad + 2, pad + 6, w2 - pad + 2, h2 - pad + 6], radius=radius, fill=(16, 29, 73, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(6))
    img.paste(shadow, (0, 0), shadow)
    
    # Card surface: pure crisp white with subtle blue border
    surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(215, 222, 238, 255), width=3)
    c_draw.rounded_rectangle([pad + 3, pad + 3, w2 - pad - 3, h2 - pad - 3], radius=radius - 3, fill=None, outline=(246, 248, 255, 255), width=2)
    
    try:
        font_lg = ImageFont.truetype('arialbd.ttf', 34)
        font_md = ImageFont.truetype('arialbd.ttf', 24)
        font_sm = ImageFont.truetype('arialbd.ttf', 11)
    except:
        font_lg = font_md = font_sm = ImageFont.load_default()
        
    navy = (16, 29, 73, 255)
    navy_soft = (110, 125, 160, 255)
    
    if card_type == 'text':
        c_draw.ellipse([pad + 12, pad + 12, pad + 26, pad + 26], fill=navy)
        bbox = c_draw.textbbox((0, 0), label, font=font_lg)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 4), label, fill=navy, font=font_lg)
        sub = 'SOVEREIGN' if label != 'SEED FUND' else 'CAPITAL'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 16), sub, fill=navy_soft, font=font_sm)
        
    elif card_type == 'doc_avatar':
        c_draw.ellipse([pad + 16, (h2 - 40) // 2, pad + 56, (h2 + 40) // 2], fill=navy)
        c_draw.ellipse([pad + 30, (h2 - 24) // 2, pad + 42, (h2 - 10) // 2], fill=(255, 255, 255, 255))
        line_x = pad + 68
        for ly in [h2 // 2 - 14, h2 // 2, h2 // 2 + 14]:
            c_draw.rounded_rectangle([line_x, ly, w2 - pad - 16, ly + 6], radius=3, fill=navy)
            
    elif card_type == 'doc_chart':
        bar_w = 9
        spacing = 16
        start_x = (w2 - (4 * spacing)) // 2
        heights = [22, 42, 32, 52]
        for i, bh in enumerate(heights):
            bx = start_x + i * spacing
            by = h2 - pad - 18 - bh
            c_draw.rounded_rectangle([bx, by, bx + bar_w, h2 - pad - 18], radius=3, fill=navy)
        c_draw.text(((w2 - 45) // 2, pad + 10), 'SCHEME', fill=navy, font=font_sm)
        
    elif card_type == 'amount':
        c_draw.ellipse([pad + 12, pad + 12, pad + 26, pad + 26], fill=navy)
        bbox = c_draw.textbbox((0, 0), label, font=font_md)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        c_draw.text(((w2 - tw) // 2, (h2 - th) // 2 - 4), label, fill=navy, font=font_md)
        sub = 'SANCTIONED'
        s_bbox = c_draw.textbbox((0, 0), sub, font=font_sm)
        sw = s_bbox[2] - s_bbox[0]
        c_draw.text(((w2 - sw) // 2, h2 - pad - 16), sub, fill=navy_soft, font=font_sm)
        
    img = Image.alpha_composite(img, surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def main():
    print("=== RENDERING 3D FUNDING JOURNEY WITH ZERO SLICED ARTIFACTS ===")
    
    fps = 30
    total_frames = 240  # Exactly 8.00 seconds continuous loop
    travel_frames = 100 # ~3.33 seconds travel time from bucket to tub
    spawn_interval = 4  # New card every 4 frames
    num_slots = total_frames // spawn_interval  # 60 slots in one cyclic period
    # 100 / 4 = 25 simultaneous cards visible in bulk cascade!
    
    path_pts = np.array([
        [375, 255],  # Inside bucket mouth
        [405, 260],  # Bucket lip
        [450, 280],  # Upper crest
        [495, 345],  # Upper slope
        [530, 435],  # Middle slope 1
        [530, 535],  # Middle slope 2
        [555, 630],  # Lower slope
        [595, 715],  # Entering tub opening
        [625, 775]   # Sinking into tub base
    ], dtype=float)
    
    t_samples = np.linspace(0, 1, 400)
    dists = np.sqrt(np.sum(np.diff(path_pts, axis=0)**2, axis=1))
    cum_dist = np.insert(np.cumsum(dists), 0, 0)
    cum_dist /= cum_dist[-1]
    
    fx = interp1d(cum_dist, path_pts[:, 0], kind='cubic')
    fy = interp1d(cum_dist, path_pts[:, 1], kind='cubic')
    spline_x = fx(t_samples)
    spline_y = fy(t_samples)
    
    base_clean, fg_tub = prepare_clean_base_and_foreground(spline_x, spline_y, t_samples)
    width, height = base_clean.size  # Exactly 896 x 1200
    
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
        create_card('text', 'BIRAC BIG'),
        create_card('doc_chart'),
        create_card('text', 'CGTMSE')
    ]
    
    np.random.seed(42)
    tracks = [-18, -6, 6, 18]
    slot_configs = []
    for i in range(num_slots):
        track_x = tracks[i % len(tracks)] + np.random.uniform(-3, 3)
        tilt_jitter = np.random.uniform(-6, 6)
        scale_jitter = np.random.uniform(0.92, 1.04)
        proto_idx = i % len(card_protos)
        slot_configs.append((track_x, tilt_jitter, scale_jitter, proto_idx))
        
    temp_avi = "public/temp_clean_bg_render.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering {total_frames} frames at {width}x{height} (clean ribbon, zero cropped artifacts)...")
    
    for frame_idx in range(total_frames):
        canvas = base_clean.copy()
        
        # Determine all active cards at this frame with infinite cyclic wrapping
        active_cards = []
        for slot_id in range(num_slots):
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + slot_id * spawn_interval
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    p = elapsed / float(travel_frames)
                    active_cards.append((slot_id, elapsed, p))
                    
        # Sort by progress so lower cards render first, upper cards overlap naturally
        active_cards.sort(key=lambda x: x[2], reverse=True)
        
        for slot_id, elapsed, raw_p in active_cards:
            track_x, tilt_jitter, scale_jitter, proto_idx = slot_configs[slot_id]
            card_img = card_protos[proto_idx]
            
            # Smooth ease-in-out along the curved slide
            progress = raw_p * raw_p * (3 - 2 * raw_p)
            s_idx = int(progress * (len(t_samples) - 1))
            
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            if s_idx < len(t_samples) - 2:
                dx = spline_x[s_idx + 2] - spline_x[s_idx]
                dy = spline_y[s_idx + 2] - spline_y[s_idx]
                tangent_angle = np.degrees(np.arctan2(dy, dx)) - 25.0
                tangent_angle = np.clip(tangent_angle, -18, 22)
                
                # Normal vector for lateral lane offset
                norm_len = np.sqrt(dx*dx + dy*dy) + 1e-6
                nx = -dy / norm_len
                ny = dx / norm_len
                track_scale = np.sin(np.pi * progress) ** 0.5
                pos_x += nx * (track_x * track_scale)
                pos_y += ny * (track_x * track_scale)
            else:
                tangent_angle = 0
                pos_x += track_x * 0.4
                
            final_angle = tangent_angle + tilt_jitter
            
            # Smooth emergence from bucket and gentle entry into tub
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
            
        # Composite foreground tub & client hands: cards slide inside tub behind hands
        canvas.paste(fg_tub, (0, 0), fg_tub)
        
        # Subtle gentle radiance at tub base
        pulse = 1.0 + 0.08 * np.sin(frame_idx * (2 * np.pi / 24))
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx = int(spline_x[-1]) - 5
        tub_cy = int(spline_y[-1]) + 15
        r_glow = int(110 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(16, 29, 73, 22))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(28))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 60 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames...")
            
    video_writer.release()
    print("Raw render complete! Compressing to MP4 via FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -c:v libx264 -preset slow -crf 20 '
        f'-pix_fmt yuv420p -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered pristine video without sliced artifacts -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
