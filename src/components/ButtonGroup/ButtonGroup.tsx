import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export type ButtonGroupSize = 'md' | 'sm';
export type ButtonGroupOrientation = 'horizontal' | 'vertical';
export type ButtonGroupSelectionMode = 'none' | 'single' | 'multiple';

export interface ButtonGroupItem {
  /** Stable identifier used for keys and toggle selection state */
  id: string;
  /** Visible text label, or accessible label + tooltip fallback when `iconOnly` is true */
  label: string;
  /** Optional Material outlined icon name rendered before the label (or centered in `iconOnly`) */
  iconName?: string;
  /** Optional Material outlined icon name rendered after the label */
  endIconName?: string;
  /** Optional custom icon node */
  icon?: ReactNode;
  /** Render compact square/icon-only segment with `aria-label` & `title` */
  iconOnly?: boolean;
  /** Disables interaction on this segment */
  disabled?: boolean;
  /** Optional click callback invoked when this segment is activated */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export interface ButtonGroupProps {
  /** Ordered segments rendered inside the connected group */
  items: ButtonGroupItem[];
  /** Archi Figma scale: `'md'` (36px height) or `'sm'` (24px height) */
  size?: ButtonGroupSize;
  /** Layout axis: `'horizontal'` (default) or `'vertical'` */
  orientation?: ButtonGroupOrientation;
  /** Whether to render item icons when present (default `true`; `iconOnly` items always render icons) */
  showIcon?: boolean;
  /** Interaction model: `'none'` for action buttons, `'single'` or `'multiple'` for toggles */
  selectionMode?: ButtonGroupSelectionMode;
  /** Controlled active value (`string` for single, `string[]` for multiple) */
  value?: string | string[];
  /** Uncontrolled initial active value */
  defaultValue?: string | string[];
  /** Callback fired when selection changes in `'single'` or `'multiple'` mode */
  onValueChange?: (value: string | string[]) => void;
  /** Callback fired whenever any enabled segment is clicked */
  onItemClick?: (item: ButtonGroupItem) => void;
  /** Expands segments equally to fill container width */
  fullWidth?: boolean;
  /** Semantic role: `'group'` (default) or `'toolbar'` with roving arrow-key focus */
  role?: 'group' | 'toolbar';
  /** Accessible name describing the group/toolbar */
  ariaLabel?: string;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional inline styles */
  style?: CSSProperties;
}

function toSelectedSet(value: string | string[] | undefined): Set<string> {
  if (Array.isArray(value)) return new Set(value);
  if (typeof value === 'string' && value.length > 0) return new Set([value]);
  return new Set();
}

function renderSegmentIcon(
  item: ButtonGroupItem,
  iconSize: number,
  trailing = false,
): ReactNode {
  if (trailing) {
    return item.endIconName ? (
      <Icon name={item.endIconName} variant="outlined" size={iconSize} color="currentColor" />
    ) : null;
  }
  if (item.icon) return item.icon;
  if (!item.iconName) return null;
  return <Icon name={item.iconName} variant="outlined" size={iconSize} color="currentColor" />;
}

/**
 * Archi Foundation Button Group pairing connected action or toggle segments
 * (`Medium` 36px and `Small` 24px), supporting single/multiple selection and
 * optional `role="toolbar"` roving arrow-key navigation.
 */
export function ButtonGroup({
  items,
  size = 'md',
  orientation = 'horizontal',
  showIcon = true,
  selectionMode = 'none',
  value: controlledValue,
  defaultValue,
  onValueChange,
  onItemClick,
  fullWidth = false,
  role = 'group',
  ariaLabel = 'Button group',
  className = '',
  style,
}: ButtonGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<string | string[] | undefined>(
    defaultValue,
  );
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;
  const selectedSet = toSelectedSet(activeValue);
  const isToolbar = role === 'toolbar';
  const iconSize = size === 'sm' ? 14 : 16;

  const handleSegmentClick = (event: MouseEvent<HTMLButtonElement>, item: ButtonGroupItem) => {
    if (item.disabled) {
      event.preventDefault();
      return;
    }

    item.onClick?.(event);
    onItemClick?.(item);

    if (selectionMode === 'single') {
      if (!isControlled) setUncontrolledValue(item.id);
      onValueChange?.(item.id);
    } else if (selectionMode === 'multiple') {
      const next = new Set(selectedSet);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
      }
      const nextArray = Array.from(next);
      if (!isControlled) setUncontrolledValue(nextArray);
      onValueChange?.(nextArray);
    }
  };

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (!isToolbar || items.length === 0) return;

      const buttons = Array.from(
        containerRef.current?.querySelectorAll<HTMLButtonElement>('.archi-button-group-item') ?? [],
      );
      if (buttons.length === 0) return;

      const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
      if (currentIndex === -1) return;

      const isVertical = orientation === 'vertical';
      const isRtl =
        containerRef.current != null && getComputedStyle(containerRef.current).direction === 'rtl';

      let delta: number | null = null;
      if (isVertical) {
        if (event.key === 'ArrowDown') delta = 1;
        else if (event.key === 'ArrowUp') delta = -1;
      } else {
        if (event.key === 'ArrowRight') delta = isRtl ? -1 : 1;
        else if (event.key === 'ArrowLeft') delta = isRtl ? 1 : -1;
      }

      let nextIndex: number | null = null;
      if (delta !== null) {
        nextIndex = (currentIndex + delta + buttons.length) % buttons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = buttons.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        setActiveStopIndex(nextIndex);
        buttons[nextIndex].focus();
      }
    },
    [isToolbar, items.length, orientation],
  );

  if (items.length === 0) return null;

  return (
    <div
      ref={containerRef}
      role={role}
      aria-label={ariaLabel}
      aria-orientation={isToolbar ? orientation : undefined}
      data-size={size}
      data-orientation={orientation}
      data-full-width={fullWidth ? 'true' : undefined}
      onKeyDown={handleKeyDown}
      className={`archi-button-group ${className}`.trim()}
      style={style}
    >
      {items.map((item, idx) => {
        const isPressed = selectionMode !== 'none' && selectedSet.has(item.id);
        const tabIndex = isToolbar ? (idx === activeStopIndex ? 0 : -1) : undefined;
        const shouldShowIcon = showIcon || Boolean(item.iconOnly);

        return (
          <button
            key={item.id}
            type="button"
            tabIndex={tabIndex}
            disabled={!isToolbar && item.disabled}
            aria-disabled={item.disabled || undefined}
            aria-pressed={selectionMode !== 'none' ? isPressed : undefined}
            aria-label={item.iconOnly ? item.label : undefined}
            title={item.iconOnly ? item.label : undefined}
            data-icon-only={item.iconOnly ? 'true' : undefined}
            onFocus={() => {
              if (isToolbar) setActiveStopIndex(idx);
            }}
            onClick={(e) => handleSegmentClick(e, item)}
            className="archi-button-group-item"
          >
            {shouldShowIcon && renderSegmentIcon(item, iconSize, false)}
            {!item.iconOnly && <span>{item.label}</span>}
            {shouldShowIcon && !item.iconOnly && renderSegmentIcon(item, iconSize, true)}
          </button>
        );
      })}
    </div>
  );
}
