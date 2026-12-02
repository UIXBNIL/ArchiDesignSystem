import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Spot, type SpotVariant } from '../components/Spot';

interface SpotStoryArgs {
  variant: SpotVariant;
  center: boolean;
  title: string;
  description: string;
  showIcon: boolean;
  showAction: boolean;
}

function SpotStoryAdapter(args: SpotStoryArgs) {
  return (
    <div className="w-[420px] max-w-full">
      <Spot
        variant={args.variant}
        center={args.center}
        title={args.title}
        description={args.description || undefined}
        showIcon={args.showIcon}
        action={
          args.showAction && args.variant === 'area' ? (
            <Button intent="primary" appearance="outline" size="sm">
              Tambah Konten
            </Button>
          ) : undefined
        }
      />
    </div>
  );
}

const meta: Meta<typeof SpotStoryAdapter> = {
  title: 'Component/Spot',
  component: SpotStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: SpotStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.variant !== 'area' ? `variant="${a.variant}"` : null,
            !a.center ? 'center={false}' : null,
            `title="${a.title}"`,
            a.description ? `description="${a.description}"` : null,
            !a.showIcon ? 'showIcon={false}' : null,
          ].filter(Boolean);

          return `import { Spot } from './components';\n\n<Spot\n  ${props.join('\n  ')}\n/>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['area', 'text'],
      description: 'Tipe Spot Figma (`spot / area` 400×160 atau `spot / text`).',
    },
    center: {
      control: 'boolean',
      description: 'Perataan konten (`center=true` atau `center=false`).',
    },
    showIcon: {
      control: 'boolean',
      description: 'Toggle tampilkan ikon placeholder.',
    },
    showAction: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'area' },
      description: 'Tampilkan tombol aksi opsional pada area Spot.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SpotStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'area',
    center: true,
    title: 'Area Konten Kosong',
    description: 'Letakkan komponen atau berkas pendukung di dalam slot area ini.',
    showIcon: true,
    showAction: true,
  },
};

export const Variants: Story = {
  render: () => (
    <div className="w-[540px] max-w-full space-y-5 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <Spot
        variant="area"
        center
        title="Spot Area (Center=True)"
        description="Ideal untuk empty state maupun placeholder komponen halaman."
      />
      <Spot
        variant="area"
        center={false}
        title="Spot Area (Center=False)"
        description="Rata kiri untuk kartu info atau slot formulir."
      />
      <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-4">
        <Spot variant="text" center={false} title="Spot Text — Rata Kiri" />
        <Spot variant="text" center title="Spot Text — Rata Tengah" />
      </div>
    </div>
  ),
};
