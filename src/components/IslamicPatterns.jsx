import React from 'react';

/**
 * Koleksi Ornamen & Ilustrasi Kartun Vektor Inline SVG (Bebas CORS & Tajam saat Cetak):
 * - ketupat-cute: Karakter Ketupat Senyum berpipi merah
 * - chibi: Karakter Chibi Anak Muslim (anak berpeci & berhijab)
 * - dino: Dinosaurus hijau lucu bertopi peci memegang ketupat
 * - balloon-mosque: Masjid kartun warna-warni & balon udara
 * - moon-stars: Bulan sabit tersenyum, pelangi mini & bintang berkedip
 * - treats: Toples kue nastar, permen lolipop & gelas sirup
 * - lantern-cute: Lentera warna-warni bergaya kartun
 * - botanical: Ranting daun & bunga daisy mini
 * - star8: Geometris islami bintang 8
 * - mosque: Siluet kubah masjid elegan
 * - none: Polos
 */
export function EnvelopeOrnamentSVG({
  patternId,
  type = 'ketupat-cute',
  color = '#16a34a',
  opacity = 0.92,
  scale = 1,
}) {
  if (!type || type === 'none' || opacity <= 0) return null;

  const safeId = `orn-${patternId}-${type}`;
  const s = Math.max(0.5, Math.min(1.8, scale));

  // === 1. KARAKTER KETUPAT SENYUM ===
  if (type === 'ketupat-cute') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,140) scale(${0.8 + s * 0.2}) translate(-100,-140)`}>
          {/* Taburan bintang & titik warna-warni */}
          <circle cx="28" cy="40" r="4" fill="#f97316" opacity="0.55" />
          <circle cx="172" cy="54" r="5" fill="#22c55e" opacity="0.45" />
          <circle cx="34" cy="222" r="4.5" fill="#ef4444" opacity="0.4" />
          <circle cx="166" cy="236" r="4" fill="#38bdf8" opacity="0.55" />
          <path d="M168 24 L170 30 L176 32 L170 34 L168 40 L166 34 L160 32 L166 30 Z" fill="#f59e0b" opacity="0.7" />
          <path d="M26 118 L27.5 122 L31.5 123.5 L27.5 125 L26 129 L24.5 125 L20.5 123.5 L24.5 122 Z" fill="#ec4899" opacity="0.65" />

          {/* Ketupat mini kiri bawah */}
          <g transform="translate(36,246) rotate(-14)">
            <path d="M0 -24 L0 -15" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="0,-16 16,0 0,16 -16,0" fill="#4ade80" stroke="#14532d" strokeWidth="2" strokeLinejoin="round" />
            <line x1="-8" y1="-8" x2="8" y2="8" stroke="#15803d" strokeWidth="1.2" opacity="0.55" />
            <line x1="-8" y1="8" x2="8" y2="-8" stroke="#15803d" strokeWidth="1.2" opacity="0.55" />
            <circle cx="-4.5" cy="-1" r="1.7" fill="#14532d" />
            <circle cx="4.5" cy="-1" r="1.7" fill="#14532d" />
            <circle cx="-7.5" cy="2" r="2" fill="#fb7185" opacity="0.8" />
            <circle cx="7.5" cy="2" r="2" fill="#fb7185" opacity="0.8" />
            <path d="M-3 3.5 Q0 6.5 3 3.5" fill="none" stroke="#14532d" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Ketupat utama kanan bawah */}
          <g transform="translate(160,238) rotate(12) scale(1.15)">
            <path d="M0 -25 L0 -16" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
            <polygon points="0,-16 17,0 0,17 -17,0" fill="#22c55e" stroke="#14532d" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="0,-11 11,0 0,11 -11,0" fill="#86efac" opacity="0.45" />
            {/* Tangan melambai */}
            <path d="M15 -2 Q22 -8 24 -14" fill="none" stroke="#14532d" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M-15 2 Q-21 4 -22 9" fill="none" stroke="#14532d" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="-5" cy="-1" r="1.9" fill="#14532d" />
            <circle cx="5" cy="-1" r="1.9" fill="#14532d" />
            <circle cx="-4.2" cy="-1.7" r="0.7" fill="#ffffff" />
            <circle cx="5.8" cy="-1.7" r="0.7" fill="#ffffff" />
            <circle cx="-8.5" cy="2.5" r="2.2" fill="#fb7185" opacity="0.85" />
            <circle cx="8.5" cy="2.5" r="2.2" fill="#fb7185" opacity="0.85" />
            <path d="M-3.5 4 Q0 7.5 3.5 4" fill="none" stroke="#14532d" strokeWidth="1.5" strokeLinecap="round" />
            {/* Pita bawah */}
            <path d="M-3 17 L-8 26 M3 17 L8 26" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Bendera segitiga warna-warni di bagian atas */}
          <path d="M0 10 Q100 32 200 10" fill="none" stroke="#78350f" strokeWidth="1.2" opacity="0.35" />
          <polygon points="18,14 34,17 24,30" fill="#f97316" />
          <polygon points="52,20 68,21 60,34" fill="#22c55e" />
          <polygon points="132,21 148,20 140,34" fill="#ec4899" />
          <polygon points="166,17 182,14 176,30" fill="#38bdf8" />
        </g>
      </svg>
    );
  }

  // === 2. KARAKTER CHIBI ANAK MUSLIM ===
  if (type === 'chibi') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,280) scale(${0.8 + s * 0.2}) translate(-100,-280)`}>
          {/* Awan lembut & hati mini */}
          <circle cx="28" cy="40" r="14" fill="#ffffff" opacity="0.45" />
          <circle cx="42" cy="36" r="10" fill="#ffffff" opacity="0.45" />
          <circle cx="170" cy="44" r="13" fill="#ffffff" opacity="0.45" />
          <circle cx="156" cy="40" r="9" fill="#ffffff" opacity="0.45" />
          <path d="M100 28 C96 22 88 26 93 33 L100 40 L107 33 C112 26 104 22 100 28 Z" fill="#fb7185" opacity="0.7" />

          {/* Anak Laki-laki Berpeci (Kiri Bawah) */}
          <g transform="translate(46,248)">
            <rect x="-14" y="2" width="28" height="30" rx="10" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.6" />
            <rect x="-4" y="6" width="8" height="10" rx="2" fill="#e0f2fe" />
            <circle cx="0" cy="-12" r="17" fill="#fde6c4" stroke="#7c2d12" strokeWidth="1.6" />
            <path d="M-15 -22 L15 -22 L12 -33 Q0 -36 -12 -33 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.4" />
            <rect x="-15" y="-23" width="30" height="3" rx="1" fill="#facc15" />
            <circle cx="-5.5" cy="-11" r="2" fill="#431407" />
            <circle cx="5.5" cy="-11" r="2" fill="#431407" />
            <circle cx="-9.5" cy="-7.5" r="2.6" fill="#fda4af" opacity="0.8" />
            <circle cx="9.5" cy="-7.5" r="2.6" fill="#fda4af" opacity="0.8" />
            <path d="M-4 -6 Q0 -2 4 -6" fill="none" stroke="#431407" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="8" y="4" width="14" height="18" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.3" transform="rotate(14 15 13)" />
          </g>

          {/* Anak Perempuan Berhijab (Kanan Bawah) */}
          <g transform="translate(154,248)">
            <path d="M-21 -12 Q-21 -34 0 -34 Q21 -34 21 -12 L23 28 L-23 28 Z" fill="#f472b6" stroke="#831843" strokeWidth="1.6" />
            <circle cx="0" cy="-12" r="14" fill="#fde6c4" stroke="#7c2d12" strokeWidth="1.4" />
            <circle cx="-4.8" cy="-12" r="1.9" fill="#431407" />
            <circle cx="4.8" cy="-12" r="1.9" fill="#431407" />
            <circle cx="-8.2" cy="-8.5" r="2.3" fill="#fda4af" opacity="0.85" />
            <circle cx="8.2" cy="-8.5" r="2.3" fill="#fda4af" opacity="0.85" />
            <path d="M-3.5 -7 Q0 -3.5 3.5 -7" fill="none" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="11" cy="-25" r="3" fill="#fde047" />
            <polygon points="-16,2 -9,9 -16,16 -23,9" fill="#4ade80" stroke="#14532d" strokeWidth="1.3" />
          </g>
        </g>
      </svg>
    );
  }

  // === 3. DINOSAURUS LUCU BERTOPI PECI ===
  if (type === 'dino') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,280) scale(${0.8 + s * 0.2}) translate(-100,-280)`}>
          <ellipse cx="18" cy="24" rx="22" ry="9" transform="rotate(30 18 24)" fill="#22c55e" opacity="0.4" />
          <ellipse cx="182" cy="28" rx="22" ry="9" transform="rotate(-30 182 28)" fill="#facc15" opacity="0.45" />
          <circle cx="34" cy="70" r="4" fill="#fb923c" opacity="0.6" />
          <circle cx="166" cy="84" r="3.5" fill="#facc15" opacity="0.7" />

          <g transform="translate(52,248)">
            <circle cx="-18" cy="0" r="4.5" fill="#fb923c" />
            <circle cx="-21" cy="10" r="4" fill="#fb923c" />
            <circle cx="-19" cy="20" r="3.5" fill="#fb923c" />
            <path d="M-28 24 Q-16 14 -12 4 Q-12 -14 4 -14 Q18 -14 18 0 Q18 28 2 30 L-22 30 Z" fill="#4ade80" stroke="#14532d" strokeWidth="1.8" strokeLinejoin="round" />
            <ellipse cx="6" cy="14" rx="8" ry="12" fill="#fef9c3" />
            <ellipse cx="8" cy="-16" rx="16" ry="13" fill="#4ade80" stroke="#14532d" strokeWidth="1.8" />
            <path d="M-4 -27 L18 -27 L16 -36 Q7 -38 -2 -36 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.3" />
            <line x1="-4" y1="-28" x2="18" y2="-28" stroke="#facc15" strokeWidth="2" />
            <circle cx="13" cy="-17" r="2.2" fill="#14532d" />
            <circle cx="13.7" cy="-17.7" r="0.8" fill="#ffffff" />
            <circle cx="9" cy="-12" r="2.4" fill="#fb7185" opacity="0.75" />
            <path d="M12 -11 Q17 -8 21 -12" fill="none" stroke="#14532d" strokeWidth="1.5" strokeLinecap="round" />
            <polygon points="24,6 31,13 24,20 17,13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.4" />
          </g>

          <g transform="translate(158,248)">
            <ellipse cx="0" cy="4" rx="13" ry="16" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
            <path d="M-12 2 L-5 -2 L0 4 L6 -2 L12 2" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-5" cy="-6" r="2" fill="#fb923c" opacity="0.7" />
            <circle cx="5" cy="11" r="2.2" fill="#4ade80" opacity="0.7" />
          </g>
        </g>
      </svg>
    );
  }

  // === 4. MASJID & BALON UDARA WARNA-WARNI ===
  if (type === 'balloon-mosque') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,140) scale(${0.8 + s * 0.2}) translate(-100,-140)`}>
          <path d="M14 58 Q14 44 28 44 Q32 34 46 36 Q58 36 58 48 Q68 48 68 58 Z" fill="#ffffff" opacity="0.7" />
          <path d="M132 72 Q132 60 144 60 Q148 52 160 54 Q170 54 170 64 Q180 64 180 72 Z" fill="#ffffff" opacity="0.65" />

          <g transform="translate(32,96)">
            <ellipse cx="0" cy="0" rx="14" ry="17" fill="#fb7185" stroke="#881337" strokeWidth="1.3" />
            <path d="M-5 -16 Q0 0 -5 16 M5 -16 Q0 0 5 16" fill="none" stroke="#fef08a" strokeWidth="2.4" />
            <line x1="-4" y1="16" x2="-3" y2="23" stroke="#78350f" strokeWidth="1" />
            <line x1="4" y1="16" x2="3" y2="23" stroke="#78350f" strokeWidth="1" />
            <rect x="-5" y="23" width="10" height="7" rx="1.5" fill="#d97706" />
          </g>

          <g transform="translate(166,46) scale(0.85)">
            <ellipse cx="0" cy="0" rx="14" ry="17" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
            <path d="M-5 -16 Q0 0 -5 16 M5 -16 Q0 0 5 16" fill="none" stroke="#fde047" strokeWidth="2.4" />
            <line x1="-4" y1="16" x2="-3" y2="23" stroke="#78350f" strokeWidth="1" />
            <line x1="4" y1="16" x2="3" y2="23" stroke="#78350f" strokeWidth="1" />
            <rect x="-5" y="23" width="10" height="7" rx="1.5" fill="#b45309" />
          </g>

          <g transform="translate(0,210)">
            <rect x="18" y="18" width="14" height="52" fill="#f9a8d4" stroke="#831843" strokeWidth="1.2" />
            <path d="M16 18 Q25 2 34 18 Z" fill="#facc15" stroke="#a16207" strokeWidth="1.2" />
            <rect x="168" y="18" width="14" height="52" fill="#6ee7b7" stroke="#065f46" strokeWidth="1.2" />
            <path d="M166 18 Q175 2 184 18 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="1.2" />
            <path d="M36 46 Q52 20 68 46 Z" fill="#facc15" />
            <path d="M132 46 Q148 20 164 46 Z" fill="#f472b6" />
            <path d="M62 46 Q62 8 100 -2 Q138 8 138 46 Z" fill="#2dd4bf" stroke="#0f766e" strokeWidth="1.4" />
            <rect x="98.5" y="-12" width="3" height="12" fill="#f59e0b" />
            <circle cx="100" cy="-14" r="3" fill="#facc15" />
            <rect x="0" y="44" width="200" height="28" fill="#ffffff" opacity="0.5" />
            <path d="M88 72 L88 54 Q100 44 112 54 L112 72 Z" fill="#0f766e" opacity="0.5" />
          </g>
        </g>
      </svg>
    );
  }

  // === 5. BULAN SABIT SENYUM, PELANGI & BINTANG KARTUN ===
  if (type === 'moon-stars') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,140) scale(${0.8 + s * 0.2}) translate(-100,-140)`}>
          <g transform="translate(36,246)">
            <path d="M-26 10 A26 26 0 0 1 26 10" fill="none" stroke="#f472b6" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M-21 10 A21 21 0 0 1 21 10" fill="none" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M-16 10 A16 16 0 0 1 16 10" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="-26" cy="12" r="7" fill="#ffffff" />
            <circle cx="26" cy="12" r="7" fill="#ffffff" />
          </g>

          <g transform="translate(158,52)">
            <path
              d="M0 -22 C-16 -20 -26 -5 -22 11 C-18 27 -2 36 14 31 C4 28 -4 19 -5 7 C-6 -5 -4 -15 0 -22 Z"
              fill="#fde047"
              stroke="#ca8a04"
              strokeWidth="1.6"
            />
            <path d="M-14 4 Q-11 8 -8 4" fill="none" stroke="#854d0e" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="-13" cy="10" r="2.2" fill="#fb7185" opacity="0.8" />
          </g>

          <path d="M36 42 L39 50 L47 52 L39 55 L36 63 L33 55 L25 52 L33 50 Z" fill="#facc15" />
          <path d="M168 188 L170 194 L176 196 L170 198 L168 204 L166 198 L160 196 L166 194 Z" fill="#f472b6" />
          <path d="M158 232 L161 240 L169 242 L161 245 L158 253 L155 245 L147 242 L155 240 Z" fill="#38bdf8" />
          <circle cx="22" cy="112" r="3" fill="#a78bfa" />
          <circle cx="178" cy="116" r="3.5" fill="#fde047" />
          <circle cx="100" cy="24" r="2.6" fill="#fb7185" />
          <circle cx="122" cy="252" r="3" fill="#4ade80" />
        </g>
      </svg>
    );
  }

  // === 6. TOPLES KUE NASTAR, PERMEN & SIRUP ===
  if (type === 'treats') {
    const size = 66 * s;
    return (
      <svg className="pointer-events-none absolute inset-0 h-full w-full" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={safeId} width={size} height={size} patternUnits="userSpaceOnUse">
            <g opacity={opacity} transform={`scale(${s})`}>
              <circle cx="18" cy="18" r="8" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
              <ellipse cx="18" cy="15" rx="2.5" ry="1.4" fill="#78350f" />
              <g transform="translate(48,22) rotate(22)">
                <line x1="0" y1="7" x2="0" y2="20" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="0" cy="0" r="8" fill="#f472b6" stroke="#be185d" strokeWidth="1.1" />
                <path d="M-4 0 A4 4 0 1 1 4 0 A2 2 0 1 1 0 0" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <g transform="translate(22,48)">
                <polygon points="-6,-6 6,-6 4.5,8 -4.5,8" fill="#fb7185" stroke="#9f1239" strokeWidth="1.1" />
                <line x1="2" y1="-11" x2="0" y2="-2" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" />
              </g>
              <circle cx="50" cy="52" r="2.2" fill="#facc15" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === 7. LENTERA WARNA-WARNI KARTUN ===
  if (type === 'lantern-cute') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,0) scale(${0.85 + s * 0.15}) translate(-100,0)`}>
          <line x1="34" y1="0" x2="34" y2="30" stroke={color} strokeWidth="1.8" />
          <line x1="166" y1="0" x2="166" y2="42" stroke={color} strokeWidth="1.8" />
          <line x1="100" y1="0" x2="100" y2="16" stroke={color} strokeWidth="1.5" />

          <g transform="translate(34,30)">
            <path d="M-8 6 Q0 -4 8 6 Z" fill="#f59e0b" />
            <rect x="-11" y="6" width="22" height="22" rx="6" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
            <circle cx="0" cy="17" r="4.5" fill="#ffffff" opacity="0.8" />
            <path d="M-5 28 L5 28 L0 35 Z" fill="#f59e0b" />
          </g>

          <g transform="translate(166,42)">
            <path d="M-8 6 Q0 -4 8 6 Z" fill="#ec4899" />
            <rect x="-10" y="6" width="20" height="20" rx="6" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.5" />
            <circle cx="0" cy="16" r="4" fill="#ffffff" opacity="0.85" />
            <path d="M-4 26 L4 26 L0 33 Z" fill="#ec4899" />
          </g>

          <path d="M100 16 C92 17 87 24 88 32 C89 40 96 45 104 44 C98 42 95 37 95 31 C95 25 97 20 100 16 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
          <circle cx="66" cy="24" r="2.2" fill="#38bdf8" />
          <circle cx="134" cy="28" r="2.2" fill="#4ade80" />
        </g>
      </svg>
    );
  }

  // === 8. FLORAL & DAUN ZAITUN + DAISY MINI ===
  if (type === 'botanical') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity={opacity} transform={`translate(100,140) scale(${0.8 + s * 0.2}) translate(-100,-140)`}>
          <g fill="none" stroke={color}>
            <path d="M12 270 Q32 210 22 150 Q16 112 30 74" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="18" cy="240" rx="10" ry="4.5" transform="rotate(-35 18 240)" fill={color} fillOpacity="0.35" />
            <ellipse cx="32" cy="222" rx="11" ry="4.5" transform="rotate(28 32 222)" fill={color} fillOpacity="0.35" />
            <ellipse cx="16" cy="196" rx="10" ry="4.2" transform="rotate(-40 16 196)" fill={color} fillOpacity="0.35" />
            <ellipse cx="34" cy="176" rx="10" ry="4.2" transform="rotate(32 34 176)" fill={color} fillOpacity="0.35" />
            <ellipse cx="14" cy="148" rx="9" ry="4" transform="rotate(-38 14 148)" fill={color} fillOpacity="0.35" />
            <ellipse cx="32" cy="126" rx="9" ry="4" transform="rotate(25 32 126)" fill={color} fillOpacity="0.35" />
          </g>
          <g fill="none" stroke={color} transform="translate(200,0) scale(-1,1)">
            <path d="M12 270 Q32 210 22 150 Q16 112 30 74" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="18" cy="240" rx="10" ry="4.5" transform="rotate(-35 18 240)" fill={color} fillOpacity="0.35" />
            <ellipse cx="32" cy="222" rx="11" ry="4.5" transform="rotate(28 32 222)" fill={color} fillOpacity="0.35" />
            <ellipse cx="16" cy="196" rx="10" ry="4.2" transform="rotate(-40 16 196)" fill={color} fillOpacity="0.35" />
            <ellipse cx="34" cy="176" rx="10" ry="4.2" transform="rotate(32 34 176)" fill={color} fillOpacity="0.35" />
          </g>
          <g transform="translate(172,44)">
            <circle cx="0" cy="-6" r="4" fill="#ffffff" />
            <circle cx="6" cy="0" r="4" fill="#ffffff" />
            <circle cx="0" cy="6" r="4" fill="#ffffff" />
            <circle cx="-6" cy="0" r="4" fill="#ffffff" />
            <circle cx="0" cy="0" r="3.5" fill="#facc15" />
          </g>
          <g transform="translate(28,48) scale(0.8)">
            <circle cx="0" cy="-6" r="4" fill="#ffffff" />
            <circle cx="6" cy="0" r="4" fill="#ffffff" />
            <circle cx="0" cy="6" r="4" fill="#ffffff" />
            <circle cx="-6" cy="0" r="4" fill="#ffffff" />
            <circle cx="0" cy="0" r="3.5" fill="#fb7185" />
          </g>
        </g>
      </svg>
    );
  }

  // === 9. GEOMETRIS ISLAMI (Bintang 8) ===
  if (type === 'star8') {
    const size = 44 * s;
    return (
      <svg className="pointer-events-none absolute inset-0 h-full w-full" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={safeId} width={size} height={size} patternUnits="userSpaceOnUse">
            <g fill="none" stroke={color} strokeWidth={0.9 * s} strokeOpacity={opacity} transform={`translate(${size / 2},${size / 2}) scale(${s})`}>
              <rect x="-11" y="-11" width="22" height="22" />
              <rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" />
              <circle cx="0" cy="0" r="4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === 10. KUBAH MASJID SILUET ===
  if (type === 'mosque') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 240 280"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <g fill={color} opacity={opacity} transform={`translate(120,280) scale(${0.8 + s * 0.2}) translate(-120,-280)`}>
          <rect x="24" y="192" width="14" height="88" />
          <path d="M22 192 Q31 174 40 192 Z" />
          <rect x="202" y="192" width="14" height="88" />
          <path d="M200 192 Q209 174 218 192 Z" />
          <path d="M46 248 Q64 212 82 248 Z" />
          <path d="M158 248 Q176 212 194 248 Z" />
          <path d="M74 246 Q74 198 120 182 Q166 198 166 246 Z" />
          <rect x="0" y="244" width="240" height="36" />
          <path d="M106 280 L106 258 Q120 246 134 258 L134 280 Z" fill="#000000" fillOpacity="0.18" />
        </g>
      </svg>
    );
  }

  return null;
}

