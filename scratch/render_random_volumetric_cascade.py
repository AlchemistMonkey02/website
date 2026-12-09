import os
import sys
sys.path.append('scratch')
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_cards_design import create_horizontal_card, create_vertical_card, create_pill_card
from test_dense_cascade import make_clean_scene
from render_dense_random_stream import create_letter_doc

def bezier3_2d(p0, p1, p2, p3, t):
    omt = 1.0 - t
    return (
        omt**3 * p0[0] + 3.0 * omt**2 * t * p1[0] + 3.0 * omt * t**2 * p2[0] + t**3 * p3[0],
        omt**3 * p0[1] + 3.0 * omt**2 * t * p1[1] + 3.0 * omt * t**2 * p2[1] + t**3 * p3[1]
    )

def main():
    print("=================================================================")
    print("Rendering Volumetric Free-Floating Randomized Document Cascade")
    print("(Not following a single track - random trajectories dropping into basket)")
    print("=================================================================")
    
    fps = 30
    total_frames = 270      # 9.0s seamless mathematical loop
    travel_frames = 180     # 6.00s smooth natural descent
    
    base_clean, fg_tub = make_clean_scene()
    width, height = base_clean.size  # Native 896 x 1200
    
    # 24 Diverse Pre-Rendered Cards & Documents with Bold Letters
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
    
    # Generate unique, individualized 3D Bezier trajectories for each of the 24 items
    # They start in the bucket, scatter widely across mid-air (NOT in a line),
    # and all funnel strictly inside the basket mouth!
    items_meta = []
    
    for i in range(num_items):
        # Pseudo-random deterministic parameters for each item
        # 1. Start inside bucket mouth
        p0 = np.array([
            385.0 + 16.0 * math.sin(i * 1.7),
            258.0 + 12.0 * math.cos(i * 2.3)
        ])
        
        # 2. Control point 1: Bursting out of the bucket mouth
        # Wide scatter in the upper zone
        p1 = np.array([
            430.0 + 60.0 * math.sin(i * 2.9 + 0.8),
            275.0 + 55.0 * math.cos(i * 1.8 + 1.4)
        ])
        
        # 3. Control point 2: Huge mid-air scatter & swirl (NOT a single track!)
        # Spanning X from 450 to 670, Y from 450 to 620
        p2 = np.array([
            560.0 + 105.0 * math.sin(i * 3.1 + 2.3),
            530.0 + 80.0 * math.cos(i * 2.4 + 0.9)
        ])
        
        # 4. End point: ALL strictly drop into the basket mouth!
        # Basket mouth is at X: 590 to 670, Y: 750 to 780
        p3 = np.array([
            635.0 + 26.0 * math.sin(i * 3.7),
            766.0 + 10.0 * math.cos(i * 4.9)
        ])
        
        # Rotational dynamics: individual initial angle and spin velocity
        init_angle = -45.0 + 90.0 * ((math.sin(i * 2.1) + 1.0) * 0.5)  # -45° to +45°
        spin_vel = -50.0 + 100.0 * ((math.cos(i * 3.3) + 1.0) * 0.5)   # -50° to +50° total spin
        flutter_amp = 6.0 + 8.0 * ((math.sin(i * 1.5) + 1.0) * 0.5)    # gentle 3D flutter
        flutter_freq = 2.0 + 1.5 * ((math.cos(i * 2.8) + 1.0) * 0.5)
        
        # 3D Depth layer: some cards in front, some in back
        depth_z = math.sin(i * 2.6)  # -1.0 to 1.0
        base_scale = 0.92 + 0.16 * ((depth_z + 1.0) * 0.5) # 0.92 to 1.08
        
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
        
    temp_avi = "public/temp_random_volumetric.avi"
    final_mp4 = "public/venturesnodes-funding-journey.mp4"
    
    fourcc = cv2.VideoWriter_fourcc(*'MJPG')
    video_writer = cv2.VideoWriter(temp_avi, fourcc, fps, (width, height))
    
    print(f"Rendering 270 frames (30 FPS, {width}x{height}, 24 volumetric randomized items)...")
    
    for frame_idx in range(total_frames):
        canvas = Image.new('RGBA', (width, height), (255, 255, 255, 255))
        canvas.paste(base_clean, (0, 0), base_clean)
        
        active_items = []
        
        for i_idx, meta in enumerate(items_meta):
            base_spawn = i_idx * item_step
            # Check periodic cycles to guarantee seamless mathematical loop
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
                    
        # Sort items by depth & progress so foreground items render cleanly over background
        # Depth order: items with higher depth_z render on top of items with lower depth_z
        active_items.sort(key=lambda x: (x['meta']['depth_z'] * 1000.0 + x['raw_p'] * 100.0))
        
        for item in active_items:
            p = item['raw_p']
            if p < 0.005 or p > 0.995:
                continue
                
            elapsed = item['elapsed']
            meta = item['meta']
            
            # Smooth gravity acceleration ease
            # Slow emergence from bucket, accelerating drop, smooth deceleration into tub
            # Hermite smoothstep
            ease_p = p * p * (3.0 - 2.0 * p)
            
            # Calculate position on this card's independent Bezier trajectory
            pos_x, pos_y = bezier3_2d(meta['p0'], meta['p1'], meta['p2'], meta['p3'], ease_p)
            
            # Additional gentle organic air-resistance sway (independent per card)
            envelope = math.sin(math.pi * p) ** 0.6
            sway_x = 12.0 * math.sin(2.0 * math.pi * meta['flutter_freq'] * p + item['idx']) * envelope
            sway_y = 6.0 * math.cos(3.0 * math.pi * meta['flutter_freq'] * p + item['idx']) * envelope
            
            pos_x += sway_x
            pos_y += sway_y
            
            # Natural tumbling rotation: initial angle + continuous spin + flutter
            current_angle = (
                meta['init_angle'] +
                meta['spin_vel'] * p +
                meta['flutter_amp'] * math.sin(2.0 * math.pi * meta['flutter_freq'] * p + item['idx'])
            )
            
            # Smooth emergence from bucket and immersion into tub
            alpha_mult = 1.0
            if elapsed < 14:
                alpha_mult = elapsed / 14.0
            elif elapsed > travel_frames - 14:
                alpha_mult = (travel_frames - elapsed) / 14.0
                
            # Dynamic 3D scale with perspective
            emerge_scale = min(1.0, 0.78 + 0.22 * min(1.0, elapsed / 20.0))
            persp_scale = meta['base_scale'] * emerge_scale * (1.0 + 0.08 * math.sin(math.pi * p))
            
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
            
        # Composite foreground tub & recipient hands over the cards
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
    print("Raw render complete! Encoding with FFmpeg to high-profile H.264...")
    
    ffmpeg_cmd = (
        f'ffmpeg -y -i "{temp_avi}" -vf "format=yuv420p" -c:v libx264 -preset slow -crf 19 '
        f'-profile:v high -level 4.1 -movflags +faststart "{final_mp4}"'
    )
    res = os.system(ffmpeg_cmd)
    if res == 0:
        print(f"SUCCESS: Rendered volumetric randomized flow video -> {final_mp4}")
        if os.path.exists(temp_avi):
            os.remove(temp_avi)
    else:
        print("FFmpeg exited with error code:", res)

if __name__ == '__main__':
    main()
