# Test complete SVG puzzle component paths
def get_tab_path(w=160, h=160):
    # Top edge tab (pointing UP):
    top_tab = "L 57.6 0.0 C 59.2 4.8, 52.8 -20.8, 65.6 -32.0 C 72.0 -44.8, 88.0 -44.8, 94.4 -32.0 C 107.2 -20.8, 100.8 4.8, 102.4 0.0 L 160.0 0.0"
    top_flat = "L 160.0 0.0"
    top_socket = "L 57.6 0.0 C 59.2 -4.8, 52.8 20.8, 65.6 32.0 C 72.0 44.8, 88.0 44.8, 94.4 32.0 C 107.2 20.8, 100.8 -4.8, 102.4 0.0 L 160.0 0.0"
    
    # Right edge tab (pointing RIGHT):
    right_tab = "L 160.0 57.6 C 164.8 59.2, 180.8 52.8, 192.0 65.6 C 204.8 72.0, 204.8 88.0, 192.0 94.4 C 180.8 107.2, 164.8 100.8, 160.0 102.4 L 160.0 160.0"
    right_socket = "L 160.0 57.6 C 155.2 59.2, 139.2 52.8, 128.0 65.6 C 115.2 72.0, 115.2 88.0, 128.0 94.4 C 139.2 107.2, 155.2 100.8, 160.0 102.4 L 160.0 160.0"
    right_flat = "L 160.0 160.0"

    # Bottom edge tab (pointing DOWN):
    bottom_tab = "L 102.4 160.0 C 100.8 164.8, 107.2 180.8, 94.4 192.0 C 88.0 204.8, 72.0 204.8, 65.6 192.0 C 52.8 180.8, 59.2 164.8, 57.6 160.0 L 0.0 160.0"
    bottom_socket = "L 102.4 160.0 C 100.8 155.2, 107.2 139.2, 94.4 128.0 C 88.0 115.2, 72.0 115.2, 65.6 128.0 C 52.8 139.2, 59.2 155.2, 57.6 160.0 L 0.0 160.0"
    bottom_flat = "L 0.0 160.0"

    # Left edge tab (pointing LEFT):
    left_tab = "L 0.0 102.4 C -4.8 100.8, -20.8 107.2, -32.0 94.4 C -44.8 88.0, -44.8 72.0, -32.0 65.6 C -20.8 52.8, -4.8 59.2, 0.0 57.6 L 0.0 0.0"
    left_socket = "L 0.0 102.4 C 4.8 100.8, 20.8 107.2, 32.0 94.4 C 44.8 88.0, 44.8 72.0, 32.0 65.6 C 20.8 52.8, 4.8 59.2, 0.0 57.6 L 0.0 0.0"
    left_flat = "L 0.0 0.0"

    # Piece 1: MISSION (top: tab, right: tab, bottom: tab, left: socket)
    mission_path = f"M 0 0 {top_tab} {right_tab} {bottom_tab} {left_socket} Z"

    # Piece 2: VISION (top: flat, right: socket, bottom: tab, left: socket)
    vision_path = f"M 0 0 {top_flat} {right_socket} {bottom_tab} {left_socket} Z"

    # Piece 3: VALUES (top: socket, right: tab, bottom: tab, left: tab)
    values_path = f"M 0 0 {top_socket} {right_tab} {bottom_tab} {left_tab} Z"

    return mission_path, vision_path, values_path

m_p, v_p, val_p = get_tab_path()
print("Mission Path Valid:", len(m_p) > 50)
print("Vision Path Valid:", len(v_p) > 50)
print("Values Path Valid:", len(val_p) > 50)

