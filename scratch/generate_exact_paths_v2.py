import math

def edge(start, end, edge_type, normal_out):
    x1, y1 = start
    x2, y2 = end
    dx = x2 - x1
    dy = y2 - y1
    L = math.hypot(dx, dy)
    if edge_type == 'flat' or L == 0:
        return f"L {x2:.1f} {y2:.1f}"
    
    # unit tangent
    ux = dx / L
    uy = dy / L
    
    # outward normal
    nx, ny = normal_out
    
    sign = 1.0 if edge_type == 'tab' else -1.0
    
    # 0. Start straight line up to neck start (t = 0.36)
    p0_x = x1 + 0.36 * dx
    p0_y = y1 + 0.36 * dy
    
    # Neck transition:
    c1x = x1 + 0.37 * dx - sign * 0.03 * L * nx
    c1y = y1 + 0.37 * dy - sign * 0.03 * L * ny
    c2x = x1 + 0.33 * dx + sign * 0.13 * L * nx
    c2y = y1 + 0.33 * dy + sign * 0.13 * L * ny
    p1x = x1 + 0.41 * dx + sign * 0.20 * L * nx
    p1y = y1 + 0.41 * dy + sign * 0.20 * L * ny
    
    # Tab cap (circular apex):
    c3x = x1 + 0.45 * dx + sign * 0.28 * L * nx
    c3y = y1 + 0.45 * dy + sign * 0.28 * L * ny
    c4x = x1 + 0.55 * dx + sign * 0.28 * L * nx
    c4y = y1 + 0.55 * dy + sign * 0.28 * L * ny
    p2x = x1 + 0.59 * dx + sign * 0.20 * L * nx
    p2y = y1 + 0.59 * dy + sign * 0.20 * L * ny
    
    # Neck return:
    c5x = x1 + 0.67 * dx + sign * 0.13 * L * nx
    c5y = y1 + 0.67 * dy + sign * 0.13 * L * ny
    c6x = x1 + 0.63 * dx - sign * 0.03 * L * nx
    c6y = y1 + 0.63 * dy - sign * 0.03 * L * ny
    p3x = x1 + 0.64 * dx
    p3y = y1 + 0.64 * dy
    
    path = f"L {p0_x:.1f} {p0_y:.1f} "
    path += f"C {c1x:.1f} {c1y:.1f}, {c2x:.1f} {c2y:.1f}, {p1x:.1f} {p1y:.1f} "
    path += f"C {c3x:.1f} {c3y:.1f}, {c4x:.1f} {c4y:.1f}, {p2x:.1f} {p2y:.1f} "
    path += f"C {c5x:.1f} {c5y:.1f}, {c6x:.1f} {c6y:.1f}, {p3x:.1f} {p3y:.1f} "
    path += f"L {x2:.1f} {y2:.1f}"
    return path

def generate_piece(w, h, top, right, bottom, left):
    p = f"M 0 0 "
    # Top edge: normal (0, -1)
    p += edge((0, 0), (w, 0), top, (0, -1)) + " "
    # Right edge: normal (1, 0)
    p += edge((w, 0), (w, h), right, (1, 0)) + " "
    # Bottom edge: normal (0, 1)
    p += edge((w, h), (0, h), bottom, (0, 1)) + " "
    # Left edge: normal (-1, 0)
    p += edge((0, h), (0, 0), left, (-1, 0)) + " Z"
    return p

W, H = 160, 160

# 1. MISSION:
# top: tab (UP)
# right: tab (RIGHT)
# bottom: tab (DOWN)
# left: socket (INWARD)
path_mission = generate_piece(W, H, 'tab', 'tab', 'tab', 'socket')

# 2. VISION:
# top: flat
# right: socket (INWARD)
# bottom: tab (DOWN)
# left: socket (INWARD, receives Mission's right tab!)
path_vision = generate_piece(W, H, 'flat', 'socket', 'tab', 'socket')

# 3. VALUES:
# top: socket (INWARD, receives Mission's bottom tab!)
# right: tab (RIGHT)
# bottom: tab (DOWN)
# left: tab (LEFT)
path_values = generate_piece(W, H, 'socket', 'tab', 'tab', 'tab')

print("MISSION PATH:")
print(path_mission)
print("\nVISION PATH:")
print(path_vision)
print("\nVALUES PATH:")
print(path_values)

