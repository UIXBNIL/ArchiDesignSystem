import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export type ButtonVariant = 'formal' | 'casual';
export type ButtonIntent = 'primary' | 'neutral' | 'accent' | 'negative';
export type FormalButtonAppearance = 'filled' | 'outline';
export type CasualButtonAppearance = 'filled' | 'outline' | 'clear';
export type ButtonAppearance = FormalButtonAppearance | CasualButtonAppearance;
export type FormalButtonSize = 'xl' | 'lg' | 'md' | 'sm';
export type CasualButtonSize = 'lg' | 'md' | 'sm';
export type ButtonSize = FormalButtonSize;

interface ButtonSizeSpec {
  height: string;
  paddingX: string;
  gap: string;
  fontSize: string;
  lineHeight: string;
  iconSize: number;
  spinnerSize: number;
}

const FORMAL_SIZE_SPECS: Record<FormalButtonSize, ButtonSizeSpec> = {
  xl: {
    height: '48px',
    paddingX: 'var(--archi-padding-3-xl)',
    gap: 'var(--archi-space-md)',
    fontSize: 'var(--archi-text-body-l)',
    lineHeight: 'var(--archi-leading-body-l)',
    iconSize: 20,
    spinnerSize: 18,
  },
  lg: {
    height: '44px',
    paddingX: 'var(--archi-padding-3-xl)',
    gap: 'var(--archi-space-md)',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    iconSize: 18,
    spinnerSize: 16,
  },
  md: {
    height: '40px',
    paddingX: 'var(--archi-padding-2-xl)',
    gap: 'var(--archi-space-sm)',
    fontSize: 'var(--archi-text-body-md)',
    lineHeight: 'var(--archi-leading-body-md)',
    iconSize: 18,
    spinnerSize: 16,
  },
  sm: {
    height: '36px',
    paddingX: 'var(--archi-padding-xl)',
    gap: 'var(--archi-space-sm)',
    fontSize: 'var(--archi-text-body-sm)',
    lineHeight: 'var(--archi-leading-body-sm)',
    iconSize: 16,
    spinnerSize: 14,
  },
};

const CASUAL_SIZE_SPECS: Record<FormalButtonSize, ButtonSizeSpec> = {
  xl: FORMAL_SIZE_SPECS.lg,
  lg: {
    ...FORMAL_SIZE_SPECS.lg,
    height: '44px',
  },
  md: {
    ...FORMAL_SIZE_SPECS.md,
    height: '42px',
  },
  sm: {
    ...FORMAL_SIZE_SPECS.lg,
    height: '40px',
    paddingX: 'var(--archi-padding-xl)',
    gap: 'var(--archi-space-sm)',
  },
};

const BUTTON_SIZE_BY_VARIANT: Record<ButtonVariant, Record<FormalButtonSize, ButtonSizeSpec>> = {
  formal: FORMAL_SIZE_SPECS,
  casual: CASUAL_SIZE_SPECS,
};

interface BaseButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'style'> {
  /** Semantic color role communicating action emphasis */
  intent?: ButtonIntent;
  /** Visible button text label */
  children?: ReactNode;
  /** Archi Icon library name rendered before text (or centered in `iconOnly` mode) */
  iconName?: string;
  /** Archi Icon library name rendered after text */
  endIconName?: string;
  /** Custom leading icon node */
  startIcon?: ReactNode;
  /** Custom trailing icon node */
  endIcon?: ReactNode;
  /** Renders compact square icon-only button; sets accessible label & tooltip */
  iconOnly?: boolean;
  /** Accessible name fallback when `iconOnly` is true or children has no text */
  label?: string;
  /** Tooltip label shown on hover/focus for `iconOnly` buttons; pass `false` to disable */
  tooltip?: string | false;
  /** Expands button across full container width (Figma Justified configuration) */
  fullWidth?: boolean;
  /** Shows indeterminate loading spinner and marks button busy/non-interactive */
  loading?: boolean;
  /** Optional text displayed while `loading` is true */
  loadingText?: string;
  /** Screen-reader announcement fallback while `loading` is active without text */
  loadingLabel?: string;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional inline CSS styles */
  style?: CSSProperties;
}

