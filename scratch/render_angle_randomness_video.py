import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_angle_distribution import cards_def, make_clean_scene

def main():
    print("Initializing Multi-Angle Orientation Randomness Video Pipeline (0°, 45°, 90°, 270°/-45°)...")
    
    fps = 30
    total_frames = 360      # 12.0s seamless loop
    travel_frames = 210     # 7.00s slow, graceful descent per card
    
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size  # Native 896 x 1200
    
    N = len(cards_def)
    spawn_times = np.linspace(0, total_frames, N, endpoint=False)
    
    # Curved conveyor guide spline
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
    
    temp_avi = "public/temp_angles_cascade.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 360 frames (Slow & Multi-Angle Randomized, 30 FPS, {width}x{height}, 12-14 active cards)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active = []
        for i in range(N):
            c = cards_def[i]
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + spawn_times[i]
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    active.append((i, c, elapsed, raw_p))
                    
        # Sort so lower cards (higher progress) render first, upper cards overlap from behind
        active.sort(key=lambda x: x[3], reverse=True)
        
        for i, c, elapsed, raw_p in active:
            card_img = c['img']
            base_angle = c['angle']
            base_track = c['track']
            scale_mult = c['scale']
            
            # Smooth ease-in-out progress along spline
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
            sway = base_track + 4.0 * math.sin(2.0 * math.pi * progress + i * 0.7)
            drift = sway * envelope
            
            pos_x += norm_x * drift
            pos_y += norm_y * drift
            
            # Gentle floating paper flutter around the card's explicit base angle (0°, 45°, 90°, 270°)
            flutter = 3.5 * math.sin(2.5 * math.pi * progress + i)
            final_angle = base_angle + flutter
            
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
        print(f"SUCCESS: Rendered multi-angle randomized cascade video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
