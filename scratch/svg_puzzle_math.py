import numpy as np

# Let's create ultra-clean, exact SVG paths for the 3 pieces.
# Base size: 160 x 160.
# Corner radius: 12.
# Tab parameters:
# Neck width = 28 (from 66 to 94)
# Tab height = 26 (from 0 to -26 or 160 to 186)
# Head width = 50 (from 55 to 105)

def get_tab_curves(sign=1.0):
    # sign = 1.0 for convex tab pointing outward (+normal)
    # sign = -1.0 for concave socket pointing inward (-normal)
    # Along an edge from 0 to 160:
    # Corner from 0 to 12.
    # Straight from 12 to 56.
    # Tab curve:
    # starts at 56, ends at 104.
    # Straight from 104 to 148.
    # Corner from 148 to 160.
    pass

print('SVG path math module')

