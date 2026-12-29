import React from 'react';

/**
 * Pola geometris Islami SVG tipis & ringan untuk latar amplop.
 * Menggunakan <pattern> agar tajam di semua resolusi (termasuk cetak & html2canvas).
 */
export function IslamicPatternSVG({
  patternId,
  type = 'star8',
  color = '#d4af37',
  opacity = 0.14,
}) {
  const safeId = `islamic-pat-${patternId}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        {type === 'star8' && (
          <pattern
            id={safeId}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={color}
              strokeWidth="0.9"
              strokeOpacity={opacity}
              transform="translate(22,22)"
            >
              {/* Octagram / Rub el Hizb */}
              <rect x="-11" y="-11" width="22" height="22" />
              <rect
                x="-11"
                y="-11"
                width="22"
                height="22"
                transform="rotate(45)"
              />
              <circle cx="0" cy="0" r="4" />
              <path d="M-22,0 L-15,0 M15,0 L22,0 M0,-22 L0,-15 M0,15 L0,22" />
            </g>
          </pattern>
        )}

        {type === 'arabesque' && (
          <pattern
            id={safeId}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={color}
              strokeWidth="0.85"
              strokeOpacity={opacity}
            >
              <circle cx="20" cy="20" r="14" />
              <circle cx="0" cy="0" r="14" />
              <circle cx="40" cy="0" r="14" />
              <circle cx="0" cy="40" r="14" />
              <circle cx="40" cy="40" r="14" />
              <circle cx="20" cy="20" r="5" />
            </g>
          </pattern>
        )}

        {type === 'diamond' && (
          <pattern
            id={safeId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={color}
              strokeWidth="0.85"
              strokeOpacity={opacity}
            >
              <path d="M14 0 L28 14 L14 28 L0 14 Z" />
              <path d="M14 6 L22 14 L14 22 L6 14 Z" />
              <circle cx="14" cy="14" r="1.5" fill={color} fillOpacity={opacity} />
            </g>
          </pattern>
        )}

        {type === 'arch' && (
          <pattern
            id={safeId}
            width="36"
            height="42"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={color}
              strokeWidth="0.9"
              strokeOpacity={opacity}
            >
              <path d="M0 42 L0 20 Q18 2 36 20 L36 42" />
              <path d="M6 42 L6 22 Q18 10 30 22 L30 42" />
              <path d="M18 0 L18 6" />
              <circle cx="18" cy="26" r="3" />
            </g>
          </pattern>
        )}
      </defs>

      <rect width="100%" height="100%" fill={`url(#${safeId})`} />
    </svg>
  );
}

/**
 * Ornamen sudut emas tipis (corner flourish) untuk panel depan amplop.
 */
export function CornerFlourish({ color = '#d4af37', className = '' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 34 L2 10 Q2 2 10 2 L34 2"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7 26 L7 11 Q7 7 11 7 L26 7"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="6.5" r="1.8" fill={color} />
    </svg>
  );
}

/**
 * Ornamen pembatas bulan sabit & bintang kecil di bawah judul.
 */
export function CrescentDivider({ color = '#d4af37', className = '' }) {
  return (
    <svg
      viewBox="0 0 120 18"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="9"
        x2="44"
        y2="9"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <path
        d="M60 2.5 C56.2 3.3 53.8 6.8 54.6 10.6 C55.4 14.4 58.9 16.8 62.7 16 C64.2 15.7 65.4 14.9 66.3 13.8 C64.9 14.4 63.3 14.4 61.8 13.7 C58.8 12.2 57.6 8.5 59.1 5.5 C59.8 4.2 60.8 3.2 62 2.6 C61.3 2.5 60.7 2.4 60 2.5 Z"
        fill={color}
      />
      <polygon
        points="66.5,4.2 67.3,6 69.2,6.2 67.7,7.5 68.1,9.4 66.5,8.4 64.9,9.4 65.3,7.5 63.8,6.2 65.7,6"
        fill={color}
      />
      <line
        x1="76"
        y1="9"
        x2="116"
        y2="9"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
    </svg>
  );
}