export function IslamicPatternSVG(props) {
  return <EnvelopeOrnamentSVG {...props} />;
}

export function CornerFlourish({ color = '#d4af37', className = '' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <path d="M2 34 L2 10 Q2 2 10 2 L34 2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 26 L7 11 Q7 7 11 7 L26 7" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" strokeLinecap="round" />
      <circle cx="6.5" cy="6.5" r="1.8" fill={color} />
    </svg>
  );
}

export function CrescentDivider({ color = '#d4af37', className = '' }) {
  return (
    <svg viewBox="0 0 120 18" className={className} fill="none" aria-hidden="true">
      <line x1="4" y1="9" x2="44" y2="9" stroke={color} strokeWidth="1.1" strokeOpacity="0.85" strokeLinecap="round" />
      <path
        d="M60 2.5 C56.2 3.3 53.8 6.8 54.6 10.6 C55.4 14.4 58.9 16.8 62.7 16 C64.2 15.7 65.4 14.9 66.3 13.8 C64.9 14.4 63.3 14.4 61.8 13.7 C58.8 12.2 57.6 8.5 59.1 5.5 C59.8 4.2 60.8 3.2 62 2.6 C61.3 2.5 60.7 2.4 60 2.5 Z"
        fill={color}
      />
      <polygon points="66.5,4.2 67.3,6 69.2,6.2 67.7,7.5 68.1,9.4 66.5,8.4 64.9,9.4 65.3,7.5 63.8,6.2 65.7,6" fill={color} />
      <line x1="76" y1="9" x2="116" y2="9" stroke={color} strokeWidth="1.1" strokeOpacity="0.85" strokeLinecap="round" />
    </svg>
  );
}
