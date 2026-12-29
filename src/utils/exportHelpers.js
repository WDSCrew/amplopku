import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { getDielineMetrics } from '../data/presets';

/**
 * Tunggu Google Fonts selesai dimuat agar hasil render PNG/PDF akurat.
 */
async function waitForFonts() {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Abaikan jika browser tidak mendukung
    }
  }
}

/**
 * Render elemen DOM ke Canvas resolusi tinggi (scale: 3).
 */
export async function captureElementToCanvas(element, scale = 3) {
  await waitForFonts();
  return html2canvas(element, {
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
  });
}

/**
 * Download satu pola amplop (dieline atau pratinjau depan) sebagai PNG tajam.
 */
export async function downloadPNG(element, filename = 'amplopku-lebaran.png', scale = 3) {
  const canvas = await captureElementToCanvas(element, scale);
  const dataUrl = canvas.toDataURL('image/png', 1.0);
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Menghitung posisi grid & skala amplop agar muat presisi di lembar A4 (210 x 297 mm)
 * untuk pilihan 1, 2, atau 4 amplop per lembar.
 *
 * Mengembalikan { pageOrientation, slots: [{ xMm, yMm, wMm, hMm }], scaleFactor }.
 */
export function calculateA4Layout(size, count) {
  const metrics = getDielineMetrics(size);
  const ratio = metrics.totalWidthCm / metrics.totalHeightCm;

  // Gunakan portrait A4 secara default; gunakan landscape hanya jika layout 2 pada ukuran panjang atau 4
  let pageW = 210;
  let pageH = 297;
  let orientation = 'portrait';

  if (count === 2 && size.orientation === 'portrait') {
    // 2 kolom berdampingan di portrait (lebar 210, tinggi 297) — SANGAT PAS untuk Mini & Standar!
    orientation = 'portrait';
    pageW = 210;
    pageH = 297;
  } else if (count === 2 && size.orientation === 'landscape') {
    // 2 baris bertumpuk di landscape atau portrait?
    // Pada portrait 210x297, 2x tinggi ~196mm = 392mm -> terlalu tinggi jika 100%, jadi lebih hemat jika 297/2 = 148mm atau portrait 191mm lebar
    orientation = 'portrait';
    pageW = 210;
    pageH = 297;
  } else if (count === 4 && size.orientation === 'landscape') {
    orientation = 'landscape';
    pageW = 297;
    pageH = 210;
  }

  const marginX = 8; // mm
  const marginTop = 10; // mm
  const marginBottom = 10; // mm
  const gap = 5; // mm

  const availW = pageW - marginX * 2;
  const availH = pageH - marginTop - marginBottom;

  let cols = 1;
  let rows = 1;
  if (count === 1) {
    cols = 1;
    rows = 1;
  } else if (count === 2) {
    if (size.orientation === 'landscape') {
      cols = 1;
      rows = 2;
    } else {
      cols = 2;
      rows = 1;
    }
  } else if (count === 4) {
    cols = 2;
    rows = 2;
  }

  const cellW = (availW - gap * (cols - 1)) / cols;
  const cellH = (availH - gap * (rows - 1)) / rows;

  // Dimensi asli amplop dalam mm
  const rawW = metrics.totalWidthCm * 10;
  const rawH = metrics.totalHeightCm * 10;

  // Pertahankan ukuran asli 1:1 jika muat di cell; jika tidak, perkecil proporsional agar tidak terpotong
  const fitScale = Math.min(1, cellW / rawW, cellH / rawH);
  const drawW = rawW * fitScale;
  const drawH = rawH * fitScale;

  // Pastikan proporsi akurat
  const finalW = Math.min(drawW, drawH * ratio);
  const finalH = finalW / ratio;

  // Pusatkan keseluruhan grid di tengah lembar A4
  const totalGridW = cols * finalW + (cols - 1) * gap;
  const totalGridH = rows * finalH + (rows - 1) * gap;
  const startX = (pageW - totalGridW) / 2;
  const startY = (pageH - totalGridH) / 2;

  const slots = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (slots.length >= count) break;
      slots.push({
        xMm: startX + c * (finalW + gap),
        yMm: startY + r * (finalH + gap),
        wMm: finalW,
        hMm: finalH,
      });
    }
  }

  return {
    orientation,
    pageW,
    pageH,
    cols,
    rows,
    slots,
    scalePercent: Math.round(fitScale * 100),
    isActualSize: fitScale >= 0.995,
  };
}

/**
 * Membuat & mengunduh dokumen PDF ukuran A4 siap cetak dengan 1, 2, atau 4 amplop.
 */
export async function downloadPDF(
  dielineElement,
  size,
  count = 2,
  filename = 'amplopku-a4-siap-cetak.pdf',
) {
  const canvas = await captureElementToCanvas(dielineElement, 3);
  const imgData = canvas.toDataURL('image/png', 1.0);

  const layout = calculateA4Layout(size, count);

  const pdf = new jsPDF({
    orientation: layout.orientation,
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Gambar header panduan cetak tipis di bagian atas A4
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  pdf.setTextColor(100, 116, 139);
  const headerText = `AmplopKu — ${size.name} (${size.widthCm}×${size.heightCm} cm) · ${count} amplop/lembar A4 · Skala: ${layout.scalePercent}% · Garis solid = potong, putus-putus = lipat`;
  pdf.text(headerText, layout.pageW / 2, 6, { align: 'center' });

  // Masukkan pola amplop ke setiap slot
  layout.slots.forEach((slot) => {
    pdf.addImage(imgData, 'PNG', slot.xMm, slot.yMm, slot.wMm, slot.hMm, undefined, 'FAST');
  });

  // Tanda potong tipis antar slot jika lebih dari 1 amplop
  if (count > 1) {
    pdf.setDrawColor(203, 213, 225);
    pdf.setLineWidth(0.15);
    pdf.setLineDashPattern([2, 2], 0);
    if (layout.cols === 2) {
      const midX = layout.pageW / 2;
      pdf.line(midX, 10, midX, layout.pageH - 10);
    }
    if (layout.rows === 2) {
      const midY = layout.pageH / 2;
      pdf.line(8, midY, layout.pageW - 8, midY);
    }
  }

  // Footer kecil
  pdf.setFontSize(6.5);
  pdf.setTextColor(148, 163, 184);
  pdf.text(
    'Tip: Pilih "Actual Size / 100%" pada dialog printer untuk ukuran presisi.',
    layout.pageW / 2,
    layout.pageH - 4,
    { align: 'center' },
  );

  pdf.save(filename);
}
