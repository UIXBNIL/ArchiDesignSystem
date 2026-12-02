import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DatePicker,
  type DatePickerLayout,
  type DatePickerMode,
  type DateRangeValue,
} from '../components/DatePicker';

interface DatePickerStoryArgs {
  mode: DatePickerMode;
  layout: DatePickerLayout;
  inline: boolean;
  showTime: boolean;
  showMarkedDates: boolean;
  disabled: boolean;
  label: string;
}

const SAMPLE_MARKED_DATES = ['2026-12-05', '2026-12-12', '2026-12-20'];

function DatePickerStoryAdapter(args: DatePickerStoryArgs) {
  const [date, setDate] = useState('2026-12-10');
  const [range, setRange] = useState<DateRangeValue>({
    start: '2026-12-08',
    end: '2026-12-14',
  });
  const [time, setTime] = useState('09:30');

  return (
    <div className={args.inline ? '' : 'min-h-[380px] w-[320px]'}>
      <DatePicker
        mode={args.mode}
        layout={args.layout}
        inline={args.inline}
        showTime={args.showTime}
        value={args.mode === 'single' ? date : undefined}
        onChange={setDate}
        rangeValue={args.mode === 'range' ? range : undefined}
        onRangeChange={setRange}
        timeValue={time}
        onTimeChange={setTime}
        markedDates={args.showMarkedDates ? SAMPLE_MARKED_DATES : []}
        disabled={args.disabled}
        label={args.label}
      />
      <p className="mt-2 text-xs text-[var(--archi-content-text-caption)]">
        Nilai ISO:{' '}
        <code>
          {args.mode === 'single'
            ? `${date}${args.showTime ? ` ${time}` : ''}`
            : `${range.start ?? '-'} s.d. ${range.end ?? '-'}`}
        </code>
      </p>
    </div>
  );
}

const meta: Meta<typeof DatePickerStoryAdapter> = {
  title: 'Component/DatePicker',
  component: DatePickerStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: DatePickerStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.mode !== 'single' ? `mode="${a.mode}"` : null,
            a.layout !== 'desktop' ? `layout="${a.layout}"` : null,
            a.inline ? 'inline' : `label="${a.label}"`,
            a.showTime ? 'showTime' : null,
            a.showMarkedDates ? 'markedDates={markedDates}' : null,
            a.disabled ? 'disabled' : null,
          ].filter(Boolean);

          const propBlock = props.length > 0 ? `\n  ${props.join('\n  ')}` : '';
          return `import { DatePicker } from './components';\n\n<DatePicker${propBlock}\n/>`;
        },
      },
    },
  },
  argTypes: {
    mode: {
      control: { type: 'inline-radio' },
      options: ['single', 'range'],
      description: 'Mode pemilihan tanggal tunggal atau rentang (`start` – `end`).',
    },
    layout: {
      control: { type: 'inline-radio' },
      options: ['desktop', 'mobile'],
      description: 'Varian kepadatan Figma (`desktop=true` vs `desktop=false` / mobile).',
    },
    inline: {
      control: 'boolean',
      description: 'Render kalender langsung atau sebagai popover di bawah input.',
    },
    showTime: {
      control: 'boolean',
      description: 'Aktifkan pemilih waktu jam:menit (Figma `date-time-picker`).',
    },
    showMarkedDates: {
      control: 'boolean',
      description: 'Tampilkan indikator dot 4×4 pada tanggal bertanda khusus.',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan pemilihan tanggal.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DatePickerStoryAdapter>;

export const Default: Story = {
  args: {
    mode: 'single',
    layout: 'desktop',
    inline: true,
    showTime: false,
    showMarkedDates: true,
    disabled: false,
    label: 'Tanggal Pelaksanaan',
  },
};

export const DesktopMobileAndRange: Story = {
  name: 'Figma Variants: Single, Range, DateTime & Popover Input',
  render: () => {
    const [single, setSingle] = useState('2026-12-10');
    const [range, setRange] = useState<DateRangeValue>({
      start: '2026-12-08',
      end: '2026-12-15',
    });

    return (
      <div className="flex w-[740px] max-w-full flex-wrap items-start gap-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Single + Event Dots (`300px`)
          </div>
          <DatePicker
            inline
            value={single}
            onChange={setSingle}
            markedDates={['2026-12-05', '2026-12-10', '2026-12-21']}
          />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Date Range + Time (`desktop=false`)
          </div>
          <DatePicker
            inline
            mode="range"
            layout="mobile"
            showTime
            rangeValue={range}
            onRangeChange={setRange}
          />
        </div>

        <div className="w-full border-t border-[var(--archi-stroke-neutral)] pt-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
            Popover Field Trigger
          </div>
          <DatePicker
            label="Jadwal Kickoff"
            value={single}
            onChange={setSingle}
            showTime
            helperText="Klik kolom untuk membuka kalender."
          />
        </div>
      </div>
    );
  },
};
