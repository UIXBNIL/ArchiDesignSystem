import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BottomNavigationBar,
  NavigationBar,
  type BottomBarStyle,
  type NavigationBarVariant,
  type NavigationItem,
} from '../components/NavigationBar';

interface NavigationBarStoryArgs {
  variant: NavigationBarVariant;
  bottomStyle: BottomBarStyle;
  showHomeIndicator: boolean;
}

const DESKTOP_ITEMS: NavigationItem[] = [
  { id: 'home', label: 'Beranda', iconName: 'home', href: '#beranda', current: true },
  { id: 'projects', label: 'Proyek', iconName: 'folder', href: '#proyek', badgeCount: 4 },
  { id: 'analytics', label: 'Laporan', iconName: 'dashboard', href: '#laporan' },
  { id: 'settings', label: 'Pengaturan', iconName: 'settings', href: '#pengaturan' },
];

function NavigationBarStoryAdapter(args: NavigationBarStoryArgs) {
  const [activeBottom, setActiveBottom] = useState('home');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%', maxWidth: 960 }}>
      <div style={{ border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <NavigationBar
          variant={args.variant}
          items={DESKTOP_ITEMS}
          notificationCount={2}
          userName="Aziz"
        />
      </div>

      <div style={{ maxWidth: 390, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <BottomNavigationBar
          styleVariant={args.bottomStyle}
          items={DESKTOP_ITEMS}
          activeId={activeBottom}
          onSelect={setActiveBottom}
          showHomeIndicator={args.showHomeIndicator}
        />
      </div>
    </div>
  );
}

const meta: Meta<typeof NavigationBarStoryAdapter> = {
  title: 'Component/NavigationBar',
  component: NavigationBarStoryAdapter,
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: NavigationBarStoryArgs }) => {
          const a = ctx.args;
          return `import { NavigationBar, BottomNavigationBar } from './components';\n\n<NavigationBar variant="${a.variant}" items={items} notificationCount={2} userName="Aziz" />\n<BottomNavigationBar styleVariant="${a.bottomStyle}" items={items} showHomeIndicator={${a.showHomeIndicator}} />`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['formal', 'casual'],
    },
    bottomStyle: {
      control: { type: 'inline-radio' },
      options: ['fill', 'line'],
    },
    showHomeIndicator: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NavigationBarStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'formal',
    bottomStyle: 'fill',
    showHomeIndicator: true,
  },
};

export const BottomBarVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
      <div style={{ width: 360, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <BottomNavigationBar
          styleVariant="fill"
          items={DESKTOP_ITEMS}
          activeId="home"
          showHomeIndicator
        />
      </div>
      <div style={{ width: 360, border: '1px solid var(--archi-stroke-neutral)', borderRadius: 12, overflow: 'hidden' }}>
        <BottomNavigationBar
          styleVariant="line"
          items={DESKTOP_ITEMS.slice(0, 3)}
          activeId="projects"
          showHomeIndicator={false}
        />
      </div>
    </div>
  ),
};
