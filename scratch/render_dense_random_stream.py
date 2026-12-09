import os
import sys
sys.path.append('scratch')
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
from scipy.interpolate import interp1d

from test_cards_design import create_horizontal_card, create_vertical_card, create_pill_card
from test_dense_cascade import make_clean_scene

def create_letter_doc(title='SANCTION', width=76, height=106, seal_text='VN'):
    w2, h2 = width * 2, height * 2
    img = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    pad = 8
    rect = [pad, pad, w2 - pad, h2 - pad]
    radius = 14
    
    shadow = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    s_draw = ImageDraw.Draw(shadow)
    s_draw.rounded_rectangle([pad+2, pad+6, w2-pad+2, h2-pad+6], radius=radius, fill=(14, 23, 60, 75))
    shadow = shadow.filter(ImageFilter.GaussianBlur(5))
    img.paste(shadow, (0, 0), shadow)
    
    card_surf = Image.new('RGBA', (w2, h2), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_surf)
    c_draw.rounded_rectangle(rect, radius=radius, fill=(255, 255, 255, 255), outline=(210, 218, 235, 255), width=3)
    
    navy = (14, 23, 60, 255)
    c_draw.ellipse([pad + 12, pad + 12, pad + 24, pad + 24], fill=navy)
    
    try:
        font_t = ImageFont.truetype('arialbd.ttf', 17)
    except:
        font_t = ImageFont.load_default()
        
    c_draw.text((pad + 30, pad + 10), title, fill=navy, font=font_t)
    c_draw.line([pad + 12, pad + 35, w2 - pad - 12, pad + 35], fill=(210, 218, 235, 255), width=2)
    
    for y in range(pad + 46, h2 - pad - 42, 13):
        lw = w2 - pad - 24 if (y % 26 == 0) else w2 - pad - 44
        c_draw.rounded_rectangle([pad + 12, y, pad + 12 + lw, y + 5], radius=2, fill=(14, 23, 60, 140))
        
    seal_r = 18
    seal_cx = w2 - pad - 24
    seal_cy = h2 - pad - 22
    c_draw.ellipse([seal_cx - seal_r, seal_cy - seal_r, seal_cx + seal_r, seal_cy + seal_r], outline=(190, 18, 60, 240), width=3)
    try:
        font_s = ImageFont.truetype('arialbd.ttf', 11)
        c_draw.text((seal_cx - 8, seal_cy - 7), seal_text, fill=(190, 18, 60, 240), font=font_s)
    except:
        pass
        
    img = Image.alpha_composite(img, card_surf)
    return img.resize((width, height), Image.Resampling.LANCZOS)

