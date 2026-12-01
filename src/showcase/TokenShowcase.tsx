import { useMemo, useState } from 'react';
import { archiTokens } from '../tokens/tokens';

type TokenTab = 'colors' | 'aliases' | 'typography' | 'layout' | 'styles';

export function TokenShowcase() {
  const [tab, setTab] = useState<TokenTab>('colors');
  const [query, setQuery] = useState('');
  const [copiedVar, setCopiedVar] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const copyCssVar = async (cssVar: string) => {
    await navigator.clipboard.writeText(`var(${cssVar})`);
    setCopiedVar(cssVar);
    setTimeout(() => setCopiedVar(null), 1500);
  };

  // Group primitive colors by palette prefix (e.g. Brand, Accent-Brand, Neutral...)
  const colorGroups = useMemo(() => {
    const groups: Record<
      string,
      Array<{ name: string; value: string; cssVar: string }>
    > = {};
    Object.entries(archiTokens.primitives.colors).forEach(([name, meta]) => {
      if (
        normalizedQuery &&
        !name.toLowerCase().includes(normalizedQuery) &&
        !meta.value.toLowerCase().includes(normalizedQuery) &&
        !meta.cssVar.toLowerCase().includes(normalizedQuery)
      ) {
        return;
      }
      const group = name.split('/')[0];
      if (!groups[group]) groups[group] = [];
      groups[group].push({ name, value: meta.value, cssVar: meta.cssVar });
    });
    return groups;
  }, [normalizedQuery]);

  // Group semantic color aliases
  const aliasGroups = useMemo(() => {
    const groups: Record<
      string,
      Array<{ name: string; value: string; aliasOf: string | null; cssVar: string }>
    > = {};
    Object.entries(archiTokens.semantic.colors).forEach(([name, meta]) => {
      if (
        normalizedQuery &&
        !name.toLowerCase().includes(normalizedQuery) &&
        !meta.value.toLowerCase().includes(normalizedQuery) &&
        !(meta.aliasOf ?? '').toLowerCase().includes(normalizedQuery)
      ) {
        return;
      }
      const group = name.split('/')[0];
      if (!groups[group]) groups[group] = [];
      groups[group].push({
        name,
        value: meta.value,
        aliasOf: meta.aliasOf,
        cssVar: meta.cssVar,
      });
    });
    return groups;
  }, [normalizedQuery]);

  const textStyles = useMemo(() => {
    return Object.entries(archiTokens.styles.textStyles).filter(([name]) =>
      normalizedQuery ? name.toLowerCase().includes(normalizedQuery) : true
    );
  }, [normalizedQuery]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-4 shadow-[var(--archi-effect-shadow-sm)]">
        <div role="tablist" aria-label="Kategori Token" className="flex flex-wrap gap-2">
          {(
            [
              ['colors', 'Primitives Color (123)'],
              ['aliases', 'Color Aliases (100)'],
              ['typography', 'Typography & Text Styles (18)'],
              ['layout', 'Space, Padding & Radius'],
              ['styles', 'Gradients & Effects'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-[var(--archi-rounded-l)] px-3.5 py-2 text-xs font-semibold transition ${
                tab === id
                  ? 'bg-[var(--archi-background-brand-strong)] text-white'
                  : 'bg-[var(--archi-background-neutral-fainted)] text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <search className="w-full sm:w-72">
          <label htmlFor="token-search" className="visually-hidden">
            Cari token atau nilai warna
          </label>
          <input
            id="token-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari token (mis. Brand, #00a1c2, Rounded)..."
            className="w-full rounded-[var(--archi-rounded-l)] border border-[var(--archi-stroke-neutral-strong)] bg-[var(--archi-background-default)] px-3 py-2 text-xs text-[var(--archi-content-text-title)] placeholder:text-[var(--archi-content-text-caption)]"
          />
        </search>
      </div>

      {/* Toast feedback for copied CSS var */}
      <div aria-live="polite" className="min-h-5 text-xs font-medium text-[var(--archi-content-text-positive)]">
        {copiedVar ? `Disalin ke clipboard: var(${copiedVar})` : 'Klik kartu token mana pun untuk menyalin CSS variable.'}
      </div>

      {/* Primitives Color */}
      {tab === 'colors' && (
        <div className="space-y-6">
          {Object.entries(colorGroups).map(([group, items]) => (
            <section
              key={group}
              className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]"
            >
              <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
                {group}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => copyCssVar(item.cssVar)}
                    className="group overflow-hidden rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] text-left transition hover:border-[var(--archi-stroke-brand)] hover:shadow-xs"
                  >
                    <div
                      className="h-14 w-full border-b border-[var(--archi-stroke-neutral)]"
                      style={{ backgroundColor: item.value }}
                    />
                    <div className="p-2.5">
                      <div className="truncate text-xs font-semibold text-[var(--archi-content-text-title)]">
                        {item.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[var(--archi-content-text-caption)] uppercase">
                        {item.value}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Semantic Color Aliases */}
      {tab === 'aliases' && (
        <div className="space-y-6">
          {Object.entries(aliasGroups).map(([group, items]) => (
            <section
              key={group}
              className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]"
            >
              <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
                {group}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => copyCssVar(item.cssVar)}
                    className="flex items-center gap-3 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-3 text-left transition hover:border-[var(--archi-stroke-brand)]"
                  >
                    <span
                      className="size-10 shrink-0 rounded-[var(--archi-rounded-l)] border border-[var(--archi-stroke-neutral-strong)]"
                      style={{ backgroundColor: item.value }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-[var(--archi-content-text-title)]">
                        {item.name}
                      </div>
                      <div className="truncate font-mono text-[11px] text-[var(--archi-content-text-caption)]">
                        {item.aliasOf ?? item.value} • {item.value}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Typography */}
      {tab === 'typography' && (
        <div className="space-y-6">
          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Text Styles (Plus Jakarta Sans)
            </h3>
            <div className="divide-y divide-[var(--archi-stroke-neutral)]">
              {textStyles.map(([name, style]) => (
                <div
                  key={name}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--archi-content-text-brand)]">
                      {name}
                    </div>
                    <div className="text-[11px] text-[var(--archi-content-text-caption)]">
                      {style.fontFamily} • {style.fontWeight} ({style.fontStyleLabel}) •{' '}
                      {style.fontSize} / {style.lineHeight}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--archi-font-family-plus-jakarta-sans)',
                      fontWeight: style.fontWeight,
                      fontSize: style.fontSize,
                      lineHeight: style.lineHeight,
                      textDecoration: style.textDecoration,
                    }}
                    className="text-[var(--archi-content-text-title)]"
                  >
                    Archi Foundation
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Viewport Typography Variables
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries({
                ...archiTokens.semantic.typography.fontSizes,
                ...archiTokens.semantic.typography.lineHeights,
              }).map(([name, meta]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyCssVar(meta.cssVar)}
                  className="flex items-center justify-between rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-3 text-left hover:border-[var(--archi-stroke-brand)]"
                >
                  <span className="truncate text-xs font-semibold text-[var(--archi-content-text-title)]">
                    {name}
                  </span>
                  <span className="ml-2 shrink-0 font-mono text-xs text-[var(--archi-content-text-brand)]">
                    {meta.value}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Spacing, Padding & Radii */}
      {tab === 'layout' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Semantic Spacing (Viewport)
            </h3>
            <div className="space-y-3">
              {Object.entries(archiTokens.semantic.spacing).map(([name, meta]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyCssVar(meta.cssVar)}
                  className="flex w-full items-center justify-between gap-4 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-3 text-left hover:border-[var(--archi-stroke-brand)]"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--archi-content-text-title)]">
                      {name}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--archi-content-text-caption)]">
                      {meta.aliasOf} ({meta.value})
                    </div>
                  </div>
                  <span
                    className="h-3 rounded-full bg-[var(--archi-color-brand-600)]"
                    style={{ width: meta.value }}
                  />
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Corner Radius (Rounded)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(archiTokens.semantic.radii).map(([name, meta]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyCssVar(meta.cssVar)}
                  className="flex items-center gap-3 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-3 text-left hover:border-[var(--archi-stroke-brand)]"
                >
                  <span
                    className="size-10 shrink-0 border-2 border-[var(--archi-stroke-brand)] bg-[var(--archi-background-brand-muted)]"
                    style={{ borderRadius: meta.value }}
                  />
                  <div>
                    <div className="text-xs font-semibold text-[var(--archi-content-text-title)]">
                      {name}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--archi-content-text-caption)]">
                      {meta.value}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Gradients & Effects */}
      {tab === 'styles' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Gradient Paint Styles
            </h3>
            <div className="space-y-3">
              {Object.entries(archiTokens.styles.gradients).map(([name, meta]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyCssVar(meta.cssVar)}
                  className="flex w-full items-center gap-4 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-3 text-left hover:border-[var(--archi-stroke-brand)]"
                >
                  <span
                    className="size-12 shrink-0 rounded-[var(--archi-rounded-l)]"
                    style={{ background: meta.value }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-[var(--archi-content-text-title)]">
                      {name}
                    </div>
                    <div className="truncate font-mono text-[11px] text-[var(--archi-content-text-caption)]">
                      {meta.cssVar}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[var(--archi-rounded-2-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] p-5 shadow-[var(--archi-effect-shadow-sm)]">
            <h3 className="mb-4 text-base font-bold text-[var(--archi-content-text-title)]">
              Effect &amp; Shadow Styles
            </h3>
            <div className="space-y-4">
              {Object.entries(archiTokens.styles.effects).map(([name, meta]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => copyCssVar(meta.cssVar)}
                  className="flex w-full items-center justify-between gap-4 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] p-4 text-left hover:border-[var(--archi-stroke-brand)]"
                  style={
                    meta.type === 'box-shadow' ? { boxShadow: meta.value } : undefined
                  }
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--archi-content-text-title)]">
                      {name}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--archi-content-text-caption)]">
                      {meta.cssVar}
                    </div>
                  </div>
                  <span className="rounded-[var(--archi-rounded-md)] bg-[var(--archi-background-neutral-fainted)] px-2 py-1 font-mono text-[11px] text-[var(--archi-content-text-body)]">
                    {meta.type}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
