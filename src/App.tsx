import { useState } from 'react';
import { AvatarShowcase } from './showcase/AvatarShowcase';
import { TokenShowcase } from './showcase/TokenShowcase';

type SectionView = 'avatar' | 'tokens';

export default function App() {
  const [view, setView] = useState<SectionView>('avatar');

  return (
    <div className="min-h-screen bg-[var(--archi-background-neutral-fainted)] text-[var(--archi-content-text-body)]">
      <a href="#main-content" className="visually-hidden">
        Lewati ke konten utama
      </a>

      <header className="sticky top-0 z-10 border-b border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-[var(--archi-rounded-xl)] text-sm font-bold text-white"
              style={{ background: 'var(--archi-gradient-color-gradient-brand)' }}
            >
              A
            </span>
            <div>
              <h1 className="text-lg font-bold text-[var(--archi-content-text-title)]">
                Archi Foundation Design System
              </h1>
              <p className="text-xs text-[var(--archi-content-text-caption)]">
                Variables, Tokens &amp; Avatar Component (Figma Sync)
              </p>
            </div>
          </div>

          <nav aria-label="Navigasi utama" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView('avatar')}
              aria-current={view === 'avatar' ? 'page' : undefined}
              className={`rounded-[var(--archi-rounded-l)] px-4 py-2 text-sm font-semibold transition ${
                view === 'avatar'
                  ? 'bg-[var(--archi-background-brand-strong)] text-white'
                  : 'text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-fainted)]'
              }`}
            >
              Avatar Component
            </button>
            <button
              type="button"
              onClick={() => setView('tokens')}
              aria-current={view === 'tokens' ? 'page' : undefined}
              className={`rounded-[var(--archi-rounded-l)] px-4 py-2 text-sm font-semibold transition ${
                view === 'tokens'
                  ? 'bg-[var(--archi-background-brand-strong)] text-white'
                  : 'text-[var(--archi-content-text-body)] hover:bg-[var(--archi-background-neutral-fainted)]'
              }`}
            >
              Design Tokens (332)
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-8">
        {view === 'avatar' ? <AvatarShowcase /> : <TokenShowcase />}
      </main>
    </div>
  );
}
