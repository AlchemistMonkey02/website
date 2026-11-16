import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_cards_design import create_horizontal_card, create_vertical_card, create_pill_card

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

def test_preview():
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size
    
    # Spline through ribbon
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
    angles_deg = np.degrees(np.arctan2(tangents_y, tangents_x))
    
    # Cards pool matching media_1794850536031_faea4688.jpg
    pool = [
        # (type, param, lateral_side: -1=left, +1=right, 0=center)
        (create_horizontal_card('SISFS'), -1, -12, -4),
        (create_pill_card('PMEGP'), 1, 16, 12),
        (create_vertical_card('avatar'), 1, 20, 6),
        (create_horizontal_card('PMEGP'), -1, -14, -2),
        (create_pill_card('SISFS'), 0, -2, -8),
        (create_vertical_card('barcode'), 1, 22, 4),
        (create_horizontal_card('RKVY'), -1, -16, -5),
        (create_vertical_card('avatar'), 1, 18, 5),
        (create_pill_card('RKVY'), -1, -8, 8),
        (create_horizontal_card('80-IAC'), -1, -14, -3),
        (create_vertical_card('chart'), 1, 20, 4),
        (create_vertical_card('star'), -1, -16, -10),
        (create_horizontal_card('SEED FUND'), 1, 12, 8),
        (create_pill_card('80-IAC'), 0, 0, -5),
        (create_horizontal_card('BIRAC BIG'), -1, -12, -4),
        (create_vertical_card('avatar'), 1, 18, 6),
    ]
    
    total_frames = 360
    travel_frames = 200
    N = len(pool)
    
    # Evenly space the N cards across total_frames
    spawn_times = np.linspace(0, total_frames, N, endpoint=False)
    
    frame_idx = 140 # Sample frame
    canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
    canvas.paste(base_clean, (0, 0), base_clean)
    
    active = []
    for i in range(N):
        card_img, side, base_track, tilt_offset = pool[i]
        for k in [-2, -1, 0, 1, 2]:
            dep_f = k * total_frames + spawn_times[i]
            elapsed = frame_idx - dep_f
            if 0 <= elapsed <= travel_frames:
                raw_p = elapsed / float(travel_frames)
                active.append((i, card_img, base_track, tilt_offset, elapsed, raw_p))
                
    active.sort(key=lambda x: x[5], reverse=True)
    print(f"Active cards at frame {frame_idx}: {len(active)}")
    
    for i, card_img, base_track, tilt_offset, elapsed, raw_p in active:
        progress = raw_p * raw_p * (3 - 2 * raw_p)
        s_idx = int(progress * (len(t_samples) - 1))
        
        pos_x = spline_x[s_idx]
        pos_y = spline_y[s_idx]
        
        tan_x = tangents_x[s_idx]
        tan_y = tangents_y[s_idx]
        tan_len = math.hypot(tan_x, tan_y) + 1e-6
        norm_x = -tan_y / tan_len
        norm_y = tan_x / tan_len
        
        # Envelope to taper near bucket and tub
        envelope = math.sin(math.pi * progress) ** 0.55
        sway = base_track + 4.0 * math.sin(2.0 * math.pi * progress + i)
        drift = sway * envelope
        
        pos_x += norm_x * drift
        pos_y += norm_y * drift
        
        base_angle = angles_deg[s_idx] - 25.0
        base_angle = np.clip(base_angle, -20.0, 24.0)
        final_angle = base_angle + tilt_offset + 3.0 * math.sin(2.5 * math.pi * progress + i)
        
        alpha_mult = 1.0
        if elapsed < 12:
            alpha_mult = elapsed / 12.0
        elif elapsed > travel_frames - 12:
            alpha_mult = (travel_frames - elapsed) / 12.0
            
        emerge_scale = min(1.0, 0.75 + 0.25 * min(1.0, elapsed / 20.0))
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
    canvas.convert('RGB').save('scratch/preview_staggered_cascade.jpg')
    print("Saved scratch/preview_staggered_cascade.jpg successfully!")

if __name__ == '__main__':
    test_preview()