def main():
    print("=================================================================")
    print("Rendering Dense Randomized Stream Video with Flowing Letters")
    print("=================================================================")
    
    fps = 30
    total_frames = 270      # 9.0s seamless loop
    travel_frames = 180     # 6.00s smooth brisk descent per item
    
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size  # Native 896 x 1200
    
    # 1. Curved conveyor guide spline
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
    
    t_samples = np.linspace(0, 1, 800)
    dists = np.sqrt(np.sum(np.diff(path_pts, axis=0)**2, axis=1))
    cum_dist = np.insert(np.cumsum(dists), 0, 0)
    cum_dist /= cum_dist[-1]
    
    fx = interp1d(cum_dist, path_pts[:, 0], kind='cubic')
    fy = interp1d(cum_dist, path_pts[:, 1], kind='cubic')
    
    spline_x = fx(t_samples)
    spline_y = fy(t_samples)
    
    tangents_x = np.gradient(spline_x)
    tangents_y = np.gradient(spline_y)
    
    # Base slide tilt banking curve
    p_knots = [0.0, 0.15, 0.35, 0.55, 0.72, 0.92, 1.0]
    ang_knots = [-25.0, -22.0, 0.0, -5.0, -10.0, 38.0, 36.0]
    ang_interp = interp1d(p_knots, ang_knots, kind='cubic')
    
    # Pre-render card assets
    h_birac = create_horizontal_card('BIRAC BIG', 132, 74)
    h_sisfs = create_horizontal_card('SISFS', 130, 74)
    h_pmegp = create_horizontal_card('PMEGP', 130, 74)
    h_rkvy = create_horizontal_card('RKVY', 130, 74)
    h_80iac = create_horizontal_card('80-IAC', 130, 74)
    h_cgtmse = create_horizontal_card('CGTMSE', 130, 74)
    h_startup = create_horizontal_card('STARTUP', 132, 74)
    h_seed = create_horizontal_card('SEED FUND', 132, 74)
    
    let_sanction = create_letter_doc('SANCTION', 76, 106, 'VN')
    let_dpiit = create_letter_doc('DPIIT ORDER', 76, 106, 'GOI')
    let_subsidy = create_letter_doc('GRANT DOC', 76, 106, '35%')
    
    pill_seed = create_pill_card('SEED FUND', 68, 25)
    pill_grant = create_pill_card('100% GRANT', 70, 25)
    pill_nondil = create_pill_card('NO EQUITY', 68, 25)
    pill_sanct = create_pill_card('SANCTIONED', 70, 25)
    
    v_barcode1 = create_vertical_card('barcode', 72, 110)
    v_barcode2 = create_vertical_card('barcode', 72, 110)
    v_chart1 = create_vertical_card('chart', 72, 110)
    v_chart2 = create_vertical_card('chart', 72, 110)
    v_star = create_vertical_card('star', 72, 110)
    v_avatar = create_vertical_card('avatar', 72, 110)
    
    # 20 Distinct Staggered Items with Organic Randomness
    # Each item: (image, track_offset, base_angle, scale, angle_mode)
    item_defs = [
        # 0: BIRAC BIG scheme card
        {'img': h_birac, 'track': -16.0, 'base_angle': -24.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 1: Barcode Docket
        {'img': v_barcode1, 'track': 20.0, 'base_angle': 18.0, 'scale': 0.98, 'mode': 'fixed'},
        # 2: Pill SEED FUND
        {'img': pill_seed, 'track': -6.0, 'base_angle': -14.0, 'scale': 0.96, 'mode': 'fixed'},
        # 3: SISFS scheme card
        {'img': h_sisfs, 'track': 15.0, 'base_angle': 26.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 4: Letter SANCTION
        {'img': let_sanction, 'track': -20.0, 'base_angle': -30.0, 'scale': 1.0, 'mode': 'fixed'},
        # 5: Financial Growth Chart
        {'img': v_chart1, 'track': 18.0, 'base_angle': 12.0, 'scale': 0.98, 'mode': 'fixed'},
        # 6: PMEGP scheme card
        {'img': h_pmegp, 'track': -12.0, 'base_angle': -16.0, 'scale': 1.04, 'mode': 'slide_tilt'},
        # 7: Pill 100% GRANT
        {'img': pill_grant, 'track': 22.0, 'base_angle': 34.0, 'scale': 0.96, 'mode': 'fixed'},
        # 8: Star Accreditation Docket
        {'img': v_star, 'track': -8.0, 'base_angle': -8.0, 'scale': 1.0, 'mode': 'fixed'},
        # 9: RKVY scheme card
        {'img': h_rkvy, 'track': 16.0, 'base_angle': 20.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 10: Letter DPIIT ORDER
        {'img': let_dpiit, 'track': -22.0, 'base_angle': -28.0, 'scale': 1.0, 'mode': 'fixed'},
        # 11: Barcode Docket 2
        {'img': v_barcode2, 'track': 12.0, 'base_angle': 14.0, 'scale': 0.98, 'mode': 'fixed'},
        # 12: 80-IAC scheme card
        {'img': h_80iac, 'track': -14.0, 'base_angle': -18.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 13: Pill NO EQUITY
        {'img': pill_nondil, 'track': 20.0, 'base_angle': -36.0, 'scale': 0.96, 'mode': 'fixed'},
        # 14: Avatar Profile Docket
        {'img': v_avatar, 'track': -6.0, 'base_angle': 8.0, 'scale': 1.0, 'mode': 'fixed'},
        # 15: CGTMSE scheme card
        {'img': h_cgtmse, 'track': 15.0, 'base_angle': 24.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 16: Letter GRANT DOC
        {'img': let_subsidy, 'track': -18.0, 'base_angle': -14.0, 'scale': 1.0, 'mode': 'fixed'},
        # 17: STARTUP INDIA scheme card
        {'img': h_startup, 'track': 12.0, 'base_angle': 16.0, 'scale': 1.02, 'mode': 'slide_tilt'},
        # 18: Pill SANCTIONED
        {'img': pill_sanct, 'track': -10.0, 'base_angle': 30.0, 'scale': 0.96, 'mode': 'fixed'},
        # 19: Chart Docket 2
        {'img': v_chart2, 'track': 22.0, 'base_angle': -20.0, 'scale': 0.98, 'mode': 'fixed'}
    ]
    
    num_items = len(item_defs)
    item_step = total_frames / float(num_items)  # 270 / 20 = 13.5 frames
    
    temp_avi = "public/temp_random_dense.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 270 frames (30 FPS, {width}x{height}, {num_items} staggered randomized items)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active_items = []
        
        for i_idx, idef in enumerate(item_defs):
            base_spawn = i_idx * item_step
            # Check cycles -2 to 2 to ensure seamless periodic continuity
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + base_spawn
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    active_items.append({
                        'idx': i_idx,
                        'img': idef['img'],
                        'raw_p': raw_p,
                        'track': idef['track'],
                        'base_angle': idef['base_angle'],
                        'scale': idef['scale'],
                        'mode': idef['mode'],
                        'elapsed': elapsed
                    })
                    
        # Sort items by progress so lower items render first, upper items overlap naturally
        active_items.sort(key=lambda x: x['raw_p'], reverse=True)
        
        for item in active_items:
            p = item['raw_p']
            if p < 0.005 or p > 0.995:
                continue
                
            elapsed = item['elapsed']
            
            # Smooth cubic ease
            s_p = p * p * (3 - 2 * p)
            s_idx = int(s_p * (len(t_samples) - 1))
            s_idx = max(0, min(len(t_samples) - 1, s_idx))
            
            pos_x = spline_x[s_idx]
            pos_y = spline_y[s_idx]
            
            tan_x = tangents_x[s_idx]
            tan_y = tangents_y[s_idx]
            tan_len = math.hypot(tan_x, tan_y) + 1e-6
            norm_x = -tan_y / tan_len
            norm_y = tan_x / tan_len
            
            # Envelope to taper width smoothly inside mouth and tub
            envelope = math.sin(math.pi * p) ** 0.52
            sway = item['track'] + 3.0 * math.sin(2.5 * math.pi * p + item['idx'] * 0.9)
            drift = sway * envelope
            
            pos_x += norm_x * drift
            pos_y += norm_y * drift
            
            # Rotation
            if item['mode'] == 'slide_tilt':
                p_clamped = max(0.0, min(1.0, p))
                tilt = float(ang_interp(p_clamped))
                base_angle = item['base_angle'] * 0.35 + tilt * 0.65
            else:
                base_angle = item['base_angle']
                
            # Organic flutter
            flutter = 3.0 * math.sin(3.0 * math.pi * p + item['idx'])
            final_angle = base_angle + flutter
            
            # Emergence and immersion alpha
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif elapsed > travel_frames - 14:
                alpha_mult = (travel_frames - elapsed) / 14.0
                
            emerge_scale = min(1.0, 0.80 + 0.20 * min(1.0, elapsed / 20.0)) * item['scale']
            card_img = item['img']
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
            
        # Composite foreground tub & hands over the landing cards
        canvas.paste(fg_tub, (0, 0), fg_tub)
        
        # Subtle ambient navy glow inside the tub
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx, tub_cy = 640, 830
        pulse = 0.85 + 0.15 * math.sin(4.0 * math.pi * (frame_idx / float(total_frames)))
        r_glow = int(120 * pulse)
        g_draw.ellipse([tub_cx - r_glow, tub_cy - r_glow, tub_cx + r_glow, tub_cy + r_glow], fill=(14, 23, 60, 24))
        glow_surf = glow_surf.filter(ImageFilter.GaussianBlur(30))
        canvas.paste(glow_surf, (0, 0), glow_surf)
        
        rgb_frame = canvas.convert('RGB')
        bgr_frame = cv2.cvtColor(np.array(rgb_frame), cv2.COLOR_RGB2BGR)
        video_writer.write(bgr_frame)
        
        if (frame_idx + 1) % 45 == 0:
            print(f"Rendered {frame_idx + 1}/{total_frames} frames ({((frame_idx+1)/total_frames)*100:.0f}%)...")
            
    video_writer.release()
    print("Raw render complete! Encoding with FFmpeg...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -vf "format=yuv420p" -c:v libx264 -preset slow -crf 19 '
        f'-profile:v high -level 4.1 -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered dense randomized flow video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
