import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ButtonGroup,
  type ButtonGroupItem,
  type ButtonGroupOrientation,
  type ButtonGroupSelectionMode,
  type ButtonGroupSize,
} from '../components/ButtonGroup';

interface ButtonGroupStoryArgs {
  size: ButtonGroupSize;
  orientation: ButtonGroupOrientation;
  selectionMode: ButtonGroupSelectionMode;
  secondaryButton: boolean;
  showIcon: boolean;
  iconOnly: boolean;
  fullWidth: boolean;
  role: 'group' | 'toolbar';
  includeDisabled: boolean;
}

function buildStoryItems(args: ButtonGroupStoryArgs): ButtonGroupItem[] {
  const withIcons = args.showIcon || args.iconOnly;
  const base: ButtonGroupItem[] = args.secondaryButton
    ? [
        {
          id: 'left',
          label: 'Kiri',
          iconName: withIcons ? 'arrow_back' : undefined,
          iconOnly: args.iconOnly,
        },
        {
          id: 'center',
          label: 'Tengah',
          iconName: withIcons ? 'check' : undefined,
          iconOnly: args.iconOnly,
          disabled: args.includeDisabled,
        },
        {
          id: 'right',
          label: 'Kanan',
          iconName: withIcons ? 'arrow_forward' : undefined,
          iconOnly: args.iconOnly,
        },
      ]
    : [
        {
          id: 'single',
          label: 'Opsi',
          iconName: withIcons ? 'check' : undefined,
          iconOnly: args.iconOnly,
        },
      ];

  return base;
}

function ButtonGroupStoryAdapter(args: ButtonGroupStoryArgs) {
  const [selected, setSelected] = useState<string | string[]>(
    args.selectionMode === 'multiple' ? ['left'] : 'left',
  );
  const [clicked, setClicked] = useState<string>('-');

  return (
    <div className={args.fullWidth ? 'w-[360px] space-y-3' : 'space-y-3'}>
      <ButtonGroup
        items={buildStoryItems(args)}
        size={args.size}
        orientation={args.orientation}
        showIcon={args.showIcon}
        selectionMode={args.selectionMode}
        value={args.selectionMode === 'none' ? undefined : selected}
        onValueChange={args.selectionMode === 'none' ? undefined : setSelected}
        onItemClick={(item) => setClicked(item.label)}
        fullWidth={args.fullWidth}
        role={args.role}
        ariaLabel="Kontrol sejajar Archi"
      />
      <p className="text-xs text-[var(--archi-content-text-caption)]">
        {args.selectionMode === 'none'
          ? `Aksi terakhir: ${clicked}`
          : `Terpilih: ${Array.isArray(selected) ? selected.join(', ') || '-' : selected}`}
      </p>
    </div>
  );
}

