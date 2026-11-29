'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SarkariPost, formatShortDate } from '../lib/sarkariConstants';

export interface HomeSarkariCategoryData {
  slug: string;
  title: string;
  shortTitle: string;
  route: string;
  headerBg?: string;
  count: number;
  posts: SarkariPost[];
}

interface Props {
  categoriesData: HomeSarkariCategoryData[];
}

interface CategoryTheme {
  accent: string;
  softBg: string;
  softBorder: string;
  text: string;
  gradient: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'admit-card': {
    accent: '#2563eb',
    softBg: '#eff6ff',
    softBorder: '#bfdbfe',
    text: '#1d4ed8',
    gradient: 'linear-gradient(90deg, #2563eb, #3b82f6)'
  },
  'latest-jobs': {
    accent: '#e11d48',
    softBg: '#fff1f2',
    softBorder: '#fecdd3',
    text: '#be123c',
    gradient: 'linear-gradient(90deg, #e11d48, #f43f5e)'
  },
  'answer-key': {
    accent: '#7c3aed',
    softBg: '#f5f3ff',
    softBorder: '#ddd6fe',
    text: '#6d28d9',
    gradient: 'linear-gradient(90deg, #7c3aed, #8b5cf6)'
  },
  'result': {
    accent: '#059669',
    softBg: '#ecfdf5',
    softBorder: '#a7f3d0',
    text: '#047857',
    gradient: 'linear-gradient(90deg, #059669, #10b981)'
  },
  'syllabus': {
    accent: '#d97706',
    softBg: '#fffbeb',
    softBorder: '#fde68a',
    text: '#b45309',
    gradient: 'linear-gradient(90deg, #d97706, #f59e0b)'
  }
};

const DEFAULT_THEME: CategoryTheme = {
  accent: '#0044cc',
  softBg: '#eff6ff',
  softBorder: '#bfdbfe',
  text: '#0044cc',
  gradient: 'linear-gradient(90deg, #0044cc, #0b69ff)'
};

function CategoryIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'admit-card':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 10h4" />
          <path d="M7 14h6" />
          <circle cx="16.5" cy="11.5" r="1.5" />
        </svg>
      );
    case 'latest-jobs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 13h18" />
        </svg>
      );
    case 'answer-key':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case 'result':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 21h8" />
          <path d="M12 17v4" />
          <path d="M7 4h10v6a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3" />
          <path d="M17 6h3v2a3 3 0 0 1-3 3" />
        </svg>
      );
    case 'syllabus':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M8 7h8" />
          <path d="M8 11h6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4l3 2" />
        </svg>
      );
  }
}

