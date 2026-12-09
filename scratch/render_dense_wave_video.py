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

def main():
    print("=================================================================")
    print("Rendering Dense Multi-Card Flow Video (Matching Image 2 Reference)")
    print("=================================================================")
    
    fps = 30
    total_frames = 270      # 9.0s seamless loop (increased speed of flow)
    travel_frames = 180     # 6.00s smooth brisk descent per card wave
    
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
    
    # Angle interpolation along slide for horizontal scheme cards
    p_knots = [0.0, 0.15, 0.35, 0.55, 0.72, 0.92, 1.0]
    ang_knots = [-25.0, -24.0, 0.0, -5.0, -14.0, 42.0, 40.0]
    ang_interp = interp1d(p_knots, ang_knots, kind='cubic')
    
    # 2. 6 Dense Cluster Waves (cycling through scheme names & document styles)
    scheme_names = ['SISFS', 'PMEGP', 'RKVY', '80-IAC', 'SEED FUND', 'BIRAC BIG']
    pill_names = ['PMEGP', 'SISFS', 'RKVY', 'CGTMSE', '80-IAC', 'SEED FUND']
    
    # Pre-render card assets
    h_cards = [create_horizontal_card(name, 134, 76) for name in scheme_names]
    p_cards = [create_pill_card(name, 66, 25) for name in pill_names]
    v_avatar = create_vertical_card('avatar', 72, 110)
    v_barcode = create_vertical_card('barcode', 72, 110)
    v_star = create_vertical_card('star', 72, 110)
    v_chart = create_vertical_card('chart', 72, 110)
    
    # Define wave archetypes
    num_waves = 6
    wave_spawn_step = total_frames / float(num_waves)  # 60 frames per wave
    
    temp_avi = "public/temp_dense_wave.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 360 frames (30 FPS, {width}x{height}, 6 dense overlapping cluster waves)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        # Collect all active items across all cycles
        active_items = []
        
        for w_idx in range(num_waves):
            base_spawn = w_idx * wave_spawn_step
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + base_spawn
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    
                    # Each wave has 4 items traveling together:
                    # 1. Main Horizontal Scheme Card
                    # 2. Pill Badge
                    # 3. Vertical Docket 1 (Avatar or Star)
                    # 4. Vertical Docket 2 (Barcode or Chart)
                    
                    # 1. Main Horizontal Card
                    active_items.append({
                        'type': 'h',
                        'img': h_cards[w_idx],
                        'raw_p': raw_p,
                        'prog_off': 0.0,
                        'track': -18.0,
                        'scale': 1.04,
                        'elapsed': elapsed,
                        'wave_idx': w_idx,
                        'angle_mode': 'slide_tilt'
                    })
                    
                    # 2. Pill Badge
                    pill_ang = -14.0 if (w_idx % 2 == 0) else 38.0
                    pill_prog_off = -0.04 if (w_idx % 2 == 0) else 0.04
                    active_items.append({
                        'type': 'pill',
                        'img': p_cards[w_idx],
                        'raw_p': raw_p,
                        'prog_off': pill_prog_off,
                        'track': 6.0 if (w_idx % 2 == 0) else -4.0,
                        'scale': 0.96,
                        'elapsed': elapsed,
                        'wave_idx': w_idx,
                        'base_angle': pill_ang,
                        'angle_mode': 'fixed'
                    })
                    
                    # 3. Vertical Docket 1 (Avatar or Star)
                    v_img_1 = v_star if (w_idx == 3) else v_avatar
                    v_ang_1 = -42.0 if (w_idx == 3) else (2.0 if (w_idx % 2 == 0) else 0.0)
                    active_items.append({
                        'type': 'v',
                        'img': v_img_1,
                        'raw_p': raw_p,
                        'prog_off': 0.01,
                        'track': 22.0,
                        'scale': 1.0,
                        'elapsed': elapsed,
                        'wave_idx': w_idx,
                        'base_angle': v_ang_1,
                        'angle_mode': 'fixed'
                    })
                    
                    # 4. Vertical Docket 2 (Barcode or Chart)
                    v_img_2 = v_chart if (w_idx == 3) else v_barcode
                    v_ang_2 = 8.0 if (w_idx == 3) else (4.0 if (w_idx % 2 == 0) else 0.0)
                    active_items.append({
                        'type': 'v',
                        'img': v_img_2,
                        'raw_p': raw_p,
                        'prog_off': -0.01,
                        'track': 38.0,
                        'scale': 0.98,
                        'elapsed': elapsed,
                        'wave_idx': w_idx,
                        'base_angle': v_ang_2,
                        'angle_mode': 'fixed'
                    })
                    
        # Sort items so cards further down the slide (higher progress) render first, upper cards overlap from behind
        active_items.sort(key=lambda x: (x['raw_p'] + x['prog_off']), reverse=True)
        
        for item in active_items:
            p = item['raw_p'] + item['prog_off']
            if p < 0.005 or p > 0.995:
                continue
                
            elapsed = item['elapsed']
            
            # Spline ease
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
            
            # Envelope to taper cards neatly inside bucket mouth and basket
            envelope = math.sin(math.pi * p) ** 0.52
            # Subtle organic harmonic sway
            sway = item['track'] + 3.0 * math.sin(2.0 * math.pi * p + item['wave_idx'] * 0.8)
            drift = sway * envelope
            
            pos_x += norm_x * drift
            pos_y += norm_y * drift
            
            # Orientation Angle
            if item['angle_mode'] == 'slide_tilt':
                # Smooth banking along the slide: -25° at mouth, 0° in middle, +42° at basket
                p_clamped = max(0.0, min(1.0, p))
                base_angle = float(ang_interp(p_clamped))
            else:
                base_angle = item['base_angle']
                
            # Subtle gentle paper flutter
            flutter = 2.5 * math.sin(3.0 * math.pi * p + item['wave_idx'])
            final_angle = base_angle + flutter
            
            # Smooth emergence and immersion alpha
            alpha_mult = 1.0
            if elapsed < 16:
                alpha_mult = elapsed / 16.0
            elif elapsed > travel_frames - 16:
                alpha_mult = (travel_frames - elapsed) / 16.0
                
            emerge_scale = min(1.0, 0.78 + 0.22 * min(1.0, elapsed / 24.0)) * item['scale']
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
            
        # Composite foreground tub and client hands
        canvas.paste(fg_tub, (0, 0), fg_tub)
        
        # Soft sovereign radiance at destination basket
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
    print("Raw render complete! Encoding to web-standard high-profile H.264 (yuv420p)...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -vf "format=yuv420p" -c:v libx264 -preset slow -crf 19 '
        f'-profile:v high -level 4.1 -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered dense multi-card flow video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
