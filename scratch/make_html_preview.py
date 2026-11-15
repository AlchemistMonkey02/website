import cv2
import numpy as np

# Let's write an HTML test file with these exact 3 SVG pieces and view it
html = '''<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body {
    background: #0E173C;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    font-family: system-ui, -apple-system, sans-serif;
  }
  .quote-box {
    max-width: 800px;
    margin-bottom: 40px;
    padding: 30px;
    border-radius: 24px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: white;
    text-align: center;
    box-shadow: 0 20px 50px rgba(0,0,0,0.3);
  }
  .quote-text {
    font-size: 26px;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: -0.5px;
  }
  .highlight-vision { color: #F59E0B; }
  .highlight-mission { color: #0493B1; }
  .highlight-values { color: #10B981; }
  .highlight-vn { color: #FFFFFF; text-decoration: underline; text-decoration-color: #0493B1; }
  
  .puzzle-container {
    position: relative;
    width: 480px;
    height: 440px;
  }
</style>
</head>
<body>
  <div class="quote-box">
    <div class="quote-text">
      “Where <span class="highlight-vision">Vision</span> meets <span class="highlight-mission">Mission</span>, and Mission aligns with <span class="highlight-values">Values</span> — <span class="highlight-vn">VenturesNodes</span> becomes your steadfast business support.”
    </div>
  </div>

  <div class="puzzle-container">
    <svg width="480" height="440" viewBox="0 0 480 440" style="overflow: visible;">
      <defs>
        <!-- Drop Shadow -->
        <filter id="puzzle-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#000000" flood-opacity="0.35"/>
        </filter>

        <!-- Mission Gradient: Vibrant Cyan / Sapphire -->
        <linearGradient id="grad-mission" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#06B6D4"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>

        <!-- Vision Gradient: Deep Navy / Midnight Blue -->
        <linearGradient id="grad-vision" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1E3A8A"/>
          <stop offset="100%" stop-color="#0E173C"/>
        </linearGradient>

        <!-- Values Gradient: Sovereign Gold / Emerald -->
        <linearGradient id="grad-values" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="100%" stop-color="#047857"/>
        </linearGradient>
      </defs>

      <!-- Assembled Pieces -->
      <!-- Piece 1: MISSION at (60, 40) -->
      <g transform="translate(60, 40)" filter="url(#puzzle-shadow)">
        <path d="M 0 0 L 57.6 0.0 C 59.2 4.8, 52.8 -20.8, 65.6 -32.0 C 72.0 -44.8, 88.0 -44.8, 94.4 -32.0 C 107.2 -20.8, 100.8 4.8, 102.4 0.0 L 160.0 0.0 L 160.0 57.6 C 155.2 59.2, 180.8 52.8, 192.0 65.6 C 204.8 72.0, 204.8 88.0, 192.0 94.4 C 180.8 107.2, 155.2 100.8, 160.0 102.4 L 160.0 160.0 L 102.4 160.0 C 100.8 155.2, 107.2 180.8, 94.4 192.0 C 88.0 204.8, 72.0 204.8, 65.6 192.0 C 52.8 180.8, 59.2 155.2, 57.6 160.0 L 0.0 160.0 L 0.0 102.4 C -4.8 100.8, 20.8 107.2, 32.0 94.4 C 44.8 88.0, 44.8 72.0, 32.0 65.6 C 20.8 52.8, -4.8 59.2, 0.0 57.6 L 0.0 0.0 Z" 
              fill="url(#grad-mission)" stroke="rgba(255,255,255,0.3)" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="80" y="86" fill="white" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">MISSION</text>
        <text x="80" y="104" fill="rgba(255,255,255,0.75)" font-size="10" font-weight="600" text-anchor="middle">Execution &amp; DPR</text>
      </g>

      <!-- Piece 2: VISION at (220, 40) -->
      <g transform="translate(220, 40)" filter="url(#puzzle-shadow)">
        <path d="M 0 0 L 160.0 0.0 L 160.0 57.6 C 164.8 59.2, 139.2 52.8, 128.0 65.6 C 115.2 72.0, 115.2 88.0, 128.0 94.4 C 139.2 107.2, 164.8 100.8, 160.0 102.4 L 160.0 160.0 L 102.4 160.0 C 100.8 155.2, 107.2 180.8, 94.4 192.0 C 88.0 204.8, 72.0 204.8, 65.6 192.0 C 52.8 180.8, 59.2 155.2, 57.6 160.0 L 0.0 160.0 L 0.0 102.4 C -4.8 100.8, 20.8 107.2, 32.0 94.4 C 44.8 88.0, 44.8 72.0, 32.0 65.6 C 20.8 52.8, -4.8 59.2, 0.0 57.6 L 0.0 0.0 Z" 
              fill="url(#grad-vision)" stroke="rgba(255,255,255,0.3)" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="80" y="86" fill="white" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">VISION</text>
        <text x="80" y="104" fill="rgba(255,255,255,0.75)" font-size="10" font-weight="600" text-anchor="middle">Strategic Foresight</text>
      </g>

      <!-- Piece 3: VALUES at (60, 200) -->
      <g transform="translate(60, 200)" filter="url(#puzzle-shadow)">
        <path d="M 0 0 L 57.6 0.0 C 59.2 -4.8, 52.8 20.8, 65.6 32.0 C 72.0 44.8, 88.0 44.8, 94.4 32.0 C 107.2 20.8, 100.8 -4.8, 102.4 0.0 L 160.0 0.0 L 160.0 57.6 C 155.2 59.2, 180.8 52.8, 192.0 65.6 C 204.8 72.0, 204.8 88.0, 192.0 94.4 C 180.8 107.2, 155.2 100.8, 160.0 102.4 L 160.0 160.0 L 102.4 160.0 C 100.8 155.2, 107.2 180.8, 94.4 192.0 C 88.0 204.8, 72.0 204.8, 65.6 192.0 C 52.8 180.8, 59.2 155.2, 57.6 160.0 L 0.0 160.0 L 0.0 102.4 C 4.8 100.8, -20.8 107.2, -32.0 94.4 C -44.8 88.0, -44.8 72.0, -32.0 65.6 C -20.8 52.8, 4.8 59.2, 0.0 57.6 L 0.0 0.0 Z" 
              fill="url(#grad-values)" stroke="rgba(255,255,255,0.3)" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="80" y="86" fill="white" font-size="16" font-weight="900" text-anchor="middle" letter-spacing="1">VALUES</text>
        <text x="80" y="104" fill="rgba(255,255,255,0.75)" font-size="10" font-weight="600" text-anchor="middle">Founder Integrity</text>
      </g>

      <!-- Center Joint Energy Core: VenturesNodes Emblem -->
      <g transform="translate(220, 200)">
        <circle cx="0" cy="0" r="28" fill="#0E173C" stroke="#0493B1" stroke-width="3" filter="drop-shadow(0 0 12px rgba(4,147,177,0.6))"/>
        <text x="0" y="5" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" letter-spacing="0.5">VN</text>
      </g>
    </svg>
  </div>
</body>
</html>'''

with open('public/puzzle-test-preview.html', 'w', encoding='utf-8') as f:
    f.write(html)
print('Saved public/puzzle-test-preview.html')

