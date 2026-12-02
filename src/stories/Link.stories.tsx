import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link, type LinkSize, type LinkUnderline, type LinkVariant } from '../components/Link';

interface LinkStoryArgs {
  label: string;
  variant: LinkVariant;
  size: LinkSize;
  underline: LinkUnderline;
  showIcon: boolean;
  external: boolean;
  disabled: boolean;
}

function LinkStoryAdapter(args: LinkStoryArgs) {
  const isInvert = args.variant === 'invert';
  return (
    <div
      className={
        isInvert
          ? 'rounded-xl bg-[var(--archi-background-neutral-strong)] px-6 py-4'
          : 'px-4 py-2'
      }
    >
      <Link
        href="#demo-link"
        onClick={(e) => e.preventDefault()}
        variant={args.variant}
        size={args.size}
        underline={args.underline}
        iconName={args.showIcon ? 'link' : undefined}
        showIcon={args.showIcon}
        external={args.external}
        disabled={args.disabled}
      >
        {args.label}
      </Link>
    </div>
  );
}

const meta: Meta<typeof LinkStoryAdapter> = {
  title: 'Component/Link',
  component: LinkStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: LinkStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            `href="/tujuan"`,
            a.variant !== 'normal' ? `variant="${a.variant}"` : null,
            a.size !== 'md' ? `size="${a.size}"` : null,
            a.underline !== 'hover' ? `underline="${a.underline}"` : null,
            a.showIcon ? `iconName="link"` : null,
            a.external ? 'external' : null,
            a.disabled ? 'disabled' : null,
          ].filter(Boolean);

          return `import { Link } from './components';\n\n<Link ${props.join(' ')}>\n  ${a.label}\n</Link>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['normal', 'invert', 'quiet'],
      description: 'Warna link Figma (normal, invert untuk latar gelap, quiet netral).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['md', 'sm'],
      description: 'Ukuran link (`md` = `small=false`, `sm` = `small=true`).',
    },
    underline: {
      control: { type: 'inline-radio' },
      options: ['hover', 'always'],
      description: 'Garis bawah muncul saat hover/focus atau permanen.',
    },
    showIcon: {
      control: 'boolean',
      description: 'Tampilkan ikon di depan teks link.',
    },
    external: {
      control: 'boolean',
      description: 'Tambahkan ikon `open_in_new` & atribut `rel="noopener noreferrer"`.',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan tautan secara semantik.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof LinkStoryAdapter>;

export const Default: Story = {
  args: {
    label: 'Pelajari Dokumentasi Archi',
    variant: 'normal',
    size: 'md',
    underline: 'hover',
    showIcon: false,
    external: false,
    disabled: false,
  },
};

export const AllVariants: Story = {
  name: 'Figma Variants: Normal, Invert & Quiet',
  render: () => (
    <div className="w-[560px] max-w-full space-y-4 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="flex flex-wrap items-center gap-6">
        <Link href="#normal" onClick={(e) => e.preventDefault()} variant="normal" size="md">
          Normal Medium
        </Link>
        <Link href="#normal-sm" onClick={(e) => e.preventDefault()} variant="normal" size="sm">
          Normal Small
        </Link>
        <Link href="#quiet" onClick={(e) => e.preventDefault()} variant="quiet" size="md">
          Quiet Link
        </Link>
        <Link href="#ext" onClick={(e) => e.preventDefault()} external>
          Buka Tab Baru
        </Link>
        <Link href="#dis" disabled>
          Disabled
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-6 rounded-xl bg-[var(--archi-background-neutral-strong)] px-5 py-3">
        <Link href="#inv-md" onClick={(e) => e.preventDefault()} variant="invert" size="md">
          Invert Medium
        </Link>
        <Link href="#inv-sm" onClick={(e) => e.preventDefault()} variant="invert" size="sm">
          Invert Small
        </Link>
      </div>
    </div>
  ),
};
