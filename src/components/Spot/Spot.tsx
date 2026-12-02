import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';

export type SpotVariant = 'area' | 'text';

export interface SpotProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'className' | 'style'> {
  /** Spot layout mode matching Figma `spot / area` (400×160 wireframe slot) or `spot / text` */
  variant?: SpotVariant;
  /** Aligns spot content centered (`center=true`) or start-aligned (`center=false`) */
  center?: boolean;
  /** Primary title or placeholder text */
  title?: ReactNode;
  /** Supporting helper description */
  description?: ReactNode;
  /** Optional Material outlined icon name */
  iconName?: string;
  /** Custom visual media / icon slot */
  icon?: ReactNode;
  /** Toggle visibility of the icon in `area` mode (default `true`) */
  showIcon?: boolean;
  /** Optional trailing action button or control */
  action?: ReactNode;
  /** Optional custom content replacing default placeholder copy */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Spot placeholder & content-slot block matching Figma `spot / area`
 * (`center=true|false`) and `spot / text`.
 */
export function Spot({
  variant = 'area',
  center = true,
  title = 'Slot Konten',
  description,
  iconName = 'image',
  icon,
  showIcon = true,
  action,
  children,
  className = '',
  style,
  ...rest
}: SpotProps) {
  if (variant === 'text') {
    return (
      <div
        {...rest}
        data-center={center ? 'true' : 'false'}
        className={`flex w-full items-center gap-2 font-sans text-sm text-[var(--archi-content-text-body)] ${
          center ? 'justify-center text-center' : 'justify-start text-left'
        } ${className}`.trim()}
        style={style}
      >
        {showIcon && (icon ?? (iconName ? <Icon name={iconName} variant="outlined" size={16} color="currentColor" /> : null))}
        <span>{children ?? title}</span>
      </div>
    );
  }

  return (
    <div
      {...rest}
      data-center={center ? 'true' : 'false'}
      className={`archi-spot-area ${className}`.trim()}
      style={style}
    >
      {children ? (
        children
      ) : (
        <div className={`flex flex-col gap-2 ${center ? 'items-center' : 'items-start'}`}>
          {showIcon &&
            (icon ??
              (iconName ? (
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--archi-background-default)] text-[var(--archi-content-icon-body)] shadow-[var(--archi-effect-shadow-sm)]">
                  <Icon name={iconName} variant="outlined" size={20} color="currentColor" />
                </span>
              ) : null))}
          <div className="space-y-0.5">
            {title && (
              <div className="text-sm font-semibold text-[var(--archi-content-text-title)]">
                {title}
              </div>
            )}
            {description && (
              <p className="max-w-[340px] text-xs text-[var(--archi-content-text-caption)]">
                {description}
              </p>
            )}
          </div>
          {action && <div className="mt-1">{action}</div>}
        </div>
      )}
    </div>
  );
}
