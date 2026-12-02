import type { ReactNode } from 'react';
import { Icon } from '../Icon';

export type FieldState =
  | 'default'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'verified';

export type FieldAppearance = 'outline' | 'filled';
export type FieldSize = 'lg' | 'md' | 'sm';

export interface FieldSizeSpec {
  height: string;
  fontSize: string;
  lineHeight: string;
  paddingX: string;
  iconSize: number;
}

export const FIELD_SIZE_SPECS: Record<FieldSize, FieldSizeSpec> = {
  lg: {
    height: '44px',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    paddingX: 'var(--archi-padding-xl)',
    iconSize: 18,
  },
  md: {
    height: '40px',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    paddingX: 'var(--archi-padding-xl)',
    iconSize: 18,
  },
  sm: {
    height: '36px',
    fontSize: 'var(--archi-text-body-sm)',
    lineHeight: 'var(--archi-leading-body-sm)',
    paddingX: 'var(--archi-padding-md)',
    iconSize: 16,
  },
};

const STATE_STATUS_ICON: Partial<Record<FieldState, string>> = {
  success: 'check_circle',
  verified: 'check_circle',
  warning: 'warning_amber',
  error: 'error_outline',
  info: 'info',
};

export interface FieldShellProps {
  inputId: string;
  label?: ReactNode;
  required?: boolean;
  optionalText?: string;
  helperText?: ReactNode;
  helperId?: string;
  statusMessage?: ReactNode;
  statusId?: string;
  state: FieldState;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Shared accessible form field chrome providing Archi labels, required hints,
 * semantic state messages (`success`, `warning`, `error`, `info`, `verified`), and layout framing.
 */
export function FieldShell({
  inputId,
  label,
  required = false,
  optionalText,
  helperText,
  helperId,
  statusMessage,
  statusId,
  state,
  disabled = false,
  fullWidth = false,
  className = '',
  children,
}: FieldShellProps) {
  const statusIcon = state !== 'default' ? STATE_STATUS_ICON[state] : undefined;

  return (
    <div
      data-state={state}
      data-disabled={disabled ? 'true' : undefined}
      className={`archi-field ${fullWidth ? 'w-full' : 'w-full max-w-[355px]'} ${className}`.trim()}
    >
      {label && (
        <label htmlFor={inputId} className="archi-field-label">
          <span>{label}</span>
          {required && (
            <span className="text-[var(--archi-content-text-danger)]" aria-hidden="true">
              *
            </span>
          )}
          {!required && optionalText && (
            <span className="font-normal text-[var(--archi-content-text-caption)]">
              ({optionalText})
            </span>
          )}
        </label>
      )}

      {children}

      {statusMessage ? (
        <p id={statusId} className="archi-field-message" data-state={state}>
          {statusIcon && (
            <Icon
              name={statusIcon}
              variant="outlined"
              size={14}
              color="currentColor"
              className="mt-0.5 shrink-0"
            />
          )}
          <span>{statusMessage}</span>
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="archi-field-helper">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
