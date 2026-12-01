import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Avatar,
  type CasualAvatarSize,
  type FormalAvatarShape,
  type FormalAvatarSize,
} from '../components/Avatar';
import { Icon } from '../components/Icon';
import formalWomanImg from '../assets/avatar/avatar-formal-woman.png';
import casualManImg from '../assets/avatar/avatar-casual-man.png';
import formalSmileImg from '../assets/avatar/avatar-formal-smile.png';

interface AvatarStoryArgs {
  variant: 'formal' | 'casual';
  formalSize: FormalAvatarSize;
  shape: FormalAvatarShape;
  casualSize: CasualAvatarSize;
  type: 'photo' | 'default';
  online: boolean;
  src: string;
  alt: string;
}

const FORMAL_SIZES: FormalAvatarSize[] = ['xl', 'lg', 'md', 'sm', 'xs'];
const FORMAL_SHAPES: FormalAvatarShape[] = ['circle', 'square', 'landscape'];
const CASUAL_SIZES: CasualAvatarSize[] = [96, 80, 64, 56, 48, 40, 32, 24];

function AvatarStoryAdapter(args: AvatarStoryArgs) {
  if (args.variant === 'casual') {
    return (
      <Avatar
        variant="casual"
        size={args.casualSize}
        type={args.type}
        online={args.online}
        src={args.type === 'photo' ? args.src : undefined}
        alt={args.alt}
      />
    );
  }
  return (
    <Avatar
      variant="formal"
      size={args.formalSize}
      shape={args.shape}
      src={args.src}
      alt={args.alt}
    />
  );
}

const meta: Meta<typeof AvatarStoryAdapter> = {
  title: 'Component/Avatar',
  component: AvatarStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: AvatarStoryArgs }) => {
          const a = storyContext.args;
          if (a.variant === 'casual') {
            const props = [
              `variant="casual"`,
              `size={${a.casualSize}}`,
              `type="${a.type}"`,
              a.type === 'photo' ? `src="/path/to/avatar.png"` : null,
              a.online ? `online` : null,
              a.alt ? `alt="${a.alt}"` : null,
            ].filter(Boolean);
            return `import { Avatar } from './components/Avatar';\n\n<Avatar\n  ${props.join('\n  ')}\n/>`;
          }
          const props = [
            `variant="formal"`,
            `size="${a.formalSize}"`,
            `shape="${a.shape}"`,
            `src="/path/to/avatar.png"`,
            a.alt ? `alt="${a.alt}"` : null,
          ].filter(Boolean);
          return `import { Avatar } from './components/Avatar';\n\n<Avatar\n  ${props.join('\n  ')}\n/>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['formal', 'casual'],
      description: 'Style utama Avatar di Archi Foundation (`formal` atau `casual`).',
      table: { defaultValue: { summary: 'casual' } },
    },
    formalSize: {
      name: 'size (formal)',
      control: { type: 'select' },
      options: FORMAL_SIZES,
      if: { arg: 'variant', eq: 'formal' },
      description: 'Ukuran untuk style Formal: `xl` (48px) sampai `xs` (16px).',
    },
    shape: {
      control: { type: 'inline-radio' },
      options: FORMAL_SHAPES,
      if: { arg: 'variant', eq: 'formal' },
      description: 'Varian bentuk untuk style Formal: `circle`, `square`, atau `landscape` (7:4).',
    },
    casualSize: {
      name: 'size (casual)',
      control: { type: 'select' },
      options: CASUAL_SIZES,
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tier ukuran angka (px) untuk style Casual: 96 sampai 24 px.',
    },
    type: {
      control: { type: 'inline-radio' },
      options: ['photo', 'default'],
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tipe tampilan Casual: foto profil atau ikon default `Brand/600`.',
    },
    online: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Indikator online hijau (default `false`; aktifkan hanya bila produk mendukung status online).',
    },
    src: {
      control: {
        type: 'select',
        labels: {
          [casualManImg]: 'Casual Man',
          [formalWomanImg]: 'Formal Woman',
          [formalSmileImg]: 'Formal Smile',
        },
      },
      options: [casualManImg, formalWomanImg, formalSmileImg],
      description: 'URL foto profil.',
    },
    alt: {
      control: 'text',
      description: 'Teks alternatif untuk aksesibilitas pembaca layar.',
    },
  },
  args: {
    variant: 'casual',
    formalSize: 'xl',
    shape: 'circle',
    casualSize: 96,
    type: 'photo',
    online: false,
    src: casualManImg,
    alt: 'User profile',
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
        code: `import { Avatar } from './components/Avatar';

// Shapes: "circle" | "square" | "landscape"
// Sizes:  "xl" (48px) | "lg" (32px) | "md" (24px) | "sm" (20px) | "xs" (16px)
<Avatar variant="formal" size="xl" shape="circle" src="/avatar.png" alt="User profile" />
<Avatar variant="formal" size="lg" shape="square" src="/avatar.png" alt="User profile" />
<Avatar variant="formal" size="md" shape="landscape" src="/avatar.png" alt="User profile" />`,
      },
    },
  },
  render: () => (
    <div className="space-y-4 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6">
      {FORMAL_SHAPES.map((shape) => (
        <div key={shape} className="flex items-center gap-4">
          <span className="w-24 text-xs font-semibold capitalize text-[var(--archi-content-text-title)]">
            {shape}
          </span>
          <div className="flex items-center gap-3">
            {FORMAL_SIZES.map((s) => (
              <Avatar
                key={`${shape}-${s}`}
                variant="formal"
                size={s}
                shape={shape}
                src={formalSmileImg}
                alt={`Formal ${shape} ${s}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Casual: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Avatar } from './components/Avatar';

