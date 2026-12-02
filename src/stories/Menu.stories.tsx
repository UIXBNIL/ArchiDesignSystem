import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, type MenuItem, type MenuVariant } from '../components/Menu';

interface MenuStoryArgs {
  variant: MenuVariant;
  withGroup: boolean;
  withTrigger: boolean;
}

const SAMPLE_ITEMS: MenuItem[] = [
  {
    id: 'overview',
    label: 'Ringkasan Proyek',
    iconName: 'dashboard',
    statusLabel: 'Aktif',
    statusVariant: 'positive',
    group: 'Utama',
  },
  {
    id: 'files',
    label: 'Dokumen & Lampiran',
    iconName: 'folder',
    statusLabel: 'Tinjau',
    statusVariant: 'warning',
    group: 'Utama',
  },
  {
    id: 'settings',
    label: 'Pengaturan Tim',
    iconName: 'settings',
    statusLabel: 'Draft',
    statusVariant: 'default',
    group: 'Lainnya',
  },
  {
    id: 'delete',
    label: 'Hapus Proyek',
    iconName: 'delete',
    statusLabel: 'Arsip',
    statusVariant: 'danger',
    group: 'Lainnya',
    disabled: true,
  },
];

function MenuStoryAdapter(args: MenuStoryArgs) {
  const [selectedSingle, setSelectedSingle] = useState('overview');
  const [selectedMulti, setSelectedMulti] = useState<string[]>(['overview', 'files']);

  return (
    <div style={{ minHeight: args.withTrigger ? 260 : undefined }}>
      <Menu
        variant={args.variant}
        items={SAMPLE_ITEMS}
        withGroup={args.withGroup}
        triggerLabel={args.withTrigger ? 'Pilih Menu' : undefined}
        defaultOpen={args.withTrigger}
        value={args.variant === 'multiple' ? selectedMulti : selectedSingle}
        onValueChange={(next) => {
          if (args.variant === 'multiple' && Array.isArray(next)) {
            setSelectedMulti(next);
          } else if (typeof next === 'string') {
            setSelectedSingle(next);
          }
        }}
      />
    </div>
  );
}

const meta: Meta<typeof MenuStoryAdapter> = {
  title: 'Component/Menu',
  component: MenuStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: MenuStoryArgs }) => {
          const a = ctx.args;
          return `import { Menu } from './components';\n\n<Menu variant="${a.variant}"${a.withGroup ? ' withGroup' : ''}${a.withTrigger ? ' triggerLabel="Pilih Menu"' : ''} items={[...]} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['single', 'icon', 'status', 'multiple'],
    },
    withGroup: { control: 'boolean' },
    withTrigger: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof MenuStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'icon',
    withGroup: true,
    withTrigger: false,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <Menu variant="single" items={SAMPLE_ITEMS} defaultValue="overview" />
      <Menu variant="icon" items={SAMPLE_ITEMS} withGroup defaultValue="files" />
      <Menu variant="status" items={SAMPLE_ITEMS} defaultValue="overview" />
      <Menu variant="multiple" items={SAMPLE_ITEMS} defaultValue={['overview', 'settings']} />
    </div>
  ),
};
