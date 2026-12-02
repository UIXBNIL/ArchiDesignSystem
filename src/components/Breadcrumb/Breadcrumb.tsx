import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export type BreadcrumbSeparator = 'slash' | 'chevron';
export type BreadcrumbSize = 'sm' | 'md';

export interface BreadcrumbItem {
  /** Stable identifier for the item */
  id?: string;
  /** Hierarchy label kept intact in the DOM for accessibility and search */
  label: string;
  /** Target URL; ancestor items render as anchors, and the active item supports optional href */
  href?: string;
  /** Optional Material outlined icon name shown before the label (e.g. `home`) */
  iconName?: string;
  /** Optional custom icon node shown before the label */
  icon?: ReactNode;
  /** Explicitly marks this item as the active current page (defaults to last item) */
  current?: boolean;
  /** Disables navigation on this item */
  disabled?: boolean;
  /** Optional click callback for this specific item */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
}

export interface BreadcrumbProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'style'> {
  /** Ordered trail from root (index 0) to the user's current page (last item) */
  items: BreadcrumbItem[];
  /** Divider style between items (`slash` = `/` default, `chevron` = `›`) */
  separator?: BreadcrumbSeparator;
  /** Text scale (`sm` = 12px Figma default, `md` = 14px) */
  size?: BreadcrumbSize;
  /**
   * Collapses middle levels into an interactive overflow menu when `items.length`
   * exceeds this threshold (default `4`, matching Archi 3–4 level guideline).
   * Pass `0` or `Infinity` to keep all levels expanded.
   */
  maxItems?: number;
  /** Leading items visible before the overflow button (default `1`) */
  itemsBeforeCollapse?: number;
  /** Trailing items visible after the overflow button (default `2`) */
  itemsAfterCollapse?: number;
  /** Maximum inline width per item label before truncating with ellipsis (e.g. `160`) */
  maxItemWidth?: number | string;
  /** Accessible landmark name for `<nav>` (default `'Breadcrumb'`) */
  ariaLabel?: string;
  /** Accessible label for the `...` overflow button */
  overflowLabel?: string;
  /** Callback fired when an inline item or overflow menu option is activated */
  onNavigate?: (item: BreadcrumbItem, index: number) => void;
  /** Additional CSS classes on `<nav>` */
  className?: string;
  /** Inline CSS styles on `<nav>` */
  style?: CSSProperties;
}

interface DisplayEntry {
  kind: 'item' | 'overflow';
  item?: BreadcrumbItem;
  originalIndex?: number;
}

const SIZE_STYLES: Record<BreadcrumbSize, { fontSize: string; lineHeight: string; iconSize: number }> = {
  sm: {
    fontSize: 'var(--archi-text-body-sm)',
    lineHeight: 'var(--archi-leading-body-sm)',
    iconSize: 14,
  },
  md: {
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    iconSize: 16,
  },
};

function renderItemIcon(item: BreadcrumbItem, iconSize: number): ReactNode {
  if (item.icon) return item.icon;
  if (!item.iconName) return null;
  return <Icon name={item.iconName} variant="outlined" size={iconSize} color="currentColor" />;
}

/**
 * Archi Foundation Breadcrumb communicating page hierarchy from root to current location,
 * with non-wrapping single-line truncation and an accessible hierarchical overflow menu.
 */
