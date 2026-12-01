import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Banner,
  type CasualBannerAppearance,
  type CasualBannerState,
  type FormalBannerTone,
} from '../components/Banner';
import { Icon } from '../components/Icon';

interface BannerStoryArgs {
  variant: 'formal' | 'casual';
  tone: FormalBannerTone;
  message: string;
  appearance: CasualBannerAppearance;
  state: CasualBannerState;
  title: string;
  description: string;
  showIcon: boolean;
  showActions: boolean;
  dismissible: boolean;
  fullWidth: boolean;
}

const CASUAL_STATES: CasualBannerState[] = [
  'default',
  'success',
  'info',
  'warning',
  'error',
  'neutral',
];

function BannerStoryAdapter(args: BannerStoryArgs) {
  if (args.variant === 'formal') {
    return (
      <Banner
        variant="formal"
        tone={args.tone}
        showIcon={args.showIcon}
        fullWidth={args.fullWidth}
        onClose={args.dismissible ? () => {} : undefined}
      >
        {args.message}
      </Banner>
    );
  }

  return (
    <Banner
      variant="casual"
      appearance={args.appearance}
      state={args.state}
      title={args.title}
      description={args.description}
      showIcon={args.showIcon}
      fullWidth={args.fullWidth}
      primaryAction={
        args.showActions ? { label: 'Button', onClick: () => {} } : undefined
      }
      secondaryAction={
        args.showActions
          ? { label: 'Button', disabled: true, onClick: () => {} }
          : undefined
      }
      onClose={args.dismissible ? () => {} : undefined}
    />
  );
}

const meta: Meta<typeof BannerStoryAdapter> = {
  title: 'Component/Banner',
  component: BannerStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: BannerStoryArgs }) => {
          const a = storyContext.args;
          if (a.variant === 'formal') {
            const props = [
              `variant="formal"`,
              `tone="${a.tone}"`,
              !a.showIcon ? `showIcon={false}` : null,
              a.fullWidth ? `fullWidth` : null,
              a.dismissible ? `onClose={() => handleClose()}` : null,
            ].filter(Boolean);
            return `import { Banner } from './components/Banner';\n\n<Banner ${props.join(' ')}>\n  ${a.message}\n</Banner>`;
          }

          const props = [
            `variant="casual"`,
            `appearance="${a.appearance}"`,
            `state="${a.state}"`,
            `title="${a.title}"`,
            a.description ? `description="${a.description}"` : null,
            !a.showIcon ? `showIcon={false}` : null,
            a.fullWidth ? `fullWidth` : null,
            a.showActions
              ? `primaryAction={{ label: 'Button', onClick: handlePrimary }}\n  secondaryAction={{ label: 'Button', disabled: true }}`
              : null,
            a.dismissible ? `onClose={() => handleClose()}` : null,
          ].filter(Boolean);
          return `import { Banner } from './components/Banner';\n\n<Banner\n  ${props.join('\n  ')}\n/>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['casual', 'formal'],
      description: 'Style utama Banner di Archi Foundation (`casual` atau `formal`).',
    },
    tone: {
      control: { type: 'inline-radio' },
      options: ['informative', 'alert'],
      if: { arg: 'variant', eq: 'formal' },
      description: 'Nada pesan untuk style Formal (`informative` atau `alert`).',
    },
    message: {
      control: 'text',
      if: { arg: 'variant', eq: 'formal' },
      description: 'Teks ringkas pada banner Formal.',
    },
    appearance: {
      control: { type: 'inline-radio' },
      options: ['outline', 'fill'],
      if: { arg: 'variant', eq: 'casual' },
      description: 'Gaya tampilan Casual Alert: `outline` (border 1px) atau `fill` (latar tinted).',
    },
    state: {
      control: { type: 'select' },
      options: CASUAL_STATES,
      if: { arg: 'variant', eq: 'casual' },
      description: 'Status semantik Alert (`default`, `success`, `info`, `warning`, `error`, `neutral`).',
    },
    title: {
      control: 'text',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Judul utama Alert.',
    },
    description: {
      control: 'text',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Deskripsi pendukung di bawah judul.',
    },
    showIcon: {
      control: 'boolean',
      description: 'Tampilkan atau sembunyikan ikon di sisi kiri.',
    },
    showActions: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tampilkan tombol aksi (`text button` primary & secondary).',
    },
    dismissible: {
      control: 'boolean',
      description: 'Tampilkan tombol tutup di pojok kanan atas (`onClose`).',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Rentangkan lebar banner mengikuti container induk.',
    },
  },
  args: {
    variant: 'casual',
    tone: 'alert',
    message: 'Data Anda akan segera dihapus.',
    appearance: 'outline',
    state: 'default',
    title: 'Title',
    description: 'Get immediate alerts and a notification badge.',
    showIcon: true,
    showActions: false,
    dismissible: false,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Formal: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Banner } from './components/Banner';

<Banner variant="formal" tone="informative">
  Refresh data to get the latest update.
</Banner>

<Banner variant="formal" tone="alert">
  Data Anda akan segera dihapus.
</Banner>`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col items-start gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      <Banner variant="formal" tone="informative">
        Refresh data to get the latest update.
      </Banner>
      <Banner variant="formal" tone="alert">
        Data Anda akan segera dihapus.
      </Banner>
    </div>
  ),
};

