// This file intentionally left minimal — replace /public/favicon.ico with your own icon.
export const runtime = "edge";

export async function GET() {
  // Redirect to a simple 1x1 gold pixel SVG as favicon
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <rect width="32" height="32" fill="#0a0a0a"/>
    <rect x="8" y="8" width="16" height="16" fill="#FFD700"/>
    <rect x="12" y="12" width="8" height="8" fill="#0a0a0a"/>
    <rect x="14" y="14" width="4" height="4" fill="#FFD700"/>
  </svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
