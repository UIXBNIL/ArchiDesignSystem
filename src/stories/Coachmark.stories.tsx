import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button';
import {
  Coachmark,
  type CoachmarkPlacement,
  type CoachmarkStep,
  type CoachmarkVariant,
} from '../components/Coachmark';

interface CoachmarkStoryArgs {
  variant: CoachmarkVariant;
  placement: CoachmarkPlacement;
  multistep: boolean;
  withImage: boolean;
  actionDependent: boolean;
  showStepIndicator: boolean;
}

const TOUR_MEDIA_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="140" viewBox="0 0 360 140"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#087a96"/><stop offset="100%" stop-color="#00c2de"/></linearGradient></defs><rect width="360" height="140" fill="url(#g)"/><rect x="36" y="28" width="288" height="84" rx="12" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.4)"/><circle cx="76" cy="70" r="18" fill="#ffa00a"/><rect x="110" y="54" width="160" height="10" rx="5" fill="#ffffff"/><rect x="110" y="74" width="110" height="8" rx="4" fill="rgba(255,255,255,0.7)"/></svg>',
  );

function CoachmarkStoryAdapter(args: CoachmarkStoryArgs) {
  const [open, setOpen] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);

  const steps: CoachmarkStep[] = [
    {
      id: 'step-1',
      title: 'Mulai Ekspor Laporan',
      description: 'Klik tombol ini untuk mengunduh ringkasan data dalam format PDF atau CSV.',
      imageSrc: args.withImage ? TOUR_MEDIA_SVG : undefined,
      actionDependent: args.actionDependent,
      actionHint: 'Klik tombol target untuk melanjutkan',
    },
    {
      id: 'step-2',
      title: 'Filter Periode Cepat',
      description: 'Sesuaikan rentang tanggal proyek sebelum membagikan laporan ke tim Anda.',
      imageSrc: args.withImage ? TOUR_MEDIA_SVG : undefined,
    },
    {
      id: 'step-3',
      title: 'Siap Dibagikan!',
      description: 'Semua perubahan tersimpan otomatis setiap kali Anda mengekspor.',
    },
  ];

  return (
    <div className="flex min-h-[380px] min-w-[460px] items-center justify-center p-16">
      {!open ? (
        <Button intent="primary" onClick={() => { setStepIndex(0); setOpen(true); }}>
          Tampilkan Lagi Coachmark
        </Button>
      ) : args.multistep ? (
        <Coachmark
          open={open}
          onClose={() => setOpen(false)}
          variant={args.variant}
          placement={args.placement}
          steps={steps}
          stepIndex={stepIndex}
          onStepChange={setStepIndex}
          showStepIndicator={args.showStepIndicator}
        >
          <Button
            intent="primary"
            iconName="edit"
            onClick={() => {
              if (args.actionDependent && stepIndex < steps.length - 1) {
                setStepIndex(stepIndex + 1);
              }
            }}
          >
            Elemen Target
          </Button>
        </Coachmark>
      ) : (
        <Coachmark
          open={open}
          onClose={() => setOpen(false)}
          variant={args.variant}
          placement={args.placement}
          title="Kenali Fitur Baru"
          description="Panduan singkat ini menyorot fitur utama agar Anda langsung memahami alur kerjanya."
          imageSrc={args.withImage ? TOUR_MEDIA_SVG : undefined}
          actionDependent={args.actionDependent}
        >
          <Button intent="primary" iconName="edit">
            Elemen Target
          </Button>
        </Coachmark>
      )}
    </div>
  );
}

const meta: Meta<typeof CoachmarkStoryAdapter> = {
  title: 'Component/Coachmark',
  component: CoachmarkStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, storyContext: { args: CoachmarkStoryArgs }) => {
          const a = storyContext.args;
          const props = [
            a.variant !== 'formal' ? `variant="${a.variant}"` : null,
            a.placement !== 'bottom' ? `placement="${a.placement}"` : null,
            a.multistep ? 'steps={tourSteps}' : `title="Kenali Fitur Baru" description="..."`,
            a.multistep && !a.showStepIndicator ? 'showStepIndicator={false}' : null,
            a.withImage ? `imageSrc="/preview.png"` : null,
            a.actionDependent ? 'actionDependent' : null,
            'open={open}',
            'onClose={() => setOpen(false)}',
          ].filter(Boolean);

          return `import { Button, Coachmark } from './components';\n\n<Coachmark\n  ${props.join('\n  ')}\n>\n  <Button>Elemen Target</Button>\n</Coachmark>`;
        },
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: ['formal', 'casual'],
      description: 'Varian Figma `Tipe=Formal` (288px hitam pekat / `Neutral-Strong`) atau `Tipe=Casual` (358px terang).',
    },
    placement: {
      control: { type: 'inline-radio' },
      options: ['bottom', 'top', 'left', 'right'],
      description: 'Posisi relatif terhadap target (`bottom` default sesuai Figma).',
    },
    multistep: {
      control: 'boolean',
      description: 'Mode tur multi-langkah dengan navigasi step.',
    },
    withImage: {
      control: 'boolean',
      description: 'Sertakan ilustrasi visual pada header Coachmark (Config 03).',
    },
    actionDependent: {
      control: 'boolean',
      description: 'Menahan tombol Lanjut hingga pengguna berinteraksi dengan target (Config 04).',
    },
    showStepIndicator: {
      control: 'boolean',
      if: { arg: 'multistep', truthy: true },
      description: 'Tampilkan indikator posisi langkah (`1 dari 3`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof CoachmarkStoryAdapter>;

export const Default: Story = {
  args: {
    variant: 'formal',
    placement: 'bottom',
    multistep: true,
    withImage: false,
    actionDependent: false,
    showStepIndicator: true,
  },
};

export const ConfigurationsGallery: Story = {
  name: 'Figma Configurations: Single, Multistep, Media & Action',
  render: () => (
    <div className="flex w-[760px] max-w-full flex-wrap items-start gap-6 rounded-2xl border border-[var(--archi-stroke-neutral)] bg-white p-6">
      <Coachmark
        variant="formal"
        title="01 Single Step"
        description="Penjelasan singkat dan terfokus tanpa membebani pengguna baru."
        onClose={() => {}}
      />

      <Coachmark
        variant="formal"
        steps={[
          {
            id: '1',
            title: '02 Multistep Tour',
            description: 'Pengguna dapat melompat antar langkah atau keluar kapan saja lewat tombol tutup.',
          },
          {
            id: '2',
            title: 'Langkah Kedua',
            description: 'Konsisten menampilkan progres di seluruh rangkaian tur.',
          },
        ]}
        onClose={() => {}}
      />

      <Coachmark
        variant="casual"
        title="03 With Image & Casual"
        description="Tambahkan gambar atau ilustrasi untuk memperjelas gestur dan antarmuka yang sedang dijelaskan."
        imageSrc={TOUR_MEDIA_SVG}
        imageAlt="Ilustrasi fitur"
        onClose={() => {}}
      />

      <Coachmark
        variant="formal"
        title="04 Action Dependent"
        description="Coachmark bertahan hingga pengguna menyelesaikan aksi pada elemen yang disorot."
        actionDependent
        actionHint="Klik tombol Notifikasi"
        onClose={() => {}}
      />
    </div>
  ),
};
