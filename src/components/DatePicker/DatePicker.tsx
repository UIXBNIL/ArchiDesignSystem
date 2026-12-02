import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { FieldShell, type FieldState } from '../Input/FieldShell';

export type DatePickerMode = 'single' | 'range';
export type DatePickerLayout = 'desktop' | 'mobile';

export interface DateRangeValue {
  start?: string;
  end?: string;
}

export interface DatePickerProps {
  /** Selection mode: `'single'` (YYYY-MM-DD) or `'range'` ({ start, end }) */
  mode?: DatePickerMode;
  /** Controlled single ISO date string (`YYYY-MM-DD`) */
  value?: string;
  /** Uncontrolled initial single ISO date string */
  defaultValue?: string;
  /** Controlled range value (`{ start, end }`) */
  rangeValue?: DateRangeValue;
  /** Uncontrolled initial range value */
  defaultRangeValue?: DateRangeValue;
  /** Change callback in `single` mode */
  onChange?: (date: string) => void;
  /** Change callback in `range` mode */
  onRangeChange?: (range: DateRangeValue) => void;
  /** Enables HH:MM time selector footer (Figma `date-time-picker`) */
  showTime?: boolean;
  /** Controlled 24h time string (`HH:MM`) when `showTime` is true */
  timeValue?: string;
  /** Uncontrolled initial time (`HH:MM`, defaults to `'09:00'`) */
  defaultTimeValue?: string;
  /** Callback when time changes */
  onTimeChange?: (time: string) => void;
  /** Calendar presentation density: Figma `desktop=true` vs `desktop=false` (`mobile`) */
  layout?: DatePickerLayout;
  /** Renders calendar panel directly without popover trigger */
  inline?: boolean;
  /** Field label when rendered as input popover */
  label?: ReactNode;
  /** Input placeholder when no date selected */
  placeholder?: string;
  /** Helper caption under trigger input */
  helperText?: ReactNode;
  /** Validation feedback message */
  statusMessage?: ReactNode;
  /** Field validation state */
  state?: FieldState;
  /** Minimum selectable ISO date (`YYYY-MM-DD`) */
  minDate?: string;
  /** Maximum selectable ISO date (`YYYY-MM-DD`) */
  maxDate?: string;
  /** Highlighted ISO dates displaying the 4×4 Archi event dot indicator */
  markedDates?: string[];
  /** Locale used for month/weekday labels (defaults to `'id-ID'`) */
  locale?: string;
  /** Disables date selection */
  disabled?: boolean;
  /** Wrapper CSS classes */
  className?: string;
  /** Inline CSS styles on calendar panel */
  style?: CSSProperties;
}

