import math

def edge_segment(p0, p1, is_tab, normal, center=0.5, width_ratio=0.28, height_ratio=0.20):
    sign = 1 if is_tab else -1
    nx, ny = normal
    dx = p1[0] - p0[0]
    dy = p1[1] - p0[1]
    L = math.hypot(dx, dy)
    ux, uy = dx/L, dy/L
    
    s0 = center - width_ratio/2
    s1 = center + width_ratio/2
    
    pt_s0 = (p0[0] + dx * s0, p0[1] + dy * s0)
    pt_s1 = (p0[0] + dx * s1, p0[1] + dy * s1)
    
    h = height_ratio * L * sign
    bulb_w = width_ratio * 1.32 * L
    
    c_x = p0[0] + dx * center
    c_y = p0[1] + dy * center
    
    cp1_x = pt_s0[0] + ux * (0.015 * L) - nx * (0.02 * L * sign)
    cp1_y = pt_s0[1] + uy * (0.015 * L) - ny * (0.02 * L * sign)
    
    cp2_x = c_x - ux * (bulb_w * 0.5) + nx * (h * 0.35)
    cp2_y = c_y - uy * (bulb_w * 0.5) + ny * (h * 0.35)
    
    pt_bl = (c_x - ux * (bulb_w * 0.5) + nx * (h * 0.7), c_y - uy * (bulb_w * 0.5) + ny * (h * 0.7))
    
    cp3_x = c_x - ux * (bulb_w * 0.42) + nx * (h * 1.06)
    cp3_y = c_y - uy * (bulb_w * 0.42) + ny * (h * 1.06)
    
    cp4_x = c_x + ux * (bulb_w * 0.42) + nx * (h * 1.06)
    cp4_y = c_y + uy * (bulb_w * 0.42) + ny * (h * 1.06)
    
    pt_br = (c_x + ux * (bulb_w * 0.5) + nx * (h * 0.7), c_y + uy * (bulb_w * 0.5) + ny * (h * 0.7))
    
    cp5_x = c_x + ux * (bulb_w * 0.5) + nx * (h * 0.35)
    cp5_y = c_y + uy * (bulb_w * 0.5) + ny * (h * 0.35)
    
    cp6_x = pt_s1[0] - ux * (0.015 * L) - nx * (0.02 * L * sign)
    cp6_y = pt_s1[1] - uy * (0.015 * L) - ny * (0.02 * L * sign)
    
    seg = f'L {pt_s0[0]:.1f} {pt_s0[1]:.1f} '
    seg += f'C {cp1_x:.1f} {cp1_y:.1f}, {cp2_x:.1f} {cp2_y:.1f}, {pt_bl[0]:.1f} {pt_bl[1]:.1f} '
    seg += f'C {cp3_x:.1f} {cp3_y:.1f}, {cp4_x:.1f} {cp4_y:.1f}, {pt_br[0]:.1f} {pt_br[1]:.1f} '
    seg += f'C {cp5_x:.1f} {cp5_y:.1f}, {cp6_x:.1f} {cp6_y:.1f}, {pt_s1[0]:.1f} {pt_s1[1]:.1f} '
    seg += f'L {p1[0]:.1f} {p1[1]:.1f} '
    return seg

W, H = 160.0, 160.0

# 1. MISSION (Top-Left)
p_top = edge_segment((0, 0), (W, 0), is_tab=True, normal=(0, -1), center=0.5)
p_right = edge_segment((W, 0), (W, H), is_tab=True, normal=(1, 0), center=0.5)
p_bottom = edge_segment((W, H), (0, H), is_tab=True, normal=(0, 1), center=0.25)
p_left = edge_segment((0, H), (0, 0), is_tab=False, normal=(-1, 0), center=0.5)
path_mission = f'M 0 0 {p_top} {p_right} {p_bottom} {p_left} Z'

# 2. VISION (Top-Right)
p_v_top = f'L {W} 0 '
p_v_right = edge_segment((W, 0), (W, H), is_tab=False, normal=(1, 0), center=0.5)
p_v_bottom = edge_segment((W, H), (0, H), is_tab=True, normal=(0, 1), center=0.75)
p_v_left = edge_segment((0, H), (0, 0), is_tab=False, normal=(-1, 0), center=0.5)
path_vision = f'M 0 0 {p_v_top} {p_v_right} {p_v_bottom} {p_v_left} Z'

# 3. VALUES (Bottom-Center)
p_val_top_1 = edge_segment((0, 0), (80, 0), is_tab=False, normal=(0, -1), center=0.5, width_ratio=0.56, height_ratio=0.40)
p_val_top_2 = edge_segment((80, 0), (160, 0), is_tab=False, normal=(0, -1), center=0.5, width_ratio=0.56, height_ratio=0.40)
path_values_top = p_val_top_1 + p_val_top_2
p_val_right = edge_segment((W, 0), (W, H), is_tab=True, normal=(1, 0), center=0.5)
p_val_bottom = edge_segment((W, H), (0, H), is_tab=True, normal=(0, 1), center=0.5)
p_val_left = edge_segment((0, H), (0, 0), is_tab=True, normal=(-1, 0), center=0.5)
path_values = f'M 0 0 {path_values_top} {p_val_right} {p_val_bottom} {p_val_left} Z'

print("path_mission =", repr(path_mission))
print("path_vision =", repr(path_vision))
print("path_values =", repr(path_values))

