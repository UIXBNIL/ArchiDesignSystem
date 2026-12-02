import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type TooltipTrigger = 'hover' | 'click' | 'both';

export interface TooltipProps {
  /** Text or concise content displayed inside the tooltip bubble */
  content: ReactNode;
  /** Interactive element or trigger wrapped by the tooltip */
  children: ReactNode;
  /** Preferred placement around the trigger; automatically flips if near viewport edge */
  placement?: TooltipPlacement;
  /** Interaction trigger: `'hover'` (hover + focus), `'click'` (toggletip), or `'both'` */
  trigger?: TooltipTrigger;
  /** Controlled open state */
  open?: boolean;
  /** Initial open state for uncontrolled usage */
  defaultOpen?: boolean;
  /** Callback fired when visibility changes */
  onOpenChange?: (open: boolean) => void;
  /** Maximum width of the tooltip bubble in px or CSS length (default `240px`) */
  maxWidth?: number | string;
  /** Render small directional caret arrow (default `true`) */
  showArrow?: boolean;
  /** Disable tooltip display without removing the child trigger */
  disabled?: boolean;
  /** Keep aria-describedby omitted when `content` duplicates the trigger's own accessible name */
  suppressAriaDescription?: boolean;
  /** Optional wrapper CSS classes */
  className?: string;
  /** Optional inline wrapper CSS styles */
  style?: CSSProperties;
}

const OPPOSITE_PLACEMENT: Record<TooltipPlacement, TooltipPlacement> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

/**
 * Archi Foundation Tooltip supporting hover/focus hints (`Hover/tap`) and click toggletips (`active`),
 * with WCAG 1.4.13 Escape dismissal, hoverable bubble bridge, and viewport-edge auto-flipping.
 */
export function Tooltip({
  content,
  children,
  placement = 'top',
  trigger = 'hover',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  maxWidth = 240,
  showArrow = true,
  disabled = false,
  suppressAriaDescription = false,
  className = '',
  style,
}: TooltipProps) {
  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = !disabled && (isControlled ? controlledOpen : uncontrolledOpen);

  const [resolvedPlacement, setResolvedPlacement] = useState<TooltipPlacement>(placement);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  const setOpen = useCallback(
    (next: boolean) => {
      if (disabled && next) return;
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [disabled, isControlled, onOpenChange],
  );

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 90);
  };

  useEffect(() => {
    setResolvedPlacement(placement);
  }, [placement]);

  useLayoutEffect(() => {
    if (!isOpen || !wrapperRef.current || !bubbleRef.current) {
      setResolvedPlacement(placement);
      return;
    }

    const triggerRect = wrapperRef.current.getBoundingClientRect();
    const bubbleRect = bubbleRef.current.getBoundingClientRect();
    const margin = 10;

    let nextPlacement = placement;
    if (placement === 'top' && triggerRect.top - bubbleRect.height - margin < 0) {
      nextPlacement = OPPOSITE_PLACEMENT.top;
    } else if (
      placement === 'bottom' &&
      triggerRect.bottom + bubbleRect.height + margin > window.innerHeight
    ) {
      nextPlacement = OPPOSITE_PLACEMENT.bottom;
    } else if (placement === 'left' && triggerRect.left - bubbleRect.width - margin < 0) {
      nextPlacement = OPPOSITE_PLACEMENT.left;
    } else if (
      placement === 'right' &&
      triggerRect.right + bubbleRect.width + margin > window.innerWidth
    ) {
      nextPlacement = OPPOSITE_PLACEMENT.right;
    }

    setResolvedPlacement(nextPlacement);
  }, [isOpen, placement, content]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        clearCloseTimer();
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        (trigger === 'click' || trigger === 'both') &&
        !wrapperRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen, setOpen, trigger]);

  useEffect(() => () => clearCloseTimer(), []);

  const supportsHover = trigger === 'hover' || trigger === 'both';
  const supportsClick = trigger === 'click' || trigger === 'both';

  const handleMouseEnter = () => {
    if (!supportsHover || disabled) return;
    clearCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    if (!supportsHover) return;
    scheduleClose();
  };

  const handleFocus = () => {
    if (!supportsHover || disabled) return;
    clearCloseTimer();
    setOpen(true);
  };

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      clearCloseTimer();
      setOpen(false);
    }
  };

  const handleClick = () => {
    if (!supportsClick || disabled) return;
    clearCloseTimer();
    setOpen(!isOpen);
  };

  const resolvedMaxWidth = typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;

  let renderedTrigger = children;
  if (isValidElement<HTMLAttributes<HTMLElement>>(children)) {
    const childProps = children.props;
    const mergedDescribedBy = suppressAriaDescription
      ? childProps['aria-describedby']
      : [childProps['aria-describedby'], tooltipId].filter(Boolean).join(' ') || undefined;

    const clonedProps: Partial<HTMLAttributes<HTMLElement>> = {};
    if (!supportsClick || trigger === 'both') {
      clonedProps['aria-describedby'] = mergedDescribedBy;
    }
    if (trigger === 'click') {
      clonedProps['aria-expanded'] = isOpen;
    }

    renderedTrigger = cloneElement(children as ReactElement<HTMLAttributes<HTMLElement>>, clonedProps);
  }

  return (
    <span
      ref={wrapperRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      className={`archi-tooltip-wrapper ${className}`.trim()}
      style={style}
    >
      {renderedTrigger}

      <div
        ref={bubbleRef}
        id={tooltipId}
        role="tooltip"
        aria-hidden={!isOpen}
        data-open={isOpen ? 'true' : 'false'}
        data-placement={resolvedPlacement}
        data-arrow={showArrow ? 'true' : 'false'}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="archi-tooltip-bubble"
        style={{ maxWidth: resolvedMaxWidth }}
      >
        <span>{content}</span>
      </div>
    </span>
  );
}
