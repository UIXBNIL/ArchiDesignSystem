import { useMemo, useState } from 'react';
import { Icon, type IconVariant } from '../components/Icon';
import iconCatalog from '../components/Icon/iconCatalog.json';

const STYLES: Array<{ id: IconVariant; label: string }> = [
  { id: 'outlined', label: 'Outlined' },
  { id: 'filled', label: 'Filled' },
  { id: 'round', label: 'Round' },
  { id: 'sharp', label: 'Sharp' },
  { id: 'two-tone', label: 'Two Tone' },
];

const CATEGORIES = Object.keys(iconCatalog.categories) as Array<
  keyof typeof iconCatalog.categories
>;

const PAGE_SIZE = 120;

export function IconShowcase() {
  const [variant, setVariant] = useState<IconVariant>('outlined');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [size, setSize] = useState<number>(24);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredIcons = useMemo(() => {
    const pool =
      category === 'all'
        ? Array.from(
            new Set(
              CATEGORIES.flatMap((c) => iconCatalog.categories[c])
            )
          )
        : iconCatalog.categories[category as keyof typeof iconCatalog.categories] ?? [];

    if (!normalizedQuery) return pool;
    return pool.filter((name) => name.toLowerCase().includes(normalizedQuery));
  }, [category, normalizedQuery]);

  const displayedIcons = filteredIcons.slice(0, visibleCount);

  const copyUsage = async (name: string) => {
    const jsx = `<Icon name="${name}" variant="${variant}" size={${size}} />`;
    await navigator.clipboard.writeText(jsx);
    setCopiedName(jsx);
    setTimeout(() => setCopiedName(null), 1800);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Archi Custom Component Icons */}
      <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[var(--archi-content-text-title)]">
              Archi Custom Component Icons
            </h3>
            <p className="text-xs text-[var(--archi-content-text-caption)]">
              Ikon khusus dari Figma Avatar &amp; Banner Alert (Iconly Bold).
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {(
            [
              ['archi-profile', 'Avatar Default'],
              ['archi-notification', 'Banner Alert'],
            ] as const
          ).map(([name, role]) => (
            <button
              key={name}
              type="button"
              onClick={() => copyUsage(name)}
              className="flex flex-col items-center gap-2 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-neutral-fainted)] p-3 text-center transition hover:border-[var(--archi-stroke-brand)]"
            >
              <Icon
                name={name}
                size={24}
                color="var(--archi-content-icon-brand)"
              />
              <div>
                <div className="text-xs font-semibold text-[var(--archi-content-text-title)]">
                  {name}
                </div>
                <div className="text-[10px] text-[var(--archi-content-text-caption)]">
                  {role}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="space-y-4 rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4 shadow-[var(--archi-effect-shadow-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* 5 Figma Styles */}
          <div
            role="tablist"
            aria-label="Style Icon"
            className="flex flex-wrap gap-1.5"
          >
            {STYLES.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={variant === s.id}
                onClick={() => setVariant(s.id)}
                className={`rounded-[var(--archi-rounded-l)] px-3 py-1.5 text-xs font-semibold transition ${
                  variant === s.id
                    ? 'bg-[var(--archi-background-brand-strong)] text-white'
                    : 'bg-[var(--archi-background-neutral-fainted)] text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-muted)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Size Switcher */}
            <div className="flex items-center gap-1 rounded-[var(--archi-rounded-l)] border border-[var(--archi-stroke-neutral)] p-1">
              {[16, 20, 24, 32].map((px) => (
                <button
                  key={px}
                  type="button"
                  onClick={() => setSize(px)}
                  className={`rounded-[var(--archi-rounded-md)] px-2 py-1 text-[11px] font-semibold transition ${
                    size === px
                      ? 'bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]'
                      : 'text-[var(--archi-content-text-caption)] hover:text-[var(--archi-content-text-title)]'
                  }`}
                >
                  {px}px
                </button>
              ))}
            </div>

            <search className="w-64">
              <label htmlFor="icon-search" className="visually-hidden">
                Cari nama icon
              </label>
              <input
                id="icon-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Cari 2.122 icon (mis. check, close, info)..."
                className="w-full rounded-[var(--archi-rounded-l)] border border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] px-3 py-1.5 text-xs text-[var(--archi-content-text-title)] placeholder:text-[var(--archi-content-text-caption)]"
              />
            </search>
          </div>
        </div>

        {/* 18 Figma Categories */}
        <div className="flex flex-wrap gap-1.5 border-t border-[var(--archi-stroke-neutral)] pt-3">
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              category === 'all'
                ? 'bg-[var(--archi-background-neutral-strong)] text-white'
                : 'bg-[var(--archi-background-neutral-fainted)] text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-muted)]'
            }`}
          >
            All ({iconCatalog.total})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition ${
                category === cat
                  ? 'bg-[var(--archi-background-neutral-strong)] text-white'
                  : 'bg-[var(--archi-background-neutral-fainted)] text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-muted)]'
              }`}
            >
              {cat} ({iconCatalog.categories[cat].length})
            </button>
          ))}
        </div>
      </div>

      {/* Live Feedback */}
      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 text-xs"
      >
        <span className="text-[var(--archi-content-text-caption)]">
          Menampilkan <strong>{displayedIcons.length}</strong> dari{' '}
          <strong>{filteredIcons.length}</strong> icon ({variant})
        </span>
        <span className="font-medium text-[var(--archi-content-text-positive)]">
          {copiedName
            ? `Disalin: ${copiedName}`
            : 'Klik kartu icon untuk menyalin JSX <Icon />.'}
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
        {displayedIcons.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => copyUsage(name)}
            title={`Salin <Icon name="${name}" variant="${variant}" />`}
            className="flex flex-col items-center justify-center gap-2 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-3 text-center transition hover:border-[var(--archi-stroke-brand)] hover:bg-[var(--archi-background-brand-muted)]/30"
          >
            <Icon
              name={name}
              variant={variant}
              size={size}
              color="var(--archi-content-icon-title)"
            />
            <span className="w-full truncate font-mono text-[10px] text-[var(--archi-content-text-body)]">
              {name}
            </span>
          </button>
        ))}
      </div>

      {visibleCount < filteredIcons.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="rounded-[var(--archi-rounded-l)] border border-[var(--archi-stroke-brand)] bg-[var(--archi-background-default)] px-5 py-2 text-xs font-semibold text-[var(--archi-content-text-brand)] transition hover:bg-[var(--archi-background-brand-muted)]"
          >
            Tampilkan {Math.min(PAGE_SIZE, filteredIcons.length - visibleCount)}{' '}
            Icon Lainnya ({filteredIcons.length - visibleCount} tersisa)
          </button>
        </div>
      )}
    </div>
  );
}
