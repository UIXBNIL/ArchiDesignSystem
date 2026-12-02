import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Badge,
  type BadgeState,
  type CasualBadgeAppearance,
  type CasualBadgeShape,
  type CasualBadgeSize,
  type FormalBadgePosition,
  type FormalBadgeType,
} from '../components/Badge';
import { Icon } from '../components/Icon';

interface BadgeStoryArgs {
  variant: 'casual' | 'formal';
  appearance: CasualBadgeAppearance;
  state: BadgeState;
  size: CasualBadgeSize;
  shape: CasualBadgeShape;
  labelText: string;
  showIcon: boolean;
  iconOnly: boolean;
  dismissible: boolean;
  formalType: FormalBadgeType;
  count: number;
  maxCount: number;
  position: FormalBadgePosition;
  attachedToIcon: boolean;
}

const BADGE_STATES: BadgeState[] = [
  'default',
  'success',
  'info',
  'warning',
  'error',
  'neutral',
];

const CASUAL_SIZES: { key: CasualBadgeSize; label: string }[] = [
  { key: 'md', label: 'Medium (40px)' },
  { key: 'sm', label: 'Small (36px)' },
  { key: 'tiny', label: 'Tiny (28px)' },
];

function BadgeStoryAdapter(args: BadgeStoryArgs) {
  if (args.variant === 'formal') {
    const target = args.attachedToIcon ? (
      <span className="inline-flex size-8 items-center justify-center text-[var(--archi-content-icon-title)]">
        <Icon name="notifications" variant="outlined" size={24} color="currentColor" />
      </span>
    ) : undefined;

    return (
      <Badge
        variant="formal"
        type={args.formalType}
        count={args.formalType === 'counter' ? args.count : undefined}
        maxCount={args.maxCount}
        state={args.state}
        position={args.position}
        label={
          args.formalType === 'counter'
            ? `${args.count > args.maxCount ? `${args.maxCount}+` : args.count} notifications`
            : 'New notification'
        }
      >
        {target}
      </Badge>
    );
  }

  return (
    <Badge
      variant="casual"
      appearance={args.appearance}
      state={args.state}
      size={args.size}
      shape={args.shape}
      iconName={args.showIcon || args.iconOnly ? 'star_border' : undefined}
      iconOnly={args.iconOnly}
      label={args.iconOnly ? args.labelText || 'Badge' : undefined}
      onClose={args.dismissible && !args.iconOnly ? () => {} : undefined}
    >
      {args.labelText}
    </Badge>
  );
}