// Sizes: 96 | 80 | 64 | 56 | 48 | 40 | 32 | 24
<Avatar variant="casual" size={96} type="photo" src="/avatar.png" online alt="User profile" />
<Avatar variant="casual" size={48} type="default" alt="User profile" />`,
      },
    },
  },
  render: () => (
    <div className="space-y-6 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6">
      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          Casual Photo (96px – 24px, Online Active)
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {CASUAL_SIZES.map((s) => (
            <Avatar
              key={`photo-${s}`}
              variant="casual"
              size={s}
              type="photo"
              src={casualManImg}
              online
              alt={`Casual photo ${s}`}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          Casual Default Icon (96px – 24px, Online Active)
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {CASUAL_SIZES.map((s) => (
            <Avatar
              key={`default-${s}`}
              variant="casual"
              size={s}
              type="default"
              online
              alt={`Casual default ${s}`}
            />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const Guidelines: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-positive)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
          >
            <Icon name="check" variant="outlined" size={16} color="#ffffff" />
          </span>
          <Avatar
            variant="formal"
            size="xl"
            shape="circle"
            src={formalSmileImg}
            alt="Single avatar"
          />
        </div>
        <div className="space-y-1.5 p-4 text-xs leading-5">
          <p className="font-medium text-[var(--archi-content-text-body)]">
            Gunakan avatar dengan dukungan foto dan ikon profil default, serta gunakan satu avatar
            saja per profil.
          </p>
          <p className="text-[var(--archi-content-text-caption)] italic">
            Use avatars with photo support and default profile icons, and stick to a single avatar
            on the profile.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-danger)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
          >
            <Icon name="close" variant="outlined" size={16} color="#ffffff" />
          </span>
          <div className="flex items-center">
            <Avatar variant="formal" size="xl" shape="circle" src={casualManImg} alt="" />
            <Avatar variant="formal" size="xl" shape="circle" src={formalWomanImg} alt="" />
          </div>
        </div>
        <div className="space-y-1.5 p-4 text-xs leading-5">
          <p className="font-medium text-[var(--archi-content-text-body)]">
            Jangan gunakan double avatar dalam 1 fitur profile, dan jangan ubah visual line, dan
            tanda hijau pada avatar style casual.
          </p>
          <p className="text-[var(--archi-content-text-caption)] italic">
            Do not use double avatars within a single profile feature, and do not modify the visual
            lines or the green status indicator on the casual avatar style.
          </p>
        </div>
      </div>
    </div>
  ),
};
