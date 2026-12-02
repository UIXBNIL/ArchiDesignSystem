import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Notification,
  type NotificationCategory,
  type NotificationItem,
} from '../components/Notification';

interface NotificationStoryArgs {
  defaultCategory: NotificationCategory;
  showTabs: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    category: 'activity',
    actorName: 'Nadia Putri',
    headline: (
      <>
        <strong>Nadia Putri</strong> menyetujui pengajuan dokumen{' '}
        <strong>RAB Tahap 2</strong>
      </>
    ),
    timestamp: '5 menit lalu',
    unread: true,
    statusLabel: 'Disetujui',
    statusVariant: 'positive',
    attachmentType: 'file',
    attachmentText: 'RAB-Tahap-2-Final.pdf',
  },
  {
    id: 'n2',
    category: 'activity',
    actorName: 'Raka Pratama',
    headline: (
      <>
        <strong>Raka Pratama</strong> mengembalikan revisi pada{' '}
        <strong>Spesifikasi Material</strong>
      </>
    ),
    timestamp: '1 jam lalu',
    unread: true,
    statusLabel: 'Ditolak',
    statusVariant: 'danger',
    attachmentType: 'comment',
    attachmentText:
      'Mohon sesuaikan dimensi tulangan kolom pada Lantai 3 sesuai berita acara terakhir.',
  },
  {
    id: 'n3',
    category: 'updates',
    headline: (
      <>
        <strong>Pembaruan Sistem v1.0</strong>: Komponen navigasi dan templat halaman kini tersedia.
      </>
    ),
    timestamp: 'Kemarin, 16:40',
    unread: true,
    statusLabel: 'Rilis Baru',
    statusVariant: 'info',
  },
];

function NotificationStoryAdapter(args: NotificationStoryArgs) {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  return (
    <Notification
      items={items}
      defaultCategory={args.defaultCategory}
      showTabs={args.showTabs}
      onMarkAllRead={() =>
        setItems((prev) => prev.map((item) => ({ ...item, unread: false })))
      }
    />
  );
}

const meta: Meta<typeof NotificationStoryAdapter> = {
  title: 'Component/Notification',
  component: NotificationStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: NotificationStoryArgs }) => {
          const a = ctx.args;
          return `import { Notification } from './components';\n\n<Notification items={items} defaultCategory="${a.defaultCategory}" showTabs={${a.showTabs}} onMarkAllRead={handleMarkAllRead} />`;
        },
      },
    },
  },
  argTypes: {
    defaultCategory: {
      control: { type: 'inline-radio' },
      options: ['activity', 'updates'],
    },
    showTabs: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof NotificationStoryAdapter>;

export const Default: Story = {
  args: {
    defaultCategory: 'activity',
    showTabs: true,
  },
};

export const ActivityAndUpdatesSideBySide: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <Notification
        title="Aktivitas"
        items={INITIAL_NOTIFICATIONS}
        defaultCategory="activity"
      />
      <Notification
        title="Pembaruan"
        items={INITIAL_NOTIFICATIONS}
        defaultCategory="updates"
      />
    </div>
  ),
};
