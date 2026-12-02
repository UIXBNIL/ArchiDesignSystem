import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Checkbox } from '../Input';
import { StatusTag, type StatusTagVariant } from '../StatusTag';

export type MenuVariant = 'single' | 'status' | 'icon' | 'multiple';

export interface MenuItem {
  /** Stable identifier */
  id: string;
  /** Menu option text */
  label: string;
  /** Optional Material outlined icon (`icon` variant) */
  iconName?: string;
  /** Optional status label (`status` variant) */
  statusLabel?: string;
  /** Optional status tone (`status` variant) */
  statusVariant?: StatusTagVariant;
  /** Disables interaction for this row */
  disabled?: boolean;
  /** Optional group heading shown before a section separator */
  group?: string;
  /** Optional callback invoked when selected */
  onSelect?: () => void;
}

export interface MenuProps {
  /** Figma `menu` presentation: `single`, `status`, `icon`, or `multiple` */
  variant?: MenuVariant;
  /** Items displayed inside the 217px menu card */
  items: MenuItem[];
  /** Controlled selected id (single/status/icon) or array of ids (multiple) */
  value?: string | string[];
  /** Initial uncontrolled selection */
  defaultValue?: string | string[];
  /** Callback when selection changes */
  onValueChange?: (value: string | string[]) => void;
  /** Shows group headers & `<hr>` separators derived from `item.group` */
  withGroup?: boolean;
  /** Optional dropdown trigger button label; omit to render standalone inline panel */
  triggerLabel?: string;
  /** Custom trigger element overriding `triggerLabel` */
  trigger?: ReactNode;
  /** Controlled open state when rendered with a trigger */
  open?: boolean;
  /** Initial open state when uncontrolled trigger is used */
  defaultOpen?: boolean;
  /** Open state change handler */
  onOpenChange?: (open: boolean) => void;
  /** Accessible menu label */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Menu (`217px` wide card / popover) with `single`, `status`,
 * `icon`, and `multiple` selection modes, `<hr>` grouped sections, and keyboard navigation.
 */
export function Menu({
  variant = 'single',
  items,
  value,
  defaultValue,
  onValueChange,
  withGroup = false,
  triggerLabel,
  trigger,
  open,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = 'Menu pilihan',
  className = '',
  style,
}: MenuProps) {
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasTrigger = Boolean(trigger || triggerLabel);

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = hasTrigger ? (open !== undefined ? open : uncontrolledOpen) : true;

  const [uncontrolledValue, setUncontrolledValue] = useState<string | string[]>(
    defaultValue ?? (variant === 'multiple' ? [] : ''),
  );
  const currentValue = value !== undefined ? value : uncontrolledValue;

  const setOpen = (next: boolean) => {
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!hasTrigger || !isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasTrigger, isOpen]);

  const isSelected = (id: string) =>
    Array.isArray(currentValue) ? currentValue.includes(id) : currentValue === id;

  const handleToggleItem = (item: MenuItem) => {
    if (item.disabled) return;
    if (variant === 'multiple') {
      const prevList = Array.isArray(currentValue) ? currentValue : [];
      const nextList = prevList.includes(item.id)
        ? prevList.filter((entry) => entry !== item.id)
        : [...prevList, item.id];
      if (value === undefined) setUncontrolledValue(nextList);
      onValueChange?.(nextList);
    } else {
      if (value === undefined) setUncontrolledValue(item.id);
      onValueChange?.(item.id);
      if (hasTrigger) setOpen(false);
    }
    item.onSelect?.();
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (!item.disabled ? idx : -1))
      .filter((idx) => idx !== -1);
    if (enabledIndices.length === 0) return;

    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);
    const currentPos = enabledIndices.indexOf(currentIndex);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
      itemRefs.current[nextIdx]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIdx =
        enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
      itemRefs.current[prevIdx]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      itemRefs.current[enabledIndices[0]]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      itemRefs.current[enabledIndices[enabledIndices.length - 1]]?.focus();
    }
  };

  let lastGroup: string | undefined;

  const menuPanel = (
    <div
      id={menuId}
      role="menu"
      aria-label={ariaLabel}
      onKeyDown={handleMenuKeyDown}
      className={`archi-menu ${hasTrigger ? 'archi-menu--popover' : ''} ${className}`.trim()}
      style={style}
    >
      {items.map((item, idx) => {
        const showGroupHeader = withGroup && item.group && item.group !== lastGroup;
        const showSeparator = showGroupHeader && idx > 0;
        if (item.group) lastGroup = item.group;
        const selected = isSelected(item.id);

        return (
          <div key={item.id}>
            {showSeparator ? <hr className="archi-menu__separator" /> : null}
            {showGroupHeader ? (
              <div className="archi-menu__group-label">{item.group}</div>
            ) : null}
            <button
              ref={(node) => {
                itemRefs.current[idx] = node;
              }}
              type="button"
              role={variant === 'multiple' ? 'menuitemcheckbox' : 'menuitemradio'}
              aria-checked={selected}
              disabled={item.disabled}
              onClick={() => handleToggleItem(item)}
              className={`archi-menu__item ${selected && variant !== 'multiple' ? 'archi-menu__item--selected' : ''}`.trim()}
            >
              <span className="archi-menu__item-left">
                {variant === 'multiple' ? (
                  <span style={{ pointerEvents: 'none', display: 'inline-flex' }}>
                    <Checkbox
                      variant="formal"
                      checked={selected}
                      disabled={item.disabled}
                      onChange={() => {}}
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </span>
                ) : null}

                {variant === 'icon' && item.iconName ? (
                  <Icon name={item.iconName} variant="outlined" size={18} color="currentColor" />
                ) : null}

                <span className="archi-menu__item-label">{item.label}</span>
              </span>

              {variant === 'status' && item.statusLabel ? (
                <StatusTag variant={item.statusVariant ?? 'default'} showIndicator={false}>
                  {item.statusLabel}
                </StatusTag>
              ) : null}

              {variant !== 'multiple' && selected && variant !== 'status' ? (
                <Icon name="check" variant="outlined" size={16} color="currentColor" />
              ) : null}
            </button>
          </div>
        );
      })}
    </div>
  );

  if (!hasTrigger) {
    return menuPanel;
  }

  return (
    <div ref={wrapperRef} className="archi-menu-wrapper">
      {trigger ? (
        <span
          role="button"
          tabIndex={0}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setOpen(!isOpen)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setOpen(!isOpen);
            }
          }}
        >
          {trigger}
        </span>
      ) : (
        <Button
          variant="formal"
          appearance="outline"
          size="md"
          endIconName="expand_more"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setOpen(!isOpen)}
        >
          {triggerLabel}
        </Button>
      )}
      {isOpen ? menuPanel : null}
    </div>
  );
}
