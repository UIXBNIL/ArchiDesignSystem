import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Snackbar, type SnackbarVariant } from '../components/Snackbar';

interface SnackbarStoryArgs {
  variant: SnackbarVariant;
  message: string;
  showAction: boolean;
  showIcon: boolean;
  dismissible: boolean;
}

function SnackbarStoryAdapter(args: SnackbarStoryArgs) {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button intent="primary" size="sm" onClick={() => setOpen(true)}>
        Tampilkan Lagi Snackbar
      </Button>
    );
  }

  return (
    <Snackbar
      variant={args.variant}
      message={args.message}
      showIcon={args.showIcon}
      action={args.showAction ? { label: 'Urungkan', onClick: () => {} } : undefined}
      onClose={args.dismissible ? () => setOpen(false) : undefined}
    />
  );
}

const meta: Meta<typeof SnackbarStoryAdapter> = {
  title: 'Component/Snackbar',
  component: SnackbarStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: SnackbarStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.variant !== 'neutral' ? `variant="${a.variant}"` : null,
            `message="${a.message}"`,
            !a.showIcon ? 'showIcon={false}' : null,
            a.showAction ? `action={{ label: 'Urungkan', onClick: handleUndo }}` : null,
            a.dismissible ? 'onClose={() => setOpen(false)}' : null,
          ].filter(Boolean);

          return `import { Snackbar } from './components';\n\n<Snackbar\n  ${props.join('\n  ')}\n/>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['neutral', 'negative', 'positive', 'informative'],
      description: 'Nada warna Figma (`neutral` & `negative`, plus `positive`/`informative`).',
    },
    showIcon: {
      control: 'boolean',
      description: 'Tampilkan ikon status di sisi kiri.',
    },
    showAction: {
      control: 'boolean',
      description: 'Sertakan tombol aksi cepat (mis. Urungkan).',
    },
    dismissible: {
      control: 'boolean',
      description: 'Tampilkan tombol tutup (`×`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SnackbarStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'neutral',
    message: 'Perubahan proyek berhasil disimpan.',
    showAction: true,
    showIcon: true,
    dismissible: true,
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex w-[480px] max-w-full flex-col gap-3 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <Snackbar
        variant="neutral"
        message="Item berhasil dipindahkan ke arsip."
        action={{ label: 'Urungkan', onClick: () => {} }}
        onClose={() => {}}
      />
      <Snackbar
        variant="negative"
        message="Gagal menyimpan data. Periksa koneksi Anda."
        onClose={() => {}}
      />
      <Snackbar
        variant="positive"
        message="Dokumen telah terverifikasi sistem."
        onClose={() => {}}
      />
      <Snackbar
        variant="informative"
        message="Sinkronisasi jadwal selesai."
        onClose={() => {}}
      />
    </div>
  ),
};
