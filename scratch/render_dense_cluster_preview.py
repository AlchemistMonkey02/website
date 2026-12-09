import sys
sys.path.append('scratch')
import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

from test_cards_design import create_horizontal_card, create_vertical_card, create_pill_card
from test_dense_cascade import make_clean_scene

# Spline definition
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

# Let's define the 5 clusters matching Image 2 perfectly:
# Cluster definition: (center_progress, items)
# Each item: (card_img, angle, track_offset, progress_offset, scale)

clusters = [
    # Cluster 0: Bucket mouth
    {
        'name': 'SISFS Mouth Wave',
        'items': [
            {'img': create_horizontal_card('SISFS', 130, 72), 'angle': -25.0, 'track': -16.0, 'prog_off': 0.0, 'scale': 1.02},
            {'img': create_pill_card('PMEGP', 66, 25), 'angle': -14.0, 'track': 8.0, 'prog_off': -0.04, 'scale': 0.96},
            {'img': create_vertical_card('avatar', 72, 110), 'angle': 2.0, 'track': 24.0, 'prog_off': -0.02, 'scale': 0.98},
            {'img': create_vertical_card('barcode', 72, 110), 'angle': 6.0, 'track': 36.0, 'prog_off': -0.03, 'scale': 0.95},
        ]
    },
    # Cluster 1: PMEGP Upper-Mid
    {
        'name': 'PMEGP Wave',
        'items': [
            {'img': create_horizontal_card('PMEGP', 132, 74), 'angle': 0.0, 'track': -18.0, 'prog_off': 0.0, 'scale': 1.05},
            {'img': create_pill_card('SISFS', 66, 25), 'angle': 0.0, 'track': -4.0, 'prog_off': -0.04, 'scale': 0.96},
            {'img': create_vertical_card('avatar', 72, 110), 'angle': 0.0, 'track': 22.0, 'prog_off': 0.01, 'scale': 1.0},
            {'img': create_vertical_card('barcode', 72, 110), 'angle': 4.0, 'track': 38.0, 'prog_off': -0.01, 'scale': 0.98},
        ]
    },
    # Cluster 2: RKVY Mid
    {
        'name': 'RKVY Wave',
        'items': [
            {'img': create_horizontal_card('RKVY', 132, 74), 'angle': -5.0, 'track': -20.0, 'prog_off': 0.0, 'scale': 1.04},
            {'img': create_pill_card('RKVY', 66, 25), 'angle': 38.0, 'track': -2.0, 'prog_off': 0.04, 'scale': 0.96},
            {'img': create_vertical_card('avatar', 72, 110), 'angle': 4.0, 'track': 22.0, 'prog_off': 0.0, 'scale': 1.0},
            {'img': create_vertical_card('barcode', 72, 110), 'angle': 0.0, 'track': 38.0, 'prog_off': 0.02, 'scale': 0.98},
        ]
    },
    # Cluster 3: 80-IAC Lower-Mid
    {
        'name': '80-IAC Wave',
        'items': [
            {'img': create_horizontal_card('80-IAC', 132, 74), 'angle': -14.0, 'track': -16.0, 'prog_off': 0.0, 'scale': 1.03},
            {'img': create_vertical_card('star', 72, 110), 'angle': -42.0, 'track': -12.0, 'prog_off': 0.06, 'scale': 0.98},
            {'img': create_vertical_card('chart', 72, 110), 'angle': 8.0, 'track': 24.0, 'prog_off': 0.01, 'scale': 1.0},
        ]
    },
    # Cluster 4: SEED FUND Basket Entry
    {
        'name': 'SEED FUND Wave',
        'items': [
            {'img': create_horizontal_card('SEED FUND', 134, 76), 'angle': 42.0, 'track': 12.0, 'prog_off': 0.0, 'scale': 1.06},
            {'img': create_pill_card('80-IAC', 66, 25), 'angle': 0.0, 'track': -6.0, 'prog_off': 0.05, 'scale': 0.96},
            {'img': create_vertical_card('avatar', 72, 110), 'angle': 25.0, 'track': -14.0, 'prog_off': 0.02, 'scale': 0.98},
        ]
    }
]

print(f"Defined {len(clusters)} clusters with {sum(len(c['items']) for c in clusters)} total rich multi-card elements!")
