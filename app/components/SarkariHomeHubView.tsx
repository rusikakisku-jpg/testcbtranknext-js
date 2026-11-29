import Link from 'next/link';
import {
  SARKARI_CATEGORIES,
  SarkariBadge,
  SarkariMarquee,
  SarkariPost
} from '../lib/sarkariConstants';
import SarkariPortalFooter from './SarkariPortalFooter';
import SarkariPortalHeader from './SarkariPortalHeader';
import SarkariSubheader from './SarkariSubheader';

interface Props {
  settings: Record<string, string>;
  badges: SarkariBadge[];
  marquees: SarkariMarquee[];
  categoryPosts: Record<string, SarkariPost[]>;
  hiddenCategories: Set<string>;
}

const BOX_ORDER = [
  { slug: 'latest-jobs', title: 'Latest Jobs', moreLabel: 'View More Latest Jobs →', emptyText: 'No jobs posted yet.' },
  { slug: 'admit-card', title: 'Admit Card', moreLabel: 'View More Admit Card →', emptyText: 'No admit cards available yet.' },
  { slug: 'answer-key', title: 'Answer Key', moreLabel: 'View More Answer Key →', emptyText: 'No answer keys available yet.' },
  { slug: 'result', title: 'Result', moreLabel: 'View More Result →', emptyText: 'No results available yet.' },
  { slug: 'syllabus', title: 'Syllabus', moreLabel: 'View More Syllabus →', emptyText: 'No syllabus updates posted yet.' },
  { slug: 'certificate-verification', title: 'Certificate Verification', moreLabel: 'View More Verification →', emptyText: 'No verification services listed.' },
  { slug: 'admission', title: 'Admission', moreLabel: 'View More Admission →', emptyText: 'No admission forms available yet.' },
  { slug: 'important', title: 'Important', moreLabel: 'View More Important →', emptyText: 'No updates listed.' }
];

