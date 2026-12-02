import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusTag, type StatusTagVariant } from '../components/StatusTag';

interface StatusTagStoryArgs {
  label: string;
  variant: StatusTagVariant;
  showIndicator: boolean;
  useIcon: boolean;
}

function StatusTagStoryAdapter(args: StatusTagStoryArgs) {
  return (
    <StatusTag
      variant={args.variant}
      showIndicator={args.showIndicator}
      iconName={args.useIcon ? 'check' : undefined}
    >
      {args.label}
    </StatusTag>
  );
}

const meta: Meta<typeof StatusTagStoryAdapter> = {
  title: 'Component/StatusTag',
  component: StatusTagStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: StatusTagStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.variant !== 'default' ? `variant="${a.variant}"` : null,
            !a.showIndicator ? 'showIndicator={false}' : null,
            a.showIndicator && a.useIcon ? `iconName="check"` : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? ` ${props.join(' ')}` : '';
          return `import { StatusTag } from './components';\n\n<StatusTag${propBlock}>\n  ${a.label}\n</StatusTag>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['default', 'positive', 'warning', 'danger', 'info'],
      description: 'Varian status semantik Figma (`default`, `positive`, `warning`, dst).',
    },
    showIndicator: {
      control: 'boolean',
      description: 'Tampilkan indikator dot/ikon status di sisi kiri.',
    },
    useIcon: {
      control: 'boolean',
      if: { arg: 'showIndicator', truthy: true },
      description: 'Gunakan ikon Material alih-alih titik dot 6×6.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof StatusTagStoryAdapter>;

export const Default: Story = {
  args: {
    label: 'Menunggu Review',
    variant: 'warning',
    showIndicator: true,
    useIcon: false,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <StatusTag variant="default">Default</StatusTag>
      <StatusTag variant="positive">Disetujui</StatusTag>
      <StatusTag variant="warning">Perlu Perhatian</StatusTag>
      <StatusTag variant="danger">Ditolak</StatusTag>
      <StatusTag variant="info">Dalam Proses</StatusTag>
      <StatusTag variant="positive" iconName="check">
        Verified
      </StatusTag>
    </div>
  ),
};
