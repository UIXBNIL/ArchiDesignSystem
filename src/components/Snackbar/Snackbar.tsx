import {
  useEffect,
  useState,
  type CSSProperties,
  type FocusEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export type SnackbarVariant = 'neutral' | 'negative' | 'positive' | 'informative';
export type SnackbarPosition = 'static' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface SnackbarAction {
  label: string;
  onClick?: () => void;
}

export interface SnackbarProps {
  /** Surface tone matching Figma `snackbar` (`neutral` default & `negative`, plus `positive`/`informative`) */
  variant?: SnackbarVariant;
  /** Notification message text or content */
  message?: ReactNode;
  /** Alternative content slot when `message` is omitted */
  children?: ReactNode;
  /** Controls visibility (default `true` for declarative previews) */
  open?: boolean;
  /** Dismiss handler fired on close click, Escape, or auto-hide expiration */
  onClose?: () => void;
  /** Optional action button shown before dismiss icon */
  action?: SnackbarAction;
  /** Optional leading Material icon name */
  iconName?: string;
  /** Toggle visibility of the status icon (default `true` on semantic variants) */
  showIcon?: boolean;
  /** Auto-dismiss delay in milliseconds; pauses while hovered or keyboard-focused */
  autoHideDuration?: number;
  /** Positioning mode (`static` inline or fixed viewport edge) */
  position?: SnackbarPosition;
  /** Accessible label for close button */
  closeLabel?: string;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_VARIANT_ICON: Partial<Record<SnackbarVariant, string>> = {
  negative: 'error_outline',
  positive: 'check_circle',
  informative: 'info',
};

const POSITION_CLASSES: Record<SnackbarPosition, string> = {
  static: '',
  'bottom-left': 'fixed bottom-5 left-5 z-50',
  'bottom-center': 'fixed bottom-5 left-1/2 -translate-x-1/2 z-50',
  'bottom-right': 'fixed bottom-5 right-5 z-50',
};

/**
 * Archi Foundation Snackbar (`44px` status toast) supporting Figma `neutral` & `negative`
 * tones, auto-pause on hover/focus, and accessible `role="status"` announcements.
 */
export function Snackbar({
  variant = 'neutral',
  message,
  children,
  open = true,
  onClose,
  action,
  iconName,
  showIcon = true,
  autoHideDuration,
  position = 'static',
  closeLabel = 'Tutup notifikasi',
  className = '',
  style,
}: SnackbarProps) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!open || !autoHideDuration || autoHideDuration <= 0 || paused || !onClose) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, autoHideDuration);
    return () => window.clearTimeout(timer);
  }, [autoHideDuration, onClose, open, paused]);

  if (!open) return null;

  const resolvedIcon = showIcon ? iconName ?? DEFAULT_VARIANT_ICON[variant] : undefined;

  return (
    <div
      role="status"
      aria-live={variant === 'negative' ? 'assertive' : 'polite'}
      data-variant={variant}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e: FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      className={`archi-snackbar ${POSITION_CLASSES[position]} ${className}`.trim()}
      style={style}
    >
      <div className="flex min-w-0 items-center gap-2">
        {resolvedIcon && (
          <Icon
            name={resolvedIcon}
            variant="outlined"
            size={18}
            color="currentColor"
            className="shrink-0"
          />
        )}
        <span className="truncate font-medium">{children ?? message}</span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="cursor-pointer rounded-[var(--archi-rounded-md)] px-2 py-1 text-xs font-semibold text-[var(--archi-color-brand-300)] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            {action.label}
          </button>
        )}

        {onClose && (
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-white/90 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Icon name="close" variant="outlined" size={16} color="currentColor" />
          </button>
        )}
      </div>
    </div>
  );
}
