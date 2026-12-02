import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BannerCarousel, type BannerCarouselSlide } from '../components/BannerCarousel';

interface BannerCarouselStoryArgs {
  center: boolean;
  height: number;
  showArrows: boolean;
  showIndicators: boolean;
  loop: boolean;
  autoPlay: boolean;
  autoPlayInterval: number;
}

const DEMO_SLIDES: BannerCarouselSlide[] = [
  {
    id: 'promo-1',
    eyebrow: 'Program Baru',
    title: 'Efisiensi Rantai Pasok Proyek',
    description: 'Pantau pengadaan material, status pengiriman, dan jadwal vendor dalam satu dashboard.',
    actionLabel: 'Lihat Detail',
    background: 'linear-gradient(135deg, var(--archi-color-brand-700) 0%, var(--archi-color-brand-500) 100%)',
  },
  {
    id: 'promo-2',
    eyebrow: 'Archi Foundation v1.0',
    title: 'Standar Komponen & Design Token',
    description: 'Komponen terpadu React + Storybook dengan token warna, spasi, dan aksesibilitas tervalidasi.',
    actionLabel: 'Pelajari Token',
    background: 'linear-gradient(135deg, var(--archi-color-accent-systems-800) 0%, var(--archi-color-brand-600) 100%)',
  },
  {
    id: 'promo-3',
    eyebrow: 'Update Q4',
    title: 'Kolaborasi Tim Lapangan & Kantor',
    description: 'Sinkronisasi progres harian, approval anggaran, dan laporan inspeksi lebih cepat.',
    actionLabel: 'Mulai Sekarang',
    background: 'linear-gradient(135deg, var(--archi-color-neutral-900) 0%, var(--archi-color-brand-800) 100%)',
  },
  {
    id: 'promo-4',
    eyebrow: 'Integrasi Penuh',
    title: 'Ekspor Laporan Otomatis',
    description: 'Unduh ringkasan proyek format CSV dan PDF sekali klik langsung dari workspace Anda.',
    actionLabel: 'Coba Fitur',
    background: 'linear-gradient(135deg, var(--archi-color-accent-brand-700) 0%, var(--archi-color-accent-brand-500) 100%)',
  },
];

function BannerCarouselStoryAdapter(args: BannerCarouselStoryArgs) {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="w-[640px] max-w-[92vw] space-y-2">
      <BannerCarousel
        slides={DEMO_SLIDES}
        center={args.center}
        height={args.height}
        showArrows={args.showArrows}
        showIndicators={args.showIndicators}
        loop={args.loop}
        autoPlay={args.autoPlay}
        autoPlayInterval={args.autoPlayInterval}
        onSlideChange={setActiveSlide}
      />
      <p className="text-center text-xs text-[var(--archi-content-text-caption)]">
        Slide aktif: <strong>{activeSlide + 1}</strong> / {DEMO_SLIDES.length}
      </p>
    </div>
  );
}

const meta: Meta<typeof BannerCarouselStoryAdapter> = {
  title: 'Component/BannerCarousel',
  component: BannerCarouselStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: BannerCarouselStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.center ? 'center' : null,
            a.height !== 236 ? `height={${a.height}}` : null,
            !a.showArrows ? 'showArrows={false}' : null,
            !a.showIndicators ? 'showIndicators={false}' : null,
            !a.loop ? 'loop={false}' : null,
            a.autoPlay ? 'autoPlay' : null,
            a.autoPlay && a.autoPlayInterval !== 5000
              ? `autoPlayInterval={${a.autoPlayInterval}}`
              : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? `\n  ${props.join('\n  ')}` : '';
          return `import { BannerCarousel } from './components';\n\n<BannerCarousel\n  slides={slides}${propBlock}\n/>`;
        },
      },
    },
  },
  argTypes: {
    center: {
      control: 'boolean',
      description: 'Varian Figma `Center=True` (mengintip slide tetangga) vs `Center=False`.',
    },
    height: {
      control: { type: 'number', min: 160, max: 380, step: 10 },
      description: 'Tinggi area banner dalam piksel (default Figma 236px).',
    },
    showArrows: {
      control: 'boolean',
      description: 'Tampilkan tombol panah navigasi kiri/kanan.',
    },
    showIndicators: {
      control: 'boolean',
      description: 'Tampilkan titik indikator paginasi di bawah carousel.',
    },
    loop: {
      control: 'boolean',
      description: 'Putar navigasi melingkar dari slide terakhir kembali ke pertama.',
    },
    autoPlay: {
      control: 'boolean',
      description: 'Geser slide otomatis (berhenti otomatis saat hover, focus, atau reduced motion).',
    },
    autoPlayInterval: {
      control: { type: 'number', min: 2000, max: 10000, step: 500 },
      if: { arg: 'autoPlay', truthy: true },
      description: 'Jeda antar slide dalam milidetik saat `autoPlay` aktif.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof BannerCarouselStoryAdapter>;

export const Default: Story = {
  args: {
    center: false,
    height: 236,
    showArrows: true,
    showIndicators: true,
    loop: true,
    autoPlay: false,
    autoPlayInterval: 5000,
  },
};

export const CenterAndDefaultComparison: Story = {
  name: 'Figma Variants: Center=False & Center=True',
  render: () => (
    <div className="w-[700px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Center = False (Full Slide Viewport, 236px)
        </div>
        <BannerCarousel slides={DEMO_SLIDES} center={false} />
      </div>

      <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-5">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Center = True (Adjacent Slides Peek + Snap Center)
        </div>
        <BannerCarousel slides={DEMO_SLIDES} center defaultIndex={1} />
      </div>
    </div>
  ),
};
