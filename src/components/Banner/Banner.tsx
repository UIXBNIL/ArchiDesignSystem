import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '../Icon';

export type FormalBannerTone = 'informative' | 'alert';
export type CasualBannerAppearance = 'outline' | 'fill';
export type CasualBannerState =
  | 'default'
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'neutral';

export interface BannerAction {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface BaseBannerProps {
  /** Optional custom icon node (defaults to Archi Foundation Figma icon) */
  icon?: ReactNode;
  /** Whether to display the leading icon (default true) */
  showIcon?: boolean;
  /** Optional dismiss handler; renders a top-aligned close button when provided */
  onClose?: () => void;
  /** Accessible label for dismiss button */
  closeLabel?: string;
  /** Expand to full container width */
  fullWidth?: boolean;
  /** ARIA live role override */
  role?: 'alert' | 'status';
  className?: string;
  style?: CSSProperties;
}

export interface FormalBannerProps extends BaseBannerProps {
  /** Archi Foundation compact inline banner ("formal") */
  variant?: 'formal';
  /** Formal banner tone: "informative" (neutral) or "alert" (danger) */
  tone?: FormalBannerTone;
  /** Message displayed inside the inline banner */
  children: ReactNode;
  appearance?: never;
  state?: never;
  title?: never;
  description?: never;
  primaryAction?: never;
  secondaryAction?: never;
}

export interface CasualBannerProps extends BaseBannerProps {
  /** Archi Foundation structured alert banner ("casual") */
  variant: 'casual';
  /** Visual container style: "outline" (1px border) or "fill" (tinted surface) */
  appearance?: CasualBannerAppearance;
  /** Semantic state color */
  state?: CasualBannerState;
  /** Primary alert title */
  title: ReactNode;
  /** Supporting message body */
  description?: ReactNode;
  /** Optional inline primary text button */
  primaryAction?: BannerAction;
  /** Optional inline secondary/disabled text button */
  secondaryAction?: BannerAction;
  tone?: never;
  children?: never;
}

export type BannerProps = FormalBannerProps | CasualBannerProps;

interface CasualStatePalette {
  outlineBorder: string;
  fillBackground: string;
  iconColor: string;
}

const CASUAL_STATE_TOKENS: Record<CasualBannerState, CasualStatePalette> = {
  default: {
    outlineBorder: 'var(--archi-color-brand-600)',
    fillBackground: 'var(--archi-color-brand-50)',
    iconColor: 'var(--archi-color-brand-600)',
  },
  success: {
    outlineBorder: 'var(--archi-color-positive-800)',
    fillBackground: 'var(--archi-color-positive-50)',
    iconColor: 'var(--archi-background-positive-strong)',
  },
  info: {
    outlineBorder: 'var(--archi-color-informative-600)',
    fillBackground: 'var(--archi-color-informative-50)',
    iconColor: 'var(--archi-color-informative-600)',
  },
  warning: {
    outlineBorder: 'var(--archi-color-warning-600)',
    fillBackground: 'var(--archi-color-warning-50)',
    iconColor: 'var(--archi-color-warning-600)',
  },
  error: {
    outlineBorder: 'var(--archi-color-danger-800)',
    fillBackground: 'var(--archi-color-danger-50)',
    iconColor: 'var(--archi-color-danger-600)',
  },
  neutral: {
    outlineBorder: 'var(--archi-stroke-neutral)',
    fillBackground: 'var(--archi-background-neutral-fainted)',
    iconColor: 'var(--archi-content-icon-body)',
  },
};

function CloseButton({
  onClose,
  label,
}: {
  onClose: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label={label}
      className="ml-auto inline-flex size-6 shrink-0 items-center justify-center self-start rounded-[var(--archi-rounded-md)] text-[var(--archi-content-icon-body)] transition hover:bg-black/5"
    >
      <Icon name="close" variant="outlined" size={16} color="currentColor" />
    </button>
  );
}

/**
 * Archi Foundation Banner Component (v1.0)
 *
 * Implements both Archi Foundation Banner styles:
 * - `formal`: compact inline banner (`informative` or `alert`) for form validation and concise feedback.
 * - `casual`: structured Alert banner (`outline` or `fill` across 6 semantic states) with title, description, and optional actions.
 */
export function Banner(props: BannerProps) {
  const showIcon = props.showIcon ?? true;
  const fullWidth = props.fullWidth ?? false;
  const closeLabel = props.closeLabel ?? 'Tutup banner';

  if (props.variant === 'casual') {
    const appearance: CasualBannerAppearance = props.appearance ?? 'outline';
    const state: CasualBannerState = props.state ?? 'default';
    const palette = CASUAL_STATE_TOKENS[state];
    const ariaRole =
      props.role ??
      (state === 'error' || state === 'warning' ? 'alert' : 'status');

    const isOutline = appearance === 'outline';
    const containerStyle: CSSProperties = {
      backgroundColor: isOutline
        ? 'var(--archi-background-default)'
        : palette.fillBackground,
      border: isOutline
        ? `1px solid ${palette.outlineBorder}`
        : '1px solid transparent',
      borderRadius: 'var(--archi-rounded-2-xl)',
      padding: 'var(--archi-space-xl)',
      gap: 'var(--archi-space-xs)',
      ...props.style,
    };

    const hasActions = Boolean(props.primaryAction || props.secondaryAction);

    return (
      <div
        role={ariaRole}
        className={`archi-banner archi-banner-casual flex items-start ${
          fullWidth ? 'w-full' : 'max-w-full min-w-[280px] sm:min-w-[335px]'
        } ${props.className ?? ''}`.trim()}
        style={containerStyle}
        data-variant="casual"
        data-appearance={appearance}
        data-state={state}
      >
        {showIcon && (
          <span
            className="flex size-6 shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            {props.icon ?? (
              <Icon
                name="archi-notification"
                size={16}
                color={palette.iconColor}
              />
            )}
          </span>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-[var(--archi-space-xs)]">
          <div className="flex min-w-0 flex-col gap-[var(--archi-space-xs)]">
            <div
              className="font-medium break-words text-[var(--archi-content-text-title)]"
              style={{
                fontSize: 'var(--archi-text-body-md)',
                lineHeight: '22.4px',
              }}
            >
              {props.title}
            </div>
            {props.description && (
              <div
                className="font-normal break-words text-[var(--archi-content-text-body)]"
                style={{
                  fontSize: 'var(--archi-text-body-sm)',
                  lineHeight: '18px',
                }}
              >
                {props.description}
              </div>
            )}
          </div>

          {hasActions && (
            <div className="mt-1 flex flex-wrap items-center gap-[var(--archi-space-md)]">
              {props.primaryAction && (
                <button
                  type="button"
                  disabled={props.primaryAction.disabled}
                  onClick={props.primaryAction.onClick}
                  className="text-sm font-medium text-[var(--archi-action-primary-normal)] transition hover:text-[var(--archi-action-primary-hover)] disabled:cursor-not-allowed disabled:text-[var(--archi-action-disable-normal)]"
                >
                  {props.primaryAction.label}
                </button>
              )}
              {props.secondaryAction && (
                <button
                  type="button"
                  disabled={props.secondaryAction.disabled}
                  onClick={props.secondaryAction.onClick}
                  className="text-sm font-medium text-[var(--archi-action-neutral-normal)] transition hover:text-[var(--archi-action-neutral-normal-hover)] disabled:cursor-not-allowed disabled:text-[var(--archi-action-disable-normal)]"
                >
                  {props.secondaryAction.label}
                </button>
              )}
            </div>
          )}
        </div>

        {props.onClose && (
          <CloseButton onClose={props.onClose} label={closeLabel} />
        )}
      </div>
    );
  }

  // Formal inline banner (default)
  const tone: FormalBannerTone = props.tone ?? 'informative';
  const isAlert = tone === 'alert';
  const ariaRole = props.role ?? (isAlert ? 'alert' : 'status');

  const formalStyle: CSSProperties = {
    backgroundColor: isAlert
      ? 'var(--archi-background-danger-muted)'
      : 'var(--archi-background-neutral-fainted)',
    border: `0.5px solid ${
      isAlert
        ? 'var(--archi-stroke-danger-muted)'
        : 'var(--archi-stroke-neutral)'
    }`,
    borderRadius: 'var(--archi-rounded-xl)',
    padding: 'var(--archi-space-md)',
    gap: 'var(--archi-space-xs)',
    ...props.style,
  };

  return (
    <div
      role={ariaRole}
      className={`archi-banner archi-banner-formal items-start ${
        fullWidth ? 'flex w-full' : 'inline-flex max-w-full'
      } ${props.className ?? ''}`.trim()}
      style={formalStyle}
      data-variant="formal"
      data-tone={tone}
    >
      {showIcon && (
        <span
          className="flex shrink-0 items-center py-[2px]"
          aria-hidden="true"
        >
          {props.icon ?? (
            <Icon
              name={isAlert ? 'error' : 'info'}
              variant={isAlert ? 'outlined' : 'round'}
              size={16}
              color={
                isAlert
                  ? 'var(--archi-content-icon-danger)'
                  : 'var(--archi-content-icon-body)'
              }
            />
          )}
        </span>
      )}

      <span
        className="min-w-0 flex-1 font-normal break-words"
        style={{
          fontSize: 'var(--archi-text-body-md)',
          lineHeight: 'var(--archi-leading-body-md)',
          color: isAlert
            ? 'var(--archi-content-text-danger)'
            : 'var(--archi-content-text-body)',
        }}
      >
        {props.children}
      </span>

      {props.onClose && (
        <CloseButton onClose={props.onClose} label={closeLabel} />
      )}
    </div>
  );
}

export default Banner;
