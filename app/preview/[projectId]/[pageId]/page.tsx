import { queryOne } from '@/lib/db';
import { PageRenderer } from '@/components/builder/ComponentRenderer';
import { PageStructure } from '@/types/builder';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ projectId: string; pageId: string }>;
}

async function getPageData(projectId: string, pageId: string) {
  return queryOne<{
    id: number;
    title: string;
    slug: string;
    content: string;
    seo: string;
    status: string;
  }>(
    `SELECT pg.id, pg.title, pg.slug, pg.content, pg.seo, pg.status
     FROM sb_pages pg
     JOIN sb_projects p ON p.id = pg.project_id
     WHERE pg.id = ? AND pg.project_id = ?`,
    [pageId, projectId]
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projectId, pageId } = await params;
  const page = await getPageData(projectId, pageId);
  if (!page) return { title: 'Page Not Found' };

  const seo = typeof page.seo === 'string' ? JSON.parse(page.seo) : page.seo;
  return {
    title: seo?.title || page.title,
    description: seo?.description,
    keywords: seo?.keywords,
    openGraph: {
      title: seo?.ogTitle || seo?.title || page.title,
      description: seo?.ogDescription || seo?.description,
      images: seo?.ogImage ? [seo.ogImage] : [],
    },
    robots: seo?.noIndex ? { index: false } : { index: true },
  };
}

export default async function PreviewPage({ params }: Props) {
  const { projectId, pageId } = await params;
  const page = await getPageData(projectId, pageId);

  if (!page) notFound();

  const content: PageStructure = typeof page.content === 'string' ? JSON.parse(page.content) : page.content;

  return (
    <div className="min-h-screen">
      <PageRenderer sections={content.sections ?? []} />
    </div>
  );
}
