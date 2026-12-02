import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Breadcrumb,
  type BreadcrumbItem,
  type BreadcrumbSeparator,
  type BreadcrumbSize,
} from '../components/Breadcrumb';

interface BreadcrumbStoryArgs {
  levelCount: number;
  separator: BreadcrumbSeparator;
  size: BreadcrumbSize;
  maxItems: number;
  itemsBeforeCollapse: number;
  itemsAfterCollapse: number;
  maxItemWidth: number;
  showRootHomeIcon: boolean;
}

const SAMPLE_HIERARCHY: BreadcrumbItem[] = [
  { id: 'home', label: 'Beranda', href: '#beranda', iconName: 'home' },
  { id: 'projects', label: 'Proyek Desain', href: '#proyek-desain' },
  { id: 'archi', label: 'Archi Foundation System', href: '#archi-foundation' },
  { id: 'components', label: 'Komponen Navigasi', href: '#komponen-navigasi' },
  { id: 'breadcrumb', label: 'Spesifikasi Breadcrumb v1.0', href: '#breadcrumb' },
];

function buildStoryItems(args: BreadcrumbStoryArgs): BreadcrumbItem[] {
  const count = Math.max(2, Math.min(SAMPLE_HIERARCHY.length, args.levelCount));
  return SAMPLE_HIERARCHY.slice(0, count).map((item, idx) => ({
    ...item,
    iconName: idx === 0 && args.showRootHomeIcon ? 'home' : undefined,
    onClick: (e) => e.preventDefault(),
  }));
}

function BreadcrumbStoryAdapter(args: BreadcrumbStoryArgs) {
  const [selectedLabel, setSelectedLabel] = useState<string>('Belum diklik');
  const items = buildStoryItems(args);

  return (
    <div className="space-y-3">
      <Breadcrumb
        items={items}
        separator={args.separator}
        size={args.size}
        maxItems={args.maxItems}
        itemsBeforeCollapse={args.itemsBeforeCollapse}
        itemsAfterCollapse={args.itemsAfterCollapse}
        maxItemWidth={args.maxItemWidth > 0 ? args.maxItemWidth : undefined}
        onNavigate={(item) => setSelectedLabel(item.label)}
      />
      <p className="text-xs text-[var(--archi-content-text-caption)]">
        Navigasi aktif: <strong>{selectedLabel}</strong>
      </p>
    </div>
  );
}

