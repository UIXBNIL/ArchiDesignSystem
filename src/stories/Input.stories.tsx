import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Checkbox,
  FileUpload,
  Input,
  RadioGroup,
  Select,
  Textarea,
  type FieldAppearance,
  type FieldSize,
  type FieldState,
} from '../components/Input';

interface InputStoryArgs {
  label: string;
  placeholder: string;
  appearance: FieldAppearance;
  size: FieldSize;
  state: FieldState;
  type: 'text' | 'password' | 'email';
  floatingLabel: boolean;
  showIcon: boolean;
  clearable: boolean;
  loading: boolean;
  required: boolean;
  disabled: boolean;
  helperText: string;
  statusMessage: string;
}

const ALL_STATES: { key: FieldState; msg?: string }[] = [
  { key: 'default' },
  { key: 'success', msg: 'Email tersedia' },
  { key: 'warning', msg: 'Format hampir penuh' },
  { key: 'error', msg: 'Wajib diisi dengan benar' },
  { key: 'info', msg: 'Gunakan minimal 8 karakter' },
  { key: 'verified', msg: 'Terverifikasi sistem' },
];

function InputStoryAdapter(args: InputStoryArgs) {
  const [val, setVal] = useState('');

  return (
    <div className="w-[360px]">
      <Input
        label={args.label}
        placeholder={args.placeholder}
        appearance={args.appearance}
        size={args.size}
        state={args.state}
        type={args.type}
        floatingLabel={args.floatingLabel}
        iconName={args.showIcon ? 'search' : undefined}
        clearable={args.clearable}
        onClear={() => setVal('')}
        loading={args.loading}
        required={args.required}
        disabled={args.disabled}
        value={val}
        onChange={(e) => setVal(e.currentTarget.value)}
        helperText={args.helperText || undefined}
        statusMessage={args.state !== 'default' ? args.statusMessage || undefined : undefined}
      />
    </div>
  );
}

