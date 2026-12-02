import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { TemplatePage, type TemplatePageVariant } from '../components/TemplatePage';

interface TemplatePageStoryArgs {
  variant: TemplatePageVariant;
  pageTitle: string;
  pageDescription: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Beranda', iconName: 'home', href: '#beranda', current: true },
  { id: 'projects', label: 'Proyek', iconName: 'folder', href: '#proyek' },
  { id: 'reports', label: 'Laporan', iconName: 'dashboard', href: '#laporan' },
];

const BREADCRUMBS = [
  { id: 'root', label: 'Beranda', href: '#beranda', iconName: 'home' },
  { id: 'workspace', label: 'Manajemen Proyek', href: '#proyek' },
  { id: 'detail', label: 'Daftar Proyek', current: true },
];

function TemplatePageStoryAdapter(args: TemplatePageStoryArgs) {
  return (
    <TemplatePage
      variant={args.variant}
      pageTitle={args.pageTitle}
      pageDescription={args.pageDescription}
      navItems={NAV_ITEMS}
      breadcrumbs={BREADCRUMBS}
      bottomItems={NAV_ITEMS}
      activeBottomId="home"
      mobileActions={[{ id: 'search', label: 'Cari', iconName: 'search' }]}
      headerActions={
        <Button variant="formal" appearance="filled" size="md" iconName="add">
          Proyek Baru
        </Button>
      }
    />
  );
}

const meta: Meta<typeof TemplatePageStoryAdapter> = {
  title: 'Component/TemplatePage',
  component: TemplatePageStoryAdapter,
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: TemplatePageStoryArgs }) => {
          const a = ctx.args;
          return `import { TemplatePage } from './components';\n\n<TemplatePage variant="${a.variant}" pageTitle="${a.pageTitle}" pageDescription="${a.pageDescription}" navItems={navItems} breadcrumbs={breadcrumbs} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['desktop', 'mobile'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof TemplatePageStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'desktop',
    pageTitle: 'Daftar Proyek Aktif',
    pageDescription: 'Kerangka halaman standar Archi Foundation untuk Desktop dan Mobile.',
  },
};

export const MobileTemplatePreview: Story = {
  render: () => (
    <TemplatePage
      variant="mobile"
      pageTitle="Proyek Saya"
      pageDescription="Versi tata letak seluler 390px dengan AppBar dan BottomNavigationBar."
      bottomItems={NAV_ITEMS}
      activeBottomId="projects"
      mobileActions={[
        { id: 'search', label: 'Cari', iconName: 'search' },
        { id: 'notif', label: 'Notifikasi', iconName: 'notifications', badgeCount: 2 },
      ]}
    />
  ),
};
