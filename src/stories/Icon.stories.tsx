import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, type IconVariant } from '../components/Icon';
import { IconShowcase } from '../showcase/IconShowcase';

interface IconStoryArgs {
  name: string;
  variant: IconVariant;
  size: number;
  color: string;
  label: string;
}

const CORE_ICONS = [
  'check',
  'close',
  'refresh',
  'info',
  'error',
  'notifications',
  'person',
  'menu',
  'search',
  'home',
  'check_box',
  'radio_button_checked',
  'radio_button_unchecked',
  'arrow_upward',
  'volume_up',
  'archi-profile',
  'archi-notification',
];

const STYLES: IconVariant[] = [
  'filled',
  'outlined',
  'round',
  'sharp',
  'two-tone',
];

const meta: Meta<typeof Icon> = {
  title: 'Component/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: IconStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            `name="${a.name}"`,
            a.variant && a.variant !== 'outlined' ? `variant="${a.variant}"` : null,
            a.size && a.size !== 24 ? `size={${a.size}}` : null,
            a.color && a.color !== 'currentColor' ? `color="${a.color}"` : null,
            a.label ? `label="${a.label}"` : null,
          ].filter(Boolean);
          return `import { Icon } from './components/Icon';\n\n<Icon ${props.join(' ')} />`;
        },
      },
    },
  },
  argTypes: {
    name: {
      control: 'text',
      description: 'Nama icon dari library Figma Archi Foundation (`202:1815`) atau custom (`archi-profile`, `archi-notification`).',
    },
    variant: {
      control: { type: 'inline-radio' },
      options: STYLES,
      description: '5 style icon dari Figma: `filled`, `outlined`, `round`, `sharp`, `two-tone`.',
    },
    size: {
      control: { type: 'select' },
      options: [12, 16, 20, 24, 32, 48],
      description: 'Ukuran icon dalam piksel (default `24`).',
    },
    color: {
      control: 'color',
      description: 'Warna icon (mendukung `currentColor`, hex, atau token `--archi-*`).',
    },
    label: {
      control: 'text',
      description: 'Label aksesibilitas untuk icon informatif (`aria-label`). Kosongkan jika dekoratif.',
    },
  },
  args: {
    name: 'notifications',
    variant: 'outlined',
    size: 24,
    color: '#00a1c2',
    label: '',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Styles: Story = {
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Icon } from './components/Icon';

<Icon name="info" variant="filled" size={24} />
<Icon name="info" variant="outlined" size={24} />
<Icon name="info" variant="round" size={24} />
<Icon name="info" variant="sharp" size={24} />
<Icon name="info" variant="two-tone" size={24} />`,
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-6 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] p-6">
      {STYLES.map((st) => (
        <div key={st} className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3 rounded-[var(--archi-rounded-xl)] bg-[var(--archi-background-neutral-fainted)] px-4 py-3">
            <Icon name="info" variant={st} size={24} color="var(--archi-color-brand-600)" />
            <Icon name="check_circle" variant={st} size={24} color="var(--archi-background-positive-strong)" />
            <Icon name="error" variant={st} size={24} color="var(--archi-color-danger-600)" />
          </div>
          <span className="text-xs font-semibold capitalize text-[var(--archi-content-text-title)]">
            {st}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const CoreComponentIcons: Story = {
  name: 'Core Figma Icons',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Icon } from './components/Icon';

// Ikon utama yang dipakai oleh komponen Archi Foundation
<Icon name="info" variant="round" size={16} color="var(--archi-content-icon-body)" />
<Icon name="error" variant="outlined" size={16} color="var(--archi-content-icon-danger)" />
<Icon name="check" variant="outlined" size={16} color="var(--archi-content-icon-positive)" />
<Icon name="close" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
<Icon name="refresh" variant="outlined" size={16} color="var(--archi-content-icon-body)" />
<Icon name="archi-profile" size={24} color="var(--archi-color-neutral-1000)" />
<Icon name="archi-notification" size={24} color="var(--archi-color-brand-600)" />`,
      },
    },
  },
  render: () => (
    <div className="grid grid-cols-2 gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6 sm:grid-cols-4 md:grid-cols-6">
      {CORE_ICONS.map((name) => (
        <div
          key={name}
          className="flex flex-col items-center gap-2 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-3 text-center"
        >
          <Icon
            name={name}
            variant="outlined"
            size={24}
            color="var(--archi-content-icon-title)"
          />
          <span className="w-full truncate font-mono text-[11px] text-[var(--archi-content-text-body)]">
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Catalog: Story = {
  name: 'Icon Gallery (2,122)',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        code: `import { Icon } from './components/Icon';

<Icon name="search" variant="outlined" size={24} />`,
      },
    },
  },
  render: () => <IconShowcase />,
};
