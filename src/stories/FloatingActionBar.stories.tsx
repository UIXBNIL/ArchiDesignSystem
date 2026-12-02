import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  FloatingActionBar,
  type FloatingActionBarVariant,
} from '../components/FloatingActionBar';

interface FabStoryArgs {
  variant: FloatingActionBarVariant;
  label: string;
  selectedCount: number;
  showDismiss: boolean;
}

function FabStoryAdapter(args: FabStoryArgs) {
  return (
    <FloatingActionBar
      variant={args.variant}
      label={args.label || undefined}
      selectedCount={args.variant === 'bulk' ? args.selectedCount : undefined}
      onDismiss={args.showDismiss ? () => {} : undefined}
      actions={
        args.variant === 'bulk'
          ? [
              { id: 'archive', label: 'Arsipkan', iconName: 'archive', tone: 'secondary' },
              { id: 'delete', label: 'Hapus', iconName: 'delete', tone: 'danger' },
              { id: 'export', label: 'Ekspor CSV', tone: 'primary' },
            ]
          : [
              { id: 'cancel', label: 'Batal', tone: 'secondary' },
              { id: 'save', label: 'Simpan Perubahan', tone: 'primary' },
            ]
      }
    />
  );
}

const meta: Meta<typeof FabStoryAdapter> = {
  title: 'Component/FloatingActionBar',
  component: FabStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: FabStoryArgs }) => {
          const a = ctx.args;
          return `import { FloatingActionBar } from './components';\n\n<FloatingActionBar variant="${a.variant}"${a.variant === 'bulk' ? ` selectedCount={${a.selectedCount}}` : ''} label="${a.label}" actions={[...]} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['submission', 'bulk'],
    },
    selectedCount: { control: { type: 'number', min: 1, max: 99 } },
    showDismiss: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof FabStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'submission',
    label: 'Ada 2 perubahan yang belum disimpan',
    selectedCount: 3,
    showDismiss: false,
  },
};

export const SubmissionAndBulkVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FloatingActionBar
        variant="submission"
        label="Draft pengajuan siap dikirim"
        actions={[
          { id: 'discard', label: 'Batalkan', tone: 'secondary' },
          { id: 'submit', label: 'Kirim Pengajuan', tone: 'primary' },
        ]}
      />
      <FloatingActionBar
        variant="bulk"
        selectedCount={4}
        label="dokumen dipilih"
        onDismiss={() => {}}
        actions={[
          { id: 'archive', label: 'Arsipkan', iconName: 'archive', tone: 'secondary' },
          { id: 'delete', label: 'Hapus', iconName: 'delete', tone: 'danger' },
          { id: 'approve', label: 'Setujui', iconName: 'check', tone: 'primary' },
        ]}
      />
    </div>
  ),
};
