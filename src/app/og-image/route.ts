export const runtime = "edge";

export async function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="bg" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stop-color="#1a1500"/>
        <stop offset="100%" stop-color="#0a0a0a"/>
      </radialGradient>
    </defs>
    <!-- Background -->
    <rect width="1200" height="630" fill="url(#bg)"/>

    <!-- Grid lines -->
    <g stroke="rgba(255,215,0,0.05)" stroke-width="1">
      <line x1="0" y1="0" x2="1200" y2="0"/>
      <line x1="0" y1="50" x2="1200" y2="50"/>
      <line x1="0" y1="100" x2="1200" y2="100"/>
      <line x1="0" y1="150" x2="1200" y2="150"/>
      <line x1="0" y1="200" x2="1200" y2="200"/>
      <line x1="0" y1="250" x2="1200" y2="250"/>
      <line x1="0" y1="300" x2="1200" y2="300"/>
      <line x1="0" y1="350" x2="1200" y2="350"/>
      <line x1="0" y1="400" x2="1200" y2="400"/>
      <line x1="0" y1="450" x2="1200" y2="450"/>
      <line x1="0" y1="500" x2="1200" y2="500"/>
      <line x1="0" y1="550" x2="1200" y2="550"/>
      <line x1="0" y1="600" x2="1200" y2="600"/>
    </g>

    <!-- Gold border -->
    <rect x="20" y="20" width="1160" height="590" fill="none" stroke="#FFD700" stroke-width="2"/>
    <rect x="24" y="24" width="1152" height="582" fill="none" stroke="rgba(255,215,0,0.2)" stroke-width="1"/>

    <!-- Corner pixels -->
    <rect x="20" y="20" width="12" height="12" fill="#FFD700"/>
    <rect x="1168" y="20" width="12" height="12" fill="#FFD700"/>
    <rect x="20" y="598" width="12" height="12" fill="#FFD700"/>
    <rect x="1168" y="598" width="12" height="12" fill="#FFD700"/>

    <!-- Title -->
    <text x="600" y="220" font-family="monospace" font-size="80" font-weight="bold" fill="#FFD700" text-anchor="middle" letter-spacing="8">RETRO ROGUES</text>

    <!-- Subtitle -->
    <text x="600" y="290" font-family="monospace" font-size="24" fill="rgba(255,255,255,0.5)" text-anchor="middle" letter-spacing="4">888 PIXEL ART ROGUES ON ETHEREUM</text>

    <!-- Divider -->
    <rect x="400" y="320" width="400" height="2" fill="rgba(255,215,0,0.4)"/>

    <!-- Stats row -->
    <text x="300" y="390" font-family="monospace" font-size="32" fill="#FFD700" text-anchor="middle">888</text>
    <text x="300" y="415" font-family="monospace" font-size="14" fill="rgba(255,255,255,0.35)" text-anchor="middle" letter-spacing="2">SUPPLY</text>

    <text x="500" y="390" font-family="monospace" font-size="32" fill="#FFD700" text-anchor="middle">RRGZ</text>
    <text x="500" y="415" font-family="monospace" font-size="14" fill="rgba(255,255,255,0.35)" text-anchor="middle" letter-spacing="2">SYMBOL</text>

    <text x="700" y="390" font-family="monospace" font-size="32" fill="#FFD700" text-anchor="middle">ETH</text>
    <text x="700" y="415" font-family="monospace" font-size="14" fill="rgba(255,255,255,0.35)" text-anchor="middle" letter-spacing="2">CHAIN</text>

    <text x="900" y="390" font-family="monospace" font-size="32" fill="#FFD700" text-anchor="middle">FREE</text>
    <text x="900" y="415" font-family="monospace" font-size="14" fill="rgba(255,255,255,0.35)" text-anchor="middle" letter-spacing="2">TEAM MINT</text>

    <!-- Live badge -->
    <rect x="490" y="460" width="220" height="44" fill="rgba(255,215,0,0.12)" rx="2"/>
    <rect x="490" y="460" width="220" height="44" fill="none" stroke="rgba(255,215,0,0.4)" stroke-width="1" rx="2"/>
    <circle cx="520" cy="482" r="6" fill="#FFD700"/>
    <text x="600" y="489" font-family="monospace" font-size="16" fill="#FFD700" text-anchor="middle" letter-spacing="2">MINTING LIVE</text>

    <!-- RRGZ symbol bottom -->
    <text x="600" y="560" font-family="monospace" font-size="16" fill="rgba(255,215,0,0.3)" text-anchor="middle" letter-spacing="6">STAY ROGUE</text>
  </svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
