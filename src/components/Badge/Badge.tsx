import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';

export type BadgeState =
  | 'default'
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'neutral';

export type FormalBadgeType = 'counter' | 'notification';
export type FormalBadgePosition = 'top-right' | 'top-left';

export type CasualBadgeAppearance = 'fill' | 'outline';
export type CasualBadgeSize = 'md' | 'sm' | 'tiny';
export type CasualBadgeShape = 'rounded' | 'pill';

export interface BaseBadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'style' | 'className'> {
  /** Semantic color communicating urgency and meaning */
  state?: BadgeState;
  /** Accessible description for screen readers when badge conveys status without visible text */
  label?: string;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional inline CSS styles */
  style?: CSSProperties;
}

export interface FormalBadgeProps extends BaseBadgeProps {
  /** Archi Foundation indicator badge style ("formal") */
  variant?: 'formal';
  /** Indicator type: numeric `counter` or compact `notification` dot */
  type?: FormalBadgeType;
  /** Numeric count for `counter` type; values above `maxCount` render as `${maxCount}+` */
  count?: number;
  /** Overflow threshold (default 99 -> "99+") */
  maxCount?: number;
  /** Whether to show numeric counter when count is 0 */
  showZero?: boolean;
  /** Placement relative to wrapped target element (`top-right` default, `top-left` for RTL) */
  position?: FormalBadgePosition;
  /** Notification dot diameter in px (defaults to Figma 4px) */
  dotSize?: number;
  /** Optional target element (e.g. `<Icon name="notifications" />`) anchored under the badge */
  children?: ReactNode;
  appearance?: never;
  size?: never;
  shape?: never;
  icon?: never;
  iconName?: never;
  iconOnly?: never;
  onClose?: never;
  closeLabel?: never;
}

export interface CasualBadgeProps extends BaseBadgeProps {
  /** Archi Foundation inline & tag badge style ("casual") */
  variant: 'casual';
  /** Container appearance: solid `fill` or bordered tinted `outline` */
  appearance?: CasualBadgeAppearance;
  /** Size tier matching Figma: `md` (40px), `sm` (36px), `tiny` (28px) */
  size?: CasualBadgeSize;
  /** Corner geometry: `rounded` (4px badge) or `pill` (999px tag) */
  shape?: CasualBadgeShape;
  /** Label text rendered inside the badge */
  children?: ReactNode;
  /** Custom leading icon node */
  icon?: ReactNode;
  /** Archi Icon library name (e.g. `star_border`, `check`, `volume_up`) */
  iconName?: string;
  /** Render compact icon-only badge; requires `label` when non-decorative */
  iconOnly?: boolean;
  /** Optional trailing dismiss callback; keeps close button fixed on the right */
  onClose?: () => void;
  /** Accessible label for the trailing close button */
  closeLabel?: string;
  type?: never;
  count?: never;
  maxCount?: never;
  showZero?: never;
  position?: never;
  dotSize?: never;
}

export type BadgeProps = FormalBadgeProps | CasualBadgeProps;

interface BadgePalette {
  fillBg: string;
  fillText: string;
  outlineBg: string;
  outlineBorder: string;
  outlineText: string;
}

const BADGE_STATE_PALETTES: Record<BadgeState, BadgePalette> = {
  default: {
    fillBg: 'var(--archi-background-brand-strong)',
    fillText: 'var(--archi-content-text-body-invert)',
    outlineBg: 'var(--archi-background-brand-muted)',
    outlineBorder: 'var(--archi-stroke-brand)',
    outlineText: 'var(--archi-content-text-brand)',
  },
  success: {
    fillBg: 'var(--archi-background-positive-strong)',
    fillText: 'var(--archi-content-text-body-invert)',
    outlineBg: 'var(--archi-background-positive-muted)',
    outlineBorder: 'var(--archi-stroke-positive)',
    outlineText: 'var(--archi-content-text-positive)',
  },
  info: {
    fillBg: 'var(--archi-background-informative-strong)',
    fillText: 'var(--archi-content-text-body-invert)',
    outlineBg: 'var(--archi-background-informative-muted)',
    outlineBorder: 'var(--archi-stroke-informative)',
    outlineText: 'var(--archi-content-text-informative)',
  },
  warning: {
    fillBg: 'var(--archi-color-warning-400)',
    fillText: 'var(--archi-content-text-body-invert)',
    outlineBg: 'var(--archi-background-warning-muted)',
    outlineBorder: 'var(--archi-stroke-warning)',
    outlineText: 'var(--archi-content-text-warning)',
  },
  error: {
    fillBg: 'var(--archi-background-danger-strong)',
    fillText: 'var(--archi-content-text-body-invert)',
    outlineBg: 'var(--archi-background-danger-muted)',
    outlineBorder: 'var(--archi-stroke-danger)',
    outlineText: 'var(--archi-content-text-danger)',
  },
  neutral: {
    fillBg: 'var(--archi-background-neutral-fainted)',
    fillText: 'var(--archi-content-text-body)',
    outlineBg: 'var(--archi-background-neutral-fainted)',
    outlineBorder: 'var(--archi-stroke-neutral-strong)',
    outlineText: 'var(--archi-content-text-body)',
  },
};

