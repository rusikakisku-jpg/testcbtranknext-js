import Link from 'next/link';
import { SarkariPost } from '../lib/sarkariConstants';

export interface HomeSarkariCategoryData {
  slug: string;
  title: string;
  shortTitle: string;
  route: string;
  headerBg?: string;
  count: number;
  posts?: SarkariPost[];
}

interface Props {
  categoriesData: HomeSarkariCategoryData[];
}

interface CategoryTheme {
  accent: string;
  softBg: string;
  softBorder: string;
  text: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'admit-card': {
    accent: '#2563eb',
    softBg: '#eff6ff',
    softBorder: '#bfdbfe',
    text: '#1d4ed8'
  },
  'latest-jobs': {
    accent: '#e11d48',
    softBg: '#fff1f2',
    softBorder: '#fecdd3',
    text: '#be123c'
  },
  'answer-key': {
    accent: '#7c3aed',
    softBg: '#f5f3ff',
    softBorder: '#ddd6fe',
    text: '#6d28d9'
  },
  'result': {
    accent: '#059669',
    softBg: '#ecfdf5',
    softBorder: '#a7f3d0',
    text: '#047857'
  },
  'syllabus': {
    accent: '#d97706',
    softBg: '#fffbeb',
    softBorder: '#fde68a',
    text: '#b45309'
  }
};

const DEFAULT_THEME: CategoryTheme = {
  accent: '#0044cc',
  softBg: '#eff6ff',
  softBorder: '#bfdbfe',
  text: '#0044cc'
};

export default function HomeSarkariSidebar({ categoriesData }: Props) {
  if (!categoriesData || categoriesData.length === 0) {
    return null;
  }

  const totalCount = categoriesData.reduce((sum, cat) => sum + (Number(cat.count) || 0), 0);

  return (
    <aside className="sarkari-home-sidebar" aria-label="Exam & Job Updates Quick Links">
      <div className="shs-v2-shell">
        <div className="shs-v2-top-stripe" />

        <div className="shs-v2-head">
          <div className="shs-v2-title-group">
            <span className="shs-v2-live-pill">
              <span className="shs-v2-pulse-dot" />
              Live Alerts
            </span>
            <h2 className="shs-v2-heading">Exam &amp; Job Updates</h2>
            <p className="shs-v2-sub">Admit Card, Jobs, Answer Key, Results &amp; Syllabus</p>
          </div>
          <Link href="/sarkari" prefetch={true} className="shs-v2-hub-link">
            <span>All Hub</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        <nav className="shs-v2-bento-nav" aria-label="Open Update Category Pages">
          <Link
            href="/sarkari"
            prefetch={true}
            className="shs-v2-tile is-active"
            style={{
              ['--tile-accent' as string]: '#0044cc',
              ['--tile-soft' as string]: '#eff6ff',
              ['--tile-border' as string]: '#bfdbfe'
            }}
          >
            <span className="shs-v2-tile-dot" style={{ background: '#0044cc' }} />
            <span className="shs-v2-tile-label">All Updates</span>
            {totalCount > 0 && <span className="shs-v2-tile-cnt">{totalCount}</span>}
          </Link>

          {categoriesData.map((cat) => {
            const theme = CATEGORY_THEMES[cat.slug] || DEFAULT_THEME;
            return (
              <Link
                key={cat.slug}
                href={cat.route}
                prefetch={true}
                className="shs-v2-tile"
                style={{
                  ['--tile-accent' as string]: theme.accent,
                  ['--tile-soft' as string]: theme.softBg,
                  ['--tile-border' as string]: theme.softBorder
                }}
              >
                <span className="shs-v2-tile-dot" style={{ background: theme.accent }} />
                <span className="shs-v2-tile-label">{cat.shortTitle}</span>
                {cat.count > 0 && <span className="shs-v2-tile-cnt">{cat.count}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
