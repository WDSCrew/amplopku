import React from 'react';
import {
  IslamicPatternSVG,
  CornerFlourish,
  CrescentDivider,
} from './IslamicPatterns';
import { FONT_OPTIONS, getDielineMetrics } from '../data/presets';

/**
 * Mengembalikan family CSS berdasarkan id font.
 */
function getFontFamily(fontId) {
  return (
    FONT_OPTIONS.find((f) => f.id === fontId)?.family ||
    '"Playfair Display", Georgia, serif'
  );
}

/**
 * Menghitung posisi & ukuran <img> secara eksplisit agar perilaku cover + zoom + pan
 * identik 100% di browser live preview, html2canvas PNG, dan jsPDF.
 */
function getCoverImageStyle(config, containerW, containerH) {
  const aspect = config.imageAspect > 0 ? config.imageAspect : 1;
  const boxAspect = containerH > 0 ? containerW / containerH : 1;
  const scale = (config.imageZoom ?? 100) / 100;

  let baseW;
  let baseH;
  if (aspect > boxAspect) {
    // Gambar lebih lebar dari container -> samakan tinggi, lebar meluber proporsional
    baseH = containerH;
    baseW = containerH * aspect;
  } else {
    // Gambar lebih tinggi dari container -> samakan lebar, tinggi meluber proporsional
    baseW = containerW;
    baseH = containerW / aspect;
  }

  const drawW = baseW * scale;
  const drawH = baseH * scale;

  // Geser relatif terhadap dimensi container agar posisi identik di semua resolusi render
  const offsetX = ((config.imagePanX ?? 0) / 100) * (containerW * 0.5);
  const offsetY = ((config.imagePanY ?? 0) / 100) * (containerH * 0.5);

  return {
    position: 'absolute',
    width: `${drawW}px`,
    height: `${drawH}px`,
    left: `${(containerW - drawW) / 2 + offsetX}px`,
    top: `${(containerH - drawH) / 2 + offsetY}px`,
    opacity: config.imageOpacity ?? 1,
    maxWidth: 'none',
    maxHeight: 'none',
  };
}

/**
 * Warna overlay untuk menjaga keterbacaan teks di atas gambar full.
 */
function getOverlayColor(config) {
  if (config.overlayTone === 'light') return '#ffffff';
  if (config.overlayTone === 'theme') return config.bgColor;
  return '#000000';
}

/**
 * Panel depan amplop (dipakai di tampilan terlipat maupun di dalam dieline).
 * Seluruh ukuran dihitung proporsional terhadap dimensi panel.
 */
