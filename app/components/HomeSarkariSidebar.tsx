'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SarkariPost } from '../lib/sarkariConstants';

export interface HomeSarkariCategoryData {
  slug: string;
  title: string;
  shortTitle: string;
  route: string;
  headerBg: string;
  count: number;
  posts: SarkariPost[];
}

interface Props {
  categoriesData: HomeSarkariCategoryData[];
}

export default function HomeSarkariSidebar({ categoriesData }: Props) {
  const [activeTab, setActiveTab] = useState<string>('all');

  if (!categoriesData || categoriesData.length === 0) {
    return null;
  }

  const visibleBlocks =
    activeTab === 'all'
      ? categoriesData
      : categoriesData.filter((c) => c.slug === activeTab);

  return (
    <aside className="sarkari-home-sidebar" aria-label="Latest Sarkari Jobs, Admit Card, Results, Answer Key & Syllabus">
      {/* Top Portal Card Header */}
      <div className="shs-header-card">
        <div className="shs-header-top">
          <div>
            <h2 className="shs-main-title">Sarkari Exam Updates</h2>
            <p className="shs-main-sub">Jobs, Admit Card, Results, Keys &amp; Syllabus</p>
          </div>
          <Link href="/sarkari" className="shs-hub-btn">
            View All ↗
          </Link>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="shs-tabs-row" role="tablist" aria-label="Filter Sarkari Categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`shs-tab-pill${activeTab === 'all' ? ' active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All (5)
          </button>
          {categoriesData.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={activeTab === cat.slug}
              className={`shs-tab-pill${activeTab === cat.slug ? ' active' : ''}`}
              onClick={() => setActiveTab(cat.slug)}
            >
              {cat.shortTitle}
              {cat.count > 0 && <span className="shs-tab-cnt">{cat.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Category Boxes */}
      <div className="shs-boxes-stack">
        {visibleBlocks.map((cat) => {
          const shownPosts = activeTab === 'all' ? cat.posts.slice(0, 5) : cat.posts.slice(0, 12);
          return (
            <section key={cat.slug} className="shs-cat-box">
              <div className="shs-cat-box-head" style={{ background: cat.headerBg }}>
                <Link href={cat.route} className="shs-cat-box-title">
                  {cat.title}
                </Link>
                <Link href={cat.route} className="shs-cat-box-more">
                  {cat.count > 0 ? `${cat.count} Posts →` : 'Open →'}
                </Link>
              </div>

              <ul className="shs-cat-list">
                {shownPosts.length > 0 ? (
                  shownPosts.map((post) => (
                    <li key={post.id} className="shs-cat-item">
                      <span className="shs-chevron">›</span>
                      <div className="shs-item-body">
                        <Link href={`/post/${post.slug}`} className="shs-item-link">
                          {post.title}
                        </Link>
                        {post.last_date && (
                          <span className="shs-lastdate-tag">Last Date: {post.last_date}</span>
                        )}
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="shs-cat-empty">
                    No {cat.title.toLowerCase()} posted yet.{' '}
                    <Link href={cat.route}>Browse section →</Link>
                  </li>
                )}
              </ul>

              <div className="shs-cat-foot">
                <Link href={cat.route}>
                  View All {cat.title} →
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
