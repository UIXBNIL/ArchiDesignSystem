import { useState, type CSSProperties, type ReactNode } from 'react';
import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Icon } from '../Icon';
import { StatusTag, type StatusTagVariant } from '../StatusTag';
import { Tabs } from '../Tabs';

export type NotificationCategory = 'activity' | 'updates';
export type NotificationAttachmentType = 'file' | 'comment';

export interface NotificationItem {
  /** Stable identifier */
  id: string;
  /** Feed category matching Figma `notification` (`activity` vs `updates`) */
  category: NotificationCategory;
  /** Headline HTML/React text */
  headline: ReactNode;
  /** Relative timestamp label */
  timestamp: string;
  /** Marks unread row background & dot */
  unread?: boolean;
  /** Optional actor name for avatar alt */
  actorName?: string;
  /** Optional actor avatar image URL */
  actorAvatarSrc?: string;
  /** Optional approval / workflow status tag */
  statusLabel?: string;
  /** Semantic StatusTag color */
  statusVariant?: StatusTagVariant;
  /** Attachment type (`file` 40px bar or `comment` quoted block) */
  attachmentType?: NotificationAttachmentType;
  /** Attachment file name or quoted comment copy */
  attachmentText?: ReactNode;
}

export interface NotificationProps {
  /** Feed items */
  items: NotificationItem[];
  /** Controlled active tab (`activity` or `updates`) */
  activeCategory?: NotificationCategory;
  /** Initial category when uncontrolled */
  defaultCategory?: NotificationCategory;
  /** Panel title */
  title?: string;
  /** Shows Activity / Updates filter tabs inside header */
  showTabs?: boolean;
  /** Callback when user clicks `"Tandai semua dibaca"` */
  onMarkAllRead?: () => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Notification center (`440px` card) covering `.notification / activity`
 * (avatar + status dot + attachment/comment preview) and `.notification / updates`.
 */
export function Notification({
  items,
  activeCategory,
  defaultCategory = 'activity',
  title = 'Notifikasi',
  showTabs = true,
  onMarkAllRead,
  className = '',
  style,
}: NotificationProps) {
  const [uncontrolledCategory, setUncontrolledCategory] =
    useState<NotificationCategory>(defaultCategory);
  const currentCategory = activeCategory ?? uncontrolledCategory;

  const filteredItems = showTabs
    ? items.filter((item) => item.category === currentCategory)
    : items;

  const unreadActivityCount = items.filter(
    (item) => item.category === 'activity' && item.unread,
  ).length;
  const unreadUpdateCount = items.filter(
    (item) => item.category === 'updates' && item.unread,
  ).length;

  return (
    <section
      aria-label={title}
      className={`archi-notification ${className}`.trim()}
      style={style}
    >
      <div className="archi-notification__header">
        <h3 className="archi-notification__title">{title}</h3>
        {onMarkAllRead ? (
          <button
            type="button"
            onClick={onMarkAllRead}
            style={{
              border: 0,
              background: 'transparent',
              color: 'var(--archi-content-text-brand-strong)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Tandai semua dibaca
          </button>
        ) : null}
      </div>

      {showTabs ? (
        <div style={{ padding: '0 16px' }}>
          <Tabs
            showIcon={false}
            value={currentCategory}
            onValueChange={(next) => {
              if (activeCategory === undefined) {
                setUncontrolledCategory(next as NotificationCategory);
              }
            }}
            items={[
              {
                id: 'activity',
                label: 'Aktivitas',
                badge: unreadActivityCount > 0 ? unreadActivityCount : undefined,
              },
              {
                id: 'updates',
                label: 'Pembaruan',
                badge: unreadUpdateCount > 0 ? unreadUpdateCount : undefined,
              },
            ]}
          />
        </div>
      ) : null}

      <div className="archi-notification__list">
        {filteredItems.length === 0 ? (
          <div
            style={{
              padding: '28px 16px',
              textAlign: 'center',
              fontSize: 13,
              color: 'var(--archi-content-text-caption)',
            }}
          >
            Belum ada notifikasi di kategori ini.
          </div>
        ) : (
          filteredItems.map((item) => (
            <article
              key={item.id}
              className={`archi-notification__item ${item.unread ? 'archi-notification__item--unread' : ''}`.trim()}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                {item.category === 'activity' ? (
                  <Avatar
                    variant="formal"
                    size="md"
                    src={item.actorAvatarSrc}
                    alt={item.actorName ?? 'Aktivitas'}
                  />
                ) : (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: 'var(--archi-background-brand-muted)',
                      color: 'var(--archi-content-text-brand-strong)',
                    }}
                  >
                    <Icon name="notifications" variant="outlined" size={18} color="currentColor" />
                  </span>
                )}
                {item.unread ? (
                  <span style={{ position: 'absolute', top: -2, right: -2 }}>
                    <Badge variant="formal" type="notification" state="info" />
                  </span>
                ) : null}
              </div>

              <div className="archi-notification__content">
                <p className="archi-notification__headline">{item.headline}</p>
                <div className="archi-notification__meta">
                  <span>{item.timestamp}</span>
                  {item.statusLabel ? (
                    <StatusTag variant={item.statusVariant ?? 'default'}>
                      {item.statusLabel}
                    </StatusTag>
                  ) : null}
                </div>

                {item.attachmentType === 'file' && item.attachmentText ? (
                  <div className="archi-notification__attachment">
                    <Icon name="description" variant="outlined" size={16} color="currentColor" />
                    <span>{item.attachmentText}</span>
                  </div>
                ) : null}

                {item.attachmentType === 'comment' && item.attachmentText ? (
                  <div className="archi-notification__comment">{item.attachmentText}</div>
                ) : null}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