export const Casual: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Banner } from './components/Banner';

// Style 1: Outline (Default | Success | Info | Warning | Error | Neutral)
<Banner
  variant="casual"
  appearance="outline"
  state="success"
  title="Berhasil"
  description="Get immediate alerts and a notification badge."
/>

// Style 2: Fill
<Banner
  variant="casual"
  appearance="fill"
  state="error"
  title="Hapus Data"
  description="Data Anda akan segera dihapus."
  primaryAction={{ label: 'Lanjutkan', onClick: () => {} }}
/>`,
      },
    },
  },
  render: () => (
    <div className="space-y-6 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          Style 1 — Outline
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {CASUAL_STATES.map((st) => (
            <Banner
              key={`outline-${st}`}
              variant="casual"
              appearance="outline"
              state={st}
              title={st.charAt(0).toUpperCase() + st.slice(1)}
              description="Get immediate alerts and a notification badge."
              fullWidth
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          Style 2 — Fill
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {CASUAL_STATES.map((st) => (
            <Banner
              key={`fill-${st}`}
              variant="casual"
              appearance="fill"
              state={st}
              title={st.charAt(0).toUpperCase() + st.slice(1)}
              description="Get immediate alerts and a notification badge."
              fullWidth
            />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const TextOverflow: Story = {
  name: 'Text Overflow',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Banner } from './components/Banner';

<Banner
  variant="casual"
  appearance="outline"
  state="info"
  title="Judul alert yang cukup panjang akan otomatis turun ke baris berikutnya sementara tombol tutup di kanan atas tetap sejajar di atas."
  description="Get immediate alerts and a notification badge."
  onClose={() => {}}
  fullWidth
/>`,
      },
    },
  },
  render: () => (
    <div className="max-w-md space-y-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6">
      <Banner variant="formal" tone="informative" fullWidth onClose={() => {}}>
        Pesan banner formal yang panjang akan membungkus rapi ke baris berikutnya tanpa menggeser ikon kiri maupun tombol tutup kanan atas.
      </Banner>
      <Banner
        variant="casual"
        appearance="outline"
        state="info"
        title="Judul alert yang terlalu panjang untuk satu baris horizontal akan turun ke baris baru dan ikon kanan atas tetap sejajar di atas."
        description="Get immediate alerts and a notification badge."
        onClose={() => {}}
        fullWidth
      />
    </div>
  ),
};

