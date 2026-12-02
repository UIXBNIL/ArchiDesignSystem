import { useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Icon } from '../Icon';

export type NavigationBarVariant = 'formal' | 'casual';
export type BottomBarStyle = 'fill' | 'line';

export interface NavigationItem {
  /** Stable identifier */
  id: string;
  /** Visible navigation label */
  label: string;
  /** Target URL (renders as `<a>` when present, `<button>` otherwise) */
  href?: string;
  /** Material outlined icon name */
  iconName?: string;
  /** Marks active destination (`aria-current="page"`) */
  current?: boolean;
  /** Optional notification count */
  badgeCount?: number;
  /** Optional click callback */
  onClick?: () => void;
}

export interface NavigationBarProps
  extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> {
  /** Archi desktop variant matching Figma (`formal` 96px or `casual` 120px) */
  variant?: NavigationBarVariant;
  /** Brand logo/title slot */
  brand?: ReactNode;
  /** Brand home link href */
  brandHref?: string;
  /** Primary navigation destinations (flat semantic list) */
  items: NavigationItem[];
  /** Accessible `<nav>` label */
  navLabel?: string;
  /** Optional trailing utility actions */
  actions?: ReactNode;
  /** Optional notification bell unread count */
  notificationCount?: number;
  /** Callback when notification bell is clicked */
  onNotificationClick?: () => void;
  /** Optional user profile avatar name */
  userName?: string;
  /** Optional user avatar image URL */
  userAvatarSrc?: string;
  /** Callback when mobile menu toggle button is clicked */
  onMenuClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

export interface BottomNavigationBarProps
  extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'style' | 'onSelect'> {
  /** Figma `.navigation / bottom-bar` style: `fill` (71px pill highlight) or `line` (66px top rule) */
  styleVariant?: BottomBarStyle;
  /** 2 to 5 navigation items */
  items: NavigationItem[];
  /** Currently active item id (controlled) */
  activeId?: string;
  /** Callback when an item is selected */
  onSelect?: (id: string) => void;
  /** Accessible `<nav>` label */
  navLabel?: string;
  /** Shows iOS-style bottom home indicator bar */
  showHomeIndicator?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Desktop NavigationBar (`formal` 96px / `casual` 120px)
 * using semantic `<header>` + `<nav>` + `<ul>` + `aria-current="page"`.
 */
export function NavigationBar({
  variant = 'formal',
  brand,
  brandHref = '#top',
  items,
  navLabel = 'Navigasi utama',
  actions,
  notificationCount,
  onNotificationClick,
  userName,
  userAvatarSrc,
  onMenuClick,
  className = '',
  style,
  ...rest
}: NavigationBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      {...rest}
      className={`archi-navbar archi-navbar--${variant} ${className}`.trim()}
      style={style}
    >
      <div className="archi-navbar__inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            className="archi-appbar__leading md:hidden"
            aria-label="Toggle navigasi"
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              onMenuClick?.();
            }}
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} variant="outlined" size={22} />
          </button>

          <a href={brandHref} className="archi-navbar__brand">
            {brand ?? (
              <>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: 'var(--archi-action-primary-normal)',
                    color: '#ffffff',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  A
                </span>
                <span>Archi Workspace</span>
              </>
            )}
          </a>
        </div>

        <nav aria-label={navLabel} className="hidden md:block">
          <ul className="archi-navbar__list">
            {items.map((item) => {
              const content = (
                <>
                  {item.iconName ? (
                    <Icon name={item.iconName} variant="outlined" size={18} color="currentColor" />
                  ) : null}
                  <span>{item.label}</span>
                  {typeof item.badgeCount === 'number' && item.badgeCount > 0 ? (
                    <Badge variant="formal" type="counter" count={item.badgeCount} state="info" />
                  ) : null}
                </>
              );

              return (
                <li key={item.id}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="archi-navbar__link"
                      aria-current={item.current ? 'page' : undefined}
                      onClick={item.onClick}
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="archi-navbar__link"
                      style={{ border: 0, cursor: 'pointer' }}
                      aria-current={item.current ? 'page' : undefined}
                      onClick={item.onClick}
                    >
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="archi-navbar__actions">
          {actions}
          {typeof notificationCount === 'number' || onNotificationClick ? (
            <button
              type="button"
              className="archi-appbar__action-btn"
              aria-label="Notifikasi"
              onClick={onNotificationClick}
              style={{ position: 'relative' }}
            >
              <Icon name="notifications" variant="outlined" size={22} />
              {typeof notificationCount === 'number' && notificationCount > 0 ? (
                <span style={{ position: 'absolute', top: 2, right: 2 }}>
                  <Badge variant="formal" type="counter" count={notificationCount} state="error" />
                </span>
              ) : null}
            </button>
          ) : null}
          {userName || userAvatarSrc ? (
            <Avatar variant="formal" size="sm" src={userAvatarSrc} alt={userName ?? 'Pengguna'} />
          ) : null}
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          aria-label={`${navLabel} seluler`}
          className="md:hidden"
          style={{
            borderTop: '1px solid var(--archi-stroke-neutral)',
            padding: '8px 16px 14px',
          }}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href ?? `#${item.id}`}
                  className="archi-navbar__link"
                  style={{ width: '100%' }}
                  aria-current={item.current ? 'page' : undefined}
                  onClick={() => {
                    item.onClick?.();
                    setMobileMenuOpen(false);
                  }}
                >
                  {item.iconName ? (
                    <Icon name={item.iconName} variant="outlined" size={18} color="currentColor" />
                  ) : null}
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

/**
 * Archi Foundation Mobile Bottom Navigation Bar supporting `fill` (71px)
 * and `line` (66px) variants across 2-5 destinations.
 */
export function BottomNavigationBar({
  styleVariant = 'fill',
  items,
  activeId,
  onSelect,
  navLabel = 'Navigasi bawah',
  showHomeIndicator = true,
  className = '',
  style,
  ...rest
}: BottomNavigationBarProps) {
  const visibleItems = items.slice(0, 5);

  return (
    <nav
      {...rest}
      aria-label={navLabel}
      className={`archi-bottombar archi-bottombar--${styleVariant} ${className}`.trim()}
      style={style}
    >
      <div className="archi-bottombar__items">
        {visibleItems.map((item) => {
          const isCurrent = activeId ? item.id === activeId : Boolean(item.current);
          return (
            <button
              key={item.id}
              type="button"
              className="archi-bottombar__item"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => {
                onSelect?.(item.id);
                item.onClick?.();
              }}
            >
              <span style={{ position: 'relative', display: 'inline-flex' }}>
                <Icon
                  name={item.iconName ?? 'dashboard'}
                  variant="outlined"
                  size={22}
                  color="currentColor"
                />
                {typeof item.badgeCount === 'number' && item.badgeCount > 0 ? (
                  <span style={{ position: 'absolute', top: -4, right: -8 }}>
                    <Badge variant="formal" type="notification" state="error" />
                  </span>
                ) : null}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {showHomeIndicator ? (
        <div className="archi-bottombar__indicator" aria-hidden="true">
          <div className="archi-bottombar__pill" />
        </div>
      ) : null}
    </nav>
  );
}
