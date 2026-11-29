const SARKARI_EXACT_OR_PREFIX_ROUTES = [
  '/sarkari',
  '/latest-jobs',
  '/admit-card',
  '/results',
  '/answer-key',
  '/syllabus',
  '/category',
  '/post',
  '/search'
];

export function isSarkariPortalRoute(pathname?: string | null): boolean {
  if (!pathname) return false;
  return SARKARI_EXACT_OR_PREFIX_ROUTES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}
