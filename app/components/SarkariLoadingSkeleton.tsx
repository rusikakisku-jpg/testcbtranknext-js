import SarkariPortalHeader from './SarkariPortalHeader';

export default function SarkariLoadingSkeleton() {
  return (
    <div className="gez-portal-root" aria-busy="true" aria-label="Loading updates">
      <SarkariPortalHeader currentPath="" />
      <main className="container" style={{ paddingTop: '18px', paddingBottom: '36px' }}>
        <div className="gez-cat-strip" style={{ opacity: 0.75 }}>
          <span className="gez-cat-strip-link">Loading...</span>
        </div>
        <div className="sarkari-box" style={{ marginTop: '12px' }}>
          <div className="sarkari-box-header">Loading Latest Updates...</div>
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                style={{
                  height: '18px',
                  borderRadius: '6px',
                  background: '#e2e8f0',
                  width: n % 2 === 0 ? '82%' : '94%',
                  animation: 'pulse 1.5s infinite'
                }}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