const meta: Meta<typeof ButtonGroupStoryAdapter> = {
  title: 'Component/ButtonGroup',
  component: ButtonGroupStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: ButtonGroupStoryArgs }) => {
          const a = storyContext.args;
          const itemsStr = buildStoryItems(a)
            .map((it) => {
              const parts = [
                `id: '${it.id}'`,
                `label: '${it.label}'`,
                it.iconName ? `iconName: '${it.iconName}'` : null,
                it.iconOnly ? 'iconOnly: true' : null,
                it.disabled ? 'disabled: true' : null,
              ]
                .filter(Boolean)
                .join(', ');
              return `  { ${parts} }`;
            })
            .join(',\n');

          const props = [
            a.size !== 'md' ? `size="${a.size}"` : null,
            a.orientation !== 'horizontal' ? `orientation="${a.orientation}"` : null,
            a.selectionMode !== 'none' ? `selectionMode="${a.selectionMode}"` : null,
            a.selectionMode === 'single' ? `defaultValue="left"` : null,
            a.selectionMode === 'multiple' ? `defaultValue={['left']}` : null,
            a.fullWidth ? 'fullWidth' : null,
            a.role !== 'group' ? `role="${a.role}"` : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? `\n  ${props.join('\n  ')}` : '';
          return `import { ButtonGroup } from './components';\n\nconst items = [\n${itemsStr},\n];\n\n<ButtonGroup\n  items={items}${propBlock}\n/>`;
        },
      },
    },
  },
  argTypes: {
    size: {
      control: { type: 'inline-radio' },
      options: ['md', 'sm'],
      description: 'Ukuran tinggi segmen sesuai Figma (`md` = 36px, `sm` = 24px).',
    },
    orientation: {
      control: { type: 'inline-radio' },
      options: ['horizontal', 'vertical'],
      description: 'Arah penyusunan tombol bersebelahan.',
    },
    selectionMode: {
      control: { type: 'inline-radio' },
      options: ['none', 'single', 'multiple'],
      description: 'Mode aksi sekali klik (`none`) atau toggle berstatus `aria-pressed`.',
    },
    secondaryButton: {
      control: 'boolean',
      description: 'Toggle properti Figma `secondary button` (tunggal vs multi-segmen).',
    },
    showIcon: {
      control: 'boolean',
      description: 'Toggle tampilkan ikon (`True` = show icon, `False` = no icon / teks saja).',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Tampilkan segmen khusus ikon lengkap dengan `aria-label` dan `title`.',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Bagi lebar container secara merata ke setiap segmen.',
    },
    role: {
      control: { type: 'inline-radio' },
      options: ['group', 'toolbar'],
      description: 'Gunakan `toolbar` untuk navigasi arrow-key dengan satu tab stop.',
    },
    includeDisabled: {
      control: 'boolean',
      description: 'Sertakan satu segmen berstatus disabled untuk simulasi.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ButtonGroupStoryAdapter>;

export const Default: Story = {
  args: {
    size: 'md',
    orientation: 'horizontal',
    selectionMode: 'single',
    secondaryButton: true,
    showIcon: true,
    iconOnly: false,
    fullWidth: false,
    role: 'toolbar',
    includeDisabled: false,
  },
};

export const SizesAndPairs: Story = {
  name: 'Figma Variants: Medium (36px) & Small (24px)',
  render: () => (
    <div className="w-[700px] max-w-full space-y-5 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Medium (36px) — Paired &amp; Single
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonGroup
              size="md"
              items={[
                { id: 'prev', label: 'Sebelumnya', iconName: 'arrow_back', iconOnly: true },
                { id: 'next', label: 'Berikutnya', iconName: 'arrow_forward', iconOnly: true },
              ]}
            />
            <ButtonGroup
              size="md"
              selectionMode="single"
              defaultValue="list"
              items={[
                { id: 'list', label: 'Daftar' },
                { id: 'grid', label: 'Grid' },
              ]}
            />
            <ButtonGroup
              size="md"
              items={[{ id: 'only', label: 'Aksi' }]}
            />
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Small (24px) — Compact Stepper &amp; Filter
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonGroup
              size="sm"
              items={[
                { id: 'prev', label: 'Mundur', iconName: 'arrow_back', iconOnly: true },
                { id: 'next', label: 'Maju', iconName: 'arrow_forward', iconOnly: true },
              ]}
            />
            <ButtonGroup
              size="sm"
              selectionMode="single"
              defaultValue="hari"
              items={[
                { id: 'hari', label: 'Hari' },
                { id: 'minggu', label: 'Minggu' },
                { id: 'bulan', label: 'Bulan' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-[var(--archi-stroke-neutral)] p-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          States: Default, Active / Pressed, Disabled &amp; Vertical Toolbar
        </div>
        <div className="flex flex-wrap items-center gap-6 pt-1">
          <ButtonGroup
            size="md"
            role="toolbar"
            selectionMode="single"
            defaultValue="active"
            items={[
              { id: 'default', label: 'Default' },
              { id: 'active', label: 'Terpilih', iconName: 'check' },
              { id: 'disabled', label: 'Nonaktif', disabled: true },
            ]}
          />
          <ButtonGroup
            size="md"
            orientation="vertical"
            role="toolbar"
            selectionMode="multiple"
            defaultValue={['bold']}
            items={[
              { id: 'bold', label: 'Tebal' },
              { id: 'italic', label: 'Miring' },
              { id: 'underline', label: 'Garis Bawah' },
            ]}
          />
        </div>
      </div>
    </div>
  ),
};