export interface FormalButtonProps extends BaseButtonProps {
  /** Archi Foundation Formal action hierarchy (default) */
  variant?: 'formal';
  /** Surface emphasis: solid `filled` or bordered `outline` */
  appearance?: FormalButtonAppearance;
  /** Height & spacing scale: `xl` (48px), `lg` (44px), `md` (40px), `sm` (36px) */
  size?: FormalButtonSize;
}

export interface CasualButtonProps extends BaseButtonProps {
  /** Archi Foundation Casual navigation & secondary actions */
  variant: 'casual';
  /** Surface emphasis: `filled`, `outline`, or borderless `clear` */
  appearance?: CasualButtonAppearance;
  /** Height & spacing scale: `lg` (44px), `md` (42px), `sm` (40px) */
  size?: CasualButtonSize;
}

export type ButtonProps = FormalButtonProps | CasualButtonProps;

function renderButtonIcon(
  customNode: ReactNode,
  iconName: string | undefined,
  iconSize: number,
): ReactNode {
  if (customNode) return customNode;
  if (!iconName) return null;
  return <Icon name={iconName} variant="outlined" size={iconSize} color="currentColor" />;
}

/**
 * Archi Foundation interactive Button supporting `formal` and `casual` hierarchies,
 * four semantic intents, icon-only tooltips, justified full-width, and loading states.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'formal',
    intent = 'primary',
    appearance = 'filled',
    size = 'md',
    type = 'button',
    children,
    iconName,
    endIconName,
    startIcon,
    endIcon,
    iconOnly = false,
    label,
    tooltip,
    fullWidth = false,
    loading = false,
    loadingText,
    loadingLabel = 'Memuat',
    disabled = false,
    className = '',
    style,
    'aria-label': ariaLabel,
    ...rest
  } = props;

  const sizeSpec = BUTTON_SIZE_BY_VARIANT[variant][size];
  const isDisabled = Boolean(disabled || loading);
  const accessibleLabel =
    ariaLabel ?? label ?? (typeof children === 'string' ? children : undefined);
  const tooltipText =
    tooltip === false
      ? undefined
      : typeof tooltip === 'string'
        ? tooltip
        : iconOnly
          ? accessibleLabel
          : undefined;

  const leadingNode = loading ? (
    <span
      className="archi-button-spinner"
      style={{ width: `${sizeSpec.spinnerSize}px`, height: `${sizeSpec.spinnerSize}px` }}
      aria-hidden="true"
    />
  ) : (
    renderButtonIcon(startIcon, iconName, sizeSpec.iconSize)
  );

  const trailingNode =
    !iconOnly && !loading ? renderButtonIcon(endIcon, endIconName, sizeSpec.iconSize) : null;

  const visibleLabel = iconOnly ? null : loading && loadingText ? loadingText : children;

  const buttonStyle: CSSProperties = {
    height: sizeSpec.height,
    minWidth: iconOnly ? sizeSpec.height : undefined,
    width: fullWidth ? '100%' : iconOnly ? sizeSpec.height : undefined,
    paddingLeft: iconOnly ? 0 : sizeSpec.paddingX,
    paddingRight: iconOnly ? 0 : sizeSpec.paddingX,
    gap: iconOnly ? 0 : sizeSpec.gap,
    fontSize: sizeSpec.fontSize,
    lineHeight: sizeSpec.lineHeight,
    ...style,
  };

  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      aria-label={accessibleLabel}
      title={tooltipText}
      data-variant={variant}
      data-intent={intent}
      data-appearance={appearance}
      data-size={size}
      data-loading={loading ? 'true' : undefined}
      className={`archi-button ${className}`.trim()}
      style={buttonStyle}
    >
      {leadingNode}
      {visibleLabel != null && <span>{visibleLabel}</span>}
      {loading && visibleLabel == null && !accessibleLabel && (
        <span className="visually-hidden">{loadingLabel}</span>
      )}
      {trailingNode}
      {iconOnly && tooltipText && !isDisabled && (
        <span className="archi-button-tooltip" aria-hidden="true">
          {tooltipText}
        </span>
      )}
    </button>
  );
}

export interface SplitButtonAction {
  /** Stable identifier for the menu option */
  id: string;
  /** Option label shown in the dropdown menu */
  label: string;
  /** Optional Material outlined icon name */
  iconName?: string;
  /** Disables this individual option */
  disabled?: boolean;
  /** Styles option with danger emphasis */
  danger?: boolean;
  /** Callback invoked when the user selects this option */
  onSelect?: () => void;
}

