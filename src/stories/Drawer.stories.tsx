import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import {
  Drawer,
  type DrawerHeaderVariant,
  type DrawerPlacement,
  type DrawerSize,
} from '../components/Drawer';

interface DrawerStoryArgs {
  placement: DrawerPlacement;
  size: DrawerSize;
  headerVariant: DrawerHeaderVariant;
  title: string;
  inline: boolean;
}

function DrawerStoryAdapter(args: DrawerStoryArgs) {
  const [open, setOpen] = useState(false);

  if (args.inline) {
    return (
      <Drawer
        open
        inline
        placement={args.placement}
        size={args.size}
        headerVariant={args.headerVariant}
        title={args.title}
        onClose={() => {}}
        onBack={() => {}}
        footer={
          <>
            <Button variant="formal" appearance="outline" size="md">
              Reset
            </Button>
            <Button variant="formal" appearance="filled" size="md">
              Terapkan
            </Button>
          </>
        }
      >
        Konten detail panel samping atau bottom sheet Archi Foundation.
      </Drawer>
    );
  }

  return (
    <div>
      <Button variant="formal" appearance="filled" size="md" onClick={() => setOpen(true)}>
        Buka {args.placement === 'bottom' ? 'Bottom Sheet' : `Side Sheet (${args.placement})`}
      </Button>
      <Drawer
        open={open}
        placement={args.placement}
        size={args.size}
        headerVariant={args.headerVariant}
        title={args.title}
        onClose={() => setOpen(false)}
        onBack={() => {}}
        footer={
          <>
            <Button variant="formal" appearance="outline" size="md" onClick={() => setOpen(false)}>
              Tutup
            </Button>
            <Button variant="formal" appearance="filled" size="md" onClick={() => setOpen(false)}>
              Simpan
            </Button>
          </>
        }
      >
        Panel geser mendukung mode `sidesheets` (`desktop` 460px / `mobile` 360px) dan `bottomsheets` (`416×327` dengan drag handle).
      </Drawer>
    </div>
  );
}

const meta: Meta<typeof DrawerStoryAdapter> = {
  title: 'Component/Drawer',
  component: DrawerStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: DrawerStoryArgs }) => {
          const a = ctx.args;
          return `import { Drawer } from './components';\n\n<Drawer open={open} onClose={() => setOpen(false)} placement="${a.placement}" size="${a.size}" headerVariant="${a.headerVariant}" title="${a.title}">\n  Konten drawer\n</Drawer>`;
        },
      },
    },
  },
  argTypes: {
    placement: {
      control: { type: 'inline-radio' },
      options: ['right', 'left', 'bottom'],
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['desktop', 'mobile'],
    },
    headerVariant: {
      control: { type: 'inline-radio' },
      options: ['main', 'child'],
    },
    inline: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof DrawerStoryAdapter>;

export const Default: Story = {
  args: {
    placement: 'right',
    size: 'desktop',
    headerVariant: 'main',
    title: 'Detail Proyek',
    inline: false,
  },
};

export const SideSheetAndBottomSheet: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <Drawer
        open
        inline
        placement="right"
        size="mobile"
        headerVariant="child"
        title="Child Header Drawer"
        onClose={() => {}}
        footer={
          <Button variant="formal" appearance="filled" size="sm">
            Simpan
          </Button>
        }
      >
        Header `child` menampilkan tombol kembali di sisi kiri judul (`56px`).
      </Drawer>

      <Drawer
        open
        inline
        placement="bottom"
        title="Bottom Sheet (416×327)"
        onClose={() => {}}
      >
        Bottom sheet seluler dengan pegangan atas (*drag handle*) dan konten ringkas.
      </Drawer>
    </div>
  ),
};
