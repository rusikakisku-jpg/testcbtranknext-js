'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface Props {
  settings?: Record<string, string>;
  currentPath?: string;
  searchQuery?: string;
}

const NAV_ITEMS = [
  { href: '/sarkari', label: 'Home', icon: '🏠' },
  { href: '/latest-jobs', label: 'Latest Jobs', icon: '💼' },
  { href: '/results', label: 'Results', icon: '🏆' },
  { href: '/admit-card', label: 'Admit Card', icon: '🎫' },
  { href: '/answer-key', label: 'Answer Key', icon: '🔑' },
  { href: '/syllabus', label: 'Syllabus', icon: '📚' },
  { href: '/', label: 'CBTRank Tool', icon: '🧮' }
];

export default function SarkariPortalHeader({
  settings = {},
  currentPath,
  searchQuery = ''
}: Props) {
  const browserPathname = usePathname();
  const activePath = currentPath ?? browserPathname ?? '/sarkari';
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const siteTitle = (settings.site_title || 'CBT RANK').trim().toUpperCase();
  const headerSubtitle = (
    settings.header_subtitle || 'WWW.CBTRANK.COM — LATEST GOVT JOBS, ADMIT CARD & RESULTS'
  ).trim();
  const logoUrl = (settings.site_logo || 'https://upload.cbtrank.com/logo.png').trim();

  const isNavItemActive = (href: string) => {
    if (href === '/') return false;
    if (href === '/sarkari') return activePath === '/sarkari';
    return activePath === href || activePath.startsWith(`${href}/`);
  };

  return (
    <div className="gez-header-wrap">
      {/* GovtExamZone Authentic Crimson Brand Banner */}
      <header className="gez-site-header">
        <div className="container">
          <div className="gez-header-inner">
            {logoUrl && (
              <Link href="/sarkari" prefetch={true} className="gez-header-logo" title={`${siteTitle} Job Updates`}>
                <img src={logoUrl} alt={`${siteTitle} Logo`} width={82} height={82} />
              </Link>
            )}
            <div className="gez-header-text">
              <div className="gez-header-title">
                <Link href="/sarkari" prefetch={true}>
                  {siteTitle}
                </Link>
              </div>
              <div className="gez-header-subtitle">{headerSubtitle}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Black Navigation Bar */}
      <nav className="gez-main-nav" aria-label="Sarkari Portal Navigation">
        <div className="container">
          {/* Mobile Bar: Hamburger Left, Search Right */}
          <div className="gez-mobile-nav-bar">
            <button
              type="button"
              className={`gez-nav-toggle-btn${menuOpen ? ' active' : ''}`}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
            >
              <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
            </button>

            <Link href="/sarkari" prefetch={true} className="gez-mobile-brand-mini">
              {siteTitle} UPDATES
            </Link>

            <button
              type="button"
              className={`gez-mobile-search-btn${searchOpen ? ' active' : ''}`}
              aria-label="Search notifications"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setMenuOpen(false);
              }}
            >
              <span aria-hidden="true">🔍</span>
            </button>
          </div>

          <ul className={`gez-nav-menu${menuOpen ? ' active' : ''}${searchOpen ? ' active search-only' : ''}`}>
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={true}
                    className={active ? 'active' : ''}
                    onClick={() => {
                      setMenuOpen(false);
                      setSearchOpen(false);
                    }}
                  >
                    <span className="gez-menu-icon" aria-hidden="true">{item.icon}</span>
                    <span className="gez-menu-label">{item.label}</span>
                    <span className="gez-menu-chevron" aria-hidden="true">›</span>
                  </Link>
                </li>
              );
            })}

            <li className="gez-nav-search-item">
              <form action="/search" method="GET" className="gez-header-search-form">
                <span className="gez-header-search-icon" aria-hidden="true">🔍</span>
                <input
                  type="text"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Search Exams, Jobs..."
                  aria-label="Search notifications"
                />
                <button type="submit" className="gez-header-search-btn">
                  Search
                </button>
              </form>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
