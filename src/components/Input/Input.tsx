import {
  useId,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { Icon } from '../Icon';
import {
  FIELD_SIZE_SPECS,
  FieldShell,
  type FieldAppearance,
  type FieldState,
  type FieldSize,
} from './FieldShell';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'className' | 'style'> {
  /** Field label rendered above the control (or floating when `floatingLabel` is true) */
  label?: ReactNode;
  /** Optional hint text displayed next to label when not required */
  optionalText?: string;
  /** Surface style: `'outline'` (default bordered) or `'filled'` */
  appearance?: FieldAppearance;
  /** Control height tier: `'lg'` (44px), `'md'` (40px default), `'sm'` (36px) */
  size?: FieldSize;
  /** Enables Material-style elevated floating label (Figma `material=true`) */
  floatingLabel?: boolean;
  /** Visual validation / feedback state */
  state?: FieldState;
  /** Helper caption rendered beneath field when no status message is active */
  helperText?: ReactNode;
  /** Status or error feedback shown with semantic color and icon */
  statusMessage?: ReactNode;
  /** Leading Material outlined icon name */
  iconName?: string;
  /** Custom leading prefix element */
  prefix?: ReactNode;
  /** Trailing Material outlined icon name */
  endIconName?: string;
  /** Custom trailing suffix element */
  suffix?: ReactNode;
  /** Shows loading spinner in trailing slot */
  loading?: boolean;
  /** Shows clear (`×`) button when value is non-empty and enabled */
  clearable?: boolean;
  /** Callback fired when clear button is clicked */
  onClear?: () => void;
  /** Stretches field to full parent container width */
  fullWidth?: boolean;
  /** Additional wrapper CSS classes */
  className?: string;
  /** Inline wrapper CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation single-line Input supporting `outline` & `filled` surfaces, 3 sizes,
 * floating labels, password visibility toggle, clearable trigger, loading spinner, and
 * synchronized `aria-invalid` / `:user-invalid` validation semantics.
 */
export function Input({
  id: providedId,
  label,
  optionalText,
  appearance = 'outline',
  size = 'md',
  floatingLabel = false,
  state = 'default',
  helperText,
  statusMessage,
  iconName,
  prefix,
  endIconName,
  suffix,
  loading = false,
  clearable = false,
  onClear,
  type = 'text',
  required = false,
  disabled = false,
  value,
  defaultValue,
  fullWidth = false,
  className = '',
  style,
  onInvalid,
  onBlur,
  onChange,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = providedId ?? autoId;
  const helperId = `${inputId}-helper`;
  const statusId = `${inputId}-status`;

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [userInvalid, setUserInvalid] = useState(false);

  const effectiveState: FieldState = state === 'default' && userInvalid ? 'error' : state;
  const isError = effectiveState === 'error';
  const sizeSpec = FIELD_SIZE_SPECS[size];

  const isPassword = type === 'password';
  const resolvedType = isPassword ? (passwordVisible ? 'text' : 'password') : type;
  const hasValue =
    value !== undefined ? String(value).length > 0 : String(defaultValue ?? '').length > 0;

  const describedBy =
    [statusMessage ? statusId : helperText ? helperId : undefined, rest['aria-describedby']]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <FieldShell
      inputId={inputId}
      label={floatingLabel ? undefined : label}
      required={required}
      optionalText={optionalText}
      helperText={helperText}
      helperId={helperId}
      statusMessage={statusMessage}
      statusId={statusId}
      state={effectiveState}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        data-appearance={appearance}
        data-state={effectiveState}
        data-disabled={disabled ? 'true' : undefined}
        data-floating={floatingLabel && label ? 'true' : undefined}
        className="archi-field-control"
        style={{
          minHeight: floatingLabel && label ? '50px' : sizeSpec.height,
          paddingInline: sizeSpec.paddingX,
          fontSize: sizeSpec.fontSize,
          lineHeight: sizeSpec.lineHeight,
          ...style,
        }}
      >
        {prefix ?? (iconName ? (
          <Icon
            name={iconName}
            variant="outlined"
            size={sizeSpec.iconSize}
            color="var(--archi-content-icon-body)"
            className="shrink-0"
          />
        ) : null)}

        <div className="relative flex min-w-0 flex-1 flex-col justify-center">
          {floatingLabel && label && (
            <label htmlFor={inputId} className="archi-field-floating-label">
              {label}
              {required && <span className="text-[var(--archi-content-text-danger)]"> *</span>}
            </label>
          )}
          <input
            {...rest}
            id={inputId}
            type={resolvedType}
            required={required}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={isError ? 'true' : 'false'}
            aria-describedby={describedBy}
            onInvalid={(e) => {
              setUserInvalid(true);
              onInvalid?.(e);
            }}
            onBlur={(e) => {
              setUserInvalid(e.currentTarget.matches(':user-invalid'));
              onBlur?.(e);
            }}
            onChange={(e) => {
              if (userInvalid && e.currentTarget.validity.valid) {
                setUserInvalid(false);
              }
              onChange?.(e);
            }}
            className="archi-field-input"
          />
        </div>

        {loading && (
          <span
            className="archi-button-spinner text-[var(--archi-content-text-brand)]"
            style={{ width: '16px', height: '16px' }}
            aria-label="Memuat"
          />
        )}

        {!loading && clearable && hasValue && !disabled && onClear && (
          <button
            type="button"
            aria-label="Hapus teks"
            onClick={onClear}
            className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-icon-body)] hover:bg-[var(--archi-background-neutral-fainted)]"
          >
            <Icon name="close" variant="outlined" size={16} color="currentColor" />
          </button>
        )}

        {!loading && isPassword && (
          <button
            type="button"
            aria-label={passwordVisible ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
            aria-pressed={passwordVisible}
            disabled={disabled}
            onClick={() => setPasswordVisible((prev) => !prev)}
            className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-icon-body)] hover:bg-[var(--archi-background-neutral-fainted)] disabled:cursor-not-allowed"
          >
            <Icon
              name={passwordVisible ? 'visibility_off' : 'visibility'}
              variant="outlined"
              size={18}
              color="currentColor"
            />
          </button>
        )}

        {!loading && !isPassword && (suffix ?? (endIconName ? (
          <Icon
            name={endIconName}
            variant="outlined"
            size={sizeSpec.iconSize}
            color="var(--archi-content-icon-body)"
            className="shrink-0"
          />
        ) : null))}
      </div>
    </FieldShell>
  );
}

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className' | 'style'> {
  /** Field label */
  label?: ReactNode;
  /** Optional hint text next to label */
  optionalText?: string;
  /** Surface appearance (`outline` or `filled`) */
  appearance?: FieldAppearance;
  /** Validation / feedback state */
  state?: FieldState;
  /** Supporting helper text */
  helperText?: ReactNode;
  /** Status or error message */
  statusMessage?: ReactNode;
  /** Displays current/max character counter beneath textarea when `maxLength` is set */
  showCount?: boolean;
  /** Stretches field horizontally */
  fullWidth?: boolean;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation multiline Textarea supporting `outline` / `filled` surfaces,
 * live character counter, and accessible error synchronization.
 */
