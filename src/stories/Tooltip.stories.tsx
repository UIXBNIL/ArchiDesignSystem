import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Tooltip, type TooltipPlacement, type TooltipTrigger } from '../components/Tooltip';

interface TooltipStoryArgs {
  content: string;
  placement: TooltipPlacement;
  trigger: TooltipTrigger;
  showArrow: boolean;
  maxWidth: number;
  disabled: boolean;
}

function TooltipStoryAdapter(args: TooltipStoryArgs) {
  return (
    <div className="p-12">
      <Tooltip
        content={args.content}
        placement={args.placement}
        trigger={args.trigger}
        showArrow={args.showArrow}
        maxWidth={args.maxWidth}
        disabled={args.disabled}
      >
        <Button intent="neutral" appearance="outline" iconName="info">
          {args.trigger === 'click' ? 'Klik Info (Toggletip)' : 'Arahkan / Fokus ke Sini'}
        </Button>
      </Tooltip>
    </div>
  );
}

const meta: Meta<typeof TooltipStoryAdapter> = {
  title: 'Component/Tooltip',
  component: TooltipStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: TooltipStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            `content="${a.content}"`,
            a.placement !== 'top' ? `placement="${a.placement}"` : null,
            a.trigger !== 'hover' ? `trigger="${a.trigger}"` : null,
            !a.showArrow ? 'showArrow={false}' : null,
            a.maxWidth !== 240 ? `maxWidth={${a.maxWidth}}` : null,
            a.disabled ? 'disabled' : null,
          ].filter(Boolean);

          return `import { Button, Tooltip } from './components';\n\n<Tooltip ${props.join(' ')}>\n  <Button intent="neutral" appearance="outline" iconName="info">Info</Button>\n</Tooltip>`;
        },
      },
    },
  },
  argTypes: {
    content: {
      control: 'text',
      description: 'Teks informasi singkat di dalam bubble tooltip.',
    },
    placement: {
      control: { type: 'inline-radio' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Posisi tooltip relatif terhadap trigger (otomatis flip bila menyentuh tepi viewport).',
    },
    trigger: {
      control: { type: 'inline-radio' },
      options: ['hover', 'click', 'both'],
      description: 'Mode pemicu: `hover` (hover+focus), `click` (toggletip `aria-expanded`), atau `both`.',
    },
    showArrow: {
      control: 'boolean',
      description: 'Tampilkan panah penunjuk arah ke elemen pemicu.',
    },
    maxWidth: {
      control: { type: 'number', min: 120, max: 360, step: 20 },
      description: 'Lebar maksimum tooltip sebelum membungkus teks.',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan kemunculan tooltip.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TooltipStoryAdapter>;

export const Default: Story = {
  args: {
    content: 'Informasi singkat membantu pengguna memahami fungsi kontrol.',
    placement: 'top',
    trigger: 'hover',
    showArrow: true,
    maxWidth: 240,
    disabled: false,
  },
};

export const PlacementsAndTriggers: Story = {
  name: 'Figma Modes: Hover/Tap, Toggletip (Info) & Placements',
  render: () => (
    <div className="w-[680px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-8">
      <div className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Figma Info Trigger — Hover/Focus &amp; Active Toggletip (Tekan Esc untuk menutup)
        </div>
        <div className="flex flex-wrap items-center gap-8 pt-6">
          <Tooltip content="Hover atau fokus untuk melihat detail informasi" placement="top">
            <button
              type="button"
              aria-label="Informasi tambahan (Hover)"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-text-title)] hover:bg-[var(--archi-background-neutral-fainted)] focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand-strong)]"
            >
              <Icon name="info" variant="outlined" size={22} color="currentColor" />
            </button>
          </Tooltip>

          <Tooltip
            content="Toggletip aktif saat diklik/tap atau fokus. Cocok untuk penjelasan kebijakan atau rumus biaya."
            trigger="click"
            placement="top"
          >
            <button
              type="button"
              aria-label="Buka penjelasan (Toggletip)"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-[var(--archi-stroke-neutral)] text-[var(--archi-content-text-brand-strong)] hover:bg-[var(--archi-background-brand-muted)] focus-visible:outline-2 focus-visible:outline-[var(--archi-stroke-brand-strong)]"
            >
              <Icon name="info" variant="outlined" size={20} color="currentColor" />
            </button>
          </Tooltip>
        </div>
      </div>

      <div className="space-y-2 border-t border-[var(--archi-stroke-neutral)] pt-5">
        <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
          Four Placements (Top, Bottom, Left, Right + Viewport Edge Auto-Flip)
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 py-8">
          {(['top', 'bottom', 'left', 'right'] as TooltipPlacement[]).map((pos) => (
            <Tooltip key={pos} content={`Posisi ${pos.toUpperCase()}`} placement={pos}>
              <Button intent="neutral" appearance="outline" size="sm">
                {pos.toUpperCase()}
              </Button>
            </Tooltip>
          ))}
        </div>
      </div>
    </div>
  ),
};
