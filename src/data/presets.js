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
 * Kategori tema untuk filter tabs/pills di sidebar.
 */
export const THEME_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'classic', label: 'Klasik' },
  { id: 'minimal', label: 'Minimalis' },
  { id: 'pastel', label: 'Pastel' },
  { id: 'kids', label: 'THR Kids' },
];

/**
 * 18 Preset tema Lebaran terkurasi (warna, gradien opsional, pattern, & pasangan font).
 */
export const THEME_PRESETS = [
  // === KLASIK & ELEGAN ===
  {
    id: 'emerald-gold',
    name: 'Emerald Gold',
    category: 'classic',
    description: 'Zamrud tua & emas klasik',
    bgColor: '#064e3b',
    bgGradient: 'linear-gradient(155deg, #065f46 0%, #064e3b 55%, #022c22 100%)',
    accentColor: '#d4af37',
    textColor: '#fef9e7',
    patternType: 'star8',
    patternOpacity: 0.18,
    fontId: 'playfair',
    bodyFontId: 'poppins',
  },
  {
    id: 'royal-maroon',
    name: 'Royal Maroon',
    category: 'classic',
    description: 'Merah marun & emas lembut',
    bgColor: '#5c1423',
    bgGradient: 'linear-gradient(155deg, #74192d 0%, #5c1423 55%, #3a0b15 100%)',
    accentColor: '#e0be6f',
    textColor: '#fff5e4',
    patternType: 'lantern',
    patternOpacity: 0.24,
    fontId: 'playfair',
    bodyFontId: 'poppins',
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    category: 'classic',
    description: 'Biru malam & silver emas',
    bgColor: '#0f1f3d',
    bgGradient: 'linear-gradient(155deg, #172e5a 0%, #0f1f3d 55%, #081226 100%)',
    accentColor: '#e2c275',
    textColor: '#f8fafc',
    patternType: 'mosque',
    patternOpacity: 0.22,
    fontId: 'amiri',
    bodyFontId: 'poppins',
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    category: 'classic',
    description: 'Hitam matte & emas mewah',
    bgColor: '#18181b',
    bgGradient: 'linear-gradient(155deg, #27272a 0%, #18181b 60%, #09090b 100%)',
    accentColor: '#d9b44a',
    textColor: '#fafaf9',
    patternType: 'corner',
    patternOpacity: 0.34,
    fontId: 'greatvibes',
    bodyFontId: 'poppins',
  },

  // === MINIMALIS & EARTH TONE ===
  {
    id: 'sage-minimalist',
    name: 'Sage Minimalist',
    category: 'minimal',
    description: 'Hijau sage & putih tulang',
    bgColor: '#e6eee6',
    bgGradient: 'linear-gradient(160deg, #eff4ef 0%, #e1ebe1 100%)',
    accentColor: '#4f6d5a',
    textColor: '#243a2d',
    patternType: 'botanical',
    patternOpacity: 0.26,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
  {
    id: 'warm-cream',
    name: 'Warm Cream',
    category: 'minimal',
    description: 'Krem hangat & cokelat kopi',
    bgColor: '#faf3e7',
    bgGradient: 'linear-gradient(160deg, #fdf8ef 0%, #f3e6d3 100%)',
    accentColor: '#8d5b34',
    textColor: '#432c1d',
    patternType: 'calligraphy',
    patternOpacity: 0.14,
    fontId: 'playfair',
    bodyFontId: 'poppins',
  },
  {
    id: 'terracotta-sand',
    name: 'Terracotta Sand',
    category: 'minimal',
    description: 'Cokelat bata pastel & krem',
    bgColor: '#c97b5d',
    bgGradient: 'linear-gradient(155deg, #d68b6c 0%, #c06e4f 100%)',
    accentColor: '#faebd7',
    textColor: '#fffaf3',
    patternType: 'mosque',
    patternOpacity: 0.2,
    fontId: 'playfair',
    bodyFontId: 'poppins',
  },
  {
    id: 'olive-linen',
    name: 'Olive Linen',
    category: 'minimal',
    description: 'Hijau zaitun & beige',
    bgColor: '#556045',
    bgGradient: 'linear-gradient(155deg, #637051 0%, #48523a 100%)',
    accentColor: '#e5cfa3',
    textColor: '#f9f6ef',
    patternType: 'botanical',
    patternOpacity: 0.22,
    fontId: 'amiri',
    bodyFontId: 'poppins',
  },
  {
    id: 'pure-ivory',
    name: 'Pure Ivory',
    category: 'minimal',
    description: 'Putih gading minimalis',
    bgColor: '#fcfbf7',
    bgGradient: 'linear-gradient(160deg, #ffffff 0%, #f5f3ec 100%)',
    accentColor: '#8a8d91',
    textColor: '#27272a',
    patternType: 'corner',
    patternOpacity: 0.25,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },

  // === PASTEL & ESTETIK ===
  {
    id: 'dusty-pink',
    name: 'Dusty Pink',
    category: 'pastel',
    description: 'Merah muda & rose gold',
    bgColor: '#f4dce0',
    bgGradient: 'linear-gradient(155deg, #fae8eb 0%, #ecced4 100%)',
    accentColor: '#b56e79',
    textColor: '#562933',
    patternType: 'botanical',
    patternOpacity: 0.26,
    fontId: 'greatvibes',
    bodyFontId: 'poppins',
  },
  {
    id: 'lavender-mist',
    name: 'Lavender Mist',
    category: 'pastel',
    description: 'Ungu pastel lembut & putih',
    bgColor: '#ebe5f5',
    bgGradient: 'linear-gradient(155deg, #f3effa 0%, #dfd5f0 100%)',
    accentColor: '#7a5fa8',
    textColor: '#36264d',
    patternType: 'lantern',
    patternOpacity: 0.24,
    fontId: 'greatvibes',
    bodyFontId: 'poppins',
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    category: 'pastel',
    description: 'Biru langit & navy tipis',
    bgColor: '#dff0fa',
    bgGradient: 'linear-gradient(155deg, #eef7fd 0%, #cfe7f6 100%)',
    accentColor: '#2c5d87',
    textColor: '#193b57',
    patternType: 'mosque',
    patternOpacity: 0.2,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
  {
    id: 'peach-blossom',
    name: 'Peach Blossom',
    category: 'pastel',
    description: 'Persik lembut & cokelat tua',
    bgColor: '#fce4d6',
    bgGradient: 'linear-gradient(155deg, #fef0e6 0%, #f8d4bf 100%)',
    accentColor: '#b86a4b',
    textColor: '#4f2c1f',
    patternType: 'botanical',
    patternOpacity: 0.25,
    fontId: 'playfair',
    bodyFontId: 'poppins',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'pastel',
    description: 'Matcha muda & putih krem',
    bgColor: '#d9e5c9',
    bgGradient: 'linear-gradient(155deg, #e7f0db 0%, #cbd9b7 100%)',
    accentColor: '#567341',
    textColor: '#2b3b20',
    patternType: 'ketupat',
    patternOpacity: 0.22,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },

  // === CERIA & ANAK-ANAK (THR KIDS) ===
  {
    id: 'ketupat-sunshine',
    name: 'Ketupat Sunshine',
    category: 'kids',
    description: 'Kuning cerah & hijau ketupat',
    bgColor: '#fef08a',
    bgGradient: 'linear-gradient(155deg, #fef9c3 0%, #fde047 100%)',
    accentColor: '#15803d',
    textColor: '#14532d',
    patternType: 'ketupat',
    patternOpacity: 0.28,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
  {
    id: 'mint-candy',
    name: 'Mint Candy',
    category: 'kids',
    description: 'Hijau mint & kuning pastel',
    bgColor: '#99f6e4',
    bgGradient: 'linear-gradient(155deg, #ccfbf1 0%, #5eead4 100%)',
    accentColor: '#0f766e',
    textColor: '#115e59',
    patternType: 'sparkles',
    patternOpacity: 0.26,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
  {
    id: 'ocean-pop',
    name: 'Ocean Pop',
    category: 'kids',
    description: 'Biru cerah & oranye lembut',
    bgColor: '#0284c7',
    bgGradient: 'linear-gradient(155deg, #0ea5e9 0%, #0369a1 100%)',
    accentColor: '#fdba74',
    textColor: '#ffffff',
    patternType: 'sparkles',
    patternOpacity: 0.26,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
  {
    id: 'berry-cheer',
    name: 'Berry Cheer',
    category: 'kids',
    description: 'Ungu berry cerah & krem',
    bgColor: '#7e22ce',
    bgGradient: 'linear-gradient(155deg, #9333ea 0%, #6b21a8 100%)',
    accentColor: '#fde68a',
    textColor: '#fef9c3',
    patternType: 'sparkles',
    patternOpacity: 0.25,
    fontId: 'poppins',
    bodyFontId: 'poppins',
  },
];

export const PATTERN_OPTIONS = [
  { id: 'none', name: 'Polos', desc: 'Tanpa ornamen' },
  { id: 'star8', name: 'Geometris', desc: 'Bintang 8 islami' },
  { id: 'ketupat', name: 'Ketupat', desc: 'Motif ketupat Lebaran' },
  { id: 'lantern', name: 'Lentera', desc: 'Lentera & bulan sabit' },
  { id: 'mosque', name: 'Kubah Masjid', desc: 'Siluet kubah elegan' },
  { id: 'corner', name: 'Bingkai Sudut', desc: 'Ukiran sudut klasik' },
  { id: 'calligraphy', name: 'Kaligrafi', desc: 'Watermark Eid Mubarak' },
  { id: 'botanical', name: 'Floral Zaitun', desc: 'Daun minimalis' },
  { id: 'sparkles', name: 'Bintang Kids', desc: 'Bintang & confetti' },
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
  bgGradient: 'linear-gradient(155deg, #065f46 0%, #064e3b 55%, #022c22 100%)',
  accentColor: '#d4af37',
  textColor: '#fef9e7',
  showPattern: true,
  patternType: 'star8',
  patternColor: '', // kosong = ikut accentColor
  patternOpacity: 0.16,
  patternScale: 1, // 0.5 - 2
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
