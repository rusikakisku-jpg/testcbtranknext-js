'use client';

import Link from 'next/link';
import { ADSENSE_CONFIG } from '../config/adsense';
import { AdBanner } from './GoogleAdSense';

interface Props {
  settings?: Record<string, string>;
}

export default function SarkariPortalFooter({ settings = {} }: Props) {
  const year = new Date().getFullYear();
  const siteTitle = (settings.site_title || 'CBT RANK').trim();
  const rawDomain = (settings.site_domain || 'https://cbtrank.com').trim();
  const displayDomain = rawDomain
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '') || 'cbtrank.com';

  const rawCopy = (settings.copyright_text || `© ${year} ${displayDomain}. All Rights Reserved.`).trim();
  const copyText = rawCopy
    .replace(/\{year\}/gi, String(year))
    .replace(/govtexamzone\.com/gi, displayDomain);

  return (
    <>
      <div style={{ margin: '18px auto 6px', maxWidth: '1040px', padding: '0 10px' }}>
        <AdBanner slotId={ADSENSE_CONFIG.SLOTS.FOOTER_BANNER} />
      </div>

      <footer className="gez-site-footer">
        <div className="container">
          <div className="gez-footer-seo-content">
            <h3>
              {siteTitle} Sarkari Updates : Government Jobs {year} Latest Online Form, Results, Admit Card
            </h3>
            <p>
              Millions of aspirants prepare every year for Central and State Government recruitment examinations.{' '}
              <strong>{siteTitle} ({displayDomain})</strong> provides fast, structured notifications for latest
              government jobs, online application forms, admit cards, official answer keys, syllabus PDFs, and exam
              results alongside our live CBT Rank &amp; Score Calculator.
            </p>

            <h3>Major Recruitment &amp; Competitive Examinations Covered</h3>
            <p>
              Stay informed across major Indian examination boards including{' '}
              <b>
                UPSC, SSC (CGL, CHSL, MTS, GD), Railway Recruitment Boards (RRB NTPC, Group D, ALP, Technician), State
                PSCs, Police Recruitment, Banking (IBPS, SBI, RBI), Defense, Teaching (CTET, State TET), and NTA
              </b>
              . Candidate eligibility notifications span 10th Pass, 12th Intermediate, ITI, Diploma, Graduate, and Post
              Graduate recruitments.
            </p>
          </div>

          <div className="gez-footer-bottom">
            <nav className="gez-footer-links" aria-label="Portal Footer Links">
              <Link href="/sarkari">Home</Link>
              <span aria-hidden="true">|</span>
              <Link href="/">CBTRank Calculator</Link>
              <span aria-hidden="true">|</span>
              <Link href="/latest-jobs">Latest Jobs</Link>
              <span aria-hidden="true">|</span>
              <Link href="/results">Results</Link>
              <span aria-hidden="true">|</span>
              <Link href="/admit-card">Admit Card</Link>
              <span aria-hidden="true">|</span>
              <Link href="/answer-key">Answer Key</Link>
              <span aria-hidden="true">|</span>
              <Link href="/syllabus">Syllabus</Link>
              <span aria-hidden="true">|</span>
              <Link href="/about-us">About Us</Link>
              <span aria-hidden="true">|</span>
              <Link href="/contact-us">Contact Us</Link>
              <span aria-hidden="true">|</span>
              <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
              <span aria-hidden="true">|</span>
              <Link href="/disclaimer">Disclaimer</Link>
              <span aria-hidden="true">|</span>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </nav>

            <p className="gez-footer-copy">{copyText}</p>
            <p className="gez-footer-disclaimer">
              Disclaimer: {siteTitle} ({displayDomain}) is an independent public information and exam analysis portal.
              We are not affiliated with any government agency or recruitment board. All recruitment details are
              referenced from official examination notifications.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
