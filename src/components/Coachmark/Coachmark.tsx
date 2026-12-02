import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';

export type CoachmarkVariant = 'formal' | 'casual';
export type CoachmarkPlacement = 'bottom' | 'top' | 'left' | 'right';

export interface CoachmarkStep {
  /** Stable identifier for the step */
  id?: string;
  /** Concise step heading */
  title: ReactNode;
  /** Explanatory body text (wraps cleanly across lines) */
  description: ReactNode;
  /** Optional illustration/screenshot URL (Config 03 With Image) */
  imageSrc?: string;
  /** Alt text for `imageSrc` */
  imageAlt?: string;
  /** Custom primary button text (defaults to `"Lanjut"` / `"Selesai"`) */
  primaryLabel?: string;
  /** When true, expects user interaction with the highlighted target instead of Next button (Config 04) */
  actionDependent?: boolean;
  /** Hint caption displayed when `actionDependent` is active */
  actionHint?: ReactNode;
}

export interface CoachmarkProps {
  /** Single-step title (ignored if `steps` is provided) */
  title?: ReactNode;
  /** Single-step body copy (ignored if `steps` is provided) */
  description?: ReactNode;
  /** Optional image for single-step Coachmark */
  imageSrc?: string;
  /** Alt text for single-step image */
  imageAlt?: string;
  /** Primary action label on single-step (`"Mengerti"` default) */
  primaryLabel?: string;
  /** Ordered list of steps for Multistep onboarding tour mode */
  steps?: CoachmarkStep[];
  /** Controlled active step index (0-based) for Multistep tour */
  stepIndex?: number;
  /** Uncontrolled initial step index */
  defaultStepIndex?: number;
  /** Callback when active step changes */
  onStepChange?: (index: number) => void;
  /** Controls visibility */
  open?: boolean;
  /** Callback when user clicks Close (`×`), Skip, Finish, or presses Escape */
  onClose?: () => void;
  /** Visual variant: `'formal'` (`288px` dark brand highlight) or `'casual'` (`358px` light card) */
  variant?: CoachmarkVariant;
  /** Placement relative to anchored `children` (`bottom` default per Figma Config 05) */
  placement?: CoachmarkPlacement;
  /** Show non-wrapping step indicator progress in Multistep mode (default `true`) */
  showStepIndicator?: boolean;
  /** Single-step action-dependent lock */
  actionDependent?: boolean;
  /** Single-step action-dependent hint text */
  actionHint?: ReactNode;
  /** Target UI element highlighted by this Coachmark */
  children?: ReactNode;
  /** Highlights wrapped target element with brand outline when `open` */
  highlightTarget?: boolean;
  /** Additional wrapper CSS classes */
  className?: string;
  /** Inline CSS styles on dialog card */
  style?: CSSProperties;
}

const CARD_POSITION_CLASSES: Record<CoachmarkPlacement, string> = {
  bottom: 'top-[calc(100%+12px)] left-1/2 -translate-x-1/2',
  top: 'bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2',
  right: 'left-[calc(100%+12px)] top-0',
  left: 'right-[calc(100%+12px)] top-0',
};

/**
 * Archi Foundation Coachmark guiding users through single features or multistep tours
 * with non-modal dialog semantics, step persistence, optional media, and anchored placement.
 */
