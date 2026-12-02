import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, type SwitchLabelSide } from '../components/Switch';

interface SwitchStoryArgs {
  label: string;
  labelSide: SwitchLabelSide;
  checked: boolean;
  disabled: boolean;
}

function SwitchStoryAdapter(args: SwitchStoryArgs) {
  const [on, setOn] = useState(args.checked);

  return (
    <Switch
      label={args.label}
      labelSide={args.labelSide}
      checked={on}
      onCheckedChange={setOn}
      disabled={args.disabled}
    />
  );
}

const meta: Meta<typeof SwitchStoryAdapter> = {
  title: 'Component/Switch',
  component: SwitchStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: SwitchStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            `label="${a.label}"`,
            a.labelSide !== 'right' ? `labelSide="${a.labelSide}"` : null,
            a.checked ? 'defaultChecked' : null,
            a.disabled ? 'disabled' : null,
          ].filter(Boolean);

          return `import { Switch } from './components';\n\n<Switch ${props.join(' ')} />`;
        },
      },
    },
  },
  argTypes: {
    labelSide: {
      control: { type: 'inline-radio' },
      options: ['right', 'left'],
      description: 'Varian Figma `variant=right` atau `variant=left`.',
    },
    checked: {
      control: 'boolean',
      description: 'Status awal sakelar (`on=true|false`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Status nonaktif (`disable=true|false`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SwitchStoryAdapter>;

export const Default: Story = {
  args: {
    label: 'Aktifkan Notifikasi',
    labelSide: 'right',
    checked: true,
    disabled: false,
  },
};

export const AllStates: Story = {
  name: 'Figma Variants: Left, Right, On, Off & Disabled',
  render: () => (
    <div className="flex w-[420px] max-w-full flex-col gap-4 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Switch label="Kanan (Off)" labelSide="right" />
        <Switch label="Kanan (On)" labelSide="right" defaultChecked />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--archi-stroke-neutral)] pt-4">
        <Switch label="Kiri (Off)" labelSide="left" />
        <Switch label="Kiri (On)" labelSide="left" defaultChecked />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--archi-stroke-neutral)] pt-4">
        <Switch label="Disabled Off" disabled />
        <Switch label="Disabled On" defaultChecked disabled />
      </div>
    </div>
  ),
};
