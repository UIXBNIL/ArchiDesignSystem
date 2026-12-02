import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Dialog, type DialogSize } from '../components/Dialog';

interface DialogStoryArgs {
  size: DialogSize;
  title: string;
  description: string;
  body: string;
  actionsCenter: boolean;
  inline: boolean;
}

function DialogStoryAdapter(args: DialogStoryArgs) {
  const [modalOpen, setModalOpen] = useState(false);

  if (args.inline) {
    return (
      <Dialog
        open
        inline
        size={args.size}
        title={args.title}
        description={args.description}
        actionsCenter={args.actionsCenter}
        onClose={() => {}}
        actions={
          <>
            <Button variant="formal" appearance="outline" size="md">
              Batal
            </Button>
            <Button variant="formal" appearance="filled" size="md">
              Simpan
            </Button>
          </>
        }
      >
        {args.body}
      </Dialog>
    );
  }

  return (
    <div>
      <Button variant="formal" appearance="filled" size="md" onClick={() => setModalOpen(true)}>
        Buka Dialog ({args.size})
      </Button>
      <Dialog
        open={modalOpen}
        size={args.size}
        title={args.title}
        description={args.description}
        actionsCenter={args.actionsCenter}
        onClose={() => setModalOpen(false)}
        actions={
          <>
            <Button variant="formal" appearance="outline" size="md" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button variant="formal" appearance="filled" size="md" onClick={() => setModalOpen(false)}>
              Konfirmasi
            </Button>
          </>
        }
      >
        {args.body}
      </Dialog>
    </div>
  );
}

const meta: Meta<typeof DialogStoryAdapter> = {
  title: 'Component/Dialog',
  component: DialogStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: DialogStoryArgs }) => {
          const a = ctx.args;
          return `import { Dialog, Button } from './components';\n\n<Dialog open={open} onClose={() => setOpen(false)} size="${a.size}" title="${a.title}"${a.actionsCenter ? ' actionsCenter' : ''}>\n  ${a.body}\n</Dialog>`;
        },
      },
    },
  },
  argTypes: {
    size: {
      control: { type: 'inline-radio' },
      options: ['small', 'medium', 'large'],
      description: 'Ukuran Figma `dialogs`: `small` (362px), `medium` (742px), `large` (1120px).',
    },
    actionsCenter: { control: 'boolean' },
    inline: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof DialogStoryAdapter>;

export const Default: Story = {
  args: {
    size: 'small',
    title: 'Konfirmasi Perubahan',
    description: 'Pastikan data dokumen sudah benar sebelum dilanjutkan.',
    body: 'Perubahan akan langsung diterapkan ke seluruh anggota ruang kerja Anda.',
    actionsCenter: false,
    inline: false,
  },
};

export const InlineSizesPreview: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Dialog
        open
        inline
        size="small"
        title="Dialog Small (362px)"
        actionsCenter
        onClose={() => {}}
        actions={
          <>
            <Button variant="formal" appearance="outline" size="sm">
              Batal
            </Button>
            <Button variant="formal" appearance="filled" size="sm">
              Lanjutkan
            </Button>
          </>
        }
      >
        Tata letak tombol terpusat (`actionsCenter=true`) untuk konfirmasi ringkas.
      </Dialog>

      <Dialog
        open
        inline
        size="medium"
        title="Dialog Medium (742px)"
        description="Contoh dialog sedang dengan tombol rata kanan."
        onClose={() => {}}
        actions={
          <>
            <Button variant="formal" appearance="outline" size="md">
              Tutup
            </Button>
            <Button variant="formal" appearance="filled" size="md">
              Terapkan Filter
            </Button>
          </>
        }
      >
        Cocok untuk formulir multi-kolom atau pratinjau ringkasan pengajuan proyek.
      </Dialog>
    </div>
  ),
};
