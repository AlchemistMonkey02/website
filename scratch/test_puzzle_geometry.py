import numpy as np

# Coordinates for 3 pieces that meet at a central junction:
# Canvas width: 500, height: 460
# Junction point J = (250, 210)
# MISSION (top-left):
# Top edge: y = 50, x: 80 to 250 (has top tab at x=165)
# Right edge: x = 250, y: 50 to 210 (vertical seam with Vision!)
#   -> Has tab pointing right into Vision at y=130
# Bottom-right edge: from J=(250, 210) down-left to (165, 330)
#   -> Or horizontal seam with Values!
# Let's write the exact paths.

print('Testing coordinate geometry')