export interface SplitButtonProps {
  /** Archi style family (Formal default) */
  variant?: ButtonVariant;
  /** Semantic color role */
  intent?: ButtonIntent;
  /** Surface emphasis: `filled` or `outline` */
  appearance?: FormalButtonAppearance;
  /** Height scale matching `Button` */
  size?: FormalButtonSize;
  /** Primary button label */
  children?: ReactNode;
  /** Primary button label alias */
  label?: ReactNode;
  /** Leading Material icon name on primary action */
  iconName?: string;
  /** Custom leading icon node on primary action */
  startIcon?: ReactNode;
  /** Disables both primary button and dropdown trigger */
  disabled?: boolean;
  /** Shows loading spinner on the primary action and disables interaction */
  loading?: boolean;
  /** Expands split button across available width */
  fullWidth?: boolean;
  /** Handler for clicking the primary action segment */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Menu items revealed by clicking the split chevron trigger */
  actions: SplitButtonAction[];
  /** Accessible label for the dropdown trigger button */
  menuLabel?: string;
  /** Initial open state for uncontrolled usage */
  defaultOpen?: boolean;
  /** Controlled open state */
  open?: boolean;
  /** Callback fired when menu open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Optional wrapper CSS class */
  className?: string;
  /** Optional wrapper inline styles */
  style?: CSSProperties;
}

/**
 * Archi Split Button pairing a primary action with a collapsible menu of related
 * actions (`keyboard_arrow_down`), supporting Escape/click-outside dismissal and
 * arrow-key menu navigation.
 */
export function SplitButton({
  variant = 'formal',
  intent = 'primary',
  appearance = 'filled',
  size = 'md',
  children,
  label,
  iconName,
  startIcon,
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  actions,
  menuLabel = 'Opsi lainnya',
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  className = '',
  style,
}: SplitButtonProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const isDisabled = Boolean(disabled || loading);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const sizeSpec = BUTTON_SIZE_BY_VARIANT[variant][size];

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, setOpen]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? [],
    );
    if (items.length === 0) return;

    const activeIndex = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(activeIndex + 1) % items.length].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(activeIndex - 1 + items.length) % items.length].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1].focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  const primaryContent = children ?? label;
  const triggerWidth = size === 'sm' ? '36px' : size === 'xl' ? '44px' : '40px';
  const sharedPrimaryProps = {
    intent,
    appearance,
    iconName,
    startIcon,
    disabled,
    loading,
    fullWidth,
    onClick,
    className: `archi-split-button-primary ${fullWidth ? 'flex-1' : ''}`.trim(),
  };

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex items-stretch ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      style={style}
    >
      {variant === 'casual' ? (
        <Button {...sharedPrimaryProps} variant="casual" size={size === 'xl' ? 'lg' : size}>
          {primaryContent}
        </Button>
      ) : (
        <Button {...sharedPrimaryProps} variant="formal" size={size}>
          {primaryContent}
        </Button>
      )}

      <button
        ref={triggerRef}
        type="button"
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={menuLabel}
        data-variant={variant}
        data-intent={intent}
        data-appearance={appearance}
        data-size={size}
        onClick={() => setOpen(!isOpen)}
        className="archi-button archi-split-button-trigger"
        style={{
          height: sizeSpec.height,
          width: triggerWidth,
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        <Icon
          name="keyboard_arrow_down"
          variant="outlined"
          size={sizeSpec.iconSize}
          color="currentColor"
          className={`transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`.trim()}
        />
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          onKeyDown={handleMenuKeyDown}
          className="archi-split-button-menu absolute right-0 top-[calc(100%+6px)] z-40 min-w-[180px] rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-1 shadow-[var(--archi-effect-shadow-md)]"
        >
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              role="menuitem"
              disabled={action.disabled}
              onClick={() => {
                action.onSelect?.();
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 rounded-[var(--archi-rounded-md)] px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand)] ${
                action.disabled
                  ? 'cursor-not-allowed text-[var(--archi-content-text-disable)]'
                  : action.danger
                    ? 'text-[var(--archi-content-text-danger)] hover:bg-[var(--archi-background-danger-muted)]'
                    : 'text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-fainted)]'
              }`.trim()}
            >
              {action.iconName && (
                <Icon name={action.iconName} variant="outlined" size={16} color="currentColor" />
              )}
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
