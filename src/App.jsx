import React, { useState, useRef, useMemo } from 'react';
import {
  Mail,
  Ruler,
  Palette,
  Type,
  Download,
  Shuffle,
  RotateCcw,
  Scissors,
  Eye,
  Printer,
  Image as ImageIcon,
  Trash2,
  Loader2,
  Check,
  Sparkles,
  FileDown,
  ZoomIn,
  ZoomOut,
  Info,
} from 'lucide-react';
import {
  ENVELOPE_SIZES,
  THEME_PRESETS,
  THEME_CATEGORIES,
  PATTERN_OPTIONS,
  FONT_OPTIONS,
  IMAGE_FRAMES,
  IMAGE_MODES,
  OVERLAY_TONES,
  FLAP_STYLES,
  STICKER_OPTIONS,
  QUICK_GREETINGS,
  PDF_LAYOUT_OPTIONS,
  DEFAULT_CONFIG,
  getDielineMetrics,
} from './data/presets';
import {
  EnvelopeDieline,
  FoldedEnvelopePreview,
  buildTopFlapClosedPath,
} from './components/EnvelopeCanvas';
import { EnvelopeOrnamentSVG } from './components/IslamicPatterns';
import {
  downloadPNG,
  downloadPDF,
  calculateA4Layout,
} from './utils/exportHelpers';

const TABS = [
  { id: 'size', label: 'Ukuran & Bentuk', icon: Ruler },
  { id: 'theme', label: 'Tema', icon: Palette },
  { id: 'text', label: 'Teks', icon: Type },
  { id: 'export', label: 'Ekspor', icon: Download },
];

