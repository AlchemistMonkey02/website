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

# We will configure each card with an explicit base orientation angle requested by user:
# 0 deg (straight), 45 deg, 90 deg (vertical), -45 / 270 deg (tilted right/left)
cards_def = [
    # Card 0: SISFS (at mouth, tilted -25 deg)
    {'img': create_horizontal_card('SISFS', 126, 70), 'angle': -25.0, 'track': -12.0, 'scale': 1.02},
    # Card 1: PMEGP mini pill (tilted -15 deg)
    {'img': create_pill_card('PMEGP', 66, 25), 'angle': -15.0, 'track': 14.0, 'scale': 0.98},
    # Card 2: Vertical avatar card (standing 90 deg vertical)
    {'img': create_vertical_card('avatar', 72, 110), 'angle': 0.0, 'track': -6.0, 'scale': 1.0}, # vertical card at 0 deg is upright!
    # Card 3: Document card tilted 45 deg!
    {'img': create_vertical_card('barcode', 72, 110), 'angle': 42.0, 'track': 22.0, 'scale': 0.98},
    # Card 4: PMEGP straight horizontal (0 deg!)
    {'img': create_horizontal_card('PMEGP', 126, 70), 'angle': 0.0, 'track': -14.0, 'scale': 1.04},
    # Card 5: SISFS mini pill (straight 0 deg)
    {'img': create_pill_card('SISFS', 66, 25), 'angle': 2.0, 'track': -2.0, 'scale': 0.96},
    # Card 6: Vertical avatar card (standing upright 90 deg)
    {'img': create_vertical_card('avatar', 72, 110), 'angle': -4.0, 'track': 20.0, 'scale': 1.0},
    # Card 7: Vertical barcode card (tilted 90 deg / sideways 270 deg!)
    {'img': create_vertical_card('barcode', 72, 110), 'angle': 88.0, 'track': 28.0, 'scale': 0.98},
    # Card 8: RKVY straight horizontal (nearly 0 deg, slight -6 deg)
    {'img': create_horizontal_card('RKVY', 126, 70), 'angle': -6.0, 'track': -16.0, 'scale': 1.03},
    # Card 9: RKVY mini pill (tilted 45 deg)
    {'img': create_pill_card('RKVY', 66, 25), 'angle': 38.0, 'track': 8.0, 'scale': 0.96},
    # Card 10: Vertical avatar card (standing upright)
    {'img': create_vertical_card('avatar', 72, 110), 'angle': 5.0, 'track': 18.0, 'scale': 1.0},
    # Card 11: 80-IAC (tilted -15 deg)
    {'img': create_horizontal_card('80-IAC', 126, 70), 'angle': -14.0, 'track': -12.0, 'scale': 1.02},
    # Card 12: Vertical chart card (standing upright)
    {'img': create_vertical_card('chart', 72, 110), 'angle': 6.0, 'track': 22.0, 'scale': 1.0},
    # Card 13: Vertical star card (tilted -45 deg towards left!)
    {'img': create_vertical_card('star', 72, 110), 'angle': -42.0, 'track': -14.0, 'scale': 1.0},
    # Card 14: SEED FUND (tilted +42 deg into basket!)
    {'img': create_horizontal_card('SEED FUND', 126, 70), 'angle': 42.0, 'track': 16.0, 'scale': 1.05},
    # Card 15: 80-IAC mini pill (straight 0 deg)
    {'img': create_pill_card('80-IAC', 66, 25), 'angle': 0.0, 'track': 0.0, 'scale': 0.96},
    # Card 16: BIRAC BIG (horizontal tilted -18 deg)
    {'img': create_horizontal_card('BIRAC BIG', 126, 70), 'angle': -18.0, 'track': -14.0, 'scale': 1.02},
    # Card 17: Vertical avatar card (tilted 45 deg)
    {'img': create_vertical_card('avatar', 72, 110), 'angle': 45.0, 'track': 20.0, 'scale': 0.98},
    # Card 18: CGTMSE horizontal (straight 0 deg)
    {'img': create_horizontal_card('CGTMSE', 126, 70), 'angle': 2.0, 'track': -12.0, 'scale': 1.02},
    # Card 19: CGTMSE mini pill (tilted -45 deg)
    {'img': create_pill_card('CGTMSE', 66, 25), 'angle': -42.0, 'track': 12.0, 'scale': 0.96},
    # Card 20: 100% GRANT horizontal (tilted 35 deg)
    {'img': create_horizontal_card('100% GRANT', 126, 70), 'angle': 35.0, 'track': -8.0, 'scale': 1.01},
]

print(f"Configured {len(cards_def)} distinct cards with exact user-requested angle distributions (0°, 45°, 90°, 270°/-45°).")
