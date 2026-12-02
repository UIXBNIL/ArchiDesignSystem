import type { Meta, StoryObj } from '@storybook/react-vite';
import { Thumbnail, type ThumbnailSize, type ThumbnailVariant } from '../components/Thumbnail';

interface ThumbnailStoryArgs {
  variant: ThumbnailVariant;
  size: ThumbnailSize;
  showImage: boolean;
}

const SAMPLE_THUMB_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00a1c2"/><stop offset="100%" stop-color="#ffa00a"/></linearGradient></defs><rect width="240" height="160" fill="url(#t)"/><circle cx="170" cy="48" r="22" fill="rgba(255,255,255,0.85)"/><path d="M0 130 L72 72 L132 114 L184 82 L240 124 L240 160 L0 160 Z" fill="rgba(5,54,71,0.55)"/></svg>',
  );

function ThumbnailStoryAdapter(args: ThumbnailStoryArgs) {
  return (
    <Thumbnail
      variant={args.variant}
      size={args.size}
      src={args.showImage ? SAMPLE_THUMB_SVG : undefined}
      alt="Contoh pratinjau proyek"
    />
  );
}

const meta: Meta<typeof ThumbnailStoryAdapter> = {
  title: 'Component/Thumbnail',
  component: ThumbnailStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: ThumbnailStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.variant !== 'square' ? `variant="${a.variant}"` : null,
            a.size !== 'md' ? `size="${a.size}"` : null,
            a.showImage ? `src="/preview.jpg"` : null,
            `alt="Pratinjau"`,
          ].filter(Boolean);

          return `import { Thumbnail } from './components';\n\n<Thumbnail ${props.join(' ')} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['square', 'landscape', 'circle'],
      description: 'Bentuk bingkai Figma (`square`, `landscape`, `circle`).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Ukuran thumbnail (`md` = 32×32 atau 56×32 landscape).',
    },
    showImage: {
      control: 'boolean',
      description: 'Tampilkan gambar atau placeholder ikon default.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ThumbnailStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'landscape',
    size: 'lg',
    showImage: true,
  },
};

export const Variants: Story = {
  name: 'Figma Variants: Square, Landscape & Circle',
  render: () => (
    <div className="flex flex-wrap items-end gap-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="space-y-2 text-center">
        <Thumbnail variant="square" size="md" src={SAMPLE_THUMB_SVG} alt="Square 32×32" />
        <div className="text-[11px] text-[var(--archi-content-text-caption)]">Square (32×32)</div>
      </div>
      <div className="space-y-2 text-center">
        <Thumbnail variant="landscape" size="md" src={SAMPLE_THUMB_SVG} alt="Landscape 56×32" />
        <div className="text-[11px] text-[var(--archi-content-text-caption)]">Landscape (56×32)</div>
      </div>
      <div className="space-y-2 text-center">
        <Thumbnail variant="circle" size="md" src={SAMPLE_THUMB_SVG} alt="Circle 32×32" />
        <div className="text-[11px] text-[var(--archi-content-text-caption)]">Circle (32×32)</div>
      </div>
      <div className="space-y-2 text-center">
        <Thumbnail variant="landscape" size="lg" alt="Placeholder" />
        <div className="text-[11px] text-[var(--archi-content-text-caption)]">Placeholder</div>
      </div>
    </div>
  ),
};
