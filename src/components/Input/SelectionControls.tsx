import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export type SelectionControlVariant = 'formal' | 'casual';
export type SelectionTextSide = 'right' | 'left';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'style'> {
  /** Archi style family: `'formal'` (square `18px`) or `'casual'` (`20px` rounded) */
  variant?: SelectionControlVariant;
  /** Visual partial state rendered with horizontal dash and `aria-checked="mixed"` */
  indeterminate?: boolean;
  /** Label text or node associated with the checkbox */
  label?: ReactNode;
  /** Optional supporting caption inside outline card mode */
  description?: ReactNode;
  /** Places label to the `'right'` (default) or `'left'` side */
  textSide?: SelectionTextSide;
  /** Renders bordered interactive card container (Figma `outline=true`) */
  outline?: boolean;
  /** Optional additional icon inside `outline` card mode */
  iconName?: string;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation Checkbox supporting `formal` / `casual`, `indeterminate`,
 * left/right label placement, and bordered card `outline` variants.
 */
export function Checkbox({
  id: providedId,
  variant = 'formal',
  indeterminate = false,
  label,
  description,
  textSide = 'right',
  outline = false,
  iconName,
  disabled = false,
  checked,
  defaultChecked,
  className = '',
  style,
  onChange,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const inputId = providedId ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(Boolean(defaultChecked));
  const isChecked = isControlled ? Boolean(checked) : uncontrolledChecked;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const indicatorIcon = indeterminate ? 'remove' : isChecked ? 'check' : null;

  return (
    <label
      htmlFor={inputId}
      data-variant={variant}
      data-outline={outline ? 'true' : undefined}
      data-checked={isChecked || indeterminate ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      data-side={textSide}
      className={`archi-selection-control ${className}`.trim()}
      style={style}
    >
      <input
        {...rest}
        ref={inputRef}
        id={inputId}
        type="checkbox"
        disabled={disabled}
        checked={checked}
        defaultChecked={defaultChecked}
        aria-checked={indeterminate ? 'mixed' : undefined}
        onChange={(e) => {
          if (!isControlled) setUncontrolledChecked(e.currentTarget.checked);
          onChange?.(e);
        }}
        className="archi-selection-native"
      />

      <span className="archi-checkbox-box" aria-hidden="true">
        {indicatorIcon && (
          <Icon name={indicatorIcon} variant="outlined" size={14} color="currentColor" />
        )}
      </span>

      {(label || description || iconName) && (
        <span className="archi-selection-text">
          {outline && iconName && (
            <Icon
              name={iconName}
              variant="outlined"
              size={18}
              color="var(--archi-content-icon-body)"
              className="shrink-0"
            />
          )}
          <span className="flex flex-col">
            {label && <span className="text-sm font-medium leading-5">{label}</span>}
            {description && (
              <span className="text-xs leading-4 text-[var(--archi-content-text-caption)]">
                {description}
              </span>
            )}
          </span>
        </span>
      )}
    </label>
  );
}

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'style'> {
  /** Label rendered beside the radio circle */
  label?: ReactNode;
  /** Optional supporting caption inside `outline` card mode */
  description?: ReactNode;
  /** Places label on `'right'` (default) or `'left'` */
  textSide?: SelectionTextSide;
  /** Renders bordered card radio container (Figma `outline=true`) */
  outline?: boolean;
  /** Optional leading icon inside `outline` mode */
  iconName?: string;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation Radio button supporting inline and bordered card (`outline`) layouts.
 */
export function Radio({
  id: providedId,
  label,
  description,
  textSide = 'right',
  outline = false,
  iconName,
  disabled = false,
  checked,
  className = '',
  style,
  ...rest
}: RadioProps) {
  const autoId = useId();
  const inputId = providedId ?? autoId;

  return (
    <label
      htmlFor={inputId}
      data-outline={outline ? 'true' : undefined}
      data-checked={checked ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      data-side={textSide}
      className={`archi-selection-control ${className}`.trim()}
      style={style}
    >
      <input
        {...rest}
        id={inputId}
        type="radio"
        disabled={disabled}
        checked={checked}
        className="archi-selection-native"
      />

      <span className="archi-radio-circle" aria-hidden="true">
        <span className="archi-radio-dot" />
      </span>

      {(label || description || iconName) && (
        <span className="archi-selection-text">
          {outline && iconName && (
            <Icon
              name={iconName}
              variant="outlined"
              size={18}
              color="var(--archi-content-icon-body)"
              className="shrink-0"
            />
          )}
          <span className="flex flex-col">
            {label && <span className="text-sm font-medium leading-5">{label}</span>}
            {description && (
              <span className="text-xs leading-4 text-[var(--archi-content-text-caption)]">
                {description}
              </span>
            )}
          </span>
        </span>
      )}
    </label>
  );
}

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  iconName?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Group name shared across radio inputs */
  name?: string;
  /** Selectable radio options */
  options: RadioOption[];
  /** Controlled selected value */
  value?: string;
  /** Uncontrolled initial selected value */
  defaultValue?: string;
  /** Change callback */
  onValueChange?: (value: string) => void;
  /** Bordered card style for each option */
  outline?: boolean;
  /** Axis layout */
  orientation?: 'vertical' | 'horizontal';
  /** Accessible legend/label */
  label?: ReactNode;
  /** Disable all options */
  disabled?: boolean;
  className?: string;
}

/**
 * Accessible `<fieldset>` wrapper managing controlled/uncontrolled `Radio` selection state.
 */
export function RadioGroup({
  name: providedName,
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  outline = false,
  orientation = 'vertical',
  label,
  disabled = false,
  className = '',
}: RadioGroupProps) {
  const autoName = useId();
  const groupName = providedName ?? autoName;
  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? '');
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  return (
    <fieldset className={`border-0 p-0 ${className}`.trim()}>
      {label && (
        <legend className="mb-2 text-xs font-semibold text-[var(--archi-content-text-title)]">
          {label}
        </legend>
      )}
      <div
        className={`flex ${orientation === 'horizontal' ? 'flex-row flex-wrap gap-3' : 'flex-col gap-2'}`}
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={groupName}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            iconName={opt.iconName}
            outline={outline}
            disabled={disabled || opt.disabled}
            checked={currentValue === opt.value}
            onChange={() => {
              if (!isControlled) setUncontrolledValue(opt.value);
              onValueChange?.(opt.value);
            }}
          />
        ))}
      </div>
    </fieldset>
  );
}