export function Textarea({
  id: providedId,
  label,
  optionalText,
  appearance = 'outline',
  state = 'default',
  helperText,
  statusMessage,
  showCount = false,
  maxLength,
  rows = 3,
  required = false,
  disabled = false,
  value,
  defaultValue,
  fullWidth = false,
  className = '',
  style,
  onInvalid,
  onBlur,
  onChange,
  ...rest
}: TextareaProps) {
  const autoId = useId();
  const textareaId = providedId ?? autoId;
  const helperId = `${textareaId}-helper`;
  const statusId = `${textareaId}-status`;

  const [userInvalid, setUserInvalid] = useState(false);
  const [uncontrolledLength, setUncontrolledLength] = useState(
    String(defaultValue ?? '').length,
  );

  const effectiveState: FieldState = state === 'default' && userInvalid ? 'error' : state;
  const isError = effectiveState === 'error';
  const charCount = value !== undefined ? String(value).length : uncontrolledLength;

  const describedBy =
    [statusMessage ? statusId : helperText ? helperId : undefined, rest['aria-describedby']]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <FieldShell
      inputId={textareaId}
      label={label}
      required={required}
      optionalText={optionalText}
      helperText={helperText}
      helperId={helperId}
      statusMessage={statusMessage}
      statusId={statusId}
      state={effectiveState}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        data-appearance={appearance}
        data-state={effectiveState}
        data-disabled={disabled ? 'true' : undefined}
        className="archi-field-control archi-field-control-textarea"
        style={style}
      >
        <textarea
          {...rest}
          id={textareaId}
          rows={rows}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={isError ? 'true' : 'false'}
          aria-describedby={describedBy}
          onInvalid={(e) => {
            setUserInvalid(true);
            onInvalid?.(e);
          }}
          onBlur={(e) => {
            setUserInvalid(e.currentTarget.matches(':user-invalid'));
            onBlur?.(e);
          }}
          onChange={(e) => {
            setUncontrolledLength(e.currentTarget.value.length);
            if (userInvalid && e.currentTarget.validity.valid) {
              setUserInvalid(false);
            }
            onChange?.(e);
          }}
          className="archi-field-input archi-field-textarea"
        />
      </div>
      {showCount && (
        <div className="mt-1 text-right text-[11px] text-[var(--archi-content-text-caption)]">
          {charCount}
          {maxLength != null ? ` / ${maxLength}` : ''}
        </div>
      )}
    </FieldShell>
  );
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'className' | 'style'> {
  /** Select options list (or provide `<option>` children manually) */
  options?: SelectOption[];
  /** Placeholder prompt option disabled by default */
  placeholder?: string;
  /** Field label */
  label?: ReactNode;
  /** Optional text hint */
  optionalText?: string;
  /** Surface style (`outline` or `filled`) */
  appearance?: FieldAppearance;
  /** Height scale (`lg`, `md`, `sm`) */
  size?: FieldSize;
  /** Semantic status state */
  state?: FieldState;
  /** Helper caption */
  helperText?: ReactNode;
  /** Status/error feedback */
  statusMessage?: ReactNode;
  /** Shows loading spinner instead of chevron */
  loading?: boolean;
  /** Leading Material outlined icon name */
  iconName?: string;
  /** Expands horizontally */
  fullWidth?: boolean;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

/**
 * Archi Foundation native accessible Select dropdown matching Figma `type / select` states.
 */
export function Select({
  id: providedId,
  options,
  placeholder,
  children,
  label,
  optionalText,
  appearance = 'outline',
  size = 'md',
  state = 'default',
  helperText,
  statusMessage,
  loading = false,
  iconName,
  required = false,
  disabled = false,
  fullWidth = false,
  className = '',
  style,
  onInvalid,
  onBlur,
  onChange,
  ...rest
}: SelectProps) {
  const autoId = useId();
  const selectId = providedId ?? autoId;
  const helperId = `${selectId}-helper`;
  const statusId = `${selectId}-status`;

  const [userInvalid, setUserInvalid] = useState(false);
  const effectiveState: FieldState = state === 'default' && userInvalid ? 'error' : state;
  const isError = effectiveState === 'error';
  const sizeSpec = FIELD_SIZE_SPECS[size];

  const describedBy =
    [statusMessage ? statusId : helperText ? helperId : undefined, rest['aria-describedby']]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <FieldShell
      inputId={selectId}
      label={label}
      required={required}
      optionalText={optionalText}
      helperText={helperText}
      helperId={helperId}
      statusMessage={statusMessage}
      statusId={statusId}
      state={effectiveState}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        data-appearance={appearance}
        data-state={effectiveState}
        data-disabled={disabled ? 'true' : undefined}
        className="archi-field-control"
        style={{
          minHeight: sizeSpec.height,
          paddingInline: sizeSpec.paddingX,
          fontSize: sizeSpec.fontSize,
          lineHeight: sizeSpec.lineHeight,
          ...style,
        }}
      >
        {iconName && (
          <Icon
            name={iconName}
            variant="outlined"
            size={sizeSpec.iconSize}
            color="var(--archi-content-icon-body)"
            className="shrink-0"
          />
        )}

        <select
          {...rest}
          id={selectId}
          required={required}
          disabled={disabled}
          aria-invalid={isError ? 'true' : 'false'}
          aria-describedby={describedBy}
          onInvalid={(e) => {
            setUserInvalid(true);
            onInvalid?.(e);
          }}
          onBlur={(e) => {
            setUserInvalid(e.currentTarget.matches(':user-invalid'));
            onBlur?.(e);
          }}
          onChange={(e) => {
            if (userInvalid && e.currentTarget.validity.valid) {
              setUserInvalid(false);
            }
            onChange?.(e);
          }}
          className="archi-field-input archi-field-select"
        >
          {placeholder && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        {loading ? (
          <span
            className="archi-button-spinner text-[var(--archi-content-text-brand)]"
            style={{ width: '16px', height: '16px' }}
            aria-label="Memuat opsi"
          />
        ) : (
          <Icon
            name="keyboard_arrow_down"
            variant="outlined"
            size={sizeSpec.iconSize}
            color="var(--archi-content-icon-body)"
            className="pointer-events-none shrink-0"
          />
        )}
      </div>
    </FieldShell>
  );
}
