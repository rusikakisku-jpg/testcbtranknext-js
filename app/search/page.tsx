export const runtime = 'edge';

import type { Metadata } from 'next';
import Link from 'next/link';
import SarkariPortalFooter from '../components/SarkariPortalFooter';
import SarkariPortalHeader from '../components/SarkariPortalHeader';
import SarkariSubheader from '../components/SarkariSubheader';
import { SARKARI_CATEGORIES } from '../lib/sarkariConstants';
import {
  fetchSarkariBadges,
  getSarkariSettings,
  searchActiveSarkariPosts
} from '../lib/sarkariDb';

export const metadata: Metadata = {
  title: 'Search Notifications - Jobs, Admit Card, Results & Answer Key',
  robots: { index: false, follow: true }
};

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const query = (sp.q || '').trim();
  const [settings, badges, posts] = await Promise.all([
    getSarkariSettings(),
    fetchSarkariBadges(),
    query ? searchActiveSarkariPosts(query, 40, 0) : Promise.resolve([])
  ]);

  return (
    <div className="gez-portal-root">
      <SarkariPortalHeader settings={settings} currentPath="/search" searchQuery={query} />
      <SarkariSubheader
        settings={settings}
        badges={badges}
        searchQuery={query}
        showSearch={false}
        showBadges={false}
      />

      <main className="container">
        <div className="gez-breadcrumb-row">
          <Link href="/sarkari">🏠 Home</Link>
          <span>»</span>
          <span>Search Results</span>
        </div>

        <div className="sarkari-box" style={{ marginBottom: '30px' }}>
          <h1 className="sarkari-box-header" style={{ margin: 0, fontSize: '16px', lineHeight: 1.3 }}>
            Search Results {query ? `: "${query}"` : ''}
          </h1>

          <div
            style={{
              padding: '12px 18px',
              background: '#fafafa',
              borderBottom: '1px solid #ddd',
              fontSize: '13.5px',
              color: '#555',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div>
              Search Query: <b>{query || 'All'}</b>
            </div>
            <div
              style={{
                fontWeight: 'bold',
                color: 'var(--primary-red)',
                fontSize: '13px',
                background: '#ffebee',
                padding: '2px 8px',
                borderRadius: '4px'
              }}
            >
              Found: {posts.length} Results
            </div>
          </div>

          <ul className="sarkari-box-list">
            {posts.length > 0 ? (
              posts.map((post) => (
                <li key={post.id}>
                  <span className="list-chevron">›</span>
                  <div style={{ flex: 1 }}>
                    <Link href={`/post/${post.slug}`} style={{ fontWeight: 'bold', color: 'var(--link-blue)', fontSize: '14.5px' }}>
                      {post.title}
                    </Link>
                    {post.department && (
                      <span style={{ color: '#666', fontSize: '12.5px' }}> ({post.department})</span>
                    )}
                    <span className="tag-badge tag-blue" style={{ marginLeft: '6px' }}>
                      {SARKARI_CATEGORIES[post.category]?.name || post.category}
                    </span>
                    {post.last_date && (
                      <span className="tag-badge tag-green" style={{ marginLeft: '6px' }}>
                        Last Date: {post.last_date}
                      </span>
                    )}
                  </div>
                </li>
              ))
            ) : (
              <li style={{ padding: '24px', textAlign: 'center', color: '#666', justifyContent: 'center' }}>
                {query
                  ? `No notifications found matching "${query}". Try searching with shorter keywords like SSC, Railway, Constable, or CGL.`
                  : 'Enter a keyword in the search box above to find notifications.'}
              </li>
            )}
          </ul>
        </div>
      </main>
      <SarkariPortalFooter settings={settings} />
    </div>
  );
}
