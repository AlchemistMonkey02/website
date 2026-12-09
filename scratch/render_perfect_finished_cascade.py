import os
import sys
sys.path.append('scratch')
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_cards_design import create_horizontal_card, create_vertical_card, create_pill_card
from render_dense_random_stream import create_letter_doc

def bezier3_2d(p0, p1, p2, p3, t):
    omt = 1.0 - t
    return (
        omt**3 * p0[0] + 3.0 * omt**2 * t * p1[0] + 3.0 * omt * t**2 * p2[0] + t**3 * p3[0],
        omt**3 * p0[1] + 3.0 * omt**2 * t * p1[1] + 3.0 * omt * t**2 * p2[1] + t**3 * p3[1]
    )

def make_perfect_scene():
    """Builds a pristine base scene with spotless pure white background and precision basket foreground."""
    orig = Image.open('public/schemes-cascade-3d.png').convert('RGBA')
    arr = np.array(orig)
    h, w, _ = arr.shape
    
    # 1. Foreground Tub Layer (Handle, Rim Lip, Front Wall, Label, Hands)
    fg_tub = np.zeros_like(arr)
    
    # A. Full Handle on the left (X: 528 to 585, Y: 730 to 770)
    handle_roi = arr[730:770, 528:585]
    is_handle = (handle_roi[:, :, 0] < 235) | (handle_roi[:, :, 1] < 235) | (handle_roi[:, :, 2] < 235)
    fg_tub[730:770, 528:585][is_handle] = handle_roi[is_handle]
    
    # B. Basket Front Rim Lip & Body (Y: 763 to 1020, X: 525 to 765)
    basket_roi = arr[763:1020, 525:765]
    is_basket = (basket_roi[:, :, 0] < 248) | (basket_roi[:, :, 1] < 248) | (basket_roi[:, :, 2] < 248)
    fg_tub[763:1020, 525:765][is_basket] = basket_roi[is_basket]
    
    # 2. Inpaint the entire chute area from mouth to basket
    mask = np.zeros((h, w), dtype=np.uint8)
    roi_y1, roi_y2 = 240, 764
    roi_x1, roi_x2 = 410, 682
    
    roi = arr[roi_y1:roi_y2, roi_x1:roi_x2]
    is_feature = (roi[:, :, 0] < 240) | (roi[:, :, 1] < 240) | (roi[:, :, 2] < 240)
    mask[roi_y1:roi_y2, roi_x1:roi_x2] = is_feature.astype(np.uint8) * 255
    # Protect bucket
    mask[230:275, 360:415] = 0
    
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
    mask_dilated = cv2.dilate(mask, kernel)
    inpainted_rgb = cv2.inpaint(arr[:, :, :3], mask_dilated, 15, cv2.INPAINT_TELEA)
    
    # Ensure pure white background above basket rim (X: 570 to 682, Y: 700 to 762)
    inpainted_rgb[700:762, 570:682] = [255, 255, 255]
    
    # Elegant basket cavity interior shadow (X: 588 to 680, Y: 762 to 772)
    cavity_x1, cavity_x2 = 588, 680
    cv2.ellipse(
        inpainted_rgb, 
        ((cavity_x1 + cavity_x2) // 2, 765), 
        ((cavity_x2 - cavity_x1) // 2, 8), 
        0, 0, 360, 
        (50, 28, 16), 
        -1
    )
    
    base_clean = np.dstack([inpainted_rgb, arr[:, :, 3]])
    
    return Image.fromarray(base_clean), Image.fromarray(fg_tub)

def main():
    print("=================================================================")
    print("Rendering Perfect Finished Volumetric Document Cascade")
    print("(Spotless background, pristine basket interior, flawless card landing)")
    print("=================================================================")
    
    fps = 30
    total_frames = 270      # 9.0s seamless loop
    travel_frames = 180     # 6.00s smooth brisk descent
    
    base_clean, fg_tub = make_perfect_scene()
    width, height = base_clean.size  # Native 896 x 1200
    
    # 24 Diverse, Crisp Cards with Bold Lettering
    cards = [
        create_horizontal_card('BIRAC BIG', 130, 74),
        create_vertical_card('barcode', 72, 110),
        create_pill_card('SEED FUND', 68, 25),
        create_letter_doc('GRANT SANCTION', 76, 106, 'VN'),
        create_horizontal_card('SISFS', 130, 74),
        create_vertical_card('chart', 72, 110),
        create_pill_card('100% GRANT', 70, 25),
        create_horizontal_card('PMEGP', 130, 74),
        create_vertical_card('star', 72, 110),
        create_letter_doc('DPIIT ORDER', 76, 106, 'GOI'),
        create_horizontal_card('RKVY', 130, 74),
        create_pill_card('NO EQUITY', 68, 25),
        create_vertical_card('barcode', 72, 110),
        create_horizontal_card('80-IAC', 130, 74),
        create_letter_doc('GRANT DOC', 76, 106, '35%'),
        create_vertical_card('avatar', 72, 110),
        create_pill_card('SANCTIONED', 70, 25),
        create_horizontal_card('CGTMSE', 130, 74),
        create_vertical_card('chart', 72, 110),
        create_horizontal_card('STARTUP', 132, 74),
        create_pill_card('₹50 LAKHS', 68, 25),
        create_letter_doc('SUBSIDY ORDER', 76, 106, 'MSME'),
        create_horizontal_card('MSME GRANT', 132, 74),
        create_vertical_card('star', 72, 110)
    ]
    
    num_items = len(cards)
    item_step = total_frames / float(num_items)  # 270 / 24 = 11.25 frames
    
    items_meta = []
    
    for i in range(num_items):
        # 1. Start inside bucket mouth
        p0 = np.array([
            385.0 + 16.0 * math.sin(i * 1.7),
            258.0 + 12.0 * math.cos(i * 2.3)
        ])
        
        # 2. Control point 1: Bursting out of bucket mouth
        p1 = np.array([
            430.0 + 60.0 * math.sin(i * 2.9 + 0.8),
            275.0 + 55.0 * math.cos(i * 1.8 + 1.4)
        ])
        
        # 3. Control point 2: Mid-air scatter & swirl (kept clear of character face)
        p2 = np.array([
            505.0 + 55.0 * math.sin(i * 3.1 + 2.3),
            530.0 + 75.0 * math.cos(i * 2.4 + 0.9)
        ])
        
        # 4. End point: ALL strictly drop into the basket cavity center!
        p3 = np.array([
            620.0 + 14.0 * math.sin(i * 3.7),
            766.0 + 6.0 * math.cos(i * 4.9)
        ])
        
        # Rotational dynamics: organic tumbling
        init_angle = -45.0 + 90.0 * ((math.sin(i * 2.1) + 1.0) * 0.5)
        spin_vel = -45.0 + 90.0 * ((math.cos(i * 3.3) + 1.0) * 0.5)
        flutter_amp = 5.0 + 7.0 * ((math.sin(i * 1.5) + 1.0) * 0.5)
        flutter_freq = 2.0 + 1.5 * ((math.cos(i * 2.8) + 1.0) * 0.5)
        
        depth_z = math.sin(i * 2.6)
        base_scale = 0.94 + 0.14 * ((depth_z + 1.0) * 0.5)
        
        items_meta.append({
            'card': cards[i],
            'p0': p0,
            'p1': p1,
            'p2': p2,
            'p3': p3,
            'init_angle': init_angle,
            'spin_vel': spin_vel,
            'flutter_amp': flutter_amp,
            'flutter_freq': flutter_freq,
            'depth_z': depth_z,
            'base_scale': base_scale
        })
        
    temp_avi = "public/temp_perfect_finished.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 270 frames (30 FPS, {width}x{height}, 24 items with perfect basket landing)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active_items = []
        
        for i_idx, meta in enumerate(items_meta):
            base_spawn = i_idx * item_step
            for k in [-2, -1, 0, 1, 2]:
                dep_f = k * total_frames + base_spawn
                elapsed = frame_idx - dep_f
                if 0 <= elapsed <= travel_frames:
                    raw_p = elapsed / float(travel_frames)
                    active_items.append({
                        'idx': i_idx,
                        'meta': meta,
                        'raw_p': raw_p,
                        'elapsed': elapsed
                    })
                    
        # Sort items so background items render first, foreground items overlap on top
        active_items.sort(key=lambda x: (x['meta']['depth_z'] * 1000.0 + x['raw_p'] * 100.0))
        
        for item in active_items:
            p = item['raw_p']
            if p < 0.005 or p > 0.995:
                continue
                
            elapsed = item['elapsed']
            meta = item['meta']
            
            # Smooth Hermite ease
            ease_p = p * p * (3.0 - 2.0 * p)
            
            pos_x, pos_y = bezier3_2d(meta['p0'], meta['p1'], meta['p2'], meta['p3'], ease_p)
            
            # Organic air resistance sway
            envelope = math.sin(math.pi * p) ** 0.6
            sway_x = 10.0 * math.sin(2.0 * math.pi * meta['flutter_freq'] * p + item['idx']) * envelope
            sway_y = 5.0 * math.cos(3.0 * math.pi * meta['flutter_freq'] * p + item['idx']) * envelope
            
            pos_x += sway_x
            pos_y += sway_y
            
            # Natural tumbling rotation
            current_angle = (
                meta['init_angle'] +
                meta['spin_vel'] * p +
                meta['flutter_amp'] * math.sin(2.0 * math.pi * meta['flutter_freq'] * p + item['idx'])
            )
            
            # Smooth emergence and immersion alpha
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif p > 0.88:
                # Flawless immersion: card smoothly dissolves into the basket cavity depth
                alpha_mult = max(0.0, (1.0 - p) / 0.12)
                
            # Dynamic 3D perspective scale: card emerges, glides, and scales into basket
            emerge_scale = min(1.0, 0.78 + 0.22 * min(1.0, elapsed / 20.0))
            landing_shrink = 1.0 - 0.18 * max(0.0, (p - 0.82) / 0.18)
            persp_scale = meta['base_scale'] * emerge_scale * landing_shrink * (1.0 + 0.06 * math.sin(math.pi * p))
            
            card_img = meta['card']
            cw = max(8, int(card_img.width * persp_scale))
            ch = max(8, int(card_img.height * persp_scale))
            scaled = card_img.resize((cw, ch), Image.Resampling.LANCZOS)
            
            if alpha_mult < 0.98:
                r, g, b, a = scaled.split()
                a_arr = np.array(a, dtype=float) * alpha_mult
                scaled = Image.merge('RGBA', (r, g, b, Image.fromarray(a_arr.astype(np.uint8))))
                
            rotated = scaled.rotate(-current_angle, expand=True, resample=Image.Resampling.BICUBIC)
            px = int(pos_x - rotated.width // 2)
            py = int(pos_y - rotated.height // 2)
            canvas.paste(rotated, (px, py), rotated)
            
        # Composite foreground tub, complete handle, and recipient hands OVER the cards
        canvas.paste(fg_tub, (0, 0), fg_tub)
        
        # Subtle ambient navy interior glow
        glow_surf = Image.new('RGBA', (width, height), (0, 0, 0, 0))
        g_draw = ImageDraw.Draw(glow_surf)
        tub_cx, tub_cy = 638, 830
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
    print("Raw render complete! Encoding with FFmpeg to high-profile H.264...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -vf "format=yuv420p" -c:v libx264 -preset slow -crf 19 '
        f'-profile:v high -level 4.1 -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered perfect finished volumetric flow video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
