import numpy as np

def edge_path(x1, y1, x2, y2, edge_type):
    dx = x2 - x1
    dy = y2 - y1
    L = np.hypot(dx, dy)
    if edge_type == 'flat' or L == 0:
        return f"L {x2:.2f} {y2:.2f}"
    
    ux = dx / L
    uy = dy / L
    # Normal pointing outward (to the right of edge direction)
    nx = -uy
    ny = ux
    sign = 1.0 if edge_type == 'tab' else -1.0
    
    p0_x = x1 + 0.35 * dx
    p0_y = y1 + 0.35 * dy
    
    c1_x = x1 + 0.36 * dx - sign * 0.03 * L * nx
    c1_y = y1 + 0.36 * dy - sign * 0.03 * L * ny
    c2_x = x1 + 0.32 * dx + sign * 0.15 * L * nx
    c2_y = y1 + 0.32 * dy + sign * 0.15 * L * ny
    p1_x = x1 + 0.42 * dx + sign * 0.23 * L * nx
    p1_y = y1 + 0.42 * dy + sign * 0.23 * L * ny
    
    c3_x = x1 + 0.46 * dx + sign * 0.31 * L * nx
    c3_y = y1 + 0.46 * dy + sign * 0.31 * L * ny
    c4_x = x1 + 0.54 * dx + sign * 0.31 * L * nx
    c4_y = y1 + 0.54 * dy + sign * 0.31 * L * ny
    p2_x = x1 + 0.58 * dx + sign * 0.23 * L * nx
    p2_y = y1 + 0.58 * dy + sign * 0.23 * L * ny
    
    c5_x = x1 + 0.68 * dx + sign * 0.15 * L * nx
    c5_y = y1 + 0.68 * dy + sign * 0.15 * L * ny
    c6_x = x1 + 0.64 * dx - sign * 0.03 * L * nx
    c6_y = y1 + 0.64 * dy - sign * 0.03 * L * ny
    p3_x = x1 + 0.65 * dx
    p3_y = y1 + 0.65 * dy
    
    path = f"L {p0_x:.2f} {p0_y:.2f} "
    path += f"C {c1_x:.2f} {c1_y:.2f}, {c2_x:.2f} {c2_y:.2f}, {p1_x:.2f} {p1_y:.2f} "
    path += f"C {c3_x:.2f} {c3_y:.2f}, {c4_x:.2f} {c4_y:.2f}, {p2_x:.2f} {p2_y:.2f} "
    path += f"C {c5_x:.2f} {c5_y:.2f}, {c6_x:.2f} {c6_y:.2f}, {p3_x:.2f} {p3_y:.2f} "
    path += f"L {x2:.2f} {y2:.2f}"
    return path

def make_piece(x0, y0, w, h, top, right, bottom, left):
    p = f"M {x0:.2f} {y0:.2f} "
    p += edge_path(x0, y0, x0+w, y0, top) + " "
    p += edge_path(x0+w, y0, x0+w, y0+h, right) + " "
    p += edge_path(x0+w, y0+h, x0, y0+h, bottom) + " "
    p += edge_path(x0, y0+h, x0, y0, left) + " Z"
    return p

W = 160
H = 160

# Piece 1: MISSION (top left)
p1 = make_piece(100, 80, W, H, 'tab', 'tab', 'tab', 'blank')

# Piece 2: VISION (top right)
p2 = make_piece(100 + W, 80, W, H, 'flat', 'blank', 'tab', 'blank')

# Piece 3: VALUES (bottom, centered below Mission and Vision)
# Center x is 100 + W/2 = 180
p3 = make_piece(100 + W/2, 80 + H, W, H, 'blank', 'tab', 'tab', 'blank')

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="540" viewBox="0 0 600 540">
  <rect width="100%" height="100%" fill="#f8fafc"/>
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="150%" height="150%">
      <feDropShadow dx="0" dy="16" stdDeviation="20" flood-color="#0e173c" flood-opacity="0.16"/>
    </filter>
  </defs>
  <g filter="url(#shadow)">
    <!-- MISSION -->
    <path d="{p1}" fill="#0493B1" stroke="#ffffff" stroke-width="3"/>
    <text x="{100 + W/2}" y="{80 + H/2 + 6}" font-family="system-ui, sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle" letter-spacing="1.5">MISSION</text>

    <!-- VISION -->
    <path d="{p2}" fill="#0E173C" stroke="#ffffff" stroke-width="3"/>
    <text x="{100 + W + W/2}" y="{80 + H/2 + 6}" font-family="system-ui, sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle" letter-spacing="1.5">VISION</text>

    <!-- VALUES -->
    <path d="{p3}" fill="#0D9488" stroke="#ffffff" stroke-width="3"/>
    <text x="{100 + W/2 + W/2}" y="{80 + H + H/2 + 6}" font-family="system-ui, sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle" letter-spacing="1.5">VALUES</text>
  </g>
</svg>'''

with open('public/test-puzzle.svg', 'w') as f:
    f.write(svg)
print('Saved public/test-puzzle.svg successfully')