interface CasualSizeSpec {
  height: string;
  iconOnlyHeight: string;
  iconOnlyMinWidth: string;
  paddingX: string;
  gap: string;
  fontSize: string;
  lineHeight: string;
  iconSize: number;
  closeIconSize: number;
}

const CASUAL_SIZE_SPEC: Record<CasualBadgeSize, CasualSizeSpec> = {
  md: {
    height: '40px',
    iconOnlyHeight: '40px',
    iconOnlyMinWidth: '40px',
    paddingX: 'var(--archi-padding-l)',
    gap: 'var(--archi-space-md)',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    iconSize: 20,
    closeIconSize: 16,
  },
  sm: {
    height: '36px',
    iconOnlyHeight: '36px',
    iconOnlyMinWidth: '36px',
    paddingX: 'var(--archi-padding-l)',
    gap: 'var(--archi-space-sm)',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    iconSize: 18,
    closeIconSize: 16,
  },
  tiny: {
    height: '28px',
    iconOnlyHeight: '26px',
    iconOnlyMinWidth: '32px',
    paddingX: 'var(--archi-padding-md)',
    gap: 'var(--archi-space-xs)',
    fontSize: 'var(--archi-text-body-sm)',
    lineHeight: 'var(--archi-leading-body-sm)',
    iconSize: 16,
    closeIconSize: 14,
  },
};

function formatBadgeCount(count: number, maxCount: number): string {
  const safeMax = Number.isFinite(maxCount) ? Math.max(1, Math.floor(maxCount)) : 99;
  const safeCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  if (safeCount > safeMax) {
    return `${safeMax}+`;
  }
  return String(safeCount);
}

/**
 * Archi Foundation Badges Component (v1.0)
 *
 * Implements both Archi Foundation Badge styles from Figma `180:732`:
 * - `formal` (`badge 1`): numeric `counter` (caps at `99+`) and compact `notification` dot, standalone or anchored top-right/top-left.
 * - `casual` (`Badge`): `fill` and `outline` semantic badges/tags across 6 states, 3 sizes (`md`, `sm`, `tiny`), `rounded` or `pill` shapes, with optional leading icon, icon-only mode, and trailing close action.
 */
