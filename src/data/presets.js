/**
 * Preset ukuran amplop terlipat (dalam cm).
 * Standar ukuran kertas A4 = 21 x 29.7 cm.
 */
export const ENVELOPE_SIZES = [
  {
    id: 'mini',
    name: 'Mini THR',
    subtitle: 'Uang dilipat 2–3 kali',
    widthCm: 7,
    heightCm: 11,
    flapTopCm: 2.6,
    flapBottomCm: 1.4,
    flapSideCm: 1.3,
    orientation: 'portrait',
  },
  {
    id: 'standard',
    name: 'Standar',
    subtitle: 'Pas untuk uang dilipat 2',
    widthCm: 8,
    heightCm: 12,
    flapTopCm: 2.8,
    flapBottomCm: 1.5,
    flapSideCm: 1.4,
    orientation: 'portrait',
  },
  {
    id: 'long',
    name: 'Panjang (Tanpa Lipat)',
    subtitle: 'Uang kertas utuh tidak dilipat',
    widthCm: 16.5,
    heightCm: 8,
    flapTopCm: 2.4,
    flapBottomCm: 1.3,
    flapSideCm: 1.3,
    orientation: 'landscape',
  },
];

/**
 * 5+ Preset tema Lebaran elegan.
 */
export const THEME_PRESETS = [
  {
    id: 'emerald-gold',
    name: 'Emerald Gold',
    description: 'Hijau zamrud & aksen emas klasik',
    bgColor: '#064e3b',
    accentColor: '#d4af37',
    textColor: '#fef9e7',
    patternType: 'star8',
    patternOpacity: 0.14,
  },
  {
    id: 'sage-minimalist',
    name: 'Sage Minimalist',
    description: 'Hijau sage lembut modern',
    bgColor: '#e9efe8',
    accentColor: '#4f6d5a',
    textColor: '#243a2d',
    patternType: 'arabesque',
    patternOpacity: 0.12,
  },
  {
    id: 'midnight-blue',
    name: 'Midnight Blue',
    description: 'Biru malam elegan & perak emas',
    bgColor: '#0f1f3d',
    accentColor: '#e2c275',
    textColor: '#f8fafc',
    patternType: 'diamond',
    patternOpacity: 0.15,
  },
  {
    id: 'warm-cream',
    name: 'Warm Cream',
    description: 'Krem hangat & terakota lembut',
    bgColor: '#faf3e7',
    accentColor: '#b07d4f',
    textColor: '#432c1d',
    patternType: 'arch',
    patternOpacity: 0.12,
  },
  {
    id: 'royal-maroon',
    name: 'Royal Maroon',
    description: 'Merah marun mewah & emas tua',
    bgColor: '#5c1423',
    accentColor: '#e0be6f',
    textColor: '#fff5e4',
    patternType: 'star8',
    patternOpacity: 0.13,
  },
  {
    id: 'olive-sand',
    name: 'Olive & Sand',
    description: 'Zaitun tenang & pasir hangat',
    bgColor: '#48523c',
    accentColor: '#e5cfa3',
    textColor: '#f9f6ef',
    patternType: 'arabesque',
    patternOpacity: 0.12,
  },
];

export const PATTERN_OPTIONS = [
  { id: 'star8', name: 'Bintang 8' },
  { id: 'arabesque', name: 'Arabesque' },
  { id: 'diamond', name: 'Geometri Ketupat' },
  { id: 'arch', name: 'Lengkungan' },
];

export const FONT_OPTIONS = [
  {
    id: 'playfair',
    name: 'Playfair Display',
    label: 'Serif Elegan',
    family: '"Playfair Display", Georgia, serif',
    sample: 'Idul Fitri',
  },
  {
    id: 'greatvibes',
    name: 'Great Vibes',
    label: 'Kaligrafi Latin',
    family: '"Great Vibes", cursive',
    sample: 'Idul Fitri',
  },
  {
    id: 'amiri',
    name: 'Amiri',
    label: 'Klasik Islami',
    family: 'Amiri, Georgia, serif',
    sample: 'Idul Fitri',
  },
  {
    id: 'poppins',
    name: 'Poppins',
    label: 'Modern Bersih',
    family: 'Poppins, ui-sans-serif, sans-serif',
    sample: 'Idul Fitri',
  },
];

