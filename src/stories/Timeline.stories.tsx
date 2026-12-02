import type { Meta, StoryObj } from '@storybook/react-vite';
import { Timeline, type TimelineItem } from '../components/Timeline';

interface TimelineStoryArgs {
  showIcon: boolean;
}

const SAMPLE_ITEMS: TimelineItem[] = [
  {
    id: '1',
    title: 'Pengajuan Dokumen RAB',
    description: 'Diajukan oleh Tim Estimasi Wilayah Barat.',
    timestamp: '09:00 WIB',
    state: 'done',
    statusLabel: 'Terkirim',
  },
  {
    id: '2',
    title: 'Verifikasi Teknis Struktural',
    description: 'Pemeriksaan struktur dan estimasi biaya lolos audit.',
    timestamp: '11:30 WIB',
    state: 'approved',
    statusLabel: 'Approve',
  },
  {
    id: '3',
    title: 'Peninjauan Lampiran Foto',
    description: 'Satu berkas foto lapangan perlu diunggah ulang dengan resolusi lebih jelas.',
    timestamp: '14:15 WIB',
    state: 'rejected',
    statusLabel: 'Rejected',
  },
  {
    id: '4',
    title: 'Persetujuan Final Pimpinan',
    description: 'Menunggu konfirmasi akhir sebelum pencairan.',
    timestamp: 'Menunggu',
    state: 'default',
  },
];

function TimelineStoryAdapter(args: TimelineStoryArgs) {
  return (
    <div className="w-[460px] max-w-full rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <Timeline items={SAMPLE_ITEMS} showIcon={args.showIcon} />
    </div>
  );
}

const meta: Meta<typeof TimelineStoryAdapter> = {
  title: 'Component/Timeline',
  component: TimelineStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: TimelineStoryArgs }) => {
          const prop = !storyContext.args.showIcon ? ' showIcon={false}' : '';
          return `import { Timeline } from './components';\n\n<Timeline items={timelineItems}${prop} />`;
        },
      },
    },
  },
  argTypes: {
    showIcon: {
      control: 'boolean',
      description: 'Properti Figma `with icon=true|false` (node ikon 24px atau titik dot 8px).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TimelineStoryAdapter>;

export const Default: Story = {
  args: {
    showIcon: true,
  },
};

export const IconVsDots: Story = {
  name: 'Figma Variants: With Icon vs Dots',
  render: () => (
    <div className="grid w-[780px] max-w-full gap-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6 md:grid-cols-2">
      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          with icon = true (24px Nodes)
        </div>
        <Timeline items={SAMPLE_ITEMS} showIcon />
      </div>
      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          with icon = false (8px Dots)
        </div>
        <Timeline items={SAMPLE_ITEMS} showIcon={false} />
      </div>
    </div>
  ),
};