export default function HomeSarkariSidebar({ categoriesData }: Props) {
  const [activeTab, setActiveTab] = useState<string>('all');

  if (!categoriesData || categoriesData.length === 0) {
    return null;
  }

  const totalCount = categoriesData.reduce((sum, cat) => sum + (Number(cat.count) || 0), 0);
  const visibleBlocks =
    activeTab === 'all'
      ? categoriesData
      : categoriesData.filter((c) => c.slug === activeTab);

  return (
    <aside className="sarkari-home-sidebar" aria-label="Exam & Sarkari Updates">
      {/* Modern Glass-Card Dashboard Header */}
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
          <Link href="/sarkari" className="shs-v2-hub-link">
            <span>All Hub</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        {/* Modern Bento Category Tiles Switcher */}
        <div className="shs-v2-bento-nav" role="tablist" aria-label="Filter Update Categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`shs-v2-tile${activeTab === 'all' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            <span className="shs-v2-tile-dot" style={{ background: '#0044cc' }} />
            <span className="shs-v2-tile-label">All Updates</span>
            {totalCount > 0 && <span className="shs-v2-tile-cnt">{totalCount}</span>}
          </button>

          {categoriesData.map((cat) => {
            const theme = CATEGORY_THEMES[cat.slug] || DEFAULT_THEME;
            const isSelected = activeTab === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`shs-v2-tile${isSelected ? ' is-active' : ''}`}
                style={
                  isSelected
                    ? {
                        background: theme.softBg,
                        borderColor: theme.accent,
                        color: theme.text
                      }
                    : undefined
                }
                onClick={() => setActiveTab(cat.slug)}
              >
                <span className="shs-v2-tile-dot" style={{ background: theme.accent }} />
                <span className="shs-v2-tile-label">{cat.shortTitle}</span>
                {cat.count > 0 && (
                  <span
                    className="shs-v2-tile-cnt"
                    style={
                      isSelected
                        ? { background: theme.accent, color: '#ffffff' }
                        : undefined
                    }
                  >
                    {cat.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Feed Cards */}
      <div className={`shs-v2-cards-wrap${activeTab === 'all' ? ' is-multi' : ' is-single'}`}>
        {visibleBlocks.map((cat) => {
          const theme = CATEGORY_THEMES[cat.slug] || DEFAULT_THEME;
          const shownPosts = activeTab === 'all' ? cat.posts.slice(0, 4) : cat.posts.slice(0, 12);

          return (
            <section
              key={cat.slug}
              className="shs-v2-card"
              style={{ ['--cat-accent' as string]: theme.accent }}
            >
              <div className="shs-v2-card-bar" style={{ background: theme.gradient }} />

              <div className="shs-v2-card-head">
                <Link href={cat.route} className="shs-v2-card-title-link">
                  <span
                    className="shs-v2-icon-box"
                    style={{
                      background: theme.softBg,
                      color: theme.text,
                      borderColor: theme.softBorder
                    }}
                  >
                    <CategoryIcon slug={cat.slug} />
                  </span>
                  <span className="shs-v2-card-title-text">
                    <span className="shs-v2-card-name">{cat.title}</span>
                    <span className="shs-v2-card-meta">
                      {cat.count > 0 ? `${cat.count} updates available` : 'Latest section'}
                    </span>
                  </span>
                </Link>

                <Link
                  href={cat.route}
                  className="shs-v2-view-pill"
                  style={{
                    color: theme.text,
                    background: theme.softBg,
                    borderColor: theme.softBorder
                  }}
                >
                  More →
                </Link>
              </div>

              <div className="shs-v2-feed">
                {shownPosts.length > 0 ? (
                  shownPosts.map((post) => {
                    const isHot = Number(post.is_featured) === 1;
                    const displayDate = post.post_date || post.updated_at || post.created_at;
                    return (
                      <Link key={post.id} href={`/post/${post.slug}`} className="shs-v2-row">
                        <div className="shs-v2-row-main">
                          <div className="shs-v2-row-title-line">
                            <span
                              className="shs-v2-row-bullet"
                              style={{ background: theme.accent }}
                              aria-hidden="true"
                            />
                            <span className="shs-v2-row-title">{post.title}</span>
                          </div>

                          <div className="shs-v2-row-badges">
                            {isHot && <span className="shs-v2-tag is-new">NEW</span>}
                            {post.department && (
                              <span className="shs-v2-tag is-dept">{post.department}</span>
                            )}
                            {post.last_date ? (
                              <span className="shs-v2-tag is-date">Last Date: {post.last_date}</span>
                            ) : displayDate ? (
                              <span className="shs-v2-tag is-subtle">{formatShortDate(displayDate)}</span>
                            ) : null}
                            {post.total_vacancy && (
                              <span className="shs-v2-tag is-vac">{post.total_vacancy}</span>
                            )}
                          </div>
                        </div>

                        <span className="shs-v2-row-arrow" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </Link>
                    );
                  })
                ) : (
                  <div className="shs-v2-empty">
                    <span>No {cat.title.toLowerCase()} added yet.</span>
                    <Link href={cat.route} style={{ color: theme.text }}>
                      Open section →
                    </Link>
                  </div>
                )}
              </div>

              <Link href={cat.route} className="shs-v2-card-foot">
                <span>Browse all {cat.title}</span>
                <span>→</span>
              </Link>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
