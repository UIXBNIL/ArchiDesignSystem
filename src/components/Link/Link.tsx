import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { Icon } from '../Icon';

export type LinkVariant = 'normal' | 'invert' | 'quiet';
export type LinkSize = 'md' | 'sm';
export type LinkUnderline = 'hover' | 'always';

export interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'style'> {
  /** Link color tone matching Figma `.link` (`normal`, `invert`, `quiet`) */
  variant?: LinkVariant;
  /** Size scale (`md` = `small=false`, `sm` = `small=true`) */
  size?: LinkSize;
  /** Underline timing: `'hover'` (default hover/focus) or `'always'` */
  underline?: LinkUnderline;
  /** Adds `target="_blank"`, `rel="noopener noreferrer"`, and trailing `open_in_new` icon */
  external?: boolean;
  /** Optional leading Material outlined icon name */
  iconName?: string;
  /** Whether to display optional icon (default `true`) */
  showIcon?: boolean;
  /** Disables navigation cleanly without leaving dead href focusable */
  disabled?: boolean;
  /** Link label text */
  children: ReactNode;
  /** Optional CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation accessible navigation Link supporting `normal`, `invert`, and `quiet` tones,
 * two size tiers, safe external navigation, and disabled semantics.
 */
export function Link({
  variant = 'normal',
  size = 'md',
  underline = 'hover',
  external = false,
  iconName,
  showIcon = true,
  disabled = false,
  href,
  children,
  className = '',
  style,
  onClick,
  target,
  rel,
  ...rest
}: LinkProps) {
  const iconSize = size === 'sm' ? 14 : 16;
  const resolvedTarget = external ? target ?? '_blank' : target;
  const resolvedRel = external
    ? rel ?? 'noopener noreferrer'
    : rel;

  return (
    <a
      {...rest}
      href={disabled ? undefined : href}
      target={resolvedTarget}
      rel={resolvedRel}
      aria-disabled={disabled ? 'true' : undefined}
      tabIndex={disabled ? -1 : rest.tabIndex}
      data-variant={variant}
      data-size={size}
      data-underline={underline}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      className={`archi-link ${className}`.trim()}
      style={style}
    >
      {showIcon && iconName && (
        <Icon name={iconName} variant="outlined" size={iconSize} color="currentColor" />
      )}
      <span>{children}</span>
      {external && (
        <Icon
          name="open_in_new"
          variant="outlined"
          size={iconSize}
          color="currentColor"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
