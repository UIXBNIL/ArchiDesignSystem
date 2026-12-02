import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppBar, type AppBarLeadingType, type AppBarVariant } from '../components/AppBar';

interface AppBarStoryArgs {
  variant: AppBarVariant;
  title: string;
  subtitle: string;
  leadingIcon: AppBarLeadingType;
  elevated: boolean;
  showActions: boolean;
}

function AppBarStoryAdapter(args: AppBarStoryArgs) {
  return (
    <div style={{ width: 360, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
      <AppBar
        variant={args.variant}
        title={args.title}
        subtitle={args.subtitle || undefined}
        leadingIcon={args.leadingIcon}
        elevated={args.elevated}
        actions={
          args.showActions
            ? [
                { id: 'search', label: 'Cari', iconName: 'search' },
                { id: 'notif', label: 'Notifikasi', iconName: 'notifications', badgeCount: 3 },
                { id: 'more', label: 'Lainnya', iconName: 'more_vert' },
              ]
            : []
        }
      />
    </div>
  );
}

const meta: Meta<typeof AppBarStoryAdapter> = {
  title: 'Component/AppBar',
  component: AppBarStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: AppBarStoryArgs }) => {
          const a = ctx.args;
          return `import { AppBar } from './components';\n\n<AppBar variant="${a.variant}" title="${a.title}"${a.subtitle ? ` subtitle="${a.subtitle}"` : ''} leadingIcon="${a.leadingIcon}"${a.elevated ? ' elevated' : ''} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['small', 'medium'],
      description: 'Varian Figma `app-bar` (`small` 72px atau `medium` 113px).',
    },
    leadingIcon: {
      control: { type: 'inline-radio' },
      options: ['back', 'menu', 'close', 'none'],
    },
    elevated: { control: 'boolean' },
    showActions: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof AppBarStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'small',
    title: 'Daftar Proyek',
    subtitle: '12 proyek aktif',
    leadingIcon: 'back',
    elevated: false,
    showActions: true,
  },
};

export const SmallAndMediumVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <div style={{ width: 360, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <AppBar
          variant="small"
          title="Small App Bar"
          leadingIcon="back"
          actions={[
            { id: 'search', label: 'Cari', iconName: 'search' },
            { id: 'more', label: 'Lainnya', iconName: 'more_vert' },
          ]}
        />
      </div>
      <div style={{ width: 360, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <AppBar
          variant="medium"
          title="Medium Expanded Header"
          subtitle="Sub-halaman dengan judul dua baris"
          leadingIcon="menu"
          elevated
          actions={[
            { id: 'notif', label: 'Notifikasi', iconName: 'notifications', badgeCount: 5 },
            { id: 'settings', label: 'Pengaturan', iconName: 'settings' },
          ]}
        />
      </div>
    </div>
  ),
};
