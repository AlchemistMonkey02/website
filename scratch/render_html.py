import math
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from generate_triad_preview import path_mission, path_vision, path_values

html_content = f'''<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ background: #0E173C; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; font-family: sans-serif; }}
    .container {{ background: #162044; padding: 40px; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); text-align: center; border: 1px solid rgba(255,255,255,0.1); }}
    svg {{ overflow: visible; }}
    h1 {{ font-size: 24px; margin-bottom: 20px; }}
  </style>
</head>
<body>
  <div class="container">
    <h1>VenturesNodes Triad Puzzle (100% Interlocked)</h1>
    <svg width="440" height="400" viewBox="0 0 440 400">
      <defs>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.45"/>
        </filter>
        <linearGradient id="g-mission" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F43F5E"/>
          <stop offset="100%" stop-color="#BE123C"/>
        </linearGradient>
        <linearGradient id="g-vision" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
        <linearGradient id="g-values" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34D399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>

      <!-- MISSION: (40, 20) -->
      <g transform="translate(40, 20)" filter="url(#shadow)">
        <path d="{path_mission}" fill="url(#g-mission)" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
        <text x="80" y="80" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">MISSION</text>
        <text x="80" y="98" fill="rgba(255,255,255,0.8)" font-size="10" font-weight="700" text-anchor="middle">EXECUTION &amp; DPR</text>
      </g>

      <!-- VISION: (200, 20) -->
      <g transform="translate(200, 20)" filter="url(#shadow)">
        <path d="{path_vision}" fill="url(#g-vision)" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
        <text x="80" y="80" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">VISION</text>
        <text x="80" y="98" fill="rgba(255,255,255,0.8)" font-size="10" font-weight="700" text-anchor="middle">STRATEGIC FORESIGHT</text>
      </g>

      <!-- VALUES: (120, 180) -->
      <g transform="translate(120, 180)" filter="url(#shadow)">
        <path d="{path_values}" fill="url(#g-values)" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
        <text x="80" y="90" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">VALUES</text>
        <text x="80" y="108" fill="rgba(255,255,255,0.8)" font-size="10" font-weight="700" text-anchor="middle">FOUNDER INTEGRITY</text>
      </g>

      <!-- CENTRAL MEETING JOINT SEAL (200, 180) -->
      <g transform="translate(200, 180)">
        <circle cx="0" cy="0" r="28" fill="#FFFFFF" stroke="#0E173C" stroke-width="3.5" filter="url(#shadow)"/>
        <circle cx="0" cy="0" r="21" fill="#0E173C"/>
        <circle cx="0" cy="0" r="16" fill="none" stroke="#0493B1" stroke-width="1.5" stroke-dasharray="2 2"/>
        <text x="0" y="5" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" letter-spacing="1">VN</text>
      </g>
    </svg>
  </div>
</body>
</html>
'''

with open('public/puzzle-triad-preview.html', 'w', encoding='utf-8') as f:
    f.write(html_content)
print("Successfully generated public/puzzle-triad-preview.html")