const meta: Meta<typeof InputStoryAdapter> = {
  title: 'Component/Input',
  component: InputStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: InputStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            `label="${a.label}"`,
            `placeholder="${a.placeholder}"`,
            a.appearance !== 'outline' ? `appearance="${a.appearance}"` : null,
            a.size !== 'md' ? `size="${a.size}"` : null,
            a.state !== 'default' ? `state="${a.state}"` : null,
            a.type !== 'text' ? `type="${a.type}"` : null,
            a.floatingLabel ? 'floatingLabel' : null,
            a.showIcon ? `iconName="search"` : null,
            a.clearable ? 'clearable' : null,
            a.loading ? 'loading' : null,
            a.required ? 'required' : null,
            a.disabled ? 'disabled' : null,
            a.state !== 'default' && a.statusMessage
              ? `statusMessage="${a.statusMessage}"`
              : a.helperText
                ? `helperText="${a.helperText}"`
                : null,
          ].filter(Boolean);

          return `import { Input } from './components';\n\n<Input\n  ${props.join('\n  ')}\n/>`;
        },
      },
    },
  },
  argTypes: {
    appearance: {
      control: { type: 'inline-radio' },
      options: ['outline', 'filled'],
      description: 'Gaya permukaan field sesuai Figma (`outline` atau `filled`).',
    },
    size: {
      control: { type: 'inline-radio' },
      options: ['lg', 'md', 'sm'],
      description: 'Ukuran tinggi field (`lg` 44px, `md` 40px, `sm` 36px).',
    },
    state: {
      control: { type: 'select' },
      options: ['default', 'success', 'warning', 'error', 'info', 'verified'],
      description: 'State semantik validasi input.',
    },
    type: {
      control: { type: 'inline-radio' },
      options: ['text', 'password', 'email'],
      description: 'Tipe input (`password` otomatis menyertakan toggle lihat/sembunyikan).',
    },
    floatingLabel: {
      control: 'boolean',
      description: 'Properti Figma `material=true` untuk label mengambang di dalam field.',
    },
    showIcon: {
      control: 'boolean',
      description: 'Toggle ikon kiri pada input.',
    },
    clearable: {
      control: 'boolean',
      description: 'Tampilkan tombol hapus teks cepat saat input terisi.',
    },
    loading: {
      control: 'boolean',
      description: 'Tampilkan spinner status memuat di sisi kanan.',
    },
    required: {
      control: 'boolean',
      description: 'Tandai field wajib diisi (`*`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Nonaktifkan field input.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputStoryAdapter>;

export const Default: Story = {
  args: {
    label: 'Nama Proyek',
    placeholder: 'Masukkan nama proyek...',
    appearance: 'outline',
    size: 'md',
    state: 'default',
    type: 'text',
    floatingLabel: false,
    showIcon: false,
    clearable: true,
    loading: false,
    required: false,
    disabled: false,
    helperText: 'Gunakan nama proyek yang mudah dikenali tim.',
    statusMessage: 'Input telah tervalidasi.',
  },
};

export const StatesAndControlsShowcase: Story = {
  name: 'Figma Suite: Text, Select, Textarea, Checkbox, Radio & Upload',
  render: () => {
    const [selectVal, setSelectVal] = useState('baja');
    const [agree, setAgree] = useState(true);
    const [tier, setTier] = useState('pro');

    return (
      <div className="w-[820px] max-w-full space-y-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
        <div>
          <h3 className="text-sm font-semibold text-[var(--archi-content-text-title)]">
            Text Input — Semantic Validation States &amp; Password
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_STATES.map((st) => (
              <Input
                key={st.key}
                label={`State: ${st.key}`}
                defaultValue={st.key === 'default' ? '' : 'contoh-data'}
                placeholder="Isi nilai..."
                state={st.key}
                statusMessage={st.msg}
                size="md"
              />
            ))}
            <Input
              label="Kata Sandi"
              type="password"
              defaultValue="secret123"
              helperText="Klik ikon mata untuk melihat"
            />
            <Input
              label="Pencarian"
              floatingLabel
              appearance="filled"
              iconName="search"
              defaultValue="Archi Foundation"
            />
            <Input label="Nonaktif" defaultValue="Read-only value" disabled />
          </div>
        </div>

        <div className="grid gap-6 border-t border-[var(--archi-stroke-neutral)] pt-5 md:grid-cols-2">
          <div className="space-y-4">
            <Select
              label="Kategori Material"
              value={selectVal}
              onChange={(e) => setSelectVal(e.currentTarget.value)}
              options={[
                { value: 'baja', label: 'Baja Struktural' },
                { value: 'beton', label: 'Beton Pracetak' },
                { value: 'kayu', label: 'Kayu Olahan' },
              ]}
              helperText="Pilih material utama"
            />
            <Textarea
              label="Catatan Lapangan"
              placeholder="Tuliskan keterangan inspeksi..."
              maxLength={120}
              showCount
              rows={3}
            />
          </div>

          <FileUpload
            label="Lampiran Dokumen"
            optionalText="Opsional"
            accept=".png,.jpg,.pdf"
            multiple
            helperText="Unggah foto kondisi lapangan atau berkas PDF."
          />
        </div>

        <div className="grid gap-6 border-t border-[var(--archi-stroke-neutral)] pt-5 md:grid-cols-2">
          <div className="space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-[var(--archi-content-text-caption)]">
              Checkbox (`formal`, `casual`, `indeterminate`, `outline`)
            </div>
            <div className="flex flex-wrap gap-4">
              <Checkbox
                label="Disetujui"
                checked={agree}
                onChange={(e) => setAgree(e.currentTarget.checked)}
              />
              <Checkbox variant="casual" label="Pilihan Sebagian" indeterminate />
              <Checkbox label="Terkunci" disabled defaultChecked />
            </div>
            <Checkbox
              outline
              iconName="check_circle"
              label="Aktifkan notifikasi instan"
              description="Terima pembaruan status proyek secara real-time."
              defaultChecked
            />
          </div>

          <RadioGroup
            label="Paket Workspace (Radio Outline)"
            value={tier}
            onValueChange={setTier}
            outline
            options={[
              { value: 'starter', label: 'Starter', description: 'Hingga 5 anggota tim' },
              { value: 'pro', label: 'Pro Studio', description: 'Kolaborasi & audit tanpa batas' },
            ]}
          />
        </div>
      </div>
    );
  },
};
