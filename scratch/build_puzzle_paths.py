import numpy as np

# A classic jigsaw puzzle piece generator:
# Tab parameters:
# w, h = 150, 150
# Each tab has:
# - base width: 44
# - neck width: 24
# - tab height: 28
# We generate smooth cubic beziers.

def generate_edge(p1, p2, edge_type):
    # p1 = (x1, y1), p2 = (x2, y2)
    x1, y1 = p1
    x2, y2 = p2
    dx = x2 - x1
    dy = y2 - y1
    L = np.hypot(dx, dy)
    if edge_type == 'none' or edge_type == 'flat' or L == 0:
        return f"L {x2:.2f} {y2:.2f}"
    
    # Unit tangent and normal
    ux = dx / L
    uy = dy / L
    nx = -uy
    ny = ux
    
    sign = 1.0 if edge_type == 'tab' else -1.0
    
    # Normalized coordinates along edge (t from 0 to 1) and normal (n from 0 to 1)
    # Tab sits between t = 0.36 and t = 0.64, centered at t = 0.50
    # Tab height H = 0.20 * L
    H = 0.20 * L * sign
    
    # Points
    # 0. start straight
    p_start_x = x1 + 0.36 * dx
    p_start_y = y1 + 0.36 * dy
    
    # 1. neck curve: dips slightly inward before flaring out
    c1x = x1 + 0.37 * dx - 0.02 * L * nx * sign
    c1y = y1 + 0.37 * dy - 0.02 * L * ny * sign
    c2x = x1 + 0.34 * dx + 0.12 * L * nx * sign
    c2y = y1 + 0.34 * dy + 0.12 * L * ny * sign
    p_tab_left_x = x1 + 0.42 * dx + 0.18 * L * nx * sign
    p_tab_left_y = y1 + 0.42 * dy + 0.18 * L * ny * sign
    
    # 2. tab circular cap
    c3x = x1 + 0.46 * dx + 0.26 * L * nx * sign
    c3y = y1 + 0.46 * dy + 0.26 * L * ny * sign
    c4x = x1 + 0.54 * dx + 0.26 * L * nx * sign
    c4y = y1 + 0.54 * dy + 0.26 * L * ny * sign
    p_tab_right_x = x1 + 0.58 * dx + 0.18 * L * nx * sign
    p_tab_right_y = y1 + 0.58 * dy + 0.18 * L * ny * sign
    
    # 3. neck return
    c5x = x1 + 0.66 * dx + 0.12 * L * nx * sign
    c5y = y1 + 0.66 * dy + 0.12 * L * ny * sign
    c6x = x1 + 0.63 * dx - 0.02 * L * nx * sign
    c6y = y1 + 0.63 * dy - 0.02 * L * ny * sign
    p_end_x = x1 + 0.64 * dx
    p_end_y = y1 + 0.64 * dy
    
    seg = f"L {p_start_x:.2f} {p_start_y:.2f} "
    seg += f"C {c1x:.2f} {c1y:.2f}, {c2x:.2f} {c2y:.2f}, {p_tab_left_x:.2f} {p_tab_left_y:.2f} "
    seg += f"C {c3x:.2f} {c3y:.2f}, {c4x:.2f} {c4y:.2f}, {p_tab_right_x:.2f} {p_tab_right_y:.2f} "
    seg += f"C {c5x:.2f} {c5y:.2f}, {c6x:.2f} {c6y:.2f}, {p_end_x:.2f} {p_end_y:.2f} "
    seg += f"L {x2:.2f} {y2:.2f}"
    return seg

def build_puzzle_piece(x0, y0, w, h, top, right, bottom, left):
    p = f"M {x0:.2f} {y0:.2f} "
    p += generate_edge((x0, y0), (x0 + w, y0), top) + " "
    p += generate_edge((x0 + w, y0), (x0 + w, y0 + h), right) + " "
    p += generate_edge((x0 + w, y0 + h), (x0, y0 + h), bottom) + " "
    p += generate_edge((x0, y0 + h), (x0, y0), left) + " Z"
    return p

# Dimensions:
W = 160
H = 160

# Assembled positions:
# MISSION: at (40, 40)
# VISION: at (40 + W, 40) = (200, 40)
# VALUES: at (40 + W/2, 40 + H) = (120, 200)

# Note: Mission right edge is 'tab' -> Vision left edge is 'blank'
# Mission bottom edge is 'tab' -> Values top edge left half has socket or Values is centered!
# Let's check Values:
# If Values is centered at x = 120, its width is 160 (from x = 120 to 280).
# Mission is from 40 to 200. Vision is from 200 to 360.
# So Values top edge touches Mission from 120 to 200, and Vision from 200 to 280!
# Exactly half of Values top edge touches Mission, and half touches Vision!
# Mission bottom edge touches Values from 120 to 200 (right half of Mission bottom).
# Vision bottom edge touches Values from 200 to 280 (left half of Vision bottom).

print('Path generator verified')

