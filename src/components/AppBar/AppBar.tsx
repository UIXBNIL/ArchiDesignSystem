import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import { Icon } from '../Icon';

export type AppBarVariant = 'small' | 'medium';
export type AppBarLeadingType = 'back' | 'menu' | 'close' | 'none';

export interface AppBarAction {
  /** Stable identifier for the action button */
  id: string;
  /** Accessible button label */
  label: string;
  /** Material outlined icon name */
  iconName: string;
  /** Click callback */
  onClick?: () => void;
  /** Disables the action button */
  disabled?: boolean;
  /** Optional numeric badge overlay */
  badgeCount?: number;
}

export interface AppBarProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'className' | 'style'> {
  /** Figma `app-bar` density: `small` (72px single row) or `medium` (113px two-row header) */
  variant?: AppBarVariant;
  /** Primary page or screen title */
  title: ReactNode;
  /** Optional supporting subtitle shown under the title */
  subtitle?: ReactNode;
  /** Built-in leading icon button preset */
  leadingIcon?: AppBarLeadingType;
  /** Accessible label for the leading icon button */
  leadingLabel?: string;
  /** Callback when leading icon button is pressed */
  onLeadingClick?: () => void;
  /** Custom leading node overriding `leadingIcon` */
  leading?: ReactNode;
  /** Trailing action icon buttons */
  actions?: AppBarAction[];
  /** Custom trailing slot rendered beside/instead of action icons */
  trailing?: ReactNode;
  /** Adds subtle bottom shadow elevation */
  elevated?: boolean;
  className?: string;
  style?: CSSProperties;
}

const LEADING_ICON_MAP: Record<Exclude<AppBarLeadingType, 'none'>, { icon: string; label: string }> = {
  back: { icon: 'arrow_back', label: 'Kembali' },
  menu: { icon: 'menu', label: 'Buka menu' },
  close: { icon: 'close', label: 'Tutup' },
};

/**
 * Archi Foundation AppBar supporting `small` (single row, 72px) and
 * `medium` (expanded title row, 113px) mobile/web top application bars.
 */
export function AppBar({
  variant = 'small',
  title,
  subtitle,
  leadingIcon = 'back',
  leadingLabel,
  onLeadingClick,
  leading,
  actions = [],
  trailing,
  elevated = false,
  className = '',
  style,
  ...rest
}: AppBarProps) {
  const leadingMeta = leadingIcon !== 'none' ? LEADING_ICON_MAP[leadingIcon] : null;

  return (
    <header
      {...rest}
      className={`archi-appbar archi-appbar--${variant} ${elevated ? 'archi-appbar--elevated' : ''} ${className}`.trim()}
      style={style}
    >
      <div className="archi-appbar__top">
        {leading ??
          (leadingMeta ? (
            <button
              type="button"
              className="archi-appbar__leading"
              aria-label={leadingLabel ?? leadingMeta.label}
              onClick={onLeadingClick}
            >
              <Icon name={leadingMeta.icon} variant="outlined" size={22} color="currentColor" />
            </button>
          ) : null)}

        {variant === 'small' ? (
          <div className="archi-appbar__title-wrap">
            <h1 className="archi-appbar__title">{title}</h1>
            {subtitle ? <p className="archi-appbar__subtitle">{subtitle}</p> : null}
          </div>
        ) : (
          <div className="archi-appbar__title-wrap" />
        )}

        <div className="archi-appbar__actions">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="archi-appbar__action-btn"
              aria-label={action.label}
              title={action.label}
              disabled={action.disabled}
              onClick={action.onClick}
              style={{ position: 'relative' }}
            >
              <Icon name={action.iconName} variant="outlined" size={22} color="currentColor" />
              {typeof action.badgeCount === 'number' && action.badgeCount > 0 ? (
                <span style={{ position: 'absolute', top: 2, right: 2 }}>
                  <Badge
                    variant="formal"
                    type="counter"
                    count={action.badgeCount}
                    state="error"
                  />
                </span>
              ) : null}
            </button>
          ))}
          {trailing}
        </div>
      </div>

      {variant === 'medium' ? (
        <div className="archi-appbar__expanded">
          <h1 className="archi-appbar__expanded-title">{title}</h1>
          {subtitle ? <p className="archi-appbar__subtitle">{subtitle}</p> : null}
        </div>
      ) : null}
    </header>
  );
}