export function Coachmark({
  title,
  description,
  imageSrc,
  imageAlt,
  primaryLabel,
  steps,
  stepIndex: controlledStep,
  defaultStepIndex = 0,
  onStepChange,
  open = true,
  onClose,
  variant = 'formal',
  placement = 'bottom',
  showStepIndicator = true,
  actionDependent = false,
  actionHint,
  children,
  highlightTarget = true,
  className = '',
  style,
}: CoachmarkProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const isMultistep = Array.isArray(steps) && steps.length > 0;
  const totalSteps = isMultistep ? steps.length : 1;
  const isControlledStep = controlledStep !== undefined;
  const [uncontrolledStep, setUncontrolledStep] = useState(defaultStepIndex);
  const currentStepIdx = isMultistep
    ? Math.max(0, Math.min(totalSteps - 1, isControlledStep ? controlledStep : uncontrolledStep))
    : 0;

  const activeStep: CoachmarkStep = isMultistep
    ? steps[currentStepIdx]
    : {
        title: title ?? 'Fitur Baru',
        description: description ?? '',
        imageSrc,
        imageAlt,
        primaryLabel,
        actionDependent,
        actionHint,
      };

  const isFormal = variant === 'formal';
  const isLastStep = currentStepIdx >= totalSteps - 1;

  const goToStep = useCallback(
    (nextIdx: number) => {
      if (!isControlledStep) setUncontrolledStep(nextIdx);
      onStepChange?.(nextIdx);
    },
    [isControlledStep, onStepChange],
  );

  useEffect(() => {
    if (!open || !onClose) return;
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose, open]);

  const cardNode = open ? (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={descId}
      data-variant={variant}
      data-placement={placement}
      className={`archi-coachmark-card ${children ? `absolute z-50 ${CARD_POSITION_CLASSES[placement]}` : ''} ${className}`.trim()}
      style={style}
    >
      {children && <span className="archi-coachmark-caret" aria-hidden="true" />}

      {activeStep.imageSrc && (
        <div className="-mx-4 -mt-4 mb-3 overflow-hidden rounded-t-[var(--archi-rounded-2-xl)]">
          <img
            src={activeStep.imageSrc}
            alt={activeStep.imageAlt ?? String(activeStep.title ?? '')}
            className="h-32 w-full object-cover"
          />
        </div>
      )}

      <div className="flex items-start justify-between gap-2">
        <h3
          id={titleId}
          className={`text-sm font-bold leading-5 ${
            isFormal ? 'text-white' : 'text-[var(--archi-content-text-title)]'
          }`}
        >
          {activeStep.title}
        </h3>

        {onClose && (
          <button
            type="button"
            aria-label="Tutup panduan"
            onClick={onClose}
            className={`inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 ${
              isFormal
                ? 'text-white/90 hover:bg-white/15 focus-visible:outline-white'
                : 'text-[var(--archi-content-icon-body)] hover:bg-[var(--archi-background-neutral-fainted)] focus-visible:outline-[var(--archi-stroke-brand-strong)]'
            }`}
          >
            <Icon name="close" variant="outlined" size={16} color="currentColor" />
          </button>
        )}
      </div>

      <p
        id={descId}
        className={`mt-1.5 text-xs leading-[18px] ${
          isFormal ? 'text-white/90' : 'text-[var(--archi-content-text-body)]'
        }`}
      >
        {activeStep.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        {isMultistep && showStepIndicator ? (
          <span
            className={`whitespace-nowrap text-[11px] font-semibold ${
              isFormal ? 'text-white/80' : 'text-[var(--archi-content-text-caption)]'
            }`}
          >
            {currentStepIdx + 1} dari {totalSteps}
          </span>
        ) : (
          <span />
        )}

        {activeStep.actionDependent ? (
          <span
            className={`inline-flex items-center gap-1 rounded-[var(--archi-rounded-md)] px-2 py-1 text-[11px] font-medium ${
              isFormal
                ? 'bg-white/15 text-white'
                : 'bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
            }`}
          >
            <Icon name="info" variant="outlined" size={12} color="currentColor" />
            <span>{activeStep.actionHint ?? 'Klik elemen yang disorot'}</span>
          </span>
        ) : (
          <div className="flex items-center gap-2">
            {isMultistep && currentStepIdx > 0 && (
              isFormal ? (
                <Button
                  variant="casual"
                  intent="neutral"
                  appearance="clear"
                  size="sm"
                  onClick={() => goToStep(currentStepIdx - 1)}
                  className="archi-coachmark-back-dark"
                >
                  Kembali
                </Button>
              ) : (
                <Button
                  variant="formal"
                  intent="neutral"
                  appearance="outline"
                  size="sm"
                  onClick={() => goToStep(currentStepIdx - 1)}
                >
                  Kembali
                </Button>
              )
            )}

            <Button
              variant="formal"
              intent="neutral"
              appearance="filled"
              size="sm"
              className={
                isFormal ? 'archi-coachmark-cta-dark' : 'archi-coachmark-cta-light'
              }
              onClick={() => {
                if (isMultistep && !isLastStep) {
                  goToStep(currentStepIdx + 1);
                } else {
                  onClose?.();
                }
              }}
            >
              {activeStep.primaryLabel ??
                (isMultistep ? (isLastStep ? 'Selesai' : 'Lanjut') : 'Mengerti')}
            </Button>
          </div>
        )}
      </div>
    </div>
  ) : null;

  if (!children) return cardNode;

  return (
    <div className="relative inline-flex items-center">
      <div
        className={
          open && highlightTarget
            ? 'rounded-[var(--archi-rounded-xl)] ring-2 ring-[var(--archi-background-neutral-strong)] ring-offset-2'
            : undefined
        }
      >
        {children}
      </div>
      {cardNode}
    </div>
  );
}