export default function SarkariHomeHubView({
  settings,
  badges,
  marquees,
  categoryPosts,
  hiddenCategories
}: Props) {
  const visibleBoxes = BOX_ORDER.filter((b) => !hiddenCategories.has(b.slug));
  const siteTitle = (settings.site_title || 'CBT RANK').trim();
  const rawDomain = (settings.site_domain || 'https://cbtrank.com').trim();
  const displayDomain = rawDomain.replace(/^https?:\/\//i, '').replace(/\/.*$/, '') || 'cbtrank.com';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is ${siteTitle} (${displayDomain}) Job Updates and what information is provided?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${siteTitle} provides fast updates for Central and State Government Jobs, Online Application Forms, Exam Dates, Admit Cards, Official Answer Keys, Syllabus, and Exam Results alongside live CBT rank calculation.`
        }
      },
      {
        '@type': 'Question',
        name: `Are all government job alerts and services on ${siteTitle} free?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, 100% free. We never charge candidates any registration fees, subscription costs, or guidance charges. All notification briefs, syllabus outlines, and direct official links are free for all aspirants.'
        }
      },
      {
        '@type': 'Question',
        name: 'How are recruitment notifications verified on this website?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our editorial team cross-checks circulars directly with official government employment gazettes and statutory commission portals (SSC, UPSC, RRB, State PSCs, NTA). Every post includes direct official portal links.'
        }
      },
      {
        '@type': 'Question',
        name: 'How do I apply online for the latest government vacancies?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Click on the notification of your interest in the Latest Jobs box, verify eligibility, age limit, and last date, then use the Apply Online link in the Important Links section at the bottom to visit the official portal.'
        }
      },
      {
        '@type': 'Question',
        name: 'How can I download Admit Cards and check Examination Results?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Open the Admit Card or Result category on our portal, click your exam notification, and follow the active official server link with your registration or roll number.'
        }
      }
    ]
  };

  return (
    <div className="gez-portal-root">
      <SarkariPortalHeader settings={settings} currentPath="/sarkari" />
      <h1 className="gez-sr-only">
        {(settings.site_title || 'CBT RANK').toUpperCase()} — Latest Govt Jobs, Admit Card, Results, Answer Key &amp; Syllabus
      </h1>

      <SarkariSubheader
        settings={settings}
        badges={badges}
        marquees={marquees}
        showMarquees={false}
        showSearch={false}
        showBadges={true}
      />

      <main className="container">
        {visibleBoxes.length > 0 && (
          <section className="content-grid-3">
            {visibleBoxes.map((box) => {
              const items = categoryPosts[box.slug] || [];
              const targetHref = SARKARI_CATEGORIES[box.slug]?.route || `/category/${box.slug}`;
              return (
                <div key={box.slug} className="sarkari-box" data-category-box={box.slug}>
                  <div className="sarkari-box-header">
                    <Link href={targetHref}>{box.title}</Link>
                  </div>
                  <ul className="sarkari-box-list">
                    {items.length > 0 ? (
                      items.map((post) => (
                        <li key={post.id}>
                          <span className="list-chevron">›</span>
                          <div>
                            <Link href={`/post/${post.slug}`}>{post.title}</Link>
                          </div>
                        </li>
                      ))
                    ) : (
                      <li>
                        <span style={{ color: '#64748b' }}>{box.emptyText}</span>
                      </li>
                    )}
                  </ul>
                  <div className="sarkari-box-footer">
                    <Link href={targetHref}>{box.moreLabel}</Link>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* GovtExamZone Authentic Homepage FAQ Section with Schema.org FAQPage */}
        <section className="homepage-faq-section" style={{ margin: '25px 0 10px 0' }}>
          <div
            className="sarkari-box"
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
            }}
          >
            <div
              className="sarkari-box-header"
              style={{
                textAlign: 'left',
                padding: '12px 18px',
                fontSize: '15px',
                fontWeight: 700,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <span>❓ Frequently Asked Questions (FAQ) - {siteTitle}</span>
              <Link
                href="/latest-jobs"
                style={{ fontSize: '12.5px', color: '#fff', textDecoration: 'underline', fontWeight: 'normal' }}
              >
                Browse Latest Jobs →
              </Link>
            </div>

            <div style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <details style={{ border: '1px solid #e2e8f0', borderRadius: '5px', background: '#f8fafc', overflow: 'hidden' }}>
                  <summary style={{ fontWeight: 700, color: '#0f172a', padding: '11px 14px', cursor: 'pointer', userSelect: 'none', background: '#f1f5f9', fontSize: '14px' }}>
                    Q1: What is {siteTitle} ({displayDomain}) Job Updates and what information is provided?
                  </summary>
                  <div style={{ padding: '12px 14px', color: '#334155', fontSize: '13.5px', lineHeight: 1.6, background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                    {siteTitle} is an independent educational news and candidate notification portal. We provide fast live updates for Central and State Government Jobs (Sarkari Naukri), Online Application Forms, Exam Dates, Admit Cards, Official Answer Keys, Syllabus, and Results across UPSC, SSC, Railways, State Police, Banking, and Teaching exams.
                  </div>
                </details>

                <details style={{ border: '1px solid #e2e8f0', borderRadius: '5px', background: '#f8fafc', overflow: 'hidden' }}>
                  <summary style={{ fontWeight: 700, color: '#0f172a', padding: '11px 14px', cursor: 'pointer', userSelect: 'none', background: '#f1f5f9', fontSize: '14px' }}>
                    Q2: Are all government job alerts and services on {siteTitle} free?
                  </summary>
                  <div style={{ padding: '12px 14px', color: '#334155', fontSize: '13.5px', lineHeight: 1.6, background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                    Yes, 100% free. We never charge candidates any registration fees, subscription costs, or guidance charges. All notification briefs, syllabus documents, cutoff tools, and direct official links are completely free for all aspirants.
                  </div>
                </details>

                <details style={{ border: '1px solid #e2e8f0', borderRadius: '5px', background: '#f8fafc', overflow: 'hidden' }}>
                  <summary style={{ fontWeight: 700, color: '#0f172a', padding: '11px 14px', cursor: 'pointer', userSelect: 'none', background: '#f1f5f9', fontSize: '14px' }}>
                    Q3: How are recruitment notifications verified on this website?
                  </summary>
                  <div style={{ padding: '12px 14px', color: '#334155', fontSize: '13.5px', lineHeight: 1.6, background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                    Our editorial desk cross-checks circulars directly with official government employment gazettes and statutory commission portals (SSC, UPSC, RRB, State PSCs, NTA). Every post includes direct links to the official PDF notification for complete transparency.
                  </div>
                </details>

                <details style={{ border: '1px solid #e2e8f0', borderRadius: '5px', background: '#f8fafc', overflow: 'hidden' }}>
                  <summary style={{ fontWeight: 700, color: '#0f172a', padding: '11px 14px', cursor: 'pointer', userSelect: 'none', background: '#f1f5f9', fontSize: '14px' }}>
                    Q4: How do I apply online for the latest government vacancies?
                  </summary>
                  <div style={{ padding: '12px 14px', color: '#334155', fontSize: '13.5px', lineHeight: 1.6, background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                    Click on the notification of your interest in the &ldquo;Latest Jobs&rdquo; box. Review the eligibility requirements, age limit, and last dates. In the &ldquo;Important Links&rdquo; section at the bottom, click &ldquo;Apply Online&rdquo; to navigate securely to the official department application portal.
                  </div>
                </details>

                <details style={{ border: '1px solid #e2e8f0', borderRadius: '5px', background: '#f8fafc', overflow: 'hidden' }}>
                  <summary style={{ fontWeight: 700, color: '#0f172a', padding: '11px 14px', cursor: 'pointer', userSelect: 'none', background: '#f1f5f9', fontSize: '14px' }}>
                    Q5: How can I download Admit Cards and check Examination Results?
                  </summary>
                  <div style={{ padding: '12px 14px', color: '#334155', fontSize: '13.5px', lineHeight: 1.6, background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
                    Visit the &ldquo;Admit Card&rdquo; or &ldquo;Result&rdquo; category on our portal. Click on your exam name and select the active download link. Enter your Registration Number or Roll Number and Date of Birth to access your hall ticket or scorecard on the official website.
                  </div>
                </details>
              </div>
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </section>
      </main>
      <SarkariPortalFooter settings={settings} />
    </div>
  );
}