const meta: Meta<typeof BadgeStoryAdapter> = {
  title: 'Component/Badge',
  component: BadgeStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: BadgeStoryArgs }) => {
          const a = storyContext.args;
          if (a.variant === 'formal') {
            const props = [
              `variant="formal"`,
              `type="${a.formalType}"`,
              a.formalType === 'counter' ? `count={${a.count}}` : null,
              a.formalType === 'counter' && a.maxCount !== 99 ? `maxCount={${a.maxCount}}` : null,
              a.state !== 'error' ? `state="${a.state}"` : null,
              a.position !== 'top-right' ? `position="${a.position}"` : null,
            ].filter(Boolean);

            if (a.attachedToIcon) {
              return `import { Badge, Icon } from './components';\n\n<Badge ${props.join(' ')}>\n  <Icon name="notifications" variant="outlined" size={24} />\n</Badge>`;
            }
            return `import { Badge } from './components/Badge';\n\n<Badge ${props.join(' ')} />`;
          }

          const props = [
            `variant="casual"`,
            `appearance="${a.appearance}"`,
            `state="${a.state}"`,
            `size="${a.size}"`,
            a.shape === 'pill' ? `shape="pill"` : null,
            a.showIcon || a.iconOnly ? `iconName="star_border"` : null,
            a.iconOnly ? `iconOnly\n  label="${a.labelText || 'Featured'}"` : null,
            a.dismissible && !a.iconOnly ? `onClose={() => handleRemove()}` : null,
          ].filter(Boolean);

          if (a.iconOnly) {
            return `import { Badge } from './components/Badge';\n\n<Badge\n  ${props.join('\n  ')}\n/>`;
          }

          return `import { Badge } from './components/Badge';\n\n<Badge ${props.join(' ')}>\n  ${a.labelText}\n</Badge>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['casual', 'formal'],
      description: 'Gaya utama Badge di Archi Foundation (`casual` atau `formal`).',
    },
    appearance: {
      control: { type: 'inline-radio' },
      options: ['fill', 'outline'],
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tampilan container untuk style Casual (`fill` atau `outline`).',
    },
    state: {
      control: { type: 'select' },
      options: BADGE_STATES,
      description: 'Warna semantik badge (`default`, `success`, `info`, `warning`, `error`, `neutral`).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['md', 'sm', 'tiny'],
      if: { arg: 'variant', eq: 'casual' },
      description: 'Ukuran badge Casual (`md`=40px, `sm`=36px, `tiny`=28px).',
    },
    shape: {
      control: { type: 'inline-radio' },
      options: ['rounded', 'pill'],
      if: { arg: 'variant', eq: 'casual' },
      description: 'Bentuk sudut (`rounded` 4px atau `pill` 999px untuk tag).',
    },
    labelText: {
      control: 'text',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Teks label di dalam badge.',
    },
    showIcon: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tampilkan ikon di sisi kiri.',
    },
    iconOnly: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Mode ringkas hanya ikon (Icon only).',
    },
    dismissible: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'casual' },
      description: 'Tampilkan tombol tutup (`onClose`) di sisi kanan.',
    },
    formalType: {
      control: { type: 'inline-radio' },
      options: ['counter', 'notification'],
      if: { arg: 'variant', eq: 'formal' },
      description: 'Jenis badge Formal: `counter` (angka) atau `notification` (dot 4px).',
    },
    count: {
      control: { type: 'number', min: 0, max: 250 },
      if: { arg: 'variant', eq: 'formal' },
      description: 'Jumlah angka pada badge `counter` (otomatis `99+` bila melebihi `maxCount`).',
    },
    maxCount: {
      control: { type: 'number', min: 1, max: 999 },
      if: { arg: 'variant', eq: 'formal' },
      description: 'Batas maksimal tampilan angka (default 99).',
    },
    position: {
      control: { type: 'inline-radio' },
      options: ['top-right', 'top-left'],
      if: { arg: 'variant', eq: 'formal' },
      description: 'Posisi badge terhadap target (`top-right` default, `top-left` untuk RTL).',
    },
    attachedToIcon: {
      control: 'boolean',
      if: { arg: 'variant', eq: 'formal' },
      description: 'Pratinjau badge menempel di pojok ikon target.',
    },
  },
  args: {
    variant: 'casual',
    appearance: 'fill',
    state: 'default',
    size: 'md',
    shape: 'rounded',
    labelText: 'Badge',
    showIcon: true,
    iconOnly: false,
    dismissible: true,
    formalType: 'counter',
    count: 3,
    maxCount: 99,
    position: 'top-right',
    attachedToIcon: true,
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
        code: `import { Badge, Icon } from './components';

// Numeric Counter & Overflow (99+)
<Badge variant="formal" type="counter" count={3}>
  <Icon name="notifications" variant="outlined" size={24} />
</Badge>

<Badge variant="formal" type="counter" count={120} maxCount={99}>
  <Icon name="notifications" variant="outlined" size={24} />
</Badge>

// Notification Dot (4px)
<Badge variant="formal" type="notification">
  <Icon name="notifications" variant="outlined" size={24} />
</Badge>`,
      },
    },
  },
  render: () => (
    <div className="space-y-6 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          01 — Standalone &amp; Dot Indicators (Figma `badge 1`)
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-[var(--archi-content-text-body)]">
            <Badge variant="formal" type="counter" count={3} />
            <span>Counter</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--archi-content-text-body)]">
            <Badge variant="formal" type="notification" label="Unread update" />
            <span>Notification Dot (4px)</span>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 text-xs font-semibold text-[var(--archi-content-text-title)]">
          02 — Count Overflow &amp; Placement Position
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <Badge variant="formal" type="counter" count={9} label="9 notifications">
              <Icon name="notifications" variant="outlined" size={24} />
            </Badge>
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              Normal Count (9)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge variant="formal" type="counter" count={99} label="99 notifications">
              <Icon name="notifications" variant="outlined" size={24} />
            </Badge>
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              Max Count (99)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge variant="formal" type="counter" count={140} maxCount={99} label="More than 99 notifications">
              <Icon name="notifications" variant="outlined" size={24} />
            </Badge>
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              Overflow (99+)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge variant="formal" type="notification" label="New alert">
              <Icon name="notifications" variant="outlined" size={24} />
            </Badge>
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              Dot (top-right)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge variant="formal" type="counter" count={3} position="top-left" label="3 notifications">
              <Icon name="notifications" variant="outlined" size={24} />
            </Badge>
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              RTL (top-left)
            </span>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const CasualMatrix: Story = {
  name: 'Casual (States, Sizes & Styles)',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Badge } from './components/Badge';

// Fill & Outline across states and sizes (md | sm | tiny)
<Badge variant="casual" appearance="fill" state="default" size="md" iconName="star_border" onClose={() => {}}>
  Badge
</Badge>

<Badge variant="casual" appearance="outline" state="success" size="sm" iconName="star_border" onClose={() => {}}>
  Badge
</Badge>

<Badge variant="casual" appearance="fill" state="info" size="tiny" iconName="star_border" iconOnly label="Info" />`,
      },
    },
  },
  render: () => (
    <div className="space-y-6 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      {CASUAL_SIZES.map((sz) => (
        <div key={sz.key} className="space-y-3">
          <div className="text-xs font-semibold text-[var(--archi-content-text-title)]">
            {sz.label}
          </div>
          <div className="overflow-x-auto">
            <div className="grid min-w-[680px] gap-2.5">
              {BADGE_STATES.map((st) => (
                <div key={`${sz.key}-${st}`} className="flex items-center gap-3">
                  <span className="w-16 text-xs font-medium capitalize text-[var(--archi-content-text-body)]">
                    {st}
                  </span>
                  <Badge
                    variant="casual"
                    appearance="fill"
                    state={st}
                    size={sz.key}
                    iconName="star_border"
                    onClose={() => {}}
                  >
                    Badge
                  </Badge>
                  <Badge
                    variant="casual"
                    appearance="fill"
                    state={st}
                    size={sz.key}
                    iconName="star_border"
                    iconOnly
                    label={`${st} badge`}
                  />
                  <Badge
                    variant="casual"
                    appearance="outline"
                    state={st}
                    size={sz.key}
                    iconName="star_border"
                    onClose={() => {}}
                  >
                    Badge
                  </Badge>
                  <Badge
                    variant="casual"
                    appearance="outline"
                    state={st}
                    size={sz.key}
                    iconName="star_border"
                    iconOnly
                    label={`${st} outline badge`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
};

export const InlineAndTags: Story = {
  name: 'Inline & Pill Tag Variants',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Badge } from './components/Badge';

<Badge variant="casual" appearance="outline" state="success" size="tiny" shape="pill" iconName="check">
  Done
</Badge>

<Badge variant="casual" appearance="outline" state="info" size="tiny" shape="pill" iconName="volume_up">
  Announcement
</Badge>`,
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      <Badge variant="casual" appearance="outline" state="success" size="sm" shape="pill" iconName="check">
        Done
      </Badge>
      <Badge variant="casual" appearance="outline" state="info" size="sm" shape="pill" iconName="volume_up">
        Announcement
      </Badge>
      <Badge variant="casual" appearance="outline" state="warning" size="sm" shape="pill" iconName="notifications">
        Pending
      </Badge>
      <Badge variant="casual" appearance="outline" state="error" size="sm" shape="pill" iconName="error">
        Rejected
      </Badge>
      <Badge variant="casual" appearance="outline" state="neutral" size="sm" shape="pill" iconName="info">
        Banner info
      </Badge>
      <Badge variant="casual" appearance="outline" state="default" size="sm" shape="pill" iconName="star_border">
        Brand
      </Badge>
    </div>
  ),
};

export const Guidelines: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `// Do: place formal count on top-right; keep multiple tags cleanly spaced with close button on the right
<Badge variant="formal" type="counter" count={9}>
  <Icon name="notifications" variant="outlined" size={24} />
</Badge>

<div className="flex flex-wrap gap-3">
  <Badge variant="casual" appearance="outline" state="success" size="sm" shape="pill" iconName="check" onClose={() => {}}>
    Success
  </Badge>
  <Badge variant="casual" appearance="outline" state="info" size="sm" shape="pill" iconName="volume_up">
    Announcement
  </Badge>
</div>`,
      },
    },
  },
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 inline-flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
          >
            <Icon name="check" variant="outlined" size={14} color="currentColor" />
          </span>
          <Badge variant="formal" type="counter" count={9} label="9 notifications">
            <Icon name="notifications" variant="outlined" size={24} />
          </Badge>
        </div>
        <div className="border-t border-[var(--archi-background-positive-strong)] p-4 text-xs">
          <p className="font-medium text-[var(--archi-content-text-title)]">
            Do — Posisi count formal di kanan atas
          </p>
          <p className="mt-1 text-[var(--archi-content-text-body)]">
            Penggunaan count style formal ditempatkan di sebelah kanan atas ikon target.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 inline-flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
          >
            <Icon name="close" variant="outlined" size={14} color="currentColor" />
          </span>
          <Badge variant="formal" type="counter" count={9} position="top-left" label="9 notifications">
            <Icon name="notifications" variant="outlined" size={24} />
          </Badge>
        </div>
        <div className="border-t border-[var(--archi-background-danger-strong)] p-4 text-xs">
          <p className="font-medium text-[var(--archi-content-text-title)]">
            Don&apos;t — Jangan pindahkan count ke kiri pada layout LTR
          </p>
          <p className="mt-1 text-[var(--archi-content-text-body)]">
            Hindari menempatkan count formal di sisi kiri kecuali untuk layout RTL.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)] px-4">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 inline-flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
          >
            <Icon name="check" variant="outlined" size={14} color="currentColor" />
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge
              variant="casual"
              appearance="outline"
              state="success"
              size="sm"
              shape="pill"
              iconName="check"
              onClose={() => {}}
            >
              Success
            </Badge>
            <Badge
              variant="casual"
              appearance="outline"
              state="info"
              size="sm"
              shape="pill"
              iconName="volume_up"
            >
              Announcement
            </Badge>
          </div>
        </div>
        <div className="border-t border-[var(--archi-background-positive-strong)] p-4 text-xs">
          <p className="font-medium text-[var(--archi-content-text-title)]">
            Do — Multiple tags &amp; konsistensi posisi ikon
          </p>
          <p className="mt-1 text-[var(--archi-content-text-body)]">
            Badges dapat digunakan untuk menyampaikan beberapa informasi sekaligus; ikon tetap di kiri dan tombol tutup di kanan.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)]">
        <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)] px-4">
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 inline-flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
          >
            <Icon name="close" variant="outlined" size={14} color="currentColor" />
          </span>
          <span className="inline-flex h-9 items-center gap-2 rounded-[var(--archi-rounded-md)] border border-[var(--archi-stroke-informative)] bg-[var(--archi-background-informative-muted)] px-3 text-sm font-medium text-[var(--archi-content-text-informative)]">
            <Icon name="close" variant="outlined" size={16} color="currentColor" />
            <span>Badge</span>
            <Icon name="volume_up" variant="outlined" size={18} color="currentColor" />
          </span>
        </div>
        <div className="border-t border-[var(--archi-background-danger-strong)] p-4 text-xs">
          <p className="font-medium text-[var(--archi-content-text-title)]">
            Don&apos;t — Jangan menukar posisi ikon &amp; tombol close
          </p>
          <p className="mt-1 text-[var(--archi-content-text-body)]">
            Jangan merubah fungsi atau memindahkan posisi ikon kategori ke kanan dan tombol close ke kiri.
          </p>
        </div>
      </div>
    </div>
  ),
};
