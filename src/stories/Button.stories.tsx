import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  SplitButton,
  type ButtonAppearance,
  type ButtonIntent,
  type ButtonSize,
  type ButtonVariant,
  type CasualButtonAppearance,
  type CasualButtonSize,
  type FormalButtonAppearance,
  type FormalButtonSize,
} from '../components/Button';

interface ButtonStoryArgs {
  variant: ButtonVariant;
  intent: ButtonIntent;
  appearance: ButtonAppearance;
  size: ButtonSize;
  labelText: string;
  showStartIcon: boolean;
  showEndIcon: boolean;
  iconOnly: boolean;
  fullWidth: boolean;
  loading: boolean;
  disabled: boolean;
}

const INTENTS: { key: ButtonIntent; title: string; subtitle: string }[] = [
  { key: 'primary', title: 'Primary', subtitle: 'Aksi utama / CTA terpenting pada layar' },
  { key: 'neutral', title: 'Neutral', subtitle: 'Aksi pendukung netral & kontras lembut' },
  { key: 'accent', title: 'Accent', subtitle: 'Sorotan merek kedua atau aksi promosi' },
  { key: 'negative', title: 'Negative', subtitle: 'Aksi destruktif (hapus, batalkan permanen)' },
];

const FORMAL_SIZES: { key: FormalButtonSize; label: string }[] = [
  { key: 'xl', label: 'XL (48px)' },
  { key: 'lg', label: 'Large (44px)' },
  { key: 'md', label: 'Medium (40px)' },
  { key: 'sm', label: 'Small (36px)' },
];

const CASUAL_SIZES: { key: CasualButtonSize; label: string }[] = [
  { key: 'lg', label: 'Large (44px)' },
  { key: 'md', label: 'Medium (42px)' },
  { key: 'sm', label: 'Small (40px)' },
];

const CASUAL_APPEARANCES: { key: CasualButtonAppearance; label: string }[] = [
  { key: 'filled', label: 'Filled' },
  { key: 'outline', label: 'Outline' },
  { key: 'clear', label: 'Clear' },
];

function normalizeStoryProps(a: ButtonStoryArgs) {
  if (a.variant === 'casual') {
    const size: CasualButtonSize = a.size === 'xl' ? 'lg' : a.size;
    return {
      variant: 'casual' as const,
      intent: a.intent,
      appearance: a.appearance,
      size,
      iconName: a.showStartIcon || a.iconOnly ? 'arrow_back' : undefined,
      endIconName: a.showEndIcon && !a.iconOnly ? 'arrow_forward' : undefined,
    };
  }

  const appearance: FormalButtonAppearance = a.appearance === 'clear' ? 'outline' : a.appearance;
  return {
    variant: 'formal' as const,
    intent: a.intent,
    appearance,
    size: a.size,
    iconName: a.showStartIcon || a.iconOnly ? 'edit' : undefined,
    endIconName: a.showEndIcon && !a.iconOnly ? 'keyboard_arrow_down' : undefined,
  };
}

function ButtonStoryAdapter(args: ButtonStoryArgs) {
  const resolved = normalizeStoryProps(args);
  const shared = {
    intent: resolved.intent,
    iconName: resolved.iconName,
    endIconName: resolved.endIconName,
    iconOnly: args.iconOnly,
    label: args.iconOnly ? args.labelText || 'Edit' : undefined,
    fullWidth: args.fullWidth,
    loading: args.loading,
    disabled: args.disabled,
  };

  return (
    <div className={args.fullWidth ? 'w-[340px]' : ''}>
      {resolved.variant === 'casual' ? (
        <Button
          {...shared}
          variant="casual"
          appearance={resolved.appearance}
          size={resolved.size}
        >
          {args.labelText}
        </Button>
      ) : (
        <Button
          {...shared}
          variant="formal"
          appearance={resolved.appearance}
          size={resolved.size}
        >
          {args.labelText}
        </Button>
      )}
    </div>
  );
}

