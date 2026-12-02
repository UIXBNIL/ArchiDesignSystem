import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';

export type FloatingActionBarVariant = 'submission' | 'bulk';
export type FloatingActionTone = 'primary' | 'secondary' | 'danger' | 'ghost';

export interface FloatingActionItem {
  /** Stable identifier */
  id: string;
  /** Action label */
  label: string;
  /** Optional Material outlined icon name */
  iconName?: string;
  /** Visual button priority inside the dark bar */
  tone?: FloatingActionTone;
  /** Disables the action */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
}

export interface FloatingActionBarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /** Figma variant: `submission` (472×52 save/cancel bar) or `bulk` (693×44 multi-select bar) */
  variant?: FloatingActionBarVariant;
  /** Prompt/status copy shown on the left side */
  label?: ReactNode;
  /** Number of selected records (mainly shown in `bulk` variant) */
  selectedCount?: number;
  /** Controls visibility (`false` renders `null`) */
  open?: boolean;
  /** Action buttons rendered on the right */
  actions: FloatingActionItem[];
  /** Optional close/clear selection handler rendering `×` button */
  onDismiss?: () => void;
  /** Pins bar to fixed bottom-center viewport */
  sticky?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation FloatingActionBar using intentional dark surface `#262626`
 * (`--archi-background-neutral-strong`) for `submission` and `bulk` floating toolbars.
 */
export function FloatingActionBar({
  variant = 'submission',
  label,
  selectedCount,
  open = true,
  actions,
  onDismiss,
  sticky = false,
  className = '',
  style,
  ...rest
}: FloatingActionBarProps) {
  if (!open) return null;

  const defaultLabel =
    variant === 'bulk'
      ? `${selectedCount ?? 0} item dipilih`
      : 'Perubahan belum disimpan';

  return (
    <div
      {...rest}
      role="region"
      aria-label={variant === 'bulk' ? 'Aksi massal' : 'Aksi formulir'}
      className={`archi-fab archi-fab--${variant} ${sticky ? 'archi-fab--sticky' : ''} ${className}`.trim()}
      style={style}
    >
      <div className="archi-fab__left">
        {variant === 'bulk' && typeof selectedCount === 'number' ? (
          <span className="archi-fab__count">{selectedCount}</span>
        ) : null}
        <span className="archi-fab__label">
          {label ?? (variant === 'bulk' && typeof selectedCount === 'number' ? 'item dipilih' : defaultLabel)}
        </span>
      </div>

      <div className="archi-fab__actions">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={action.disabled}
            onClick={action.onClick}
            className={`archi-fab__btn archi-fab__btn--${action.tone ?? 'secondary'}`}
          >
            {action.iconName ? (
              <Icon name={action.iconName} variant="outlined" size={16} color="currentColor" />
            ) : null}
            <span>{action.label}</span>
          </button>
        ))}

        {onDismiss ? (
          <button
            type="button"
            className="archi-fab__dismiss"
            aria-label="Tutup floating action bar"
            onClick={onDismiss}
          >
            <Icon name="close" variant="outlined" size={18} color="currentColor" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