export const IMAGE_FRAMES = [
  { id: 'circle', name: 'Lingkaran' },
  { id: 'square', name: 'Kotak' },
  { id: 'plain', name: 'Polos' },
];

export const IMAGE_MODES = [
  { id: 'logo', name: 'Logo / Bingkai' },
  { id: 'full-front', name: 'Full Depan' },
  { id: 'full-envelope', name: 'Full Amplop' },
];

export const OVERLAY_TONES = [
  { id: 'dark', name: 'Gelap', color: '#000000' },
  { id: 'light', name: 'Terang', color: '#ffffff' },
  { id: 'theme', name: 'Warna Dasar', color: null },
];

export const PDF_LAYOUT_OPTIONS = [
  { count: 1, label: '1 / A4', desc: '1 amplop di tengah lembar A4' },
  { count: 2, label: '2 / A4', desc: '2 amplop tersusun rapi per lembar' },
  { count: 4, label: '4 / A4', desc: 'Hemat kertas, grid 2×2 otomatis' },
];

export const DEFAULT_CONFIG = {
  sizeId: 'standard',
  viewMode: 'dieline', // 'dieline' | 'folded'
  themeId: 'emerald-gold',
  bgColor: '#064e3b',
  accentColor: '#d4af37',
  textColor: '#fef9e7',
  showPattern: true,
  patternType: 'star8',
  patternOpacity: 0.14,
  showGuides: true,
  showLegend: true,
  // Image / Logo / Full Background
  imageSrc: '',
  imageMode: 'logo', // 'logo' | 'full-front' | 'full-envelope'
  imageAspect: 1, // naturalWidth / naturalHeight
  imageSize: 28, // percentage of panel width (logo mode)
  imagePosX: 50, // 0 - 100 (logo mode)
  imagePosY: 23, // 0 - 100 (logo mode)
  imageFrame: 'circle', // 'circle' | 'square' | 'plain' (logo mode)
  imageZoom: 100, // 50 - 300 (full modes)
  imagePanX: 0, // -100 - 100 (full modes)
  imagePanY: 0, // -100 - 100 (full modes)
  imageOpacity: 1, // 0.1 - 1 (full modes)
  overlayTone: 'dark', // 'dark' | 'light' | 'theme'
  overlayOpacity: 0.25, // 0 - 0.85
  textShadow: true,
  // Typography
  title: 'Selamat Hari Raya Idul Fitri',
  subtitle: 'Mohon Maaf Lahir dan Batin',
  arabicGreeting: 'عيد مبارك',
  showArabic: true,
  fromText: 'Keluarga Besar Budi & Ani',
  toText: '',
  fontId: 'playfair',
  bodyFontId: 'poppins',
  titleScale: 1, // 0.7 - 1.4
  bodyScale: 1, // 0.75 - 1.35
  // Export
  pdfLayout: 2,
};

/**
 * Menghitung dimensi total jaring-jaring (dieline) dalam cm.
 *
 * Skema pola terbuka kanan-kiri (horizontal):
 * - Tengah (berdampingan): [Panel Depan] [Panel Belakang] [AREA LEM SAMPING]
 * - Atas Panel Depan: Flap penutup atas (trapesium)
 * - Bawah Panel Depan: AREA LEM BAWAH (trapesium)
 */
export function getDielineMetrics(size) {
  const { widthCm, heightCm, flapTopCm, flapBottomCm, flapSideCm } = size;
  const bleedPaddingCm = 0.6; // Ruang margin di sekitar pola untuk label
  const netWidthCm = widthCm + widthCm + flapSideCm; // Panel Depan + Panel Belakang + Flap Lem Samping
  const netHeightCm = flapTopCm + heightCm + flapBottomCm; // Flap Atas + Tinggi Amplop + Flap Lem Bawah
  return {
    widthCm,
    heightCm,
    flapTopCm,
    flapBottomCm,
    flapSideCm,
    bleedPaddingCm,
    netWidthCm,
    netHeightCm,
    totalWidthCm: netWidthCm + bleedPaddingCm * 2,
    totalHeightCm: netHeightCm + bleedPaddingCm * 2,
  };
}
