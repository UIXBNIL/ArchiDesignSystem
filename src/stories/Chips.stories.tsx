import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipGroup, Chips, type ChipsShape } from '../components/Chips';

interface ChipsStoryArgs {
  label: string;
  shape: ChipsShape;
  showIcon: boolean;
  removable: boolean;
  interactive: boolean;
  selected: boolean;
  disabled: boolean;
  maxWidth: number;
}

function ChipsStoryAdapter(args: ChipsStoryArgs) {
  const [selectedState, setSelectedState] = useState(args.selected);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="cursor-pointer rounded-md border border-[var(--archi-stroke-neutral-strong)] px-3 py-1 text-xs font-medium text-[var(--archi-content-text-brand-strong)]"
      >
        Pulihkan Chip
      </button>
    );
  }

  return (
    <Chips
      shape={args.shape}
      iconName={args.showIcon ? 'label' : undefined}
      showIcon={args.showIcon}
      onRemove={args.removable ? () => setDismissed(true) : undefined}
      onClick={args.interactive ? () => setSelectedState((s) => !s) : undefined}
      selected={args.interactive ? selectedState : args.selected}
      disabled={args.disabled}
      maxWidth={args.maxWidth > 0 ? args.maxWidth : undefined}
    >
      {args.label}
    </Chips>
  );
}

const meta: Meta<typeof ChipsStoryAdapter> = {
  title: 'Component/Chips',
  component: ChipsStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: ChipsStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.shape !== 'pill' ? `shape="${a.shape}"` : null,
            a.showIcon ? `iconName="label"` : null,
            a.removable ? `onRemove={() => handleRemove()}` : null,
            a.interactive ? `selected={selected} onClick={() => setSelected(!selected)}` : null,
            a.disabled ? 'disabled' : null,
            a.maxWidth > 0 ? `maxWidth={${a.maxWidth}}` : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? ` ${props.join(' ')}` : '';
          return `import { Chips } from './components';\n\n<Chips${propBlock}>\n  ${a.label}\n</Chips>`;
        },
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Teks label chip (konfigurasi 01 Label).',
    },
    shape: {
      control: { type: 'inline-radio' },
      options: ['pill', 'rounded'],
      description: 'Bentuk sudut chip (`pill` 999px atau `rounded` 6px).',
    },
    showIcon: {
      control: 'boolean',
      description: 'Toggle tampilkan ikon (`True` = With Icon, `False` = tanpa ikon).',
    },
    removable: {
      control: 'boolean',
      description: 'Tampilkan tombol hapus `×` di sisi kanan (konfigurasi 02 Removeable).',
    },
    interactive: {
      control: 'boolean',
      description: 'Aktifkan mode interaktif agar chip bisa dipilih (`aria-pressed`).',
    },
    selected: {
      control: 'boolean',
      if: { arg: 'interactive', truthy: true },
      description: 'Status terpilih saat mode interaktif aktif.',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan chip (konfigurasi 04 Disable).',
    },
    maxWidth: {
      control: { type: 'number', min: 0, max: 320, step: 20 },
      description: 'Batas lebar maksimum sebelum label terpotong elipsis dan memunculkan Tooltip (`0` = bebas).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChipsStoryAdapter>;

export const Default: Story = {
  args: {
    label: 'Archi Design',
    shape: 'pill',
    showIcon: true,
    removable: true,
    interactive: false,
    selected: false,
    disabled: false,
    maxWidth: 0,
  },
};

export const Configurations: Story = {
  name: 'Configurations: Label, Removable, Icon & Disabled',
  render: () => {
    const [tags, setTags] = useState([
      { id: '1', label: 'Konstruksi', iconName: 'sell' },
      { id: '2', label: 'Material Baja', iconName: 'label' },
      { id: '3', label: 'Proyek Aktif' },
    ]);
    const [filters, setFilters] = useState<string[]>(['react']);

    const toggleFilter = (id: string) =>
      setFilters((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

    return (
      <div className="w-[700px] max-w-full space-y-5 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            01–04 Label, Removable, With Icon &amp; Disabled (Height 24px)
          </div>
          <ChipGroup>
            <Chips>Label Saja</Chips>
            <Chips iconName="label">With Icon</Chips>
            <Chips onRemove={() => {}}>Removable</Chips>
            <Chips iconName="sell" onRemove={() => {}}>
              Icon + Close
            </Chips>
            <Chips disabled>Disabled</Chips>
            <Chips iconName="label" onRemove={() => {}} disabled>
              Disabled Full
            </Chips>
          </ChipGroup>
        </div>

        <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Interactive Filter Chips &amp; Removable Tag Group (Wrap 8px)
          </div>
          <div className="space-y-3">
            <ChipGroup>
              {[
                { id: 'react', label: 'React 19' },
                { id: 'ts', label: 'TypeScript' },
                { id: 'tw', label: 'Tailwind v4' },
              ].map((item) => (
                <Chips
                  key={item.id}
                  iconName={filters.includes(item.id) ? 'check' : undefined}
                  selected={filters.includes(item.id)}
                  onClick={() => toggleFilter(item.id)}
                >
                  {item.label}
                </Chips>
              ))}
            </ChipGroup>

            <div className="w-[290px] rounded-xl bg-[var(--archi-background-neutral-fainted)] p-3">
              <ChipGroup>
                {tags.map((t) => (
                  <Chips
                    key={t.id}
                    iconName={t.iconName}
                    onRemove={() => setTags((prev) => prev.filter((item) => item.id !== t.id))}
                  >
                    {t.label}
                  </Chips>
                ))}
                {tags.length === 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setTags([
                        { id: '1', label: 'Konstruksi', iconName: 'sell' },
                        { id: '2', label: 'Material Baja', iconName: 'label' },
                        { id: '3', label: 'Proyek Aktif' },
                      ])
                    }
                    className="cursor-pointer text-xs font-medium text-[var(--archi-content-text-brand-strong)]"
                  >
                    Reset Tag
                  </button>
                )}
              </ChipGroup>
            </div>
          </div>
        </div>

        <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Behavior 02 — Truncation + Auto Tooltip (Arahkan kursor / fokus ke chip)
          </div>
          <div className="pt-4">
            <Chips maxWidth={160} iconName="label" onRemove={() => {}}>
              Spesifikasi Material Proyek Infrastruktur Jembatan
            </Chips>
          </div>
        </div>
      </div>
    );
  },
};