export function Badge(props: BadgeProps) {
  if (props.variant === 'casual') {
    const {
      variant: _variant,
      appearance = 'fill',
      state = 'default',
      size = 'md',
      shape = 'rounded',
      children,
      icon,
      iconName,
      iconOnly = false,
      onClose,
      closeLabel,
      label,
      className = '',
      style,
      ...rest
    } = props;
    const palette = BADGE_STATE_PALETTES[state];
    const spec = CASUAL_SIZE_SPEC[size];

    const isOutline = appearance === 'outline';
    const backgroundColor = isOutline ? palette.outlineBg : palette.fillBg;
    const color = isOutline ? palette.outlineText : palette.fillText;
    const borderColor = isOutline ? palette.outlineBorder : 'transparent';
    const borderRadius =
      shape === 'pill' ? 'var(--archi-rounded-full)' : 'var(--archi-rounded-md)';

    const leadingIcon =
      icon ??
      (iconName ? (
        <Icon
          name={iconName}
          variant="outlined"
          size={spec.iconSize}
          color="currentColor"
        />
      ) : null);

    const resolvedCloseLabel =
      closeLabel ??
      (typeof children === 'string' && children.trim()
        ? `Remove ${children.trim()}`
        : 'Remove badge');

    return (
      <span
        {...rest}
        data-archi-badge="casual"
        data-state={state}
        data-appearance={appearance}
        data-size={size}
        data-shape={shape}
        className={`archi-badge inline-flex shrink-0 items-center justify-center font-medium select-none ${className}`.trim()}
        style={{
          height: iconOnly ? spec.iconOnlyHeight : spec.height,
          minWidth: iconOnly ? spec.iconOnlyMinWidth : undefined,
          paddingInline: iconOnly ? 'var(--archi-padding-sm)' : spec.paddingX,
          gap: iconOnly ? undefined : spec.gap,
          borderRadius,
          backgroundColor,
          color,
          border: `1px solid ${borderColor}`,
          fontFamily: 'var(--archi-font-family-plus-jakarta-sans)',
          fontSize: spec.fontSize,
          lineHeight: spec.lineHeight,
          fontWeight: 'var(--archi-font-weight-action)',
          ...style,
        }}
      >
        {leadingIcon ? (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">
            {leadingIcon}
          </span>
        ) : null}

        {!iconOnly && children ? (
          <span className="archi-badge-label truncate">{children}</span>
        ) : null}

        {iconOnly && label ? (
          <span className="visually-hidden">{label}</span>
        ) : null}

        {!iconOnly && onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label={resolvedCloseLabel}
            className="-mr-1 inline-flex min-h-6 min-w-6 shrink-0 items-center justify-center rounded-[var(--archi-rounded-sm)] text-current transition hover:bg-black/10 focus-visible:!outline-2 focus-visible:!outline-current focus-visible:!outline-offset-1"
          >
            <Icon
              name="close"
              variant="outlined"
              size={spec.closeIconSize}
              color="currentColor"
            />
          </button>
        ) : null}
      </span>
    );
  }

  const {
    variant: _variant,
    type = 'counter',
    count = 0,
    maxCount = 99,
    showZero = false,
    position = 'top-right',
    dotSize = 4,
    state = 'error',
    label,
    children,
    className = '',
    style,
    ...rest
  } = props;
  const palette = BADGE_STATE_PALETTES[state];

  const safeCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const isVisible = type === 'notification' || showZero || safeCount > 0;
  const formattedCount = type === 'counter' ? formatBadgeCount(count, maxCount) : '';

  const indicator = isVisible ? (
    type === 'notification' ? (
      <span
        {...(!children ? rest : undefined)}
        data-archi-badge="formal"
        data-type="notification"
        data-state={state}
        className={`archi-badge-dot inline-block shrink-0 rounded-[var(--archi-rounded-full)] ${
          children ? '' : className
        }`.trim()}
        style={{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          backgroundColor: palette.fillBg,
          ...(children ? undefined : style),
        }}
      >
        {label ? <span className="visually-hidden">{label}</span> : null}
      </span>
    ) : (
      <span
        {...(!children ? rest : undefined)}
        data-archi-badge="formal"
        data-type="counter"
        data-state={state}
        className={`archi-badge inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-[var(--archi-rounded-l)] px-1 tabular-nums ${
          children ? '' : className
        }`.trim()}
        style={{
          backgroundColor: palette.fillBg,
          color: palette.fillText,
          fontFamily: 'var(--archi-font-family-plus-jakarta-sans)',
          fontSize: 'var(--archi-text-body-xs)',
          lineHeight: 'var(--archi-leading-caption-xs)',
          fontWeight: 'var(--archi-font-weight-semi-bold)',
          ...(children ? undefined : style),
        }}
      >
        <span aria-hidden={Boolean(label)} className="archi-badge-label">
          {formattedCount}
        </span>
        {label ? <span className="visually-hidden">{label}</span> : null}
      </span>
    )
  ) : null;

  if (!children) {
    return indicator;
  }

  const offsetStyle: CSSProperties =
    type === 'notification'
      ? {
          top: '2px',
          ...(position === 'top-left' ? { left: '2px' } : { right: '2px' }),
        }
      : {
          top: '-6px',
          ...(position === 'top-left' ? { left: '-6px' } : { right: '-6px' }),
        };

  return (
    <span
      {...rest}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`.trim()}
      style={style}
    >
      {children}
      {indicator ? (
        <span
          className="pointer-events-none absolute z-10 inline-flex items-center justify-center"
          style={offsetStyle}
        >
          {indicator}
        </span>
      ) : null}
    </span>
  );
}
