import { writeFileSync } from 'fs';

// Crear un SVG optimizado para Open Graph
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2563eb"/>
      <stop offset="50%" style="stop-color:#1d4ed8"/>
      <stop offset="100%" style="stop-color:#1e40af"/>
    </linearGradient>
  </defs>
  
  <rect width="1200" height="630" fill="url(#bg)"/>
  
  <g transform="translate(475, 120)">
    <rect width="250" height="250" rx="20" fill="white" opacity="0.98"/>
    <g transform="translate(50, 50)" stroke="#2563eb" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M96 126v-12a24 24 0 0 0-24-24H36a24 24 0 0 0-24 24v12"/>
      <circle cx="60" cy="42" r="24"/>
      <path d="M132 126v-12a24 24 0 0 0-18-23.22"/>
      <path d="M96 18.78a24 24 0 0 1 0 46.44"/>
    </g>
  </g>
  
  <text x="600" y="450" font-family="system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif" font-size="80" font-weight="700" fill="white" text-anchor="middle" letter-spacing="-1">
    CRM Ventas
  </text>
  
  <text x="600" y="520" font-family="system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif" font-size="36" fill="#93c5fd" text-anchor="middle">
    Sistema de Gestión de Pipeline
  </text>
  
  <text x="600" y="580" font-family="system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Arial,sans-serif" font-size="24" fill="#60a5fa" text-anchor="middle">
    React • Vite • TailwindCSS
  </text>
</svg>`;

writeFileSync('public/og-image.svg', svg);
console.log('✓ Imagen OG generada: public/og-image.svg');
