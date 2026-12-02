import { useId, useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react';

export type SwitchLabelSide = 'right' | 'left';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'style'> {
  /** Visible toggle label */
  label?: ReactNode;
  /** Places label on `'right'` (`variant=right`) or `'left'` (`variant=left`) */
  labelSide?: SwitchLabelSide;
  /** Controlled checked state (`on=true|false`) */
  checked?: boolean;
  /** Initial uncontrolled checked state */
  defaultChecked?: boolean;
  /** Callback fired with next boolean state */
  onCheckedChange?: (checked: boolean) => void;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation binary on/off Switch (`20px` track, `variant=left|right`, `disable`)
 * built on a native accessible `<input type="checkbox" role="switch">`.
 */
export function Switch({
  id: providedId,
  label,
  labelSide = 'right',
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  onChange,
  disabled = false,
  className = '',
  style,
  ...rest
}: SwitchProps) {
  const autoId = useId();
  const inputId = providedId ?? autoId;
  const isControlled = controlledChecked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

  return (
    <label
      htmlFor={inputId}
      data-side={labelSide}
      data-checked={isChecked ? 'true' : 'false'}
      data-disabled={disabled ? 'true' : undefined}
      className={`archi-switch-control ${className}`.trim()}
      style={style}
    >
      <input
        {...rest}
        id={inputId}
        type="checkbox"
        role="switch"
        aria-checked={isChecked}
        checked={isChecked}
        disabled={disabled}
        onChange={(e) => {
          const next = e.currentTarget.checked;
          if (!isControlled) setUncontrolledChecked(next);
          onCheckedChange?.(next);
          onChange?.(e);
        }}
        className="archi-selection-native"
      />
      <span className="archi-switch-track" aria-hidden="true">
        <span className="archi-switch-thumb" />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
