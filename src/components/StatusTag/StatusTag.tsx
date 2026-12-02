import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';

export type StatusTagVariant = 'default' | 'positive' | 'warning' | 'danger' | 'info';

export interface StatusTagProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'style'> {
  /** Semantic status role matching Figma `status-tag` (`default`, `positive`, `warning`, plus `danger` & `info`) */
  variant?: StatusTagVariant;
  /** Displays 6×6 colored indicator dot before label (default `true`) */
  showDot?: boolean;
  /** Optional Material outlined icon replacing the status dot */
  iconName?: string;
  /** Whether to show optional icon/dot indicator (default `true`) */
  showIndicator?: boolean;
  /** Status label text */
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation StatusTag (`22px` compact semantic label) communicating entity workflow state.
 */
export function StatusTag({
  variant = 'default',
  showDot = true,
  iconName,
  showIndicator = true,
  children,
  className = '',
  style,
  ...rest
}: StatusTagProps) {
  return (
    <span
      {...rest}
      data-variant={variant}
      className={`archi-status-tag ${className}`.trim()}
      style={style}
    >
      {showIndicator &&
        (iconName ? (
          <Icon name={iconName} variant="outlined" size={12} color="currentColor" />
        ) : showDot ? (
          <span className="archi-status-tag-dot" aria-hidden="true" />
        ) : null)}
      <span>{children}</span>
    </span>
  );
}
