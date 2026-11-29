export const runtime = 'edge';
export const revalidate = 30;

import { buildCategoryMetadata, renderCategoryPage } from '../lib/sarkariPageHelper';

export const metadata = buildCategoryMetadata('answer-key');

export default async function AnswerKeyUpdatesPage({
  searchParams
}: {
  searchParams?: Promise<{ page?: string; q?: string }>;
}) {
  return renderCategoryPage('answer-key', searchParams);
}