export function Breadcrumb({
  items,
  separator = 'slash',
  size = 'sm',
  maxItems = 4,
  itemsBeforeCollapse = 1,
  itemsAfterCollapse = 2,
  maxItemWidth,
  ariaLabel = 'Breadcrumb',
  overflowLabel = 'Tampilkan hierarki breadcrumb lengkap',
  onNavigate,
  className = '',
  style,
  ...rest
}: BreadcrumbProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const overflowWrapperRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const safeBefore = Math.max(1, itemsBeforeCollapse);
  const safeAfter = Math.max(1, itemsAfterCollapse);
  const shouldCollapse =
    maxItems > 0 &&
    Number.isFinite(maxItems) &&
    items.length > maxItems &&
    safeBefore + safeAfter < items.length;

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!overflowWrapperRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleMenuKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const entries = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ??
        [],
    );
    if (entries.length === 0) return;

    const activeIdx = entries.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      entries[(activeIdx + 1) % entries.length].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      entries[(activeIdx - 1 + entries.length) % entries.length].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      entries[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      entries[entries.length - 1].focus();
    } else if (event.key === 'Tab') {
      setMenuOpen(false);
    }
  }, []);

  if (items.length === 0) return null;

  const sizeSpec = SIZE_STYLES[size];
  const explicitCurrentIndex = items.findIndex((item) => item.current);
  const currentIndex = explicitCurrentIndex >= 0 ? explicitCurrentIndex : items.length - 1;

  const entries: DisplayEntry[] = shouldCollapse
    ? [
        ...items.slice(0, safeBefore).map((item, idx) => ({
          kind: 'item' as const,
          item,
          originalIndex: idx,
        })),
        { kind: 'overflow' as const },
        ...items.slice(items.length - safeAfter).map((item, offset) => ({
          kind: 'item' as const,
          item,
          originalIndex: items.length - safeAfter + offset,
        })),
      ]
    : items.map((item, idx) => ({
        kind: 'item' as const,
        item,
        originalIndex: idx,
      }));

  const normalizedMaxWidth =
    typeof maxItemWidth === 'number' ? `${maxItemWidth}px` : maxItemWidth;

  const navStyle: CSSProperties = {
    fontSize: sizeSpec.fontSize,
    lineHeight: sizeSpec.lineHeight,
    ...(normalizedMaxWidth
      ? ({ '--breadcrumb-item-max-width': normalizedMaxWidth } as CSSProperties)
      : undefined),
    ...style,
  };

  const handleItemActivation = (
    event: MouseEvent<HTMLElement>,
    item: BreadcrumbItem,
    index: number,
  ) => {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    item.onClick?.(event);
    onNavigate?.(item, index);
    setMenuOpen(false);
  };

  return (
    <nav
      {...rest}
      aria-label={ariaLabel}
      className={`min-w-0 max-w-full ${className}`.trim()}
      style={navStyle}
    >
      <ol className="archi-breadcrumb-list" data-separator={separator}>
        {entries.map((entry) => {
          if (entry.kind === 'overflow') {
            return (
              <li
                key="__breadcrumb-overflow__"
                ref={overflowWrapperRef}
                className="archi-breadcrumb-item relative"
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-controls={menuId}
                  aria-label={overflowLabel}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="archi-breadcrumb-more"
                >
                  <Icon name="more_horiz" variant="outlined" size={16} color="currentColor" />
                </button>

                {menuOpen && (
                  <div
                    ref={menuRef}
                    id={menuId}
                    role="menu"
                    aria-label={overflowLabel}
                    onKeyDown={handleMenuKeyDown}
                    className="archi-breadcrumb-menu absolute left-0 top-[calc(100%+6px)] z-40 min-w-[200px] max-w-[280px] rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-1 shadow-[var(--archi-effect-shadow-md)]"
                  >
                    {items.map((menuItem, idx) => {
                      const isItemCurrent = idx === currentIndex;
                      const menuItemClass = `flex w-full items-center justify-between gap-2 rounded-[var(--archi-rounded-md)] px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand-strong)] ${
                        menuItem.disabled
                          ? 'cursor-not-allowed text-[var(--archi-content-text-disable)]'
                          : isItemCurrent
                            ? 'bg-[var(--archi-background-brand-muted)] font-semibold text-[var(--archi-content-text-brand-strong)]'
                            : 'font-normal text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-fainted)] hover:text-[var(--archi-content-text-brand-strong)]'
                      }`.trim();

                      const content = (
                        <>
                          <span className="flex min-w-0 items-center gap-1.5">
                            {renderItemIcon(menuItem, 14)}
                            <span className="truncate">{menuItem.label}</span>
                          </span>
                          {isItemCurrent && (
                            <Icon
                              name="check"
                              variant="outlined"
                              size={14}
                              color="currentColor"
                              className="shrink-0"
                            />
                          )}
                        </>
                      );

                      if (menuItem.href && !menuItem.disabled) {
                        return (
                          <a
                            key={menuItem.id ?? `${idx}-${menuItem.label}`}
                            href={menuItem.href}
                            role="menuitem"
                            aria-current={isItemCurrent ? 'page' : undefined}
                            onClick={(e) => handleItemActivation(e, menuItem, idx)}
                            className={`${menuItemClass} no-underline`}
                          >
                            {content}
                          </a>
                        );
                      }

                      return (
                        <button
                          key={menuItem.id ?? `${idx}-${menuItem.label}`}
                          type="button"
                          role="menuitem"
                          disabled={menuItem.disabled}
                          aria-disabled={menuItem.disabled || undefined}
                          aria-current={isItemCurrent ? 'page' : undefined}
                          onClick={(e) => handleItemActivation(e, menuItem, idx)}
                          className={menuItemClass}
                        >
                          {content}
                        </button>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          }

          const item = entry.item!;
          const idx = entry.originalIndex!;
          const isCurrent = idx === currentIndex;
          const iconNode = renderItemIcon(item, sizeSpec.iconSize);

          return (
            <li key={item.id ?? `${idx}-${item.label}`} className="archi-breadcrumb-item">
              {item.disabled ? (
                <span
                  aria-disabled="true"
                  className="archi-breadcrumb-entry archi-breadcrumb-disabled"
                >
                  {iconNode}
                  <span className="archi-breadcrumb-label">{item.label}</span>
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => handleItemActivation(e, item, idx)}
                  className={`archi-breadcrumb-entry ${
                    isCurrent ? 'archi-breadcrumb-current' : 'archi-breadcrumb-link'
                  }`}
                >
                  {iconNode}
                  <span className="archi-breadcrumb-label">{item.label}</span>
                </a>
              ) : item.onClick ? (
                <button
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => handleItemActivation(e, item, idx)}
                  className={`archi-breadcrumb-entry border-0 bg-transparent p-0 font-[inherit] ${
                    isCurrent ? 'archi-breadcrumb-current' : 'archi-breadcrumb-link cursor-pointer'
                  }`}
                >
                  {iconNode}
                  <span className="archi-breadcrumb-label">{item.label}</span>
                </button>
              ) : (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`archi-breadcrumb-entry ${
                    isCurrent ? 'archi-breadcrumb-current' : 'archi-breadcrumb-link'
                  }`}
                >
                  {iconNode}
                  <span className="archi-breadcrumb-label">{item.label}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