export default function App() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState('theme');
  const [themeCategory, setThemeCategory] = useState('all');
  const [zoom, setZoom] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const [toast, setToast] = useState(null);

  const exportDielineRef = useRef(null);
  const previewFoldedRef = useRef(null);
  const fileInputRef = useRef(null);

  const currentSize = useMemo(
    () =>
      ENVELOPE_SIZES.find((s) => s.id === config.sizeId) || ENVELOPE_SIZES[1],
    [config.sizeId],
  );

  const metrics = useMemo(() => getDielineMetrics(currentSize), [currentSize]);

  const a4PreviewInfo = useMemo(
    () => calculateA4Layout(currentSize, config.pdfLayout),
    [currentSize, config.pdfLayout],
  );

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
    window.clearTimeout(window.__amplopkuToast);
    window.__amplopkuToast = window.setTimeout(() => setToast(null), 3000);
  };

  const updateConfig = (patch) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const filteredThemes = useMemo(
    () =>
      themeCategory === 'all'
        ? THEME_PRESETS
        : THEME_PRESETS.filter((t) => t.category === themeCategory),
    [themeCategory],
  );

  const applyTheme = (theme) => {
    updateConfig({
      themeId: theme.id,
      bgColor: theme.bgColor,
      bgGradient: theme.bgGradient || '',
      accentColor: theme.accentColor,
      textColor: theme.textColor,
      showPattern: theme.patternType !== 'none',
      patternType: theme.patternType,
      patternColor: '', // ikut warna aksen tema
      patternOpacity: theme.patternOpacity,
      patternScale: 1,
      showSticker: Boolean(theme.stickerText),
      stickerText: theme.stickerText || 'EID MUBARAK',
      stickerBg: theme.stickerBg || theme.accentColor,
      stickerColor: theme.stickerColor || '#ffffff',
      ...(theme.fontId ? { fontId: theme.fontId } : {}),
      ...(theme.bodyFontId ? { bodyFontId: theme.bodyFontId } : {}),
      ...(theme.defaultTitle ? { title: theme.defaultTitle } : {}),
      ...(theme.defaultSubtitle ? { subtitle: theme.defaultSubtitle } : {}),
    });
  };

  const handleRandomTheme = () => {
    const others = THEME_PRESETS.filter((t) => t.id !== config.themeId);
    const chosen = others[Math.floor(Math.random() * others.length)];
    applyTheme(chosen);
    const fontName =
      FONT_OPTIONS.find((f) => f.id === chosen.fontId)?.name || 'Default';
    showToast(`Tema diacak: ${chosen.name} (${fontName})`);
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setZoom(1);
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast('Desain dikembalikan ke pengaturan awal');
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Mohon pilih file gambar (PNG, JPG, WebP, SVG).', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 5 MB agar tetap cepat.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const img = new window.Image();
      img.onload = () => {
        const aspect =
          img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
        updateConfig({
          imageSrc: dataUrl,
          imageAspect: aspect,
          imageZoom: 100,
          imagePanX: 0,
          imagePanY: 0,
        });
        showToast('Gambar berhasil ditambahkan');
      };
      img.onerror = () => {
        updateConfig({
          imageSrc: dataUrl,
          imageAspect: 1,
          imageZoom: 100,
          imagePanX: 0,
          imagePanY: 0,
        });
        showToast('Gambar berhasil ditambahkan');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleResetImagePosition = () => {
    updateConfig({
      imageZoom: 100,
      imagePanX: 0,
      imagePanY: 0,
      imagePosX: 50,
      imagePosY: 23,
      imageSize: 28,
    });
    showToast('Posisi & zoom gambar dikembalikan ke tengah');
  };

  const handleRemoveImage = () => {
    updateConfig({
      imageSrc: '',
      imageMode: 'logo',
      imageZoom: 100,
      imagePanX: 0,
      imagePanY: 0,
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast('Gambar dihapus');
  };

  const handleDownloadPNG = async () => {
    const targetEl =
      config.viewMode === 'folded'
        ? previewFoldedRef.current
        : exportDielineRef.current;

    if (!targetEl) return;
    setIsExporting(true);
    setExportStatus('Merender PNG resolusi tinggi (3×)...');
    try {
      const modeSlug = config.viewMode === 'folded' ? 'depan' : 'pola';
      const safeSize = currentSize.id;
      await downloadPNG(
        targetEl,
        `amplopku-${safeSize}-${modeSlug}.png`,
        3,
      );
      showToast('PNG resolusi tinggi berhasil diunduh!');
    } catch (err) {
      console.error(err);
      showToast('Gagal mengekspor PNG. Coba ulangi.', 'error');
    } finally {
      setIsExporting(false);
      setExportStatus('');
    }
  };

  const handleDownloadPDF = async () => {
    if (!exportDielineRef.current) return;
    setIsExporting(true);
    setExportStatus(`Menyusun PDF A4 (${config.pdfLayout} amplop/lembar)...`);
    try {
      await downloadPDF(
        exportDielineRef.current,
        currentSize,
        config.pdfLayout,
        `amplopku-${currentSize.id}-${config.pdfLayout}perA4.pdf`,
      );
      showToast(`PDF A4 (${config.pdfLayout} amplop) berhasil diunduh!`);
    } catch (err) {
      console.error(err);
      showToast('Gagal membuat PDF. Coba ulangi.', 'error');
    } finally {
      setIsExporting(false);
      setExportStatus('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Skala tampilan pola di layar agar selalu proporsional & tidak meluap
  const screenPxPerCm = useMemo(() => {
    const base =
      currentSize.orientation === 'landscape'
        ? 21
        : currentSize.id === 'mini'
          ? 22
          : 20;
    return base * zoom;
  }, [currentSize, zoom]);

  const printSlots = useMemo(
    () => Array.from({ length: config.pdfLayout }, (_, i) => i),
    [config.pdfLayout],
  );

  // Hitung ukuran cm untuk print sheet agar muat rapi
  const printPxPerCm = useMemo(() => {
    // 1 cm CSS = 37.795 px @ 96dpi
    const base = 37.795;
    const scale = a4PreviewInfo.scalePercent / 100;
    return base * Math.min(1, scale * 0.96);
  }, [a4PreviewInfo]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f4f6f5] text-slate-800">
      {/* ================================================================
          HEADER (no-print)
          ================================================================ */}
      <header className="no-print z-40 shrink-0 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-amber-300 shadow-sm">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-900">
                Amplop<span className="text-brand-700">Ku</span>
              </h1>
              <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
                Studio Amplop Lebaran (THR) · 100% di Browser
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomTheme}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
              title="Acak tema dan font"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Acak Tema</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              title="Reset desain ke awal"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('export')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          MAIN WORKSPACE (no-print)
          Mobile: Preview di atas, kontrol di bawah (flex-col-reverse)
          Desktop: Sidebar kiri + Kanvas Preview kanan
          ================================================================ */}
      <main className="no-print mx-auto flex w-full max-w-[1600px] flex-1 flex-col-reverse overflow-hidden lg:flex-row">
        {/* LEFT SIDEBAR: Controls — scroll independen di desktop, normal di mobile */}
        <aside className="flex w-full shrink-0 flex-col border-t border-slate-200/80 bg-white lg:h-full lg:w-[390px] lg:border-r lg:border-t-0 xl:w-[410px]">
          {/* Tab Switcher */}
          <nav
            aria-label="Menu kustomisasi"
            className="grid grid-cols-4 border-b border-slate-200/80 bg-slate-50/70 p-1.5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-semibold transition sm:flex-row sm:text-xs ${
                    isActive
                      ? 'bg-white text-brand-800 shadow-sm ring-1 ring-slate-200/80'
                      : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Scrollable Tab Content */}
          <div className="custom-scroll min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
            {/* ---------------- TAB: UKURAN ---------------- */}
            {activeTab === 'size' && (
              <div className="space-y-6">
                <section>
                  <h2 className="mb-1 text-sm font-bold text-slate-900">
                    Pilih Ukuran Amplop
                  </h2>
                  <p className="mb-3 text-xs text-slate-500">
                    Dimensi yang tertera adalah ukuran amplop setelah dilipat.
                  </p>

                  <div className="space-y-2.5">
                    {ENVELOPE_SIZES.map((s) => {
                      const active = config.sizeId === s.id;
                      const m = getDielineMetrics(s);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => updateConfig({ sizeId: s.id })}
                          className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                            active
                              ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600/20'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                                active
                                  ? 'border-brand-300 bg-white text-brand-700'
                                  : 'border-slate-200 bg-slate-50 text-slate-400'
                              }`}
                            >
                              <div
                                className="rounded-[2px] border-2 border-current"
                                style={{
                                  width:
                                    s.orientation === 'landscape'
                                      ? '26px'
                                      : s.id === 'mini'
                                        ? '14px'
                                        : '17px',
                                  height:
                                    s.orientation === 'landscape'
                                      ? '13px'
                                      : s.id === 'mini'
                                        ? '22px'
                                        : '25px',
                                }}
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-slate-900">
                                  {s.name}
                                </span>
                                {active && (
                                  <Check className="h-4 w-4 text-brand-700" />
                                )}
                              </div>
                              <p className="text-xs text-slate-500">
                                {s.subtitle}
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium text-brand-700">
                                Terlipat: {s.widthCm} × {s.heightCm} cm · Pola:{' '}
                                {m.netWidthCm.toFixed(1)} ×{' '}
                                {m.netHeightCm.toFixed(1)} cm
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Model Potongan / Tutup Amplop */}
                <section>
                  <h2 className="mb-1 text-sm font-bold text-slate-900">
                    Model Tutup / Potongan Flap
                  </h2>
                  <p className="mb-3 text-xs text-slate-500">
                    Pilih bentuk tutup atas amplop. Pola potong & pratinjau terlipat otomatis sinkron.
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {FLAP_STYLES.map((st) => {
                      const active = (config.flapStyle || 'arch') === st.id;
                      const thumbPath = buildTopFlapClosedPath(st.id, 64, 24);
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => updateConfig({ flapStyle: st.id })}
                          title={st.desc}
                          className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition ${
                            active
                              ? 'border-brand-600 bg-brand-50/80 text-brand-900 ring-2 ring-brand-600/20'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <svg
                            viewBox="0 0 64 38"
                            className="h-9 w-14"
                            aria-hidden="true"
                          >
                            {/* Flap atas */}
                            <path
                              d={thumbPath}
                              fill={active ? '#d5ece4' : '#f1f5f9'}
                              stroke={active ? '#0f4e3e' : '#64748b'}
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                            {/* Badan amplop mini */}
                            <rect
                              x="0"
                              y="24"
                              width="64"
                              height="13"
                              fill={active ? '#eef7f4' : '#f8fafc'}
                              stroke={active ? '#0f4e3e' : '#64748b'}
                              strokeWidth="1.5"
                            />
                            {/* Garis lipat */}
                            <line
                              x1="0"
                              y1="24"
                              x2="64"
                              y2="24"
                              stroke={active ? '#0284c7' : '#94a3b8'}
                              strokeWidth="1.2"
                              strokeDasharray="3 2"
                            />
                          </svg>
                          <span className="truncate text-[10px] font-bold leading-tight">
                            {st.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Panduan Potong & Lipat
                  </h3>
                  <div className="space-y-2.5">
                    <label className="flex cursor-pointer items-center justify-between">
                      <span className="text-xs font-medium text-slate-700">
                        Tampilkan garis potong & lipat
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showGuides}
                        onChange={(e) =>
                          updateConfig({ showGuides: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-brand-700 accent-brand-700"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-between">
                      <span className="text-xs font-medium text-slate-700">
                        Tampilkan keterangan ukuran di pola
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showLegend}
                        onChange={(e) =>
                          updateConfig({ showLegend: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-brand-700 accent-brand-700"
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-white p-2.5 text-[11px] text-slate-500 ring-1 ring-slate-200/70">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    <p>
                      Gunakan kertas <strong>Art Paper / Concorde 120–160 gsm</strong> atau HVS tebal agar hasil lipatan kokoh dan tinta tajam.
                    </p>
                  </div>
                </section>
              </div>
            )}

            {/* ---------------- TAB: TEMA ---------------- */}
            {activeTab === 'theme' && (
              <div className="space-y-6">
                {/* Preset Tema */}
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900">
                      Preset Tema ({filteredThemes.length})
                    </h2>
                    <button
                      type="button"
                      onClick={handleRandomTheme}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700 hover:underline"
                    >
                      <Sparkles className="h-3 w-3" />
                      Acak
                    </button>
                  </div>

                  {/* Filter Kategori Pills */}
                  <div className="custom-scroll mb-3 flex gap-1.5 overflow-x-auto pb-1">
                    {THEME_CATEGORIES.map((cat) => {
                      const isActive = themeCategory === cat.id;
                      const count =
                        cat.id === 'all'
                          ? THEME_PRESETS.length
                          : THEME_PRESETS.filter((t) => t.category === cat.id)
                              .length;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setThemeCategory(cat.id)}
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            isActive
                              ? 'bg-brand-700 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {cat.label}{' '}
                          <span
                            className={
                              isActive ? 'opacity-80' : 'text-slate-400'
                            }
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Grid 3 Kolom Kartu Tema */}
                  <div className="grid grid-cols-3 gap-2">
                    {filteredThemes.map((theme) => {
                      const active = config.themeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => applyTheme(theme)}
                          title={`${theme.name} — ${theme.description}`}
                          className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition ${
                            active
                              ? 'border-brand-600 ring-2 ring-brand-600/25'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div
                            className="relative flex h-11 w-full items-center justify-center p-1.5"
                            style={{
                              backgroundColor: theme.bgColor,
                              backgroundImage: theme.bgGradient,
                            }}
                          >
                            <div
                              className="flex h-full w-full items-center justify-center gap-1 rounded-[4px] border"
                              style={{
                                borderColor: theme.accentColor,
                                color: theme.textColor,
                              }}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: theme.accentColor }}
                              />
                              <span
                                className="text-[10px] font-bold leading-none"
                                style={{ color: theme.textColor }}
                              >
                                Aa
                              </span>
                            </div>
                            {active && (
                              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-700 text-white shadow">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                          <div className="bg-white px-1.5 py-1.5">
                            <p className="truncate text-[10px] font-bold leading-tight text-slate-800">
                              {theme.name}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Color Pickers */}
                <section>
                  <h3 className="mb-2.5 text-sm font-bold text-slate-900">
                    Warna Kustom
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'bgColor', label: 'Dasar' },
                      { key: 'accentColor', label: 'Aksen' },
                      { key: 'textColor', label: 'Teks' },
                    ].map(({ key, label }) => (
                      <label
                        key={key}
                        className="flex cursor-pointer flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-2.5 transition hover:border-slate-300"
                      >
                        <span className="text-[11px] font-semibold text-slate-600">
                          {label}
                        </span>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={config[key]}
                            onChange={(e) =>
                              updateConfig({
                                [key]: e.target.value,
                                ...(key === 'bgColor' ? { bgGradient: '' } : {}),
                                themeId: 'custom',
                              })
                            }
                            className="h-7 w-7 cursor-pointer overflow-hidden rounded border-0 bg-transparent p-0"
                          />
                          <span className="truncate font-mono text-[10px] uppercase text-slate-500">
                            {config[key]}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </section>

                {/* Koleksi Ornamen SVG Lebaran */}
                <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Ornamen & Motif SVG
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        9 ornamen vektor tajam siap cetak
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.showPattern}
                      onChange={(e) =>
                        updateConfig({ showPattern: e.target.checked })
                      }
                      className="h-4 w-4 rounded accent-brand-700"
                    />
                  </div>

                  {config.showPattern && (
                    <div className="mt-3 space-y-3">
                      {/* Grid Preview 3 Kolom Ornamen */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {PATTERN_OPTIONS.map((pat) => {
                          const isSelected = config.patternType === pat.id;
                          return (
                            <button
                              key={pat.id}
                              type="button"
                              onClick={() =>
                                updateConfig({ patternType: pat.id })
                              }
                              title={pat.desc}
                              className={`flex flex-col items-center overflow-hidden rounded-lg border text-center transition ${
                                isSelected
                                  ? 'border-brand-600 bg-white text-brand-800 ring-1 ring-brand-600/20 shadow-sm'
                                  : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
                              }`}
                            >
                              <div
                                className="relative h-10 w-full overflow-hidden"
                                style={{
                                  backgroundColor: config.bgColor,
                                }}
                              >
                                {pat.id === 'none' ? (
                                  <div className="flex h-full w-full items-center justify-center text-[9px] font-medium opacity-60" style={{ color: config.textColor }}>
                                    —
                                  </div>
                                ) : (
                                  <EnvelopeOrnamentSVG
                                    patternId={`thumb-${pat.id}`}
                                    type={pat.id}
                                    color={
                                      config.patternColor || config.accentColor
                                    }
                                    opacity={0.75}
                                    scale={0.65}
                                  />
                                )}
                              </div>
                              <span className="w-full truncate px-1 py-1 text-[10px] font-semibold">
                                {pat.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {config.patternType !== 'none' && (
                        <>
                          {/* Warna Ornamen */}
                          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                            <span className="text-[11px] font-semibold text-slate-700">
                              Warna Ornamen
                            </span>
                            <div className="flex items-center gap-2">
                              {config.patternColor && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateConfig({ patternColor: '' })
                                  }
                                  className="text-[10px] font-medium text-slate-500 hover:text-brand-700 hover:underline"
                                >
                                  Ikut Tema
                                </button>
                              )}
                              <input
                                type="color"
                                value={
                                  config.patternColor || config.accentColor
                                }
                                onChange={(e) =>
                                  updateConfig({ patternColor: e.target.value })
                                }
                                className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                              />
                            </div>
                          </div>

                          {/* Opasitas Ornamen (0% - 100%) */}
                          <div>
                            <div className="mb-1 flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-slate-600">
                                Opasitas Ornamen
                              </span>
                              <span className="font-mono font-semibold text-brand-700">
                                {Math.round(config.patternOpacity * 100)}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.02"
                              value={config.patternOpacity}
                              onChange={(e) =>
                                updateConfig({
                                  patternOpacity: parseFloat(e.target.value),
                                })
                              }
                              className="studio-range w-full"
                            />
                          </div>

                          {/* Skala / Ukuran Motif */}
                          <div>
                            <div className="mb-1 flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-slate-600">
                                Skala / Ukuran Motif
                              </span>
                              <span className="font-mono font-semibold text-brand-700">
                                {Math.round((config.patternScale ?? 1) * 100)}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="0.5"
                              max="2"
                              step="0.05"
                              value={config.patternScale ?? 1}
                              onChange={(e) =>
                                updateConfig({
                                  patternScale: parseFloat(e.target.value),
                                })
                              }
                              className="studio-range w-full"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </section>

                {/* Upload Gambar / Foto / Logo */}
                <section className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      Upload Foto / Logo
                    </h3>
                    {config.imageSrc && (
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:underline"
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus
                      </button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  {!config.imageSrc ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-4 py-5 text-center transition hover:border-brand-400 hover:bg-brand-50/50"
                    >
                      <ImageIcon className="h-6 w-6 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-700">
                        Klik untuk unggah gambar lokal
                      </span>
                      <span className="text-[10px] text-slate-400">
                        PNG, JPG, WebP, atau SVG (diproses 100% di HP/PC Anda)
                      </span>
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-2">
                        <img
                          src={config.imageSrc}
                          alt="Preview upload"
                          className="h-11 w-11 rounded-lg object-cover ring-1 ring-slate-200"
                        />
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-slate-700">
                            Gambar terpasang
                          </p>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="text-[11px] font-semibold text-brand-700 hover:underline"
                            >
                              Ganti gambar
                            </button>
                            <button
                              type="button"
                              onClick={handleResetImagePosition}
                              className="text-[11px] font-medium text-slate-500 hover:text-slate-800 hover:underline"
                            >
                              Reset Posisi
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Mode Penempatan Gambar */}
                      <div>
                        <span className="mb-1.5 block text-[11px] font-semibold text-slate-600">
                          Mode Penempatan
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {IMAGE_MODES.map((mode) => (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() =>
                                updateConfig({ imageMode: mode.id })
                              }
                              className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                                (config.imageMode || 'logo') === mode.id
                                  ? 'border-brand-600 bg-brand-50 text-brand-800'
                                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {mode.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* KONTROL MODE LOGO / BINGKAI */}
                      {(config.imageMode || 'logo') === 'logo' ? (
                        <>
                          {/* Bentuk Bingkai */}
                          <div>
                            <span className="mb-1.5 block text-[11px] font-semibold text-slate-600">
                              Bentuk Bingkai
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {IMAGE_FRAMES.map((frame) => (
                                <button
                                  key={frame.id}
                                  type="button"
                                  onClick={() =>
                                    updateConfig({ imageFrame: frame.id })
                                  }
                                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition ${
                                    config.imageFrame === frame.id
                                      ? 'border-brand-600 bg-brand-50 text-brand-800'
                                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  {frame.name}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Ukuran Gambar */}
                          <div>
                            <div className="mb-1 flex justify-between text-[11px]">
                              <span className="font-semibold text-slate-600">
                                Ukuran
                              </span>
                              <span className="font-mono text-brand-700">
                                {config.imageSize}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="14"
                              max="60"
                              value={config.imageSize}
                              onChange={(e) =>
                                updateConfig({
                                  imageSize: Number(e.target.value),
                                })
                              }
                              className="studio-range w-full"
                            />
                          </div>

                          {/* Posisi X & Y */}
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <div className="mb-1 flex justify-between text-[11px]">
                                <span className="font-semibold text-slate-600">
                                  Posisi Kiri-Kanan
                                </span>
                                <span className="font-mono text-brand-700">
                                  {config.imagePosX}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min="15"
                                max="85"
                                value={config.imagePosX}
                                onChange={(e) =>
                                  updateConfig({
                                    imagePosX: Number(e.target.value),
                                  })
                                }
                                className="studio-range w-full"
                              />
                            </div>
                            <div>
                              <div className="mb-1 flex justify-between text-[11px]">
                                <span className="font-semibold text-slate-600">
                                  Posisi Atas-Bawah
                                </span>
                                <span className="font-mono text-brand-700">
                                  {config.imagePosY}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min="12"
                                max="82"
                                value={config.imagePosY}
                                onChange={(e) =>
                                  updateConfig({
                                    imagePosY: Number(e.target.value),
                                  })
                                }
                                className="studio-range w-full"
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        /* KONTROL MODE FULL DEPAN / FULL AMPLOP */
                        <div className="space-y-3 rounded-lg border border-brand-100 bg-brand-50/40 p-2.5">
                          <p className="text-[10px] leading-relaxed text-slate-600">
                            {config.imageMode === 'full-envelope'
                              ? 'Gambar membentang penuh menutupi sisi depan, belakang, dan flap atas tanpa meluber keluar garis potong.'
                              : 'Gambar memenuhi seluruh sisi depan amplop saja (panel belakang & flap tetap memakai warna tema).'}
                          </p>

                          {/* Zoom / Skala */}
                          <div>
                            <div className="mb-1 flex justify-between text-[11px]">
                              <span className="font-semibold text-slate-700">
                                Zoom / Skala
                              </span>
                              <span className="font-mono font-semibold text-brand-700">
                                {config.imageZoom ?? 100}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="50"
                              max="300"
                              step="5"
                              value={config.imageZoom ?? 100}
                              onChange={(e) =>
                                updateConfig({
                                  imageZoom: Number(e.target.value),
                                })
                              }
                              className="studio-range w-full"
                            />
                          </div>

                          {/* Pan X & Y */}
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <div className="mb-1 flex justify-between text-[11px]">
                                <span className="font-semibold text-slate-700">
                                  Geser Kiri-Kanan
                                </span>
                                <span className="font-mono text-brand-700">
                                  {config.imagePanX ?? 0}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min="-100"
                                max="100"
                                value={config.imagePanX ?? 0}
                                onChange={(e) =>
                                  updateConfig({
                                    imagePanX: Number(e.target.value),
                                  })
                                }
                                className="studio-range w-full"
                              />
                            </div>
                            <div>
                              <div className="mb-1 flex justify-between text-[11px]">
                                <span className="font-semibold text-slate-700">
                                  Geser Atas-Bawah
                                </span>
                                <span className="font-mono text-brand-700">
                                  {config.imagePanY ?? 0}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min="-100"
                                max="100"
                                value={config.imagePanY ?? 0}
                                onChange={(e) =>
                                  updateConfig({
                                    imagePanY: Number(e.target.value),
                                  })
                                }
                                className="studio-range w-full"
                              />
                            </div>
                          </div>

                          {/* Opasitas Gambar */}
                          <div>
                            <div className="mb-1 flex justify-between text-[11px]">
                              <span className="font-semibold text-slate-700">
                                Opasitas Gambar
                              </span>
                              <span className="font-mono text-brand-700">
                                {Math.round((config.imageOpacity ?? 1) * 100)}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min="0.1"
                              max="1"
                              step="0.05"
                              value={config.imageOpacity ?? 1}
                              onChange={(e) =>
                                updateConfig({
                                  imageOpacity: parseFloat(e.target.value),
                                })
                              }
                              className="studio-range w-full"
                            />
                          </div>

                          {/* Overlay Kontras */}
                          <div className="space-y-2 border-t border-brand-100 pt-2">
                            <span className="block text-[11px] font-semibold text-slate-700">
                              Overlay Kontras Teks
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {OVERLAY_TONES.map((tone) => (
                                <button
                                  key={tone.id}
                                  type="button"
                                  onClick={() =>
                                    updateConfig({ overlayTone: tone.id })
                                  }
                                  className={`rounded-md border px-1.5 py-1 text-[10px] font-semibold transition ${
                                    (config.overlayTone || 'dark') === tone.id
                                      ? 'border-brand-600 bg-white text-brand-800 shadow-sm'
                                      : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
                                  }`}
                                >
                                  {tone.name}
                                </button>
                              ))}
                            </div>
                            <div>
                              <div className="mb-1 flex justify-between text-[11px]">
                                <span className="font-medium text-slate-600">
                                  Ketebalan Overlay
                                </span>
                                <span className="font-mono text-brand-700">
                                  {Math.round(
                                    (config.overlayOpacity ?? 0.25) * 100,
                                  )}
                                  %
                                </span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="0.85"
                                step="0.05"
                                value={config.overlayOpacity ?? 0.25}
                                onChange={(e) =>
                                  updateConfig({
                                    overlayOpacity: parseFloat(e.target.value),
                                  })
                                }
                                className="studio-range w-full"
                              />
                            </div>
                            <label className="flex cursor-pointer items-center justify-between pt-0.5">
                              <span className="text-[11px] font-medium text-slate-700">
                                Bayangan teks halus (Text Shadow)
                              </span>
                              <input
                                type="checkbox"
                                checked={config.textShadow !== false}
                                onChange={(e) =>
                                  updateConfig({ textShadow: e.target.checked })
                                }
                                className="h-3.5 w-3.5 accent-brand-700"
                              />
                            </label>
                          </div>

                          <button
                            type="button"
                            onClick={handleResetImagePosition}
                            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Reset Posisi Gambar
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* ---------------- TAB: TEKS ---------------- */}
            {activeTab === 'text' && (
              <div className="space-y-5">
                <section className="space-y-3.5">
                  <h2 className="text-sm font-bold text-slate-900">
                    Isi Ucapan Amplop
                  </h2>

                  {/* Pilihan Cepat Ucapan Ceria */}
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold text-slate-600">
                      Template Ucapan Cepat
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_GREETINGS.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() =>
                            updateConfig({
                              title: g.title,
                              subtitle: g.subtitle,
                              showSticker: true,
                              stickerText: g.sticker,
                            })
                          }
                          className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-800"
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pilihan Stiker Badge Die-Cut */}
                  <div className="rounded-xl border border-slate-200 bg-amber-50/50 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700">
                        Stiker Badge Lucu
                      </label>
                      <input
                        type="checkbox"
                        checked={Boolean(config.showSticker)}
                        onChange={(e) =>
                          updateConfig({ showSticker: e.target.checked })
                        }
                        className="h-4 w-4 accent-brand-700"
                      />
                    </div>
                    {config.showSticker && (
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1.5">
                          {STICKER_OPTIONS.filter((s) => s.id !== 'none').map(
                            (st) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() =>
                                  updateConfig({ stickerText: st.id })
                                }
                                className={`rounded-full border px-2.5 py-1 text-[10px] font-bold transition ${
                                  config.stickerText === st.id
                                    ? 'border-brand-600 bg-brand-700 text-white'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {st.label}
                              </button>
                            ),
                          )}
                        </div>
                        <input
                          type="text"
                          value={config.stickerText}
                          onChange={(e) =>
                            updateConfig({ stickerText: e.target.value })
                          }
                          placeholder="Teks stiker kustom..."
                          className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-brand-600"
                        />
                      </div>
                    )}
                  </div>

                  {/* Kalimat Arab Opsional */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700">
                        Sapaan Kaligrafi Arab
                      </label>
                      <input
                        type="checkbox"
                        checked={config.showArabic}
                        onChange={(e) =>
                          updateConfig({ showArabic: e.target.checked })
                        }
                        className="h-4 w-4 accent-brand-700"
                      />
                    </div>
                    {config.showArabic && (
                      <input
                        type="text"
                        value={config.arabicGreeting}
                        onChange={(e) =>
                          updateConfig({ arabicGreeting: e.target.value })
                        }
                        placeholder="عيد مبارك"
                        dir="rtl"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-right font-amiri text-base text-slate-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
                      />
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Judul Utama
                    </label>
                    <textarea
                      rows={2}
                      value={config.title}
                      onChange={(e) => updateConfig({ title: e.target.value })}
                      placeholder="Selamat Hari Raya Idul Fitri"
                      className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Sub-teks / Doa Singkat
                    </label>
                    <input
                      type="text"
                      value={config.subtitle}
                      onChange={(e) =>
                        updateConfig({ subtitle: e.target.value })
                      }
                      placeholder="Mohon Maaf Lahir dan Batin"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Dari:
                    </label>
                    <input
                      type="text"
                      value={config.fromText}
                      onChange={(e) =>
                        updateConfig({ fromText: e.target.value })
                      }
                      placeholder="Misal: Keluarga Besar Budi"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Untuk:{' '}
                      <span className="font-normal text-slate-400">
                        (opsional)
                      </span>
                    </label>
                    <input
                      type="text"
                      value={config.toText}
                      onChange={(e) => updateConfig({ toText: e.target.value })}
                      placeholder="Kosongkan jika ingin ditulis tangan"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
                    />
                  </div>
                </section>

                {/* Pilihan Font Judul */}
                <section className="space-y-3 border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Gaya Huruf Judul
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {FONT_OPTIONS.map((font) => (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => updateConfig({ fontId: font.id })}
                        className={`rounded-xl border p-2.5 text-left transition ${
                          config.fontId === font.id
                            ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div
                          className="truncate text-lg leading-tight text-slate-900"
                          style={{ fontFamily: font.family }}
                        >
                          {font.sample}
                        </div>
                        <div className="mt-1 text-[10px] font-medium text-slate-500">
                          {font.name} · {font.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Slider Ukuran Teks */}
                <section className="space-y-3 border-t border-slate-200 pt-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Ukuran Judul Utama
                      </span>
                      <span className="font-mono font-semibold text-brand-700">
                        {Math.round(config.titleScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.7"
                      max="1.4"
                      step="0.05"
                      value={config.titleScale}
                      onChange={(e) =>
                        updateConfig({ titleScale: parseFloat(e.target.value) })
                      }
                      className="studio-range w-full"
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Ukuran Sub-teks & Nama
                      </span>
                      <span className="font-mono font-semibold text-brand-700">
                        {Math.round(config.bodyScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.75"
                      max="1.35"
                      step="0.05"
                      value={config.bodyScale}
                      onChange={(e) =>
                        updateConfig({ bodyScale: parseFloat(e.target.value) })
                      }
                      className="studio-range w-full"
                    />
                  </div>
                </section>
              </div>
            )}

            {/* ---------------- TAB: EKSPOR ---------------- */}
            {activeTab === 'export' && (
              <div className="space-y-5">
                <section>
                  <h2 className="mb-1 text-sm font-bold text-slate-900">
                    Layout Cetak A4 (PDF & Print)
                  </h2>
                  <p className="mb-3 text-xs text-slate-500">
                    Pilih berapa banyak amplop yang ingin disusun dalam 1 lembar kertas A4.
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {PDF_LAYOUT_OPTIONS.map((opt) => {
                      const active = config.pdfLayout === opt.count;
                      return (
                        <button
                          key={opt.count}
                          type="button"
                          onClick={() => updateConfig({ pdfLayout: opt.count })}
                          className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition ${
                            active
                              ? 'border-brand-600 bg-brand-50 text-brand-900 ring-1 ring-brand-600/20'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex h-10 w-8 flex-wrap items-center justify-center gap-0.5 rounded-[2px] border border-current p-0.5 opacity-80">
                            {Array.from({ length: opt.count }).map((_, idx) => (
                              <span
                                key={idx}
                                className="rounded-[1px] bg-current"
                                style={{
                                  width: opt.count === 1 ? '100%' : '45%',
                                  height: opt.count === 4 ? '45%' : '90%',
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-bold">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Ringkasan Skala A4 */}
                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 ring-1 ring-slate-200/80">
                    <div className="flex items-center justify-between">
                      <span>Orientasi A4:</span>
                      <strong className="capitalize text-slate-800">
                        {a4PreviewInfo.orientation}
                      </strong>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span>Skala Pola:</span>
                      <strong
                        className={
                          a4PreviewInfo.isActualSize
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }
                      >
                        {a4PreviewInfo.scalePercent}%{' '}
                        {a4PreviewInfo.isActualSize
                          ? '(Ukuran Asli 1:1)'
                          : '(Disesuaikan agar muat)'}
                      </strong>
                    </div>
                  </div>
                </section>

                {/* Tombol-tombol Aksi Utama */}
                <section className="space-y-2.5">
                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleDownloadPDF}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isExporting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <FileDown className="h-4 w-4" />
                    )}
                    Download PDF (Siap Cetak A4)
                  </button>

                  <button
                    type="button"
                    disabled={isExporting}
                    onClick={handleDownloadPNG}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-600 bg-white px-4 py-2.5 text-sm font-bold text-brand-800 transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isExporting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    Download PNG{' '}
                    <span className="text-[11px] font-medium opacity-75">
                      ({config.viewMode === 'folded' ? 'Depan' : 'Pola'} · 3× HD)
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    <Printer className="h-4 w-4" />
                    Print Langsung (A4)
                  </button>
                </section>

                {/* Status Render */}
                {isExporting && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-brand-50 px-3.5 py-2.5 text-xs font-medium text-brand-800 ring-1 ring-brand-200">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{exportStatus}</span>
                  </div>
                )}

                {/* Langkah Merakit */}
                <section className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Cara Merakit Amplop
                  </h3>
                  <ol className="list-inside list-decimal space-y-1.5 text-xs leading-relaxed text-slate-600">
                    <li>
                      Cetak PDF dengan pengaturan{' '}
                      <strong className="text-slate-800">Actual Size / 100%</strong>.
                    </li>
                    <li>
                      Gunting mengikuti{' '}
                      <strong className="text-slate-800">garis solid luar</strong>.
                    </li>
                    <li>
                      Tekuk rapi mengikuti{' '}
                      <strong className="text-amber-700">
                        garis putus-putus
                      </strong>
                      .
                    </li>
                    <li>
                      Oleskan lem pada{' '}
                      <strong className="text-slate-800">AREA LEM samping</strong>{' '}
                      dan{' '}
                      <strong className="text-slate-800">AREA LEM BAWAH</strong>,
                      lalu lipat panel belakang menempel rapat.
                    </li>
                  </ol>
                </section>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT CANVAS: Live Preview — fixed/sticky, tidak ikut ter-scroll sidebar */}
        <section className="preview-grid-bg relative flex min-h-0 flex-1 flex-col md:sticky md:top-0 md:z-20 lg:min-h-0">
          {/* Top Floating Toolbar */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/90 px-4 py-2.5 backdrop-blur-sm">
            {/* Toggle Dieline / Folded */}
            <div className="inline-flex rounded-lg bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => updateConfig({ viewMode: 'dieline' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  config.viewMode === 'dieline'
                    ? 'bg-white text-brand-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Scissors className="h-3.5 w-3.5" />
                Pola Cetak (Terbuka)
              </button>
              <button
                type="button"
                onClick={() => updateConfig({ viewMode: 'folded' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  config.viewMode === 'folded'
                    ? 'bg-white text-brand-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Pratinjau Depan (Terlipat)
              </button>
            </div>

            {/* Zoom & Info */}
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200 sm:inline-flex">
                {currentSize.name} · {currentSize.widthCm}×{currentSize.heightCm} cm
              </span>
              <div className="inline-flex items-center gap-1 rounded-lg bg-white px-1 py-0.5 ring-1 ring-slate-200">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(1)))}
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  title="Perkecil"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center font-mono text-[11px] font-semibold text-slate-700">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(1)))}
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  title="Perbesar"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Centered Canvas Area — tinggi proporsional & tetap muat saat zoom */}
          <div className="custom-scroll flex min-h-0 flex-1 items-center justify-center overflow-auto p-4 sm:p-6 lg:p-10">
            {config.viewMode === 'dieline' ? (
              <div className="flex flex-col items-center gap-4">
                <EnvelopeDieline
                  config={config}
                  size={currentSize}
                  pxPerCm={screenPxPerCm}
                  uniqueId="live-preview"
                />
                <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">
                    <span className="inline-block h-0.5 w-4 bg-slate-700" />
                    Garis Potong (Solid)
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">
                    <span className="inline-block h-0 w-4 border-t-2 border-dashed border-amber-600" />
                    Garis Lipat (Dashed)
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">
                    Total Pola:{' '}
                    <strong>
                      {metrics.netWidthCm.toFixed(1)} × {metrics.netHeightCm.toFixed(1)} cm
                    </strong>
                  </span>
                </div>
              </div>
            ) : (
              <div ref={previewFoldedRef} className="rounded-xl p-4">
                <FoldedEnvelopePreview
                  config={config}
                  size={currentSize}
                  scalePxPerCm={32 * zoom}
                />
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ================================================================
          OFF-SCREEN HIGH-RES DIELINE TARGET (untuk html2canvas PNG & PDF)
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-99999px] top-0 opacity-100"
      >
        <div ref={exportDielineRef} className="inline-block bg-white">
          <EnvelopeDieline
            config={config}
            size={currentSize}
            pxPerCm={36}
            uniqueId="export-hi-res"
            forExport
          />
        </div>
      </div>

      {/* ================================================================
          PRINT-ONLY A4 SHEET (@media print)
          ================================================================ */}
      <div className="print-only">
        <div className="print-sheet">
          {printSlots.map((slot) => (
            <div key={slot} className="print-sheet-item">
              <EnvelopeDieline
                config={config}
                size={currentSize}
                pxPerCm={printPxPerCm}
                uniqueId={`print-slot-${slot}`}
                forExport
              />
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================
          TOAST NOTIFICATION
          ================================================================ */}
      {toast && (
        <div className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
          <div
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold shadow-lg ${
              toast.tone === 'error'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-900 text-white'
            }`}
          >
            <Check className="h-3.5 w-3.5 text-amber-300" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
