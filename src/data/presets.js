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
  // Image / Logo
  imageSrc: '',
  imageSize: 28, // percentage of panel width
  imagePosX: 50, // 0 - 100
  imagePosY: 23, // 0 - 100
  imageFrame: 'circle', // 'circle' | 'square' | 'plain'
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
 * Skema net amplop vertikal/horizontal standar:
 * - Baris atas: flap penutup atas (trapesium)
 * - Baris tengah: [flap lem kiri] [Panel Depan] [flap lem kanan]
 * - Baris bawah: flap penutup bawah (mengunci amplop)
 *
 * Catatan praktis: Agar bisa dilipat menjadi amplop kantong fungsional,
 * ada flap atas, flap bawah, dan dua flap lem samping kiri & kanan.
 * Panel belakang bisa dibuat dengan melipat kertas belakang atau menempel lembar belakang;
 * untuk kemudahan cetak 1 lembar hemat A4, kami menyertakan panel belakang utuh opsional
 * dengan lipatan bawah agar amplop langsung jadi 100% tanpa kertas tambahan!
 *
 * Tunggu: kalau panel depan + panel belakang ditumpuk vertikal:
 * - Mini (7x11): total lebar = 7 + 2*1.3 = 9.6 cm, tinggi = 2.6 + 11 + 11 = 24.6 cm (MUAT 2 di A4 21x29.7!)
 * - Standar (8x12): total lebar = 8 + 2*1.4 = 10.8 cm, tinggi = 2.8 + 12 + 12 = 26.8 cm
 * - Panjang (16.5x8): total lebar = 16.5 + 2*1.3 = 19.1 cm, tinggi = 2.4 + 8 + 8 = 18.4 cm (MUAT di A4 21x29.7!)
 *
 * Ini jauh lebih autentik dan langsung bisa dilipat & dilem jadi amplop THR sungguhan!
 */
export function getDielineMetrics(size) {
  const { widthCm, heightCm, flapTopCm, flapSideCm } = size;
  const bleedPaddingCm = 0.6; // Ruang margin di sekitar pola untuk label
  const netWidthCm = widthCm + flapSideCm * 2;
  const netHeightCm = flapTopCm + heightCm + heightCm; // Flap atas + Panel Belakang + Panel Depan
  return {
    widthCm,
    heightCm,
    flapTopCm,
    flapSideCm,
    bleedPaddingCm,
    netWidthCm,
    netHeightCm,
    totalWidthCm: netWidthCm + bleedPaddingCm * 2,
    totalHeightCm: netHeightCm + bleedPaddingCm * 2,
  };
}