interface ParsedDate {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function parseIsoDate(iso?: string): ParsedDate | null {
  if (!iso) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function formatReadableDate(iso: string, locale: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;
  const dateObj = new Date(parsed.year, parsed.month - 1, parsed.day);
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(dateObj);
}

const WEEKDAY_LABELS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

/**
 * Archi Foundation DatePicker & DateTimePicker supporting timezone-safe ISO calendar dates,
 * single/range selection, weekend/selected/dot states, desktop/mobile density, and popover mode.
 */
export function DatePicker({
  mode = 'single',
  value: controlledValue,
  defaultValue = '',
  rangeValue: controlledRange,
  defaultRangeValue = {},
  onChange,
  onRangeChange,
  showTime = false,
  timeValue: controlledTime,
  defaultTimeValue = '09:00',
  onTimeChange,
  layout = 'desktop',
  inline = false,
  label,
  placeholder = 'Pilih tanggal',
  helperText,
  statusMessage,
  state = 'default',
  minDate,
  maxDate,
  markedDates = [],
  locale = 'id-ID',
  disabled = false,
  className = '',
  style,
}: DatePickerProps) {
  const inputId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const isControlledSingle = controlledValue !== undefined;
  const isControlledRange = controlledRange !== undefined;
  const isControlledTime = controlledTime !== undefined;

  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [uncontrolledRange, setUncontrolledRange] = useState<DateRangeValue>(defaultRangeValue);
  const [uncontrolledTime, setUncontrolledTime] = useState(defaultTimeValue);
  const [open, setOpen] = useState(false);

  const selectedSingle = isControlledSingle ? controlledValue : uncontrolledValue;
  const selectedRange = isControlledRange ? controlledRange : uncontrolledRange;
  const activeTime = isControlledTime ? controlledTime : uncontrolledTime;

  const seedParsed =
    parseIsoDate(mode === 'range' ? selectedRange.start : selectedSingle) ??
    parseIsoDate(getTodayIso())!;

  const [viewYear, setViewYear] = useState(seedParsed.year);
  const [viewMonth, setViewMonth] = useState(seedParsed.month);

  useEffect(() => {
    if (inline || !open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [inline, open]);

  const todayIso = getTodayIso();
  const markedSet = new Set(markedDates);

  const monthTitle = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(viewYear, viewMonth - 1, 1));

  const shiftMonth = (delta: number) => {
    let nextMonth = viewMonth + delta;
    let nextYear = viewYear;
    while (nextMonth < 1) {
      nextMonth += 12;
      nextYear -= 1;
    }
    while (nextMonth > 12) {
      nextMonth -= 12;
      nextYear += 1;
    }
    setViewMonth(nextMonth);
    setViewYear(nextYear);
  };

  const firstWeekday = new Date(viewYear, viewMonth - 1, 1).getDay(); // 0 = Sun
  const totalDays = daysInMonth(viewYear, viewMonth);
  const prevMonthYear = viewMonth === 1 ? viewYear - 1 : viewYear;
  const prevMonthNum = viewMonth === 1 ? 12 : viewMonth - 1;
  const prevMonthTotalDays = daysInMonth(prevMonthYear, prevMonthNum);

  interface CalendarCell {
    iso: string;
    day: number;
    outside: boolean;
    weekdayIdx: number;
  }

  const cells: CalendarCell[] = [];
  for (let i = firstWeekday - 1; i >= 0; i -= 1) {
    const day = prevMonthTotalDays - i;
    const iso = toIsoDate(prevMonthYear, prevMonthNum, day);
    cells.push({ iso, day, outside: true, weekdayIdx: cells.length % 7 });
  }
  for (let d = 1; d <= totalDays; d += 1) {
    const iso = toIsoDate(viewYear, viewMonth, d);
    cells.push({ iso, day: d, outside: false, weekdayIdx: cells.length % 7 });
  }
  const nextMonthYear = viewMonth === 12 ? viewYear + 1 : viewYear;
  const nextMonthNum = viewMonth === 12 ? 1 : viewMonth + 1;
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const iso = toIsoDate(nextMonthYear, nextMonthNum, nextDay);
    cells.push({ iso, day: nextDay, outside: true, weekdayIdx: cells.length % 7 });
    nextDay += 1;
  }

  const handleDaySelect = (iso: string) => {
    if (disabled) return;
    if (mode === 'single') {
      if (!isControlledSingle) setUncontrolledValue(iso);
      onChange?.(iso);
      if (!inline && !showTime && layout === 'desktop') {
        setOpen(false);
      }
      return;
    }

    const { start, end } = selectedRange;
    let nextRange: DateRangeValue;
    if (!start || (start && end)) {
      nextRange = { start: iso, end: undefined };
    } else if (iso < start) {
      nextRange = { start: iso, end: start };
    } else {
      nextRange = { start, end: iso };
    }

    if (!isControlledRange) setUncontrolledRange(nextRange);
    onRangeChange?.(nextRange);
  };

  const displaySummary =
    mode === 'range'
      ? selectedRange.start
        ? `${formatReadableDate(selectedRange.start, locale)}${
            selectedRange.end ? ` – ${formatReadableDate(selectedRange.end, locale)}` : ''
          }`
        : ''
      : selectedSingle
        ? `${formatReadableDate(selectedSingle, locale)}${showTime ? ` • ${activeTime}` : ''}`
        : '';

  const calendarPanel = (
    <div
      role="dialog"
      aria-label="Pemilih tanggal"
      data-layout={layout}
      className={`archi-datepicker-panel ${className}`.trim()}
      style={style}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Bulan sebelumnya"
          onClick={() => shiftMonth(-1)}
          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-text-title)] hover:bg-[var(--archi-background-neutral-fainted)] focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand-strong)]"
        >
          <Icon name="chevron_left" variant="outlined" size={18} color="currentColor" />
        </button>

        <span className="text-sm font-semibold capitalize text-[var(--archi-content-text-title)]">
          {monthTitle}
        </span>

        <button
          type="button"
          aria-label="Bulan berikutnya"
          onClick={() => shiftMonth(1)}
          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-text-title)] hover:bg-[var(--archi-background-neutral-fainted)] focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand-strong)]"
        >
          <Icon name="chevron_right" variant="outlined" size={18} color="currentColor" />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 text-center" role="row">
        {WEEKDAY_LABELS_ID.map((wd, idx) => (
          <div
            key={wd}
            className={`py-1 text-[11px] font-semibold ${
              idx === 0 || idx === 6
                ? 'text-[var(--archi-content-text-danger)]'
                : 'text-[var(--archi-content-text-caption)]'
            }`}
          >
            {wd}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-0.5" role="grid" aria-label={monthTitle}>
        {cells.map((cell) => {
          const isOutOfBounds =
            Boolean(minDate && cell.iso < minDate) || Boolean(maxDate && cell.iso > maxDate);
          const isCellDisabled = disabled || isOutOfBounds;
          const isWeekend = cell.weekdayIdx === 0 || cell.weekdayIdx === 6;

          const isSelectedSingle = mode === 'single' && selectedSingle === cell.iso;
          const isRangeStart = mode === 'range' && selectedRange.start === cell.iso;
          const isRangeEnd = mode === 'range' && selectedRange.end === cell.iso;
          const isSelected = isSelectedSingle || isRangeStart || isRangeEnd;
          const isInRange =
            mode === 'range' &&
            Boolean(selectedRange.start && selectedRange.end) &&
            cell.iso > selectedRange.start! &&
            cell.iso < selectedRange.end!;

          const rangeEdge =
            isRangeStart && !isRangeEnd && selectedRange.end
              ? 'start'
              : isRangeEnd && !isRangeStart
                ? 'end'
                : undefined;

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={isCellDisabled}
              aria-label={formatReadableDate(cell.iso, locale)}
              aria-pressed={isSelected}
              data-outside={cell.outside ? 'true' : undefined}
              data-weekend={isWeekend ? 'true' : undefined}
              data-selected={isSelected ? 'true' : undefined}
              data-in-range={isInRange ? 'true' : undefined}
              data-range-edge={rangeEdge}
              data-today={cell.iso === todayIso ? 'true' : undefined}
              onClick={() => handleDaySelect(cell.iso)}
              className="archi-datepicker-day"
            >
              <span>{cell.day}</span>
              {markedSet.has(cell.iso) && (
                <span className="archi-datepicker-dot" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {showTime && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--archi-stroke-neutral)] pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--archi-content-text-body)]">
            <Icon name="schedule" variant="outlined" size={16} color="currentColor" />
            <span>Waktu</span>
          </span>
          <input
            type="time"
            aria-label="Pilih waktu"
            value={activeTime}
            disabled={disabled}
            onChange={(e) => {
              const nextTime = e.currentTarget.value;
              if (!isControlledTime) setUncontrolledTime(nextTime);
              onTimeChange?.(nextTime);
            }}
            className="rounded-[var(--archi-rounded-md)] border border-[var(--archi-stroke-neutral-strong)] px-2 py-1 text-xs font-semibold text-[var(--archi-content-text-title)]"
          />
        </div>
      )}

      {(layout === 'mobile' || mode === 'range' || showTime || !inline) && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--archi-stroke-neutral)] pt-3">
          <Button
            variant="formal"
            intent="neutral"
            appearance="filled"
            size="sm"
            onClick={() => {
              const parsedToday = parseIsoDate(todayIso)!;
              setViewYear(parsedToday.year);
              setViewMonth(parsedToday.month);
              if (mode === 'single') {
                handleDaySelect(todayIso);
              }
            }}
          >
            Hari Ini
          </Button>

          {!inline && (
            <Button
              variant="formal"
              intent="primary"
              appearance="filled"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Terapkan
            </Button>
          )}
        </div>
      )}
    </div>
  );

  if (inline) return calendarPanel;

  return (
    <div ref={wrapperRef} className="relative inline-block w-full max-w-[355px]">
      <FieldShell
        inputId={inputId}
        label={label}
        helperText={helperText}
        helperId={`${inputId}-helper`}
        statusMessage={statusMessage}
        statusId={`${inputId}-status`}
        state={state}
        disabled={disabled}
        fullWidth
      >
        <button
          id={inputId}
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-appearance="outline"
          data-state={state}
          data-disabled={disabled ? 'true' : undefined}
          onClick={() => setOpen((o) => !o)}
          className="archi-field-control min-h-[40px] cursor-pointer px-3 text-left text-sm disabled:cursor-not-allowed"
        >
          <span
            className={`min-w-0 flex-1 truncate ${
              displaySummary
                ? 'text-[var(--archi-content-text-title)]'
                : 'text-[var(--archi-content-text-caption)]'
            }`}
          >
            {displaySummary || placeholder}
          </span>
          <Icon
            name="calendar_today"
            variant="outlined"
            size={18}
            color="var(--archi-content-icon-body)"
          />
        </button>
      </FieldShell>

      {open && <div className="absolute left-0 top-[calc(100%+6px)] z-50">{calendarPanel}</div>}
    </div>
  );
}
