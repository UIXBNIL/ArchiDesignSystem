import {
  useCallback,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export interface TabItem {
  /** Stable identifier for the tab */
  id: string;
  /** Visible tab label */
  label: string;
  /** Optional Material outlined icon name shown when `showIcon` is true */
  iconName?: string;
  /** Optional custom icon node */
  icon?: ReactNode;
  /** Disables tab selection and interaction */
  disabled?: boolean;
  /** Optional counter badge value rendered beside label */
  badge?: number | string;
  /** Tab panel content rendered when selected */
  content?: ReactNode;
}

export interface TabsProps {
  /** Ordered tab definitions */
  items: TabItem[];
  /** Controlled active tab ID */
  value?: string;
  /** Initial uncontrolled active tab ID (defaults to first enabled tab) */
  defaultValue?: string;
  /** Callback fired when active tab changes */
  onValueChange?: (id: string) => void;
  /** Figma property `show icon=true|false` controlling icon visibility (default `true`) */
  showIcon?: boolean;
  /**
   * Keyboard selection timing:
   * - `'automatic'` (default): selection follows arrow-key focus
   * - `'manual'`: arrow keys move focus; Enter/Space selects tab (preferred for async/heavy panels)
   */
  activation?: 'automatic' | 'manual';
  /** Accessible name describing the tablist */
  ariaLabel?: string;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline wrapper styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation accessible Tabs supporting Figma `show icon` toggle,
 * roving focus, RTL-aware arrow keys, horizontal scroll overflow, and forced-colors border underline.
 */
export function Tabs({
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  showIcon = true,
  activation = 'automatic',
  ariaLabel = 'Tab navigasi',
  className = '',
  style,
}: TabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const firstEnabledId = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? '';
  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? firstEnabledId);
  const activeId = isControlled ? controlledValue : uncontrolledValue;

  const selectTab = useCallback(
    (nextId: string) => {
      if (!isControlled) setUncontrolledValue(nextId);
      onValueChange?.(nextId);
    },
    [isControlled, onValueChange],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tabButtons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [],
    );
    if (tabButtons.length === 0) return;

    const currentIdx = tabButtons.indexOf(document.activeElement as HTMLButtonElement);
    if (currentIdx === -1) return;

    const isRtl =
      listRef.current != null && getComputedStyle(listRef.current).direction === 'rtl';

    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (currentIdx + (isRtl ? -1 : 1) + tabButtons.length) % tabButtons.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (currentIdx + (isRtl ? 1 : -1) + tabButtons.length) % tabButtons.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = tabButtons.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const targetBtn = tabButtons[nextIdx];
      targetBtn.focus();
      targetBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (activation === 'automatic') {
        const nextId = targetBtn.dataset.tabId;
        if (nextId) selectTab(nextId);
      }
    }
  };

  if (items.length === 0) return null;

  return (
    <div className={`w-full ${className}`.trim()} style={style}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className="archi-tablist"
      >
        {items.map((item) => {
          const isSelected = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          const iconNode = !showIcon
            ? null
            : item.icon ??
              (item.iconName ? (
                <Icon name={item.iconName} variant="outlined" size={16} color="currentColor" />
              ) : null);

          return (
            <button
              key={item.id}
              id={tabId}
              type="button"
              role="tab"
              data-tab-id={item.id}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              onClick={(e) => {
                if (!item.disabled) {
                  selectTab(item.id);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }
              }}
              className="archi-tab"
            >
              {iconNode}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-[var(--archi-background-neutral-muted)] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-[var(--archi-content-text-title)]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {items.some((item) => item.content !== undefined) &&
        items.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <div
              key={item.id}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${item.id}`}
              hidden={!isSelected}
              tabIndex={isSelected ? 0 : undefined}
              className={isSelected ? 'pt-3 focus-visible:outline-none' : undefined}
            >
              {isSelected && item.content}
            </div>
          );
        })}
    </div>
  );
}
