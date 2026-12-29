import React from 'react';

/**
 * 9 Koleksi Ornamen Vektor Inline SVG untuk AmplopKu:
 * - none: Polos
 * - star8: Geometris Islami (Arabesque / Bintang 8)
 * - ketupat: Anyaman & ikon Ketupat Lebaran
 * - lantern: Lentera & Bulan Sabit gantung (Eid Lantern)
 * - mosque: Siluet Kubah Masjid elegan di bagian bawah
 * - corner: Bingkai Sudut Klasik Islami
 * - calligraphy: Kaligrafi dekoratif "Eid Mubarak"
 * - botanical: Floral & Daun Zaitun minimalis di sisi amplop
 * - sparkles: Bintang, bulan & confetti ceria (THR Kids)
 *
 * Seluruhnya inline SVG murni agar bebas CORS di html2canvas & tajam di PDF A4.
 */
export function EnvelopeOrnamentSVG({
  patternId,
  type = 'star8',
  color = '#d4af37',
  opacity = 0.16,
  scale = 1,
}) {
  if (!type || type === 'none' || opacity <= 0) return null;

  const safeId = `orn-${patternId}-${type}`;
  const s = Math.max(0.5, Math.min(2, scale));

  // === TIPE 1: POLA BERULANG (Geometris Islami / Bintang 8) ===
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
              <path d="M-22,0 L-15,0 M15,0 L22,0 M0,-22 L0,-15 M0,15 L0,22" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === TIPE 2: KETUPAT LEBARAN ===
  if (type === 'ketupat') {
    const w = 44 * s;
    const h = 48 * s;
    return (
      <svg className="pointer-events-none absolute inset-0 h-full w-full" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={safeId} width={w} height={h} patternUnits="userSpaceOnUse">
            <g fill="none" stroke={color} strokeWidth={1} strokeOpacity={opacity} transform={`translate(${w / 2},${h / 2}) scale(${s})`}>
              {/* Tali gantung atas */}
              <path d="M0 -24 L0 -12" strokeWidth="0.9" />
              {/* Bentuk belah ketupat */}
              <polygon points="0,-12 12,0 0,12 -12,0" />
              {/* Anyaman dalam */}
              <line x1="-6" y1="-6" x2="6" y2="6" />
              <line x1="-6" y1="6" x2="6" y2="-6" />
              {/* Pita bawah */}
              <path d="M-2 12 L-5 20 M2 12 L5 20" strokeWidth="0.85" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === TIPE 3: BINTANG & KILAU (SPARKLES / THR KIDS) ===
  if (type === 'sparkles') {
    const size = 54 * s;
    return (
      <svg className="pointer-events-none absolute inset-0 h-full w-full" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={safeId} width={size} height={size} patternUnits="userSpaceOnUse">
            <g fill={color} fillOpacity={opacity} transform={`scale(${s})`}>
              {/* Bintang kilau 4 sudut */}
              <path d="M12 4 L13.5 9.5 L19 11 L13.5 12.5 L12 18 L10.5 12.5 L5 11 L10.5 9.5 Z" />
              <path d="M40 24 L41 27.5 L44.5 28.5 L41 29.5 L40 33 L39 29.5 L35.5 28.5 L39 27.5 Z" />
              {/* Bulan sabit mini */}
              <path d="M36 9 C33 9 31 11.2 31 14 C31 16.8 33 19 36 19 C34.5 18 33.8 16.2 33.8 14 C33.8 11.8 34.5 10 36 9 Z" />
              {/* Confetti titik & segitiga */}
              <circle cx="24" cy="40" r="2.2" />
              <circle cx="48" cy="48" r="1.6" />
              <circle cx="8" cy="44" r="1.4" />
              <polygon points="24,18 27,22 21,22" opacity="0.7" />
              <rect x="44" y="6" width="3.5" height="3.5" rx="0.8" transform="rotate(25 45.7 7.7)" opacity="0.75" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === TIPE 4: LENTERA & BULAN SABIT (Eid Lantern) ===
  if (type === 'lantern') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
      >
        <g stroke={color} fill="none" opacity={opacity} transform={`translate(100,0) scale(${0.85 + s * 0.15}) translate(-100,0)`}>
          {/* Garis gantung */}
          <line x1="38" y1="0" x2="38" y2="34" strokeWidth="1.2" />
          <line x1="162" y1="0" x2="162" y2="48" strokeWidth="1.2" />
          <line x1="100" y1="0" x2="100" y2="18" strokeWidth="1" />

          {/* Lentera kiri */}
          <g transform="translate(38,34)">
            <path d="M-8 6 Q0 -4 8 6 Z" fill={color} />
            <path d="M-11 8 L11 8 L13 24 L9 32 L-9 32 L-13 24 Z" strokeWidth="1.4" fill={color} fillOpacity="0.18" />
            <line x1="0" y1="8" x2="0" y2="32" strokeWidth="0.9" />
            <circle cx="0" cy="20" r="3.5" fill={color} />
            <path d="M-6 32 L6 32 L0 39 Z" fill={color} />
          </g>

          {/* Lentera kanan */}
          <g transform="translate(162,48)">
            <path d="M-7 5 Q0 -3 7 5 Z" fill={color} />
            <path d="M-10 7 L10 7 L12 21 L8 28 L-8 28 L-12 21 Z" strokeWidth="1.3" fill={color} fillOpacity="0.18" />
            <line x1="0" y1="7" x2="0" y2="28" strokeWidth="0.9" />
            <circle cx="0" cy="17.5" r="3" fill={color} />
            <path d="M-5 28 L5 28 L0 34 Z" fill={color} />
          </g>

          {/* Bulan sabit kecil tengah */}
          <path
            d="M100 18 C92 19 86 26 87 34 C88 42 95 47 103 46 C98 44 95 39 95 33 C95 27 97 22 100 18 Z"
            fill={color}
          />
          <polygon points="107,23 108.5,27 112.5,27.3 109.4,29.8 110.3,33.7 107,31.5 103.7,33.7 104.6,29.8 101.5,27.3 105.5,27" fill={color} />

          {/* Bintang halus sekitar */}
          <circle cx="68" cy="28" r="1.5" fill={color} />
          <circle cx="132" cy="36" r="1.5" fill={color} />
          <circle cx="18" cy="84" r="1.2" fill={color} />
          <circle cx="182" cy="96" r="1.2" fill={color} />
        </g>
      </svg>
    );
  }

  // === TIPE 5: KUBAH MASJID SILUET ===
  if (type === 'mosque') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 240 280"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <g fill={color} opacity={opacity} transform={`translate(120,280) scale(${0.8 + s * 0.2}) translate(-120,-280)`}>
          {/* Bintang halus di langit */}
          <circle cx="48" cy="170" r="1.8" />
          <circle cx="192" cy="162" r="1.5" />
          <circle cx="88" cy="154" r="1.2" />
          <circle cx="152" cy="150" r="1.2" />

          {/* Menara kiri */}
          <rect x="24" y="192" width="14" height="88" />
          <path d="M22 192 Q31 174 40 192 Z" />
          <rect x="29.5" y="166" width="3" height="10" />
          <circle cx="31" cy="164" r="2.2" />

          {/* Menara kanan */}
          <rect x="202" y="192" width="14" height="88" />
          <path d="M200 192 Q209 174 218 192 Z" />
          <rect x="207.5" y="166" width="3" height="10" />
          <circle cx="209" cy="164" r="2.2" />

          {/* Kubah kecil kiri & kanan */}
          <path d="M46 248 Q64 212 82 248 Z" />
          <path d="M158 248 Q176 212 194 248 Z" />

          {/* Kubah utama tengah */}
          <path d="M74 246 Q74 198 120 182 Q166 198 166 246 Z" />
          <rect x="118.5" y="168" width="3" height="16" />
          <path d="M120 158 C116 159 114 163 115 167 C116 170 120 172 123 170 C120 169 119 166 119.5 163 C120 161 120 159 120 158 Z" />

          {/* Bangunan dasar masjid */}
          <rect x="0" y="244" width="240" height="36" />
          {/* Lengkungan pintu negatif (lebih transparan) */}
          <path d="M106 280 L106 258 Q120 246 134 258 L134 280 Z" fill="#000000" fillOpacity="0.18" />
          <path d="M62 280 L62 264 Q70 256 78 264 L78 280 Z" fill="#000000" fillOpacity="0.18" />
          <path d="M162 280 L162 264 Q170 256 178 264 L178 280 Z" fill="#000000" fillOpacity="0.18" />
        </g>
      </svg>
    );
  }

  // === TIPE 6: BINGKAI SUDUT KLASIK (Corner Frame) ===
  if (type === 'corner') {
    const strokeW = 1.6 * Math.min(1.4, s);
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke={color} fill="none" opacity={opacity}>
          {/* Kiri atas */}
          <g transform={`translate(14,14) scale(${0.75 + s * 0.25})`}>
            <path d="M0 44 L0 8 Q0 0 8 0 L44 0" strokeWidth={strokeW} />
            <path d="M6 34 L6 10 Q6 6 10 6 L34 6" strokeWidth={strokeW * 0.6} />
            <path d="M12 12 L22 12 L12 22 Z" fill={color} fillOpacity="0.45" />
            <circle cx="8" cy="8" r="2.2" fill={color} />
          </g>
          {/* Kanan atas */}
          <g transform={`translate(186,14) scale(${-(0.75 + s * 0.25)},${0.75 + s * 0.25})`}>
            <path d="M0 44 L0 8 Q0 0 8 0 L44 0" strokeWidth={strokeW} />
            <path d="M6 34 L6 10 Q6 6 10 6 L34 6" strokeWidth={strokeW * 0.6} />
            <path d="M12 12 L22 12 L12 22 Z" fill={color} fillOpacity="0.45" />
            <circle cx="8" cy="8" r="2.2" fill={color} />
          </g>
          {/* Kiri bawah */}
          <g transform={`translate(14,246) scale(${0.75 + s * 0.25},${-(0.75 + s * 0.25)})`}>
            <path d="M0 44 L0 8 Q0 0 8 0 L44 0" strokeWidth={strokeW} />
            <path d="M6 34 L6 10 Q6 6 10 6 L34 6" strokeWidth={strokeW * 0.6} />
            <path d="M12 12 L22 12 L12 22 Z" fill={color} fillOpacity="0.45" />
            <circle cx="8" cy="8" r="2.2" fill={color} />
          </g>
          {/* Kanan bawah */}
          <g transform={`translate(186,246) scale(${-(0.75 + s * 0.25)},${-(0.75 + s * 0.25)})`}>
            <path d="M0 44 L0 8 Q0 0 8 0 L44 0" strokeWidth={strokeW} />
            <path d="M6 34 L6 10 Q6 6 10 6 L34 6" strokeWidth={strokeW * 0.6} />
            <path d="M12 12 L22 12 L12 22 Z" fill={color} fillOpacity="0.45" />
            <circle cx="8" cy="8" r="2.2" fill={color} />
          </g>
        </g>
      </svg>
    );
  }

  // === TIPE 7: KALIGRAFI "EID MUBARAK" WATERMARK ===
  if (type === 'calligraphy') {
    const size = 90 * s;
    return (
      <svg className="pointer-events-none absolute inset-0 h-full w-full" width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id={safeId} width={size * 1.4} height={size * 0.9} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
            <text
              x={size * 0.7}
              y={size * 0.42}
              textAnchor="middle"
              fill={color}
              fillOpacity={opacity}
              fontFamily="Amiri, Georgia, serif"
              fontSize={22 * s}
              fontWeight="700"
            >
              عيد مبارك
            </text>
            <text
              x={size * 0.7}
              y={size * 0.68}
              textAnchor="middle"
              fill={color}
              fillOpacity={opacity * 0.7}
              fontFamily='"Great Vibes", cursive'
              fontSize={13 * s}
            >
              Eid Mubarak
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${safeId})`} />
      </svg>
    );
  }

  // === TIPE 8: FLORAL & DAUN ZAITUN (Botanical Minimalist) ===
  if (type === 'botanical') {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 200 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke={color} fill={color} opacity={opacity} transform={`translate(100,140) scale(${0.8 + s * 0.2}) translate(-100,-140)`}>
          {/* Ranting kiri */}
          <g fill="none">
            <path d="M12 270 Q32 210 22 150 Q16 112 30 74" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="18" cy="240" rx="10" ry="4.5" transform="rotate(-35 18 240)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="32" cy="222" rx="11" ry="4.5" transform="rotate(28 32 222)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="16" cy="196" rx="10" ry="4.2" transform="rotate(-40 16 196)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="34" cy="176" rx="10" ry="4.2" transform="rotate(32 34 176)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="14" cy="148" rx="9" ry="4" transform="rotate(-38 14 148)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="32" cy="126" rx="9" ry="4" transform="rotate(25 32 126)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="20" cy="96" rx="8" ry="3.6" transform="rotate(-30 20 96)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="30" cy="70" rx="7" ry="3.2" transform="rotate(15 30 70)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
          </g>
          {/* Ranting kanan (cermin) */}
          <g fill="none" transform="translate(200,0) scale(-1,1)">
            <path d="M12 270 Q32 210 22 150 Q16 112 30 74" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="18" cy="240" rx="10" ry="4.5" transform="rotate(-35 18 240)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="32" cy="222" rx="11" ry="4.5" transform="rotate(28 32 222)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="16" cy="196" rx="10" ry="4.2" transform="rotate(-40 16 196)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="34" cy="176" rx="10" ry="4.2" transform="rotate(32 34 176)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="14" cy="148" rx="9" ry="4" transform="rotate(-38 14 148)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="32" cy="126" rx="9" ry="4" transform="rotate(25 32 126)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="20" cy="96" rx="8" ry="3.6" transform="rotate(-30 20 96)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="30" cy="70" rx="7" ry="3.2" transform="rotate(15 30 70)" fill={color} fillOpacity="0.35" strokeWidth="0.9" />
          </g>
        </g>
      </svg>
    );
  }

  return null;
}

/**
 * Alias kompatibilitas untuk kode lama yang memanggil IslamicPatternSVG.
 */
export function IslamicPatternSVG({
  patternId,
  type = 'star8',
  color = '#d4af37',
  opacity = 0.14,
  scale = 1,
}) {
  return (
    <EnvelopeOrnamentSVG
      patternId={patternId}
      type={type}
      color={color}
      opacity={opacity}
      scale={scale}
    />
  );
}

/**
 * Ornamen sudut emas tipis (corner flourish) untuk panel depan amplop.
 */
export function CornerFlourish({ color = '#d4af37', className = '' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <path d="M2 34 L2 10 Q2 2 10 2 L34 2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 26 L7 11 Q7 7 11 7 L26 7" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" strokeLinecap="round" />
      <circle cx="6.5" cy="6.5" r="1.8" fill={color} />
    </svg>
  );
}

/**
 * Ornamen pembatas bulan sabit & bintang kecil di bawah judul.
 */
export function CrescentDivider({ color = '#d4af37', className = '' }) {
  return (
    <svg viewBox="0 0 120 18" className={className} fill="none" aria-hidden="true">
      <line x1="4" y1="9" x2="44" y2="9" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
      <path
        d="M60 2.5 C56.2 3.3 53.8 6.8 54.6 10.6 C55.4 14.4 58.9 16.8 62.7 16 C64.2 15.7 65.4 14.9 66.3 13.8 C64.9 14.4 63.3 14.4 61.8 13.7 C58.8 12.2 57.6 8.5 59.1 5.5 C59.8 4.2 60.8 3.2 62 2.6 C61.3 2.5 60.7 2.4 60 2.5 Z"
        fill={color}
      />
      <polygon points="66.5,4.2 67.3,6 69.2,6.2 67.7,7.5 68.1,9.4 66.5,8.4 64.9,9.4 65.3,7.5 63.8,6.2 65.7,6" fill={color} />
      <line x1="76" y1="9" x2="116" y2="9" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
    </svg>
  );
}
