import math
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.path import Path
import matplotlib.patches as patches

import re

def parse_svg_path(path_str):
    tokens = re.findall(r'[A-Za-z]|[-+]?[0-9]*\.?[0-9]+', path_str)
    verts = []
    codes = []
    i = 0
    curr = [0, 0]
    while i < len(tokens):
        cmd = tokens[i]
        i += 1
        if cmd == 'M':
            curr = [float(tokens[i]), float(tokens[i+1])]
            verts.append(curr)
            codes.append(Path.MOVETO)
            i += 2
        elif cmd == 'L':
            curr = [float(tokens[i]), float(tokens[i+1])]
            verts.append(curr)
            codes.append(Path.LINETO)
            i += 2
        elif cmd == 'C':
            p1 = [float(tokens[i]), float(tokens[i+1])]
            p2 = [float(tokens[i+2]), float(tokens[i+3])]
            curr = [float(tokens[i+4]), float(tokens[i+5])]
            verts.extend([p1, p2, curr])
            codes.extend([Path.CURVE4, Path.CURVE4, Path.CURVE4])
            i += 6
        elif cmd == 'Z':
            verts.append([0, 0])
            codes.append(Path.CLOSEPOLY)
    return Path(verts, codes)

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from generate_triad_preview import path_mission, path_vision, path_values

fig, ax = plt.subplots(figsize=(8, 7), facecolor='#0E173C')
ax.set_facecolor('#0E173C')

# MISSION: offset (40, 20)
p_m = parse_svg_path(path_mission)
v_m = p_m.vertices + np.array([40, 20])
patch_m = patches.PathPatch(Path(v_m, p_m.codes), facecolor='#F43F5E', edgecolor='white', lw=2)
ax.add_patch(patch_m)

# VISION: offset (200, 20)
p_v = parse_svg_path(path_vision)
v_v = p_v.vertices + np.array([200, 20])
patch_v = patches.PathPatch(Path(v_v, p_v.codes), facecolor='#FBBF24', edgecolor='white', lw=2)
ax.add_patch(patch_v)

# VALUES: offset (120, 180)
p_val = parse_svg_path(path_values)
v_val = p_val.vertices + np.array([120, 180])
patch_val = patches.PathPatch(Path(v_val, p_val.codes), facecolor='#34D399', edgecolor='white', lw=2)
ax.add_patch(patch_val)

# Add Labels
ax.text(120, 95, "MISSION", color="white", fontsize=14, fontweight='bold', ha='center', va='center')
ax.text(280, 95, "VISION", color="white", fontsize=14, fontweight='bold', ha='center', va='center')
ax.text(200, 265, "VALUES", color="white", fontsize=14, fontweight='bold', ha='center', va='center')

# Central joint
circle = plt.Circle((200, 180), 18, color='#0E173C', ec='#0493B1', lw=3, zorder=10)
ax.add_patch(circle)
ax.text(200, 180, "VN", color="white", fontsize=9, fontweight='bold', ha='center', va='center', zorder=11)

ax.set_xlim(0, 400)
ax.set_ylim(360, 0) # invert Y for screen coords
ax.axis('off')
plt.tight_layout()
plt.savefig('scratch/triad_puzzle_rendered.png', dpi=150)
print('Saved scratch/triad_puzzle_rendered.png successfully!')

