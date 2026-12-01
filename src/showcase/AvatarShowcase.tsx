import { useState } from 'react';
import {
  Avatar,
  type CasualAvatarSize,
  type CasualAvatarType,
  type FormalAvatarShape,
  type FormalAvatarSize,
} from '../components/Avatar';
import { Icon } from '../components/Icon';
import formalWomanImg from '../assets/avatar/avatar-formal-woman.png';
import casualManImg from '../assets/avatar/avatar-casual-man.png';
import formalSmileImg from '../assets/avatar/avatar-formal-smile.png';

const FORMAL_SIZES: FormalAvatarSize[] = ['xl', 'lg', 'md', 'sm', 'xs'];
const FORMAL_SHAPES: FormalAvatarShape[] = ['circle', 'square', 'landscape'];
const CASUAL_SIZES: CasualAvatarSize[] = [96, 80, 64, 56, 48, 40, 32, 24];

const SAMPLE_PHOTOS = [
  { label: 'Casual Portrait', src: casualManImg },
  { label: 'Formal Portrait 1', src: formalWomanImg },
  { label: 'Formal Portrait 2', src: formalSmileImg },
];

export function AvatarShowcase() {
  const [variant, setVariant] = useState<'formal' | 'casual'>('casual');
  const [formalSize, setFormalSize] = useState<FormalAvatarSize>('xl');
  const [formalShape, setFormalShape] = useState<FormalAvatarShape>('circle');
  const [casualSize, setCasualSize] = useState<CasualAvatarSize>(96);
  const [casualType, setCasualType] = useState<CasualAvatarType>('photo');
  const [online, setOnline] = useState(true);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedPhoto = SAMPLE_PHOTOS[photoIdx].src;

  const snippet =
    variant === 'formal'
      ? `<Avatar\n  variant="formal"\n  size="${formalSize}"\n  shape="${formalShape}"\n  src={avatarUrl}\n  alt="User profile"\n/>`
      : `<Avatar\n  variant="casual"\n  size={${casualSize}}\n  type="${casualType}"${casualType === 'photo' ? '\n  src={avatarUrl}' : ''}${online ? '\n  online' : ''}\n  alt="User profile"\n/>`;

  const copySnippet = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Interactive Playground */}
      <section
        aria-labelledby="playground-heading"
        className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-6 shadow-[var(--archi-effect-shadow-sm)]"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--archi-stroke-neutral)] pb-4">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-semibold tracking-wide text-[var(--archi-content-text-caption)] uppercase">
                Component
              </span>
              <span
                className="rounded-[var(--archi-rounded-sm)] px-2 py-0.5 text-xs font-semibold text-[var(--archi-color-neutral-1000)]"
                style={{ backgroundColor: 'var(--archi-color-accent-brand-2-300)' }}
              >
                Avatar
              </span>
              <span className="text-xs text-[var(--archi-content-text-caption)]">
                Version – 1.0
              </span>
            </div>
            <h2
              id="playground-heading"
              className="text-2xl font-bold text-[var(--archi-content-text-title)]"
            >
              Interactive Playground
            </h2>
          </div>

          <div
            role="group"
            aria-label="Pilih style Avatar"
            className="inline-flex rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-neutral-fainted)] p-1"
          >
            {(['formal', 'casual'] as const).map((v) => {
              const active = variant === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={`rounded-[var(--archi-rounded-l)] px-4 py-1.5 text-sm font-semibold capitalize transition ${
                    active
                      ? 'bg-[var(--archi-background-brand-strong)] text-[var(--archi-content-text-body-invert)] shadow-xs'
                      : 'text-[var(--archi-content-text-body)] hover:text-[var(--archi-content-text-title)]'
                  }`}
                >
                  {v}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Preview Canvas */}
          <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-8">
            {variant === 'formal' ? (
              <Avatar
                variant="formal"
                size={formalSize}
                shape={formalShape}
                src={selectedPhoto}
                alt="Contoh pengguna Formal"
              />
            ) : (
              <Avatar
                variant="casual"
                size={casualSize}
                type={casualType}
                src={casualType === 'photo' ? selectedPhoto : undefined}
                online={online}
                alt="Contoh pengguna Casual"
              />
            )}
            <p className="text-xs font-medium text-[var(--archi-content-text-caption)]">
              {variant === 'formal'
                ? `Style: Formal • Size: ${formalSize.toUpperCase()} • Shape: ${formalShape}`
                : `Style: Casual • Size: ${casualSize}px • Type: ${casualType} • Online: ${online ? 'Active' : 'Off'}`}
            </p>
          </div>

          {/* Controls + Snippet */}
          <div className="flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {variant === 'formal' ? (
                <>
                  <div>
                    <label
                      htmlFor="formal-size"
                      className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]"
                    >
                      Size (XL – XS)
                    </label>
                    <div id="formal-size" className="flex flex-wrap gap-2">
                      {FORMAL_SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setFormalSize(s)}
                          className={`rounded-[var(--archi-rounded-l)] border px-3 py-1.5 text-xs font-semibold uppercase transition ${
                            formalSize === s
                              ? 'border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                              : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]">
                      Variant Shape (Circle, Square, Landscape)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {FORMAL_SHAPES.map((sh) => (
                        <button
                          key={sh}
                          type="button"
                          onClick={() => setFormalShape(sh)}
                          className={`rounded-[var(--archi-rounded-l)] border px-3 py-1.5 text-xs font-semibold capitalize transition ${
                            formalShape === sh
                              ? 'border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                              : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                          }`}
                        >
                          {sh}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]">
                      Size Tier (96px – 24px)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CASUAL_SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setCasualSize(s)}
                          className={`rounded-[var(--archi-rounded-l)] border px-2.5 py-1.5 text-xs font-semibold transition ${
                            casualSize === s
                              ? 'border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                              : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]">
                        Style Type
                      </span>
                      <div className="flex gap-2">
                        {(['photo', 'default'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setCasualType(t)}
                            className={`rounded-[var(--archi-rounded-l)] border px-3 py-1.5 text-xs font-semibold capitalize transition ${
                              casualType === t
                                ? 'border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                                : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]">
                        Online Indicator
                      </span>
                      <button
                        type="button"
                        aria-pressed={online}
                        onClick={() => setOnline((prev) => !prev)}
                        className={`rounded-[var(--archi-rounded-l)] border px-3 py-1.5 text-xs font-semibold transition ${
                          online
                            ? 'border-[var(--archi-stroke-positive)] bg-[var(--archi-background-positive-muted)] text-[var(--archi-content-text-positive)]'
                            : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                        }`}
                      >
                        {online ? 'Online: Active' : 'Online: Off (Default)'}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {(variant === 'formal' || casualType === 'photo') && (
                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-[var(--archi-content-text-title)]">
                    Sample Photo
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_PHOTOS.map((p, idx) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        className={`rounded-[var(--archi-rounded-l)] border px-3 py-1 text-xs font-medium transition ${
                          photoIdx === idx
                            ? 'border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                            : 'border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] text-[var(--archi-content-text-body)]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative rounded-[var(--archi-rounded-xl)] bg-[var(--archi-background-neutral-strong)] p-4 text-xs text-[var(--archi-content-text-body-invert)]">
              <button
                type="button"
                onClick={copySnippet}
                className="absolute top-3 right-3 rounded-[var(--archi-rounded-md)] bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
              >
                {copiedCode ? 'Copied!' : 'Copy JSX'}
              </button>
              <pre className="overflow-x-auto pr-16 font-mono leading-relaxed">
                <code>{snippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Figma Spec Grid: Introductions & Configurations & Behavior & Guidelines */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Introduction */}
        <article className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-6 shadow-[var(--archi-effect-shadow-sm)]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-[var(--archi-content-text-title)]">
              Introductions
            </h3>
            <span className="text-xs text-[var(--archi-content-text-caption)]">
              Version – 1.0
            </span>
          </div>
          <div className="mb-4 flex h-44 items-center justify-center gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)]">
            <Avatar
              variant="casual"
              size={80}
              type="photo"
              src={formalWomanImg}
              alt="Style Formal"
            />
            <Avatar
              variant="casual"
              size={80}
              type="photo"
              src={casualManImg}
              online
              alt="Style Casual"
            />
          </div>
          <p className="mb-2 text-sm leading-5 text-[var(--archi-content-text-body)]">
            Avatar bisa digunakan sebagai profile display dalam web dan app, terdapat 2 style
            casual dan formal secara garis besar, tersedia dari ukuran XL - Sm.
          </p>
          <p className="text-sm leading-5 text-[var(--archi-content-text-caption)] italic">
            Avatars can be used as display profiles in web and apps. Generally, they come in two
            styles: casual and formal, available in sizes ranging from XL to SM.
          </p>
        </article>

        {/* Behavior */}
        <article className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-6 shadow-[var(--archi-effect-shadow-sm)]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-[var(--archi-content-text-title)]">
              Behavior
            </h3>
            <span className="rounded-[var(--archi-rounded-md)] bg-[var(--archi-background-neutral-strong)] px-2 py-0.5 text-xs font-semibold text-white">
              01
            </span>
          </div>
          <div className="mb-4 flex h-44 flex-col items-center justify-center gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)]">
            <div className="flex items-center gap-2">
              {FORMAL_SIZES.map((s) => (
                <Avatar
                  key={s}
                  variant="formal"
                  size={s}
                  shape="circle"
                  src={formalWomanImg}
                  alt={`Formal ${s}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              {([48, 40, 32, 24] as const).map((s) => (
                <Avatar
                  key={s}
                  variant="casual"
                  size={s}
                  type="photo"
                  src={casualManImg}
                  online
                  alt={`Casual ${s} online`}
                />
              ))}
            </div>
          </div>
          <p className="mb-2 text-sm leading-5 text-[var(--archi-content-text-body)]">
            Untuk default, avatar tidak menggunakan &ldquo;active&rdquo; lingkaran hijau. Desain
            avatar yang memiliki tanda hijau sebagai &ldquo;online&rdquo; dimunculkan jika produk
            mendukung fitur ini.
          </p>
          <p className="text-sm leading-5 text-[var(--archi-content-text-caption)] italic">
            By default, the avatar does not include an &ldquo;active&rdquo; green circle. The green
            indicator for &ldquo;online&rdquo; status should only be shown if supported.
          </p>
        </article>
      </div>

      {/* Configurations */}
      <section
        aria-labelledby="config-heading"
        className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-6 shadow-[var(--archi-effect-shadow-sm)]"
      >
        <h3
          id="config-heading"
          className="mb-6 text-xl font-bold text-[var(--archi-content-text-title)]"
        >
          Configurations
        </h3>

        <div className="grid gap-6 border-b border-[var(--archi-stroke-neutral)] pb-6 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6">
            {FORMAL_SHAPES.map((shape) => (
              <div key={shape} className="flex items-center gap-2">
                {FORMAL_SIZES.map((s) => (
                  <Avatar
                    key={`${shape}-${s}`}
                    variant="formal"
                    size={s}
                    shape={shape}
                    src={formalSmileImg}
                    alt={`Formal ${shape} ${s}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center">
            <span className="mb-2 inline-block w-fit rounded-[var(--archi-rounded-md)] bg-[var(--archi-background-neutral-strong)] px-2 py-0.5 text-xs font-semibold text-white">
              01
            </span>
            <p className="mb-2 text-sm text-[var(--archi-content-text-body)]">
              Ukuran untuk style &ldquo;Formal&rdquo; tersedia dari XL – Sm (48, 32, 24, 20, 16 px),
              dengan 3 varian bentuk: <strong>circle</strong>, <strong>landscape (7:4)</strong>, dan{' '}
              <strong>square</strong>.
            </p>
            <p className="text-sm text-[var(--archi-content-text-caption)] italic">
              Sizes for the &ldquo;Formal&rdquo; style are available from XL to SM, with three
              variants (circle, landscape, and square).
            </p>
          </div>
        </div>

        <div className="grid gap-6 pt-6 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--archi-rounded-2-xl)] border-[0.5px] border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-neutral-fainted)] p-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CASUAL_SIZES.map((s) => (
                <Avatar
                  key={`photo-${s}`}
                  variant="casual"
                  size={s}
                  type="photo"
                  src={casualManImg}
                  online
                  alt={`Casual photo ${s}`}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CASUAL_SIZES.map((s) => (
                <Avatar
                  key={`default-${s}`}
                  variant="casual"
                  size={s}
                  type="default"
                  online
                  alt={`Casual default ${s}`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <span className="mb-2 inline-block w-fit rounded-[var(--archi-rounded-md)] bg-[var(--archi-background-neutral-strong)] px-2 py-0.5 text-xs font-semibold text-white">
              02
            </span>
            <p className="mb-2 text-sm text-[var(--archi-content-text-body)]">
              Ukuran untuk style &ldquo;Casual&rdquo; tersedia dari 96 – 24 px dan menggunakan
              numbering untuk tier ukurannya (96, 80, 64, 56, 48, 40, 32, 24), dalam tipe{' '}
              <strong>photo</strong> dan <strong>default</strong>.
            </p>
            <p className="text-sm text-[var(--archi-content-text-caption)] italic">
              Sizes for the &ldquo;Casual&rdquo; style range from 96 to 24 px, using numbered tiers
              for sizing.
            </p>
          </div>
        </div>
      </section>

      {/* Guideline Do & Don't */}
      <section
        aria-labelledby="guideline-heading"
        className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-6 shadow-[var(--archi-effect-shadow-sm)]"
      >
        <h3
          id="guideline-heading"
          className="mb-6 text-xl font-bold text-[var(--archi-content-text-title)]"
        >
          Guideline
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {/* DO */}
          <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-positive)]">
            <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-positive-strong)] text-white"
              >
                <Icon name="check" variant="outlined" size={16} color="#ffffff" />
              </span>
              <Avatar
                variant="formal"
                size="xl"
                shape="circle"
                src={formalSmileImg}
                alt="Contoh penggunaan avatar yang benar"
              />
            </div>
            <div className="space-y-2 p-4 text-xs leading-5">
              <p className="font-medium text-[var(--archi-content-text-body)]">
                Gunakan avatar dengan dukungan foto dan ikon profil default, serta gunakan satu
                avatar saja per profil.
              </p>
              <p className="text-[var(--archi-content-text-caption)] italic">
                Use avatars with photo support and default profile icons, and stick to a single
                avatar on the profile.
              </p>
            </div>
          </div>

          {/* DON'T */}
          <div className="overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] border-t-4 border-t-[var(--archi-stroke-danger)]">
            <div className="relative flex h-28 items-center justify-center bg-[var(--archi-background-neutral-fainted)]">
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 flex size-6 items-center justify-center rounded-full bg-[var(--archi-background-danger-strong)] text-white"
              >
                <Icon name="close" variant="outlined" size={16} color="#ffffff" />
              </span>
              <div className="flex items-center">
                <Avatar
                  variant="formal"
                  size="xl"
                  shape="circle"
                  src={casualManImg}
                  alt=""
                />
                <Avatar
                  variant="formal"
                  size="xl"
                  shape="circle"
                  src={formalWomanImg}
                  alt=""
                />
              </div>
            </div>
            <div className="space-y-2 p-4 text-xs leading-5">
              <p className="font-medium text-[var(--archi-content-text-body)]">
                Jangan gunakan double avatar dalam 1 fitur profile, dan jangan ubah visual line, dan
                tanda hijau pada avatar style casual.
              </p>
              <p className="text-[var(--archi-content-text-caption)] italic">
                Do not use double avatars within a single profile feature, and do not modify the
                visual lines or the green status indicator on the casual avatar style.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
