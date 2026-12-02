import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, type TabItem } from '../components/Tabs';

interface TabsStoryArgs {
  showIcon: boolean;
  activation: 'automatic' | 'manual';
  showPanels: boolean;
}

const BASE_TABS: TabItem[] = [
  {
    id: 'overview',
    label: 'Ringkasan',
    iconName: 'info',
    content: (
      <div className="rounded-xl bg-[var(--archi-background-neutral-fainted)] p-4 text-xs text-[var(--archi-content-text-body)]">
        Ringkasan proyek, status progres terkini, dan daftar tugas utama.
      </div>
    ),
  },
  {
    id: 'specs',
    label: 'Spesifikasi',
    iconName: 'edit',
    badge: 4,
    content: (
      <div className="rounded-xl bg-[var(--archi-background-neutral-fainted)] p-4 text-xs text-[var(--archi-content-text-body)]">
        Detail spesifikasi material struktural, ukuran komponen, dan standar mutu.
      </div>
    ),
  },
  {
    id: 'schedule',
    label: 'Jadwal',
    iconName: 'schedule',
    content: (
      <div className="rounded-xl bg-[var(--archi-background-neutral-fainted)] p-4 text-xs text-[var(--archi-content-text-body)]">
        Linimasa pencapaian tahap konstruksi serta jadwal inspeksi mingguan.
      </div>
    ),
  },
  {
    id: 'archived',
    label: 'Arsip',
    iconName: 'label',
    disabled: true,
    content: <div />,
  },
];

function TabsStoryAdapter(args: TabsStoryArgs) {
  const [active, setActive] = useState('overview');
  const items = args.showPanels
    ? BASE_TABS
    : BASE_TABS.map(({ content: _content, ...rest }) => rest);

  return (
    <div className="w-[460px] max-w-full">
      <Tabs
        items={items}
        value={active}
        onValueChange={setActive}
        showIcon={args.showIcon}
        activation={args.activation}
      />
    </div>
  );
}

const meta: Meta<typeof TabsStoryAdapter> = {
  title: 'Component/Tabs',
  component: TabsStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: TabsStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            !a.showIcon ? 'showIcon={false}' : null,
            a.activation !== 'automatic' ? `activation="${a.activation}"` : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? ` ${props.join(' ')}` : '';
          return `import { Tabs } from './components';\n\n<Tabs items={tabItems}${propBlock} />`;
        },
      },
    },
  },
  argTypes: {
    showIcon: {
      control: 'boolean',
      description: 'Properti Figma `show icon=true|false` untuk ikon tab.',
    },
    activation: {
      control: { type: 'inline-radio' },
      options: ['automatic', 'manual'],
      description: 'Berpindah panel otomatis saat tombol panah berpindah fokus atau manual via Enter.',
    },
    showPanels: {
      control: 'boolean',
      description: 'Tampilkan konten `role="tabpanel"` di bawah tablist.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TabsStoryAdapter>;

export const Default: Story = {
  args: {
    showIcon: true,
    activation: 'automatic',
    showPanels: true,
  },
};

export const Variants: Story = {
  render: () => (
    <div className="w-[560px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Show Icon = True
        </div>
        <Tabs items={BASE_TABS} showIcon />
      </div>

      <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Show Icon = False
        </div>
        <Tabs items={BASE_TABS.map(({ content: _c, ...rest }) => rest)} showIcon={false} />
      </div>
    </div>
  ),
};