const meta: Meta<typeof BreadcrumbStoryAdapter> = {
  title: 'Component/Breadcrumb',
  component: BreadcrumbStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: BreadcrumbStoryArgs }) => {
          const a = storyContext.args;
          const items = buildStoryItems(a)
            .map((item) => {
              const iconPart = item.iconName ? `, iconName: '${item.iconName}'` : '';
              return `  { label: '${item.label}', href: '${item.href}'${iconPart} }`;
            })
            .join(',\n');

          const props = [
            a.separator !== 'slash' ? `separator="${a.separator}"` : null,
            a.size !== 'sm' ? `size="${a.size}"` : null,
            a.maxItems !== 4 ? `maxItems={${a.maxItems}}` : null,
            a.itemsBeforeCollapse !== 1 ? `itemsBeforeCollapse={${a.itemsBeforeCollapse}}` : null,
            a.itemsAfterCollapse !== 2 ? `itemsAfterCollapse={${a.itemsAfterCollapse}}` : null,
            a.maxItemWidth > 0 ? `maxItemWidth={${a.maxItemWidth}}` : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? `\n  ${props.join('\n  ')}` : '';

          return `import { Breadcrumb } from './components';\n\nconst items = [\n${items},\n];\n\n<Breadcrumb\n  items={items}${propBlock}\n/>`;
        },
      },
    },
  },
  argTypes: {
    levelCount: {
      control: { type: 'range', min: 2, max: 5, step: 1 },
      description: 'Jumlah level hierarki breadcrumb pada contoh interaktif.',
    },
    separator: {
      control: { type: 'inline-radio' },
      options: ['slash', 'chevron'],
      description: 'Pemisah dekoratif antar level (`slash` `/` atau `chevron` `›`).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Ukuran tipografi (`sm` = 12px default Figma, `md` = 14px).',
    },
    maxItems: {
      control: { type: 'number', min: 0, max: 8, step: 1 },
      description: 'Batas level sebelum diringkas menjadi menu overflow `...` (`0` = nonaktif).',
    },
    itemsBeforeCollapse: {
      control: { type: 'number', min: 1, max: 3, step: 1 },
      description: 'Jumlah item awal yang tetap tampil sebelum tombol `...`.',
    },
    itemsAfterCollapse: {
      control: { type: 'number', min: 1, max: 3, step: 1 },
      description: 'Jumlah item akhir yang tetap tampil setelah tombol `...`.',
    },
    maxItemWidth: {
      control: { type: 'number', min: 0, max: 260, step: 20 },
      description: 'Lebar maksimum label per level dalam px sebelum terpotong elipsis (`0` = bebas).',
    },
    showRootHomeIcon: {
      control: 'boolean',
      description: 'Tampilkan ikon `home` pada level akar.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof BreadcrumbStoryAdapter>;

export const Default: Story = {
  args: {
    levelCount: 4,
    separator: 'slash',
    size: 'sm',
    maxItems: 4,
    itemsBeforeCollapse: 1,
    itemsAfterCollapse: 2,
    maxItemWidth: 0,
    showRootHomeIcon: false,
  },
};

export const ConfigurationsAndSeparators: Story = {
  name: 'Configurations: Default, Chevron & Overflow',
  render: () => {
    const basicItems: BreadcrumbItem[] = [
      { label: 'Home', href: '#home', onClick: (e) => e.preventDefault() },
      { label: 'Design System', href: '#ds', onClick: (e) => e.preventDefault() },
      { label: 'Components', href: '#components', onClick: (e) => e.preventDefault() },
      { label: 'Breadcrumb', href: '#breadcrumb', onClick: (e) => e.preventDefault() },
    ];

    const iconRootItems: BreadcrumbItem[] = [
      { label: 'Beranda', href: '#home', iconName: 'home', onClick: (e) => e.preventDefault() },
      { label: 'Inventaris', href: '#inv', onClick: (e) => e.preventDefault() },
      { label: 'Material Konstruksi', href: '#mat', onClick: (e) => e.preventDefault() },
    ];

    const deepHierarchy: BreadcrumbItem[] = [
      { label: 'Beranda', href: '#home', iconName: 'home', onClick: (e) => e.preventDefault() },
      { label: 'Organisasi', href: '#org', onClick: (e) => e.preventDefault() },
      { label: 'Departemen Teknik', href: '#eng', onClick: (e) => e.preventDefault() },
      { label: 'Proyek Gedung A', href: '#proj', onClick: (e) => e.preventDefault() },
      { label: 'Struktur Lantai 3', href: '#floor', onClick: (e) => e.preventDefault() },
    ];

    return (
      <div className="w-[700px] max-w-full space-y-5 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            01 Default Inline (Slash Divider, 12px)
          </div>
          <Breadcrumb items={basicItems} />
        </div>

        <div className="space-y-1.5 border-t border-[var(--archi-stroke-neutral)] pt-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Chevron Divider &amp; Root Home Icon (14px)
          </div>
          <Breadcrumb items={iconRootItems} separator="chevron" size="md" />
        </div>

        <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Behavior 02 — Overflow Menu (Klik tombol <code>...</code>)
          </div>
          <p className="text-xs text-[var(--archi-content-text-caption)]">
            Hierarki &gt; 4 level otomatis diringkas ke menu overflow yang menampilkan seluruh jalur
            dari akar hingga halaman aktif.
          </p>
          <div className="pt-1">
            <Breadcrumb items={deepHierarchy} maxItems={4} />
          </div>
        </div>
      </div>
    );
  },
};

export const SingleLineTruncation: Story = {
  name: 'Behavior: Single-Line Label Ellipsis',
  render: () => {
    const longLabels: BreadcrumbItem[] = [
      { label: 'Direktori Utama', href: '#root', onClick: (e) => e.preventDefault() },
      {
        label: 'Divisi Perencanaan Infrastruktur Wilayah Barat',
        href: '#division',
        onClick: (e) => e.preventDefault(),
      },
      {
        label: 'Dokumentasi Teknis Pembangunan Stasiun Terpadu',
        href: '#docs',
        onClick: (e) => e.preventDefault(),
      },
      { label: 'Detail Anggaran', href: '#budget', onClick: (e) => e.preventDefault() },
    ];

    return (
      <div className="w-[520px] max-w-full space-y-3 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
        <h3 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
          01 Label Tetap Satu Baris (Ellipsis Truncation)
        </h3>
        <p className="text-xs text-[var(--archi-content-text-caption)]">
          Gunakan <code>maxItemWidth</code> saat label ancestor panjang agar daftar tidak membungkus
          ke baris kedua, namun teks lengkap tetap utuh di DOM untuk aksesibilitas.
        </p>
        <div className="rounded-xl bg-[var(--archi-background-neutral-fainted)] p-3">
          <Breadcrumb items={longLabels} maxItemWidth={140} />
        </div>
      </div>
    );
  },
};

export const Guidelines: Story = {
  render: () => {
    const wrappedWrongItems: BreadcrumbItem[] = [
      { label: 'Home', href: '#home', onClick: (e) => e.preventDefault() },
      { label: 'Produk Konstruksi', href: '#prod', onClick: (e) => e.preventDefault() },
      { label: 'Material & Baja Ringan', href: '#mat', onClick: (e) => e.preventDefault() },
      { label: 'Detail Spesifikasi', href: '#detail', onClick: (e) => e.preventDefault() },
    ];

    return (
      <div className="grid w-[780px] max-w-full gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--archi-stroke-positive)] bg-[var(--archi-background-positive-muted)] p-4">
          <div className="mb-3 text-sm font-semibold text-[var(--archi-content-text-positive)]">
            Do — Ringkas ke Menu &amp; Potong Elipsis
          </div>
          <div className="space-y-3 rounded-lg bg-white p-4">
            <Breadcrumb
              items={[
                { label: 'Beranda', href: '#a', onClick: (e) => e.preventDefault() },
                { label: 'Kategori', href: '#b', onClick: (e) => e.preventDefault() },
                { label: 'Sub-Kategori Panjang', href: '#c', onClick: (e) => e.preventDefault() },
                { label: 'Katalog', href: '#d', onClick: (e) => e.preventDefault() },
                { label: 'Detail Item', href: '#e', onClick: (e) => e.preventDefault() },
              ]}
              maxItems={4}
              maxItemWidth={110}
            />
            <p className="text-xs text-[var(--archi-content-text-body)]">
              Batasi tampilan menjadi 3–4 tingkat melalui menu overflow serta potong label panjang
              dengan elipsis agar tetap satu baris.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--archi-stroke-danger)] bg-[var(--archi-background-danger-muted)] p-4">
          <div className="mb-3 text-sm font-semibold text-[var(--archi-content-text-danger)]">
            Don&apos;t — Membungkus Multi-Baris &amp; Terlalu Panjang
          </div>
          <div className="space-y-3 rounded-lg bg-white p-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--archi-content-text-body)]">
              {wrappedWrongItems.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span>/</span>}
                  <span>{item.label}</span>
                </span>
              ))}
            </div>
            <p className="text-xs text-[var(--archi-content-text-body)]">
              Membungkus breadcrumb ke beberapa baris mengganggu tata letak atas halaman dan mendorong
              konten utama ke bawah.
            </p>
          </div>
        </div>
      </div>
    );
  },
};
