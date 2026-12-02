import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';
import { Tooltip } from '../Tooltip';

export type ChipsShape = 'pill' | 'rounded';

export interface ChipsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onClick' | 'className' | 'style'> {
  /** Text label rendered inside the chip */
  children?: ReactNode;
  /** Alternative label prop when `children` is omitted */
  label?: string;
  /** Optional Material outlined icon name rendered before the label */
  iconName?: string;
  /** Custom leading icon node */
  icon?: ReactNode;
  /** Whether to show the leading icon when supplied (default `true`) */
  showIcon?: boolean;
  /** Renders the trailing close (`×`) button and fires when clicked */
  onRemove?: () => void;
  /** Accessible label for the trailing close button */
  removeLabel?: string;
  /** Interactive click handler making the chip body selectable/filterable */
  onClick?: () => void;
  /** Selected visual and `aria-pressed` state when interactive */
  selected?: boolean;
  /** Disables interaction and renders muted Figma disabled tokens */
  disabled?: boolean;
  /** Corner style: `'pill'` (full pill default) or `'rounded'` (6px tag) */
  shape?: ChipsShape;
  /** Max chip width before label truncates with ellipsis and auto-reveals a Tooltip on hover/focus */
  maxWidth?: number | string;
  /** Explicit tooltip text (overrides auto truncated-label tooltip; pass `false` to disable) */
  tooltip?: ReactNode | false;
  /** Additional CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation Chips (`24px` compact tag/filter control) supporting optional leading icons,
 * removable dismiss button, disabled state, keyboard focus ring, and automatic truncation tooltips.
 */
export function Chips({
  children,
  label,
  iconName,
  icon,
  showIcon = true,
  onRemove,
  removeLabel,
  onClick,
  selected = false,
  disabled = false,
  shape = 'pill',
  maxWidth,
  tooltip,
  className = '',
  style,
  ...rest
}: ChipsProps) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const contentNode = children ?? label;
  const plainLabel = typeof contentNode === 'string' ? contentNode : label ?? '';

  useEffect(() => {
    const el = labelRef.current;
    if (!el) return;

    const checkTruncation = () => {
      setIsTruncated(el.scrollWidth > el.clientWidth + 1);
    };

    checkTruncation();
    const observer = new ResizeObserver(checkTruncation);
    observer.observe(el);
    return () => observer.disconnect();
  }, [contentNode, maxWidth]);

  const leadingIcon =
    !showIcon ? null : icon ?? (iconName ? (
      <Icon name={iconName} variant="outlined" size={14} color="currentColor" className="shrink-0" />
    ) : null);

  const resolvedMaxWidth = typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;
  const chipStyle: CSSProperties = {
    ...(resolvedMaxWidth ? { maxWidth: resolvedMaxWidth } : undefined),
    ...style,
  };

  const innerContent = (
    <>
      {leadingIcon}
      <span ref={labelRef} className="archi-chip-label">
        {contentNode}
      </span>
    </>
  );

  const mainSegment = onClick ? (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className="archi-chip-main"
    >
      {innerContent}
    </button>
  ) : (
    <span className="archi-chip-main">{innerContent}</span>
  );

  const chipElement = (
    <div
      {...rest}
      tabIndex={!onClick && isTruncated && !disabled ? 0 : rest.tabIndex}
      data-shape={shape}
      data-selected={selected ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      data-removable={onRemove ? 'true' : undefined}
      className={`archi-chip ${className}`.trim()}
      style={chipStyle}
    >
      {mainSegment}

      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          aria-label={removeLabel ?? (plainLabel ? `Hapus ${plainLabel}` : 'Hapus chip')}
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) onRemove();
          }}
          className="archi-chip-remove"
        >
          <Icon name="close" variant="outlined" size={14} color="currentColor" />
        </button>
      )}
    </div>
  );

  const shouldShowTooltip =
    !disabled &&
    tooltip !== false &&
    (tooltip !== undefined || (isTruncated && plainLabel.length > 0));

  if (!shouldShowTooltip) return chipElement;

  const tooltipContent = tooltip !== undefined ? tooltip : plainLabel;
  return (
    <Tooltip content={tooltipContent} suppressAriaDescription={tooltip === undefined}>
      {chipElement}
    </Tooltip>
  );
}

export const Chip = Chips;

export interface ChipGroupProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Wrapping layout container for grouping Chips with Archi `8px` (`--archi-space-md`) row/column spacing.
 */
export function ChipGroup({ children, className = '', ...rest }: ChipGroupProps) {
  return (
    <div {...rest} className={`archi-chip-group ${className}`.trim()}>
      {children}
    </div>
  );
}