const meta: Meta<typeof ButtonStoryAdapter> = {
  title: 'Component/Button',
  component: ButtonStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: ButtonStoryArgs }) => {
          const a = storyContext.args;
          const resolved = normalizeStoryProps(a);
          const props = [
            resolved.variant !== 'formal' ? `variant="casual"` : null,
            resolved.intent !== 'primary' ? `intent="${resolved.intent}"` : null,
            resolved.appearance !== 'filled' ? `appearance="${resolved.appearance}"` : null,
            resolved.size !== 'md' ? `size="${resolved.size}"` : null,
            resolved.iconName ? `iconName="${resolved.iconName}"` : null,
            resolved.endIconName ? `endIconName="${resolved.endIconName}"` : null,
            a.iconOnly ? `iconOnly\n  label="${a.labelText || 'Action'}"` : null,
            a.fullWidth ? 'fullWidth' : null,
            a.loading ? 'loading' : null,
            a.disabled ? 'disabled' : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? ` ${props.join(' ')}` : '';
          if (a.iconOnly) {
            return `import { Button } from './components';\n\n<Button\n  ${props.join('\n  ')}\n/>`;
          }
          return `import { Button } from './components';\n\n<Button${propBlock}>\n  ${a.labelText}\n</Button>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['formal', 'casual'],
      description: 'Keluarga gaya tombol Archi (`formal` untuk form/CTA, `casual` untuk navigasi/ringkas).',
    },
    intent: {
      control: { type: 'select' },
      options: ['primary', 'neutral', 'accent', 'negative'],
      description: 'Peran warna semantik tombol (`primary`, `neutral`, `accent`, `negative`).',
    },
    appearance: {
      control: { type: 'inline-radio' },
      options: ['filled', 'outline', 'clear'],
      description: 'Gaya permukaan (`filled`, `outline`, serta `clear` khusus Casual).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['xl', 'lg', 'md', 'sm'],
      description: 'Skala tinggi tombol (`xl` 48px di Formal; `lg`/`md`/`sm`).',
    },
    labelText: {
      control: 'text',
      description: 'Teks label tombol (digunakan sebagai `aria-label` dan tooltip saat `iconOnly`).',
    },
    showStartIcon: {
      control: 'boolean',
      description: 'Tampilkan ikon di kiri label.',
    },
    showEndIcon: {
      control: 'boolean',
      description: 'Tampilkan ikon di kanan label.',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Mode tombol persegi khusus ikon lengkap dengan tooltip hover/focus.',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Perluas lebar tombol mengisi container (Justified).',
    },
    loading: {
      control: 'boolean',
      description: 'Tampilkan spinner progres dan kunci klik ganda.',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan tombol.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'formal',
    intent: 'primary',
    appearance: 'filled',
    size: "xl",
    labelText: 'Simpan Perubahan',
    showStartIcon: false,
    showEndIcon: false,
    iconOnly: false,
    fullWidth: false,
    loading: false,
    disabled: false,
  },
};

export const FormalMatrix: Story = {
  name: 'Formal Style Matrix',
  render: () => (
    <div className="w-[820px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div>
        <h3 className="text-base font-semibold text-[var(--archi-content-text-title)]">
          Button Formal — Semantic Intent &amp; Size Scale
        </h3>
        <p className="mt-1 text-xs text-[var(--archi-content-text-caption)]">
          Empat intent (<code>primary</code>, <code>neutral</code>, <code>accent</code>,{' '}
          <code>negative</code>) dalam variasi <code>filled</code> &amp; <code>outline</code>, serta
          ukuran XL (48px), Large (44px), Medium (40px), dan Small (36px).
        </p>
      </div>

      <div className="space-y-4">
        {INTENTS.map((item) => (
          <div
            key={item.key}
            className="rounded-xl border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-neutral-fainted)] p-4"
          >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-[var(--archi-content-text-title)]">
                {item.title}
              </span>
              <span className="text-xs text-[var(--archi-content-text-caption)]">
                {item.subtitle}
              </span>
            </div>

            <div className="space-y-3">
              {(['filled', 'outline'] as FormalButtonAppearance[]).map((appearance) => (
                <div key={appearance} className="flex flex-wrap items-center gap-3">
                  <span className="w-14 text-xs font-medium uppercase tracking-wide text-[var(--archi-content-text-caption)]">
                    {appearance}
                  </span>
                  {FORMAL_SIZES.map((sz) => (
                    <Button
                      key={sz.key}
                      variant="formal"
                      intent={item.key}
                      appearance={appearance}
                      size={sz.key}
                      iconName="edit"
                    >
                      {sz.key.toUpperCase()}
                    </Button>
                  ))}
                  <Button
                    variant="formal"
                    intent={item.key}
                    appearance={appearance}
                    size="md"
                    iconName="edit"
                    iconOnly
                    label={`Edit (${item.title})`}
                  />
                  <Button
                    variant="formal"
                    intent={item.key}
                    appearance={appearance}
                    size="md"
                    disabled
                  >
                    Disabled
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const CasualMatrix: Story = {
  name: 'Casual Style Matrix',
  render: () => (
    <div className="w-[780px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div>
        <h3 className="text-base font-semibold text-[var(--archi-content-text-title)]">
          Button Casual — Filled, Outline &amp; Clear
        </h3>
        <p className="mt-1 text-xs text-[var(--archi-content-text-caption)]">
          Tiga gaya ringkas untuk navigasi dan aksi sekunder (Large 44px, Medium 42px, Small 40px)
          lengkap dengan dukungan ikon navigasi dan mode icon-only.
        </p>
      </div>

      <div className="space-y-4">
        {CASUAL_APPEARANCES.map((app) => (
          <div
            key={app.key}
            className="rounded-xl border border-[var(--archi-stroke-neutral)] p-4"
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
              {app.label}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {CASUAL_SIZES.map((sz) => (
                <Button
                  key={sz.key}
                  variant="casual"
                  appearance={app.key}
                  size={sz.key}
                  iconName="arrow_back"
                  endIconName="arrow_forward"
                >
                  {sz.label}
                </Button>
              ))}
              <Button
                variant="casual"
                appearance={app.key}
                size="md"
                iconName="arrow_upward"
                iconOnly
                label={`Kembali ke atas (${app.label})`}
              />
              <Button variant="casual" appearance={app.key} size="md" disabled>
                Disabled
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

function SplitButtonDemoSection() {
  const [lastAction, setLastAction] = useState<string>('Belum ada aksi dipilih');

  return (
    <div className="space-y-3 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
            08 Split Button — Aksi Utama &amp; Menu Terkait
          </h4>
          <p className="text-xs text-[var(--archi-content-text-caption)]">
            Status interaksi: <strong>{lastAction}</strong>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <SplitButton
          variant="formal"
          intent="primary"
          appearance="filled"
          iconName="edit"
          onClick={() => setLastAction('Primary: Publikasikan Sekarang')}
          actions={[
            {
              id: 'draft',
              label: 'Simpan sebagai Draf',
              iconName: 'edit',
              onSelect: () => setLastAction('Menu: Simpan sebagai Draf'),
            },
            {
              id: 'schedule',
              label: 'Jadwalkan Rilis',
              onSelect: () => setLastAction('Menu: Jadwalkan Rilis'),
            },
            {
              id: 'archive',
              label: 'Arsipkan',
              danger: true,
              onSelect: () => setLastAction('Menu: Arsipkan'),
            },
          ]}
        >
          Publikasikan
        </SplitButton>

        <SplitButton
          variant="formal"
          intent="neutral"
          appearance="outline"
          onClick={() => setLastAction('Outline Primary: Ekspor PDF')}
          actions={[
            {
              id: 'csv',
              label: 'Ekspor CSV',
              onSelect: () => setLastAction('Menu: Ekspor CSV'),
            },
            {
              id: 'xlsx',
              label: 'Ekspor Excel (.xlsx)',
              onSelect: () => setLastAction('Menu: Ekspor Excel'),
            },
          ]}
        >
          Ekspor PDF
        </SplitButton>
      </div>
    </div>
  );
}

export const StatesAndFeatures: Story = {
  name: 'Configurations: Tooltip, Loading, Justified & Split Button',
  render: () => (
    <div className="w-[740px] max-w-full space-y-5 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
          <h4 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
            01 Icon-Only + Tooltip Hover/Focus
          </h4>
          <p className="text-xs text-[var(--archi-content-text-caption)]">
            Arahkan kursor atau tekan Tab untuk melihat tooltip label aksesibel.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Button intent="primary" iconName="edit" iconOnly label="Ubah Dokumen" />
            <Button
              intent="neutral"
              appearance="outline"
              iconName="arrow_back"
              iconOnly
              label="Halaman Sebelumnya"
            />
            <Button
              variant="casual"
              appearance="clear"
              iconName="arrow_upward"
              iconOnly
              label="Kembali ke Atas"
            />
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
          <h4 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
            10–11 Loading &amp; Disabled
          </h4>
          <p className="text-xs text-[var(--archi-content-text-caption)]">
            Spinner indeterminate menghormati <code>prefers-reduced-motion</code> dan{' '}
            <code>aria-busy</code>.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button intent="primary" loading loadingText="Menyimpan..." />
            <Button intent="primary" appearance="outline" loading loadingText="Memuat..." />
            <Button intent="primary" iconName="edit" iconOnly loading label="Mengunggah" />
            <Button intent="negative" disabled>
              Hapus
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
        <h4 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
          09 Justified Full Width
        </h4>
        <div className="space-y-2">
          <Button intent="primary" size="lg" fullWidth>
            Lanjutkan Pembayaran
          </Button>
          <Button intent="neutral" appearance="outline" size="md" fullWidth>
            Kembali ke Keranjang
          </Button>
        </div>
      </div>

      <SplitButtonDemoSection />
    </div>
  ),
};

export const Guidelines: Story = {
  render: () => (
    <div className="grid w-[760px] max-w-full gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-[var(--archi-stroke-positive)] bg-[var(--archi-background-positive-muted)] p-4">
        <div className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--archi-content-text-positive)]">
          Do — Konsisten &amp; Terstruktur
        </div>
        <div className="space-y-3 rounded-lg bg-white p-4">
          <p className="text-xs text-[var(--archi-content-text-body)]">
            Gunakan warna semantik Archi apa adanya dan kemas aksi sekunder ke dalam{' '}
            <code>SplitButton</code>.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <SplitButton
              intent="primary"
              actions={[
                { id: 'save-copy', label: 'Simpan Salinan' },
                { id: 'export', label: 'Ekspor PDF' },
              ]}
            >
              Simpan
            </SplitButton>
            <Button intent="neutral" appearance="outline">
              Batal
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--archi-stroke-danger)] bg-[var(--archi-background-danger-muted)] p-4">
        <div className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--archi-content-text-danger)]">
          Don&apos;t — Override Warna &amp; Menumpuk CTA
        </div>
        <div className="space-y-3 rounded-lg bg-white p-4">
          <p className="text-xs text-[var(--archi-content-text-body)]">
            Jangan menimpa warna tombol sesuka hati atau menumpuk banyak tombol filled bersebelahan.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button style={{ backgroundColor: '#7c3aed', borderColor: '#7c3aed' }}>
              Ungu Custom
            </Button>
            <Button intent="primary">Aksi 1</Button>
            <Button intent="primary">Aksi 2</Button>
          </div>
        </div>
      </div>
    </div>
  ),
};