export function EnvelopeFrontPanel({
  config,
  size,
  patternKey = 'front',
  className = '',
  style = {},
  isInsideFullEnvelope = false,
  panelW,
  panelH,
}) {
  const isLandscape = size.orientation === 'landscape';
  const titleFont = getFontFamily(config.fontId);
  const bodyFont = getFontFamily(config.bodyFontId);

  // Base sizing relatif dalam em / container proportion
  const baseUnit = isLandscape ? size.heightCm * 10 : size.widthCm * 10; // mm-ish scale
  const isStickerFrame = config.imageFrame === 'sticker';
  const frameClass =
    config.imageFrame === 'circle' || isStickerFrame
      ? 'rounded-full'
      : config.imageFrame === 'square'
        ? 'rounded-xl'
        : 'rounded-none';

  const hasImage = Boolean(config.imageSrc);
  const isLogoMode = hasImage && (config.imageMode || 'logo') === 'logo';
  const isFullFront = hasImage && config.imageMode === 'full-front';
  const isFullEnvelope = hasImage && config.imageMode === 'full-envelope';
  const isAnyFull = isFullFront || isFullEnvelope;

  const hasFrom = Boolean(config.fromText?.trim());
  const hasTo = Boolean(config.toText?.trim());

  // Skala tipografi responsif berdasarkan ukuran amplop
  const fontScaleFactor = isLandscape ? 0.92 : size.id === 'mini' ? 0.88 : 1;
  const titleSizeEm =
    (config.fontId === 'greatvibes' ? 1.5 : 1.06) *
    config.titleScale *
    fontScaleFactor;
  const subSizeEm = 0.56 * config.bodyScale * fontScaleFactor;
  const arabicSizeEm = 0.95 * fontScaleFactor;
  const labelSizeEm = 0.48 * config.bodyScale * fontScaleFactor;

  const useTextShadow = isAnyFull && config.textShadow !== false;
  const textShadowValue = useTextShadow
    ? config.overlayTone === 'light'
      ? '0 1px 6px rgba(255,255,255,0.85)'
      : '0 2px 10px rgba(0,0,0,0.65), 0 1px 3px rgba(0,0,0,0.5)'
    : 'none';

  // Untuk mode full-front, hitung cover geometry secara presisi
  const fullFrontImgStyle =
    isFullFront && panelW && panelH
      ? getCoverImageStyle(config, panelW, panelH)
      : null;

  return (
    <div
      className={`relative h-full w-full overflow-hidden select-none ${className}`}
      style={{
        backgroundColor: isInsideFullEnvelope ? 'transparent' : config.bgColor,
        backgroundImage:
          isInsideFullEnvelope || !config.bgGradient
            ? undefined
            : config.bgGradient,
        color: config.textColor,
        fontSize: `${baseUnit * 0.23}px`,
        ...style,
      }}
    >
      {/* Full-Front Background Image */}
      {isFullFront && fullFrontImgStyle && (
        <img
          src={config.imageSrc}
          alt="Background depan kustom"
          className="pointer-events-none select-none"
          style={fullFrontImgStyle}
          draggable={false}
        />
      )}

      {/* Contrast overlay untuk mode full (depan maupun full amplop) */}
      {isAnyFull && (config.overlayOpacity ?? 0) > 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: getOverlayColor(config),
            opacity: config.overlayOpacity,
          }}
        />
      )}

      {/* Subtle radial glow for depth (hanya bila bukan full background transparan) */}
      {!isAnyFull && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.09) 0%, rgba(0,0,0,0.08) 100%)',
          }}
        />
      )}

      {/* Islamic / Lebaran Ornament SVG */}
      {config.showPattern && config.patternType !== 'none' && (
        <IslamicPatternSVG
          patternId={patternKey}
          type={config.patternType}
          color={config.patternColor || config.accentColor}
          opacity={isAnyFull ? config.patternOpacity * 0.65 : config.patternOpacity}
          scale={config.patternScale ?? 1}
        />
      )}

      {/* Decorative double border frame */}
      <div
        className="pointer-events-none absolute inset-[4.5%] rounded-[4px]"
        style={{
          border: `1.5px solid ${config.accentColor}`,
          opacity: 0.9,
        }}
      />
      <div
        className="pointer-events-none absolute inset-[6.5%] rounded-[2px]"
        style={{
          border: `0.7px solid ${config.accentColor}`,
          opacity: 0.5,
        }}
      />

      {/* Corner flourishes */}
      <CornerFlourish
        color={config.accentColor}
        className="pointer-events-none absolute left-[4.8%] top-[4.8%] h-[11%] w-[11%]"
      />
      <CornerFlourish
        color={config.accentColor}
        className="pointer-events-none absolute right-[4.8%] top-[4.8%] h-[11%] w-[11%] -scale-x-100"
      />
      <CornerFlourish
        color={config.accentColor}
        className="pointer-events-none absolute bottom-[4.8%] left-[4.8%] h-[11%] w-[11%] -scale-y-100"
      />
      <CornerFlourish
        color={config.accentColor}
        className="pointer-events-none absolute bottom-[4.8%] right-[4.8%] h-[11%] w-[11%] -scale-x-100 -scale-y-100"
      />

      {/* Custom Uploaded Logo / Framed Image */}
      {isLogoMode && (
        <div
          className="pointer-events-none absolute z-10 flex items-center justify-center"
          style={{
            left: `${config.imagePosX}%`,
            top: `${config.imagePosY}%`,
            width: `${config.imageSize}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div
            className={`relative w-full overflow-hidden ${frameClass}`}
            style={{
              aspectRatio: '1 / 1',
              border:
                config.imageFrame === 'plain'
                  ? 'none'
                  : isStickerFrame
                    ? '4px solid #ffffff'
                    : `2px solid ${config.accentColor}`,
              boxShadow:
                config.imageFrame === 'plain'
                  ? 'none'
                  : isStickerFrame
                    ? `0 0 0 2px ${config.accentColor}, 0 6px 14px rgba(0,0,0,0.22)`
                    : '0 4px 12px rgba(0,0,0,0.22)',
              backgroundColor:
                config.imageFrame === 'plain'
                  ? 'transparent'
                  : 'rgba(255,255,255,0.2)',
            }}
          >
            <img
              src={config.imageSrc}
              alt="Logo atau foto kustom"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        </div>
      )}

      {/* Typography Content */}
      <div
        className={`relative z-20 flex h-full w-full flex-col items-center justify-between text-center ${
          isLandscape ? 'px-[10%] py-[7.5%]' : 'px-[10%] py-[11%]'
        }`}
        style={{ textShadow: textShadowValue }}
      >
        {/* Top Greeting + Die-Cut Sticker Badge */}
        <div
          className="flex flex-col items-center gap-[0.35em]"
          style={{
            marginTop:
              isLogoMode && !isLandscape
                ? `${Math.max(14, config.imageSize * 0.72)}%`
                : '1%',
          }}
        >
          {config.showSticker && config.stickerText && config.stickerText !== 'none' && (
            <div
              className="inline-flex -rotate-2 items-center justify-center rounded-full px-2.5 py-[0.22em] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: config.stickerBg || config.accentColor,
                color: config.stickerColor || '#ffffff',
                border: '2px solid #ffffff',
                boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                fontFamily: '"Fredoka", "Baloo 2", sans-serif',
                fontSize: `${0.36 * fontScaleFactor}em`,
                lineHeight: 1.1,
              }}
            >
              {config.stickerText}
            </div>
          )}
          {config.showArabic && config.arabicGreeting && (
            <p
              className="leading-none tracking-wide"
              style={{
                fontFamily: 'Amiri, Georgia, serif',
                fontSize: `${arabicSizeEm}em`,
                color: config.accentColor,
                textShadow: useTextShadow
                  ? textShadowValue
                  : '0 1px 2px rgba(0,0,0,0.12)',
              }}
            >
              {config.arabicGreeting}
            </p>
          )}
        </div>

        {/* Center Main Message */}
        <div className="my-auto flex w-full flex-col items-center justify-center px-1">
          <h2
            className="w-full break-words leading-[1.18] tracking-normal"
            style={{
              fontFamily: titleFont,
              fontSize: `${titleSizeEm}em`,
              fontWeight: config.fontId === 'greatvibes' ? 400 : 700,
              color: config.textColor,
            }}
          >
            {config.title || 'Selamat Hari Raya Idul Fitri'}
          </h2>

          <CrescentDivider
            color={config.accentColor}
            className={isLandscape ? 'my-1.5 h-[0.9em] w-[6em]' : 'my-2 h-[1.05em] w-[7em]'}
          />

          {config.subtitle && (
            <p
              className="max-w-[92%] break-words leading-[1.35] opacity-90"
              style={{
                fontFamily: bodyFont,
                fontSize: `${subSizeEm}em`,
                color: config.textColor,
              }}
            >
              {config.subtitle}
            </p>
          )}
        </div>

        {/* Bottom Sender / Recipient Tags */}
        <div className="flex w-full flex-col items-center gap-[0.35em]">
          {(hasTo || hasFrom) && (
            <div
              className={`flex w-full ${
                isLandscape && hasTo && hasFrom
                  ? 'flex-row items-center justify-center gap-3'
                  : 'flex-col items-center gap-[0.22em]'
              }`}
            >
              {hasTo && (
                <div
                  className="inline-flex max-w-full items-center gap-1 rounded-full px-2.5 py-[0.2em]"
                  style={{
                    border: `1px solid ${config.accentColor}`,
                    backgroundColor: 'rgba(255,255,255,0.28)',
                    fontFamily: bodyFont,
                    fontSize: `${labelSizeEm}em`,
                  }}
                >
                  <span aria-hidden="true">🎁</span>
                  <span style={{ color: config.accentColor }} className="font-bold">
                    Untuk:
                  </span>
                  <span className="truncate font-bold">{config.toText}</span>
                </div>
              )}
              {hasFrom && (
                <div
                  className="inline-flex max-w-full items-center gap-1 px-1"
                  style={{
                    fontFamily: bodyFont,
                    fontSize: `${labelSizeEm}em`,
                  }}
                >
                  <span aria-hidden="true">✉️</span>
                  <span style={{ color: config.accentColor }} className="font-bold opacity-95">
                    Dari:
                  </span>
                  <span className="truncate font-bold">{config.fromText}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Tampilan Pratinjau Depan (Terlipat) — simulasi amplop jadi dengan bayangan & flap atas.
 */
export function FoldedEnvelopePreview({ config, size, scalePxPerCm = 34 }) {
  const widthPx = size.widthCm * scalePxPerCm;
  const heightPx = size.heightCm * scalePxPerCm;
  const isFullEnvelope = Boolean(config.imageSrc) && config.imageMode === 'full-envelope';

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative overflow-hidden rounded-[6px] shadow-[0_24px_48px_rgba(15,23,42,0.22)] ring-1 ring-black/10 transition-all duration-300"
        style={{
          width: `${widthPx}px`,
          height: `${heightPx}px`,
          backgroundColor: config.bgColor,
        }}
      >
        {isFullEnvelope && (
          <img
            src={config.imageSrc}
            alt="Background amplop penuh"
            className="pointer-events-none select-none"
            style={getCoverImageStyle(config, widthPx, heightPx)}
            draggable={false}
          />
        )}
        <EnvelopeFrontPanel
          config={config}
          size={size}
          patternKey="folded-preview"
          isInsideFullEnvelope={isFullEnvelope}
          panelW={widthPx}
          panelH={heightPx}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
        <span className="rounded-full bg-white px-3 py-1 font-medium shadow-sm ring-1 ring-slate-200">
          Ukuran Terlipat: <strong className="text-slate-700">{size.widthCm} × {size.heightCm} cm</strong>
        </span>
        <span className="rounded-full bg-white px-3 py-1 font-medium shadow-sm ring-1 ring-slate-200">
          {size.subtitle}
        </span>
      </div>
    </div>
  );
}

/**
 * Komponen Pola Cetak (Dieline / Jaring-jaring Terbuka) yang akurat secara matematis.
 * Digunakan untuk:
 * 1. Live Preview (dengan skala piksel agar nyaman dilihat di layar)
 * 2. Ekspor PNG (`html2canvas` scale: 3)
 * 3. Cetak Langsung (`@media print` dengan satuan cm/mm asli)
 */
export function EnvelopeDieline({
  config,
  size,
  pxPerCm = 24,
  uniqueId = 'main',
  forExport = false,
  showGuidesOverride,
  showLegendOverride,
}) {
  const metrics = getDielineMetrics(size);
  const showGuides = showGuidesOverride ?? config.showGuides;
  const showLegend = showLegendOverride ?? config.showLegend;

  const p = pxPerCm;
  const W = metrics.widthCm * p;
  const H = metrics.heightCm * p;
  const FT = metrics.flapTopCm * p;
  const FB = metrics.flapBottomCm * p;
  const FS = metrics.flapSideCm * p;
  const pad = metrics.bleedPaddingCm * p;

  const totalW = metrics.totalWidthCm * p;
  const totalH = metrics.totalHeightCm * p;

  // Koordinat panel dalam container (terbuka kanan-kiri)
  // [Panel Depan] [Panel Belakang] [AREA LEM SAMPING]
  const frontX = pad;
  const backX = pad + W;
  const sideFlapX = pad + W + W;

  const flapTopY = pad;
  const bodyY = pad + FT;
  const flapBottomY = pad + FT + H;

  // Kemiringan sudut trapesium untuk flap atas, bawah, dan samping
  const taperTop = Math.min(W * 0.14, FT * 0.55);
  const taperBottom = Math.min(W * 0.12, FB * 0.55);
  const taperSide = Math.min(FS * 0.55, H * 0.12);

  const cutColor = '#334155';
  const foldColor = '#d97706';

  const isFullEnvelope =
    Boolean(config.imageSrc) && config.imageMode === 'full-envelope';

  // Path SVG garis potong luar (dipakai bersama untuk clip-path full background & stroke overlay)
  const outerPoints = [
    [frontX + taperTop, flapTopY],
    [frontX + W - taperTop, flapTopY],
    [backX, bodyY],
    [sideFlapX, bodyY],
    [sideFlapX + FS, bodyY + taperSide],
    [sideFlapX + FS, flapBottomY - taperSide],
    [sideFlapX, flapBottomY],
    [backX, flapBottomY],
    [frontX + W - taperBottom, flapBottomY + FB],
    [frontX + taperBottom, flapBottomY + FB],
    [frontX, flapBottomY],
    [frontX, bodyY],
  ];

  const outerPathD =
    outerPoints
      .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${y}`)
      .join(' ') + ' Z';

  // Area full-bleed background (mencakup seluruh bagian berwarna: flap atas + panel depan + panel belakang)
  const fullBgClipPolygon = [
    `${frontX + taperTop}px ${flapTopY}px`,
    `${frontX + W - taperTop}px ${flapTopY}px`,
    `${backX}px ${bodyY}px`,
    `${sideFlapX}px ${bodyY}px`,
    `${sideFlapX}px ${flapBottomY}px`,
    `${frontX}px ${flapBottomY}px`,
    `${frontX}px ${bodyY}px`,
  ].join(', ');

  return (
    <div
      className={`relative box-border select-none ${forExport ? 'bg-white' : 'bg-white shadow-canvas ring-1 ring-slate-200/80'}`}
      style={{
        width: `${totalW}px`,
        height: `${totalH}px`,
      }}
    >
      {/* 0. FULL ENVELOPE BACKGROUND IMAGE (menutupi depan + belakang + flap atas tanpa meluber) */}
      {isFullEnvelope && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            clipPath: `polygon(${fullBgClipPolygon})`,
            backgroundColor: config.bgColor,
          }}
        >
          <img
            src={config.imageSrc}
            alt="Background amplop penuh"
            className="pointer-events-none select-none"
            style={getCoverImageStyle(config, totalW, totalH)}
            draggable={false}
          />
        </div>
      )}

      {/* 1. FLAP PENUTUP ATAS (di atas Panel Depan, trapesium) */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: `${frontX}px`,
          top: `${flapTopY}px`,
          width: `${W}px`,
          height: `${FT}px`,
          clipPath: `polygon(${taperTop}px 0, ${W - taperTop}px 0, ${W}px ${FT}px, 0 ${FT}px)`,
          backgroundColor: isFullEnvelope ? 'transparent' : config.bgColor,
          backgroundImage:
            isFullEnvelope || !config.bgGradient ? undefined : config.bgGradient,
        }}
      >
        {isFullEnvelope && (config.overlayOpacity ?? 0) > 0 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundColor: getOverlayColor(config),
              opacity: config.overlayOpacity,
            }}
          />
        )}
        {config.showPattern && config.patternType !== 'none' && (
          <IslamicPatternSVG
            patternId={`${uniqueId}-flap`}
            type={config.patternType}
            color={config.patternColor || config.accentColor}
            opacity={
              isFullEnvelope
                ? config.patternOpacity * 0.55
                : config.patternOpacity * 0.85
            }
            scale={config.patternScale ?? 1}
          />
        )}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            borderBottom: `1.5px solid ${config.accentColor}55`,
          }}
        >
          <CrescentDivider
            color={config.accentColor}
            className="h-3.5 w-20 opacity-85"
          />
        </div>
      </div>

      {/* 2. PANEL DEPAN (Kiri — Desain Utama, tegak) */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: `${frontX}px`,
          top: `${bodyY}px`,
          width: `${W}px`,
          height: `${H}px`,
        }}
      >
        <EnvelopeFrontPanel
          config={config}
          size={size}
          patternKey={`${uniqueId}-front`}
          isInsideFullEnvelope={isFullEnvelope}
          panelW={W}
          panelH={H}
        />
      </div>

      {/* 3. PANEL BELAKANG (Kanan — berdampingan dengan Panel Depan, tegak) */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: `${backX}px`,
          top: `${bodyY}px`,
          width: `${W}px`,
          height: `${H}px`,
          backgroundColor: isFullEnvelope ? 'transparent' : config.bgColor,
          backgroundImage:
            isFullEnvelope || !config.bgGradient ? undefined : config.bgGradient,
        }}
      >
        {isFullEnvelope && (config.overlayOpacity ?? 0) > 0 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundColor: getOverlayColor(config),
              opacity: config.overlayOpacity,
            }}
          />
        )}
        {config.showPattern && config.patternType !== 'none' && (
          <IslamicPatternSVG
            patternId={`${uniqueId}-back`}
            type={config.patternType}
            color={config.patternColor || config.accentColor}
            opacity={
              isFullEnvelope
                ? config.patternOpacity * 0.55
                : config.patternOpacity * 0.75
            }
            scale={config.patternScale ?? 1}
          />
        )}
        <div
          className="pointer-events-none absolute inset-[5%] rounded-[3px]"
          style={{
            border: `0.8px solid ${config.accentColor}55`,
          }}
        />
        {/* Watermark kecil di sisi belakang (tegak karena pola terbuka kanan-kiri) */}
        <div
          className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-1 p-2"
          style={{
            textShadow:
              isFullEnvelope && config.textShadow !== false
                ? '0 1px 6px rgba(0,0,0,0.6)'
                : 'none',
          }}
        >
          {config.showArabic && (
            <span
              className="opacity-70"
              style={{
                fontFamily: 'Amiri, Georgia, serif',
                fontSize: `${Math.max(10, p * 0.6)}px`,
                color: config.accentColor,
              }}
            >
              {config.arabicGreeting}
            </span>
          )}
          <span
            className="text-[7px] uppercase tracking-[0.22em] opacity-45"
            style={{ color: config.textColor }}
          >
            AmplopKu
          </span>
        </div>
      </div>

      {/* 4. AREA LEM SAMPING (di sebelah kanan Panel Belakang) */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: `${sideFlapX}px`,
          top: `${bodyY}px`,
          width: `${FS}px`,
          height: `${H}px`,
          clipPath: `polygon(0 0, ${FS}px ${taperSide}px, ${FS}px ${H - taperSide}px, 0 ${H}px)`,
          backgroundColor: '#f8fafc',
        }}
      >
        <span
          className="whitespace-nowrap font-semibold uppercase tracking-widest text-slate-400"
          style={{
            fontSize: `${Math.max(6.5, p * 0.24)}px`,
            transform: 'rotate(90deg)',
          }}
        >
          {showGuides ? 'AREA LEM' : ''}
        </span>
      </div>

      {/* 5. AREA LEM BAWAH (di bawah Panel Depan) */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: `${frontX}px`,
          top: `${flapBottomY}px`,
          width: `${W}px`,
          height: `${FB}px`,
          clipPath: `polygon(0 0, ${W}px 0, ${W - taperBottom}px ${FB}px, ${taperBottom}px ${FB}px)`,
          backgroundColor: '#f8fafc',
        }}
      >
        <span
          className="whitespace-nowrap font-semibold uppercase tracking-widest text-slate-400"
          style={{
            fontSize: `${Math.max(6.5, p * 0.24)}px`,
          }}
        >
          {showGuides ? 'AREA LEM BAWAH' : ''}
        </span>
      </div>

      {/* 6. OVERLAY GARIS POTONG (SOLID) & GARIS LIPAT (DASHED) — selalu di lapisan paling atas */}
      {showGuides && (
        <svg
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
          width={totalW}
          height={totalH}
          viewBox={`0 0 ${totalW} ${totalH}`}
          aria-hidden="true"
        >
          {/* Garis Potong Luar (Solid) */}
          <path
            d={outerPathD}
            fill="none"
            stroke={cutColor}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />

          {/* Garis Lipat (Dashed) */}
          {/* Lipatan Flap Penutup Atas */}
          <line
            x1={frontX}
            y1={bodyY}
            x2={backX}
            y2={bodyY}
            stroke={isFullEnvelope ? '#f59e0b' : foldColor}
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />
          {/* Lipatan Tengah (Antara Panel Depan & Panel Belakang) */}
          <line
            x1={backX}
            y1={bodyY}
            x2={backX}
            y2={flapBottomY}
            stroke={isFullEnvelope ? '#f59e0b' : foldColor}
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />
          {/* Lipatan Area Lem Samping */}
          <line
            x1={sideFlapX}
            y1={bodyY}
            x2={sideFlapX}
            y2={flapBottomY}
            stroke={isFullEnvelope ? '#f59e0b' : foldColor}
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />
          {/* Lipatan Area Lem Bawah */}
          <line
            x1={frontX}
            y1={flapBottomY}
            x2={backX}
            y2={flapBottomY}
            stroke={isFullEnvelope ? '#f59e0b' : foldColor}
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />

          {/* Label kecil dimensi / panduan */}
          {showLegend && (
            <text
              x={totalW / 2}
              y={totalH - Math.max(4, pad * 0.28)}
              textAnchor="middle"
              fill="#64748b"
              fontSize={Math.max(7, p * 0.26)}
              fontFamily="Poppins, sans-serif"
            >
              {size.name} ({size.widthCm}×{size.heightCm} cm) · Solid = Potong · Putus-putus = Lipat
            </text>
          )}
        </svg>
      )}
    </div>
  );
}
