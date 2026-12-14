import React, { useState } from 'react';
import { Image, Presentation } from 'lucide-react';
import { PitchDeckTab } from '../components/pitch/PitchDeckTab';
import { MediaPackTab } from '../components/pitch/MediaPackTab';

type PitchTab = 'deck' | 'media';

export const PitchPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PitchTab>('deck');

  return (
    <main className="pitch-page mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:py-8">
      {/* Header + Tab Switcher */}
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span
            className="sf-badge inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-ink)',
            }}
          >
            <Presentation className="h-3.5 w-3.5" />
            Investor & Marketing Kit
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
            Презентация и медиа-пак SkillFlow
          </h1>
          <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Прототип корпоративного обучения в десяти слайдах. Доступны печать в PDF и примеры рекламных материалов.
          </p>
        </div>

        <div
          className="inline-flex self-start rounded-lg p-1"
          style={{
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          <button
            type="button"
            aria-pressed={activeTab === 'deck'} onClick={() => setActiveTab('deck')}
            className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold transition-all"
            style={{
              backgroundColor: activeTab === 'deck' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'deck' ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Presentation className="h-3.5 w-3.5" />
            Pitch Deck (10 слайдов)
          </button>
          <button
            type="button"
            aria-pressed={activeTab === 'media'} onClick={() => setActiveTab('media')}
            className="sf-btn inline-flex items-center gap-1.5 text-xs font-semibold transition-all"
            style={{
              backgroundColor: activeTab === 'media' ? 'var(--bg-surface)' : 'transparent',
              color: activeTab === 'media' ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Image className="h-3.5 w-3.5" />
            Медиа-пак и маркетинг-креативы
          </button>
        </div>
      </div>

      {/* Active Tab */}
      {activeTab === 'deck' ? <PitchDeckTab /> : <MediaPackTab />}
    </main>
  );
};
