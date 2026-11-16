import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_angle_distribution import cards_def, make_clean_scene

def render_test_frame(frame_idx=140):
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size
    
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
    
    N = len(cards_def)
    total_frames = 360
    travel_frames = 210
    
    spawn_times = np.linspace(0, total_frames, N, endpoint=False)
    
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
                
    active.sort(key=lambda x: x[3], reverse=True)
    print(f"Active cards at frame {frame_idx}: {len(active)}")
    
    for i, c, elapsed, raw_p in active:
        card_img = c['img']
        base_angle = c['angle']
        base_track = c['track']
        scale_mult = c['scale']
        
        progress = raw_p * raw_p * (3 - 2 * raw_p)
        s_idx = int(progress * (len(t_samples) - 1))
        
        pos_x = spline_x[s_idx]
        pos_y = spline_y[s_idx]
        
        tan_x = tangents_x[s_idx]
        tan_y = tangents_y[s_idx]
        tan_len = math.hypot(tan_x, tan_y) + 1e-6
        norm_x = -tan_y / tan_len
        norm_y = tan_x / tan_len
        
        envelope = math.sin(math.pi * progress) ** 0.55
        sway = base_track + 4.0 * math.sin(2.0 * math.pi * progress + i * 0.7)
        drift = sway * envelope
        
        pos_x += norm_x * drift
        pos_y += norm_y * drift
        
        # Gentle floating paper flutter around the card's explicit base angle
        flutter = 3.5 * math.sin(2.5 * math.pi * progress + i)
        final_angle = base_angle + flutter
        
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
        
    canvas.paste(fg_tub, (0, 0), fg_tub)
    canvas.convert('RGB').save('scratch/test_explicit_angles.jpg')
    print("Saved scratch/test_explicit_angles.jpg!")

if __name__ == '__main__':
    render_test_frame()
