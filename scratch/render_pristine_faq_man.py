import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def render_all_frames():
    os.makedirs('scratch/man_frames', exist_ok=True)
    
    # 1. Load clean card and apply rich website theme blue transformation
    clean_card_bgr = cv2.imread('scratch/card_pristine_cleaned.png')
    hsv = cv2.cvtColor(clean_card_bgr, cv2.COLOR_BGR2HSV).astype(np.float32)

    # Detect green sweater and green QM pixels:
    mask_green = (hsv[:, :, 0] >= 30) & (hsv[:, :, 0] <= 105) & (hsv[:, :, 1] >= 18) & (hsv[:, :, 2] >= 20)
    mask_skin = (hsv[:, :, 0] >= 0) & (hsv[:, :, 0] <= 25) & (hsv[:, :, 1] >= 20) & (hsv[:, :, 2] >= 60)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    mask_skin_dilated = cv2.dilate(mask_skin.astype(np.uint8), kernel) > 0
    mask_target = mask_green & (~mask_skin_dilated)

    bgr = clean_card_bgr.astype(np.float32)
    is_qm = mask_target & (hsv[:, :, 2] < 95)
    is_sw = mask_target & (~is_qm)

    # Blue sweater transform (Rich Royal/Navy Blue):
    b_new_sw = np.clip(bgr[:, :, 1] * 1.18, 0, 255)
    g_new_sw = np.clip(bgr[:, :, 1] * 0.52, 0, 255)
    r_new_sw = np.clip(bgr[:, :, 1] * 0.40, 0, 255)

    # QM transform (Deep Navy #0E173C):
    b_new_qm = np.clip(bgr[:, :, 1] * 1.05 + 15, 0, 255)
    g_new_qm = np.clip(bgr[:, :, 1] * 0.42, 0, 255)
    r_new_qm = np.clip(bgr[:, :, 1] * 0.25, 0, 255)

    bgr_mod = bgr.copy()
    bgr_mod[:, :, 0] = np.where(is_sw, b_new_sw, bgr_mod[:, :, 0])
    bgr_mod[:, :, 1] = np.where(is_sw, g_new_sw, bgr_mod[:, :, 1])
    bgr_mod[:, :, 2] = np.where(is_sw, r_new_sw, bgr_mod[:, :, 2])

    bgr_mod[:, :, 0] = np.where(is_qm, b_new_qm, bgr_mod[:, :, 0])
    bgr_mod[:, :, 1] = np.where(is_qm, g_new_qm, bgr_mod[:, :, 1])
    bgr_mod[:, :, 2] = np.where(is_qm, r_new_qm, bgr_mod[:, :, 2])

    bgr_mod = np.clip(bgr_mod, 0, 255).astype(np.uint8)

    # Scale to 640x640 with Lanczos
    blue_card_640 = cv2.resize(bgr_mod, (640, 640), interpolation=cv2.INTER_LANCZOS4)
    arr_base = blue_card_640.astype(np.float32)
    H, W = 640, 640
    
    # 2. Pre-create Static Overlays for Typography (No Top-Right Logo, Theme Colors)
    try:
        font_sm = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 15)
        font_med = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 18)
        font_lg = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 22)
        font_script = ImageFont.truetype('C:/Windows/Fonts/segoeuii.ttf', 13)
        font_footer = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 11)
    except:
        font_sm = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 15)
        font_med = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 18)
        font_lg = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 22)
        font_script = ImageFont.truetype('C:/Windows/Fonts/ariali.ttf', 13)
        font_footer = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 11)

    text_overlay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    t_draw = ImageDraw.Draw(text_overlay)

    theme_navy = (14, 23, 60, 255) # Deep Navy #0E173C
    theme_cyan = (4, 147, 177, 255) # Accent Cyan #0493B1

    lines = [
        ('WORRIED', font_sm, 340, theme_navy),
        ('WHERE TO GET', font_sm, 362, theme_navy),
        ('GOVERNMENT', font_med, 385, theme_navy),
        ('GRANTS?', font_lg, 410, theme_navy),
        ("Well, we've got you covered...", font_script, 440, theme_cyan)
    ]

    right_x = 282
    for text, font, y_pos, color in lines:
        bbox = t_draw.textbbox((0, 0), text, font=font)
        text_w = bbox[2] - bbox[0]
        t_draw.text((right_x - text_w, y_pos), text, fill=color, font=font)

    footer_text = '📍 312, Mansarovar Plaza, Jaipur   •   📞 +91 70231 49122   •   100% Non-Dilutive'
    bbox_f = t_draw.textbbox((0, 0), footer_text, font=font_footer)
    f_w = bbox_f[2] - bbox_f[0]
    f_x = (W - f_w) // 2
    t_draw.text((f_x, 595), footer_text, fill=(20, 35, 75, 230), font=font_footer)

    # 3. Anatomical Weights for Organic Deformation
    y_coords, x_coords = np.mgrid[:H, :W].astype(np.float32)
    x_neck, y_neck = 360.0, 275.0

    head_weight = np.clip((280.0 - y_coords) / 55.0, 0.0, 1.0)
    head_weight = np.where((x_coords > 290) & (x_coords < 450), head_weight, 0.0)
    head_weight = head_weight ** 1.5

    d_chest_sq = ((x_coords - 365.0)**2 + (y_coords - 350.0)**2)
    chest_weight = np.exp(-d_chest_sq / (2.0 * (70.0**2)))
    chest_weight = np.where((x_coords > 280) & (x_coords < 470), chest_weight, 0.0)

    d_chin_sq = ((x_coords - 359.0)**2 + (y_coords - 210.0)**2)
    chin_weight = np.exp(-d_chin_sq / (2.0 * (28.0**2)))

    # 4. Question Mark 3D Specular Light Path
    qm_spline_pts = [
        (387, 110),
        (350, 160),
        (331, 210),
        (346, 235),
        (353, 260),
        (351, 285),
        (368, 310),
        (409, 335),
        (381, 360),
        (358, 385),
        (345, 410),
        (343, 460),
        (343, 510)
    ]
    pts_arr = np.array(qm_spline_pts)
    t_raw = np.linspace(0, 1, len(qm_spline_pts))
    t_fine = np.linspace(0, 1, 90)
    spline_x = np.interp(t_fine, t_raw, pts_arr[:, 0])
    spline_y = np.interp(t_fine, t_raw, pts_arr[:, 1])

    # 5. Render 120 Frames @ 30 FPS
    num_frames = 120
    print(f"Rendering {num_frames} frames in website theme blue...")

    for frame_idx in range(num_frames):
        t = frame_idx / float(num_frames)

        # Motion Physics
        tilt_deg = -2.2 * np.cos(2 * np.pi * t) + 1.1 * np.sin(4 * np.pi * t)
        tilt_rad = np.radians(tilt_deg)

        nod_pulse = max(0.0, np.sin(np.pi * (t - 0.42) / 0.43)) ** 2 if (0.42 <= t <= 0.85) else 0.0
        nod_dy = 2.8 * nod_pulse

        breath_scale = 1.0 + 0.014 * np.sin(2 * np.pi * t)
        breath_dy = -1.5 * max(0.0, np.sin(2 * np.pi * t))

        if 0.12 <= t <= 0.38:
            tap_prog = (t - 0.12) / 0.26
            tap_val = max(0.0, np.sin(4.0 * np.pi * tap_prog)) ** 2
            tap_dy = -2.2 * tap_val
            tap_dx = 0.8 * tap_val
        else:
            tap_dy = 0.0
            tap_dx = 0.0

        rel_x = x_coords - x_neck
        rel_y = y_coords - y_neck

        eff_tilt = -tilt_rad * head_weight
        rot_x = rel_x * np.cos(eff_tilt) - rel_y * np.sin(eff_tilt) + x_neck
        rot_y = rel_x * np.sin(eff_tilt) + rel_y * np.cos(eff_tilt) + y_neck

        rot_y -= nod_dy * head_weight
        rot_x -= (x_coords - 365.0) * (breath_scale - 1.0) * chest_weight
        rot_y -= breath_dy * chest_weight
        rot_y -= tap_dy * chin_weight
        rot_x -= tap_dx * chin_weight

        warped_bgr = cv2.remap(
            arr_base,
            rot_x.astype(np.float32),
            rot_y.astype(np.float32),
            interpolation=cv2.INTER_CUBIC,
            borderMode=cv2.BORDER_REPLICATE
        )

        # 3D Specular Light Gleam on Question Mark (Vibrant Cyan-Blue Sheen)
        sheen_layer = np.zeros((H, W, 3), dtype=np.float32)
        if 0.10 <= t <= 0.88:
            prog_s = (t - 0.10) / 0.78
            idx_s = min(89, int(prog_s * 89))
            lx = spline_x[idx_s]
            ly = spline_y[idx_s]

            d_sq = (x_coords - lx)**2 + (y_coords - ly)**2
            core = np.exp(-d_sq / (2.0 * (12.0**2)))
            aura = np.exp(-d_sq / (2.0 * (28.0**2)))

            glow = core * 0.70 + aura * 0.30
            # Cyan-Blue specular gleam (BGR)
            sheen_layer[:, :, 0] += glow * 230.0 # High Blue
            sheen_layer[:, :, 1] += glow * 180.0 # Cyan
            sheen_layer[:, :, 2] += glow * 80.0  # Subtle highlight

        composite_bgr = np.clip(warped_bgr + sheen_layer, 0, 255).astype(np.uint8)
        frame_rgb = cv2.cvtColor(composite_bgr, cv2.COLOR_BGR2RGB)
        frame_pil = Image.fromarray(frame_rgb)

        # Thought Sparks during Nod (Theme Cyan #0493B1)
        if 0.45 <= t <= 0.82:
            p_prog = (t - 0.45) / 0.37
            spark_draw = ImageDraw.Draw(frame_pil)
            sparks = [
                (395 + 14 * p_prog, 150 - 40 * p_prog, 3.2, 1.0 - p_prog),
                (360 - 10 * p_prog, 135 - 50 * p_prog, 2.6, 1.0 - p_prog)
            ]
            for px, py, pr, p_alpha in sparks:
                if p_alpha > 0.05:
                    a_int = int(p_alpha * 220)
                    spark_draw.ellipse(
                        [px - pr, py - pr, px + pr, py + pr],
                        fill=(4, 147, 177, a_int),
                        outline=(255, 255, 255, a_int)
                    )

        # Composite Typography Overlay
        frame_pil.paste(text_overlay, (0, 0), text_overlay)

        frame_out_bgr = cv2.cvtColor(np.array(frame_pil), cv2.COLOR_RGB2BGR)
        out_name = f"scratch/man_frames/frame_{frame_idx:04d}.png"
        cv2.imwrite(out_name, frame_out_bgr)

        if frame_idx == 0:
            frame_pil.save('public/faq-man-question.png')
            print("Saved master poster to public/faq-man-question.png")

    print("All 120 frames rendered successfully!")

    # 6. Encode MP4 with FFmpeg
    video_out = 'public/faq-man-question.mp4'
    ffmpeg_cmd = (
        f'ffmpeg -y -framerate 30 -i scratch/man_frames/frame_%04d.png '
        f'-c:v libx264 -pix_fmt yuv420p -crf 17 -preset slow '
        f'-movflags +faststart {video_out}'
    )
    print("Encoding MP4 video with FFmpeg...")
    res = os.system(ffmpeg_cmd)
    if res == 0 and os.path.exists(video_out):
        vsize = os.path.getsize(video_out) / 1024.0
        print(f"SUCCESS: Video generated at {video_out} ({vsize:.1f} KB)")
    else:
        print(f"Error encoding video: code {res}")

if __name__ == '__main__':
    render_all_frames()
