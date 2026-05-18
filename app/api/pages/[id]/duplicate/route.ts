import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { queryOne, execute } from '@/lib/db';
import { apiError, apiSuccess, slugify } from '@/lib/utils';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;

    const page = await queryOne<{ id: number; project_id: number; title: string; slug: string; content: string; seo: string }>(
      `SELECT pg.* FROM sb_pages pg
       JOIN sb_projects p ON p.id = pg.project_id
       WHERE pg.id = ? AND p.user_id = ?`,
      [id, auth.userId]
    );
    if (!page) return apiError('Page not found', 404);

    const newTitle = `${page.title} (Copy)`;
    const newSlug = slugify(newTitle) + '-' + Date.now();

    const result = await execute(
      'INSERT INTO sb_pages (project_id, title, slug, content, seo, is_home, sort_order) VALUES (?, ?, ?, ?, ?, 0, 999)',
      [page.project_id, newTitle, newSlug, page.content, page.seo]
    );

    const newPage = await queryOne('SELECT * FROM sb_pages WHERE id = ?', [result.insertId]);
    return apiSuccess(newPage, 201);
  } catch (err) {
    console.error('Duplicate page error:', err);
    return apiError('Internal server error', 500);
  }
}