export const Guidelines: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div className="space-y-6">
      {/* 01 Don't Stack Alert */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-positive)] bg-[var(--archi-background-default)]">
          <div className="relative flex flex-col gap-3 bg-[var(--archi-background-neutral-fainted)] p-6 pt-10">
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
            >
              <Icon name="check" variant="outlined" size={16} color="#ffffff" />
            </span>
            <div className="rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--archi-content-text-title)]">
                <span>Picking Application</span>
                <Icon name="refresh" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
              </div>
              <Banner variant="formal" tone="alert" fullWidth>
                You haven&apos;t selected a preferred time.
              </Banner>
            </div>
          </div>
          <div className="space-y-1.5 p-4 text-xs leading-5">
            <div className="font-bold text-[var(--archi-content-text-title)]">
              01 — Don&apos;t Stack Alert (Do)
            </div>
            <p className="font-medium text-[var(--archi-content-text-body)]">
              Prioritaskan dan tampilkan hanya satu alert paling penting pada satu waktu. Jika
              diperlukan beberapa alert, buat antrean atau gabungkan ke dalam satu banner.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-danger)] bg-[var(--archi-background-default)]">
          <div className="relative flex flex-col gap-3 bg-[var(--archi-background-neutral-fainted)] p-6 pt-10">
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
            >
              <Icon name="close" variant="outlined" size={16} color="#ffffff" />
            </span>
            <div className="space-y-2 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--archi-content-text-title)]">
                <span>Picking Application</span>
                <Icon name="refresh" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
              </div>
              <Banner variant="formal" tone="informative" fullWidth>
                Refresh data to get the latest update.
              </Banner>
              <Banner variant="formal" tone="alert" fullWidth>
                You haven&apos;t selected a preferred time.
              </Banner>
            </div>
          </div>
          <div className="space-y-1.5 p-4 text-xs leading-5">
            <div className="font-bold text-[var(--archi-content-text-title)]">
              01 — Don&apos;t Stack Alert (Don&apos;t)
            </div>
            <p className="font-medium text-[var(--archi-content-text-body)]">
              Menampilkan beberapa banner alert secara bersamaan dapat membebani pengguna dan
              menyulitkan mereka fokus menyelesaikan kendala paling kritis.
            </p>
            <p className="text-[var(--archi-content-text-caption)] italic">
              Displaying multiple alert banners simultaneously can overwhelm users.
            </p>
          </div>
        </div>
      </div>

      {/* 02 Place Banners At The Top */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-positive)] bg-[var(--archi-background-default)]">
          <div className="relative flex flex-col gap-3 bg-[var(--archi-background-neutral-fainted)] p-6 pt-10">
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
            >
              <Icon name="check" variant="outlined" size={16} color="#ffffff" />
            </span>
            <div className="space-y-3 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--archi-content-text-title)]">
                <span>Picking Application</span>
                <Icon name="refresh" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
              </div>
              <Banner variant="formal" tone="informative" fullWidth>
                Refresh data to get the latest update.
              </Banner>
              <div className="space-y-1.5 text-xs text-[var(--archi-content-text-caption)]">
                <div className="flex items-center gap-2">
                  <Icon name="radio_button_unchecked" variant="outlined" size={16} />
                  <span>JIIVA (Customer Application)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="radio_button_unchecked" variant="outlined" size={16} />
                  <span>SALI (Sales Application)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5 p-4 text-xs leading-5">
            <div className="font-bold text-[var(--archi-content-text-title)]">
              02 — Place Banners At The Top (Do)
            </div>
            <p className="font-medium text-[var(--archi-content-text-body)]">
              Memastikan alert langsung terlihat oleh pengguna begitu halaman dimuat tanpa perlu
              melakukan scroll.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-danger)] bg-[var(--archi-background-default)]">
          <div className="relative flex flex-col gap-3 bg-[var(--archi-background-neutral-fainted)] p-6 pt-10">
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
            >
              <Icon name="close" variant="outlined" size={16} color="#ffffff" />
            </span>
            <div className="space-y-3 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--archi-content-text-title)]">
                <span>Picking Application</span>
                <Icon name="refresh" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
              </div>
              <div className="space-y-1.5 text-xs text-[var(--archi-content-text-caption)]">
                <div className="flex items-center gap-2">
                  <Icon name="radio_button_unchecked" variant="outlined" size={16} />
                  <span>JIIVA (Customer Application)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="radio_button_unchecked" variant="outlined" size={16} />
                  <span>SALI (Sales Application)</span>
                </div>
              </div>
              <Banner variant="formal" tone="informative" fullWidth>
                Refresh data to get the latest update.
              </Banner>
            </div>
          </div>
          <div className="space-y-1.5 p-4 text-xs leading-5">
            <div className="font-bold text-[var(--archi-content-text-title)]">
              02 — Place Banners At The Top (Don&apos;t)
            </div>
            <p className="font-medium text-[var(--archi-content-text-body)]">
              Pengguna dapat menyelesaikan tindakan tanpa menyadari adanya peringatan penting jika
              banner diletakkan di bagian bawah.
            </p>
          </div>
        </div>
      </div>
    </div>
  ),
};
