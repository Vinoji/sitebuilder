import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { queryOne, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;

    const page = await queryOne<{ id: number }>(
      `SELECT pg.id FROM sb_pages pg
       JOIN sb_projects p ON p.id = pg.project_id
       WHERE pg.id = ? AND p.user_id = ?`,
      [id, auth.userId]
    );
    if (!page) return apiError('Page not found', 404);

    await execute(
      "UPDATE sb_pages SET status = 'published', published_at = NOW() WHERE id = ?",
      [id]
    );
    return apiSuccess({ success: true, message: 'Page published successfully' });
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;

    const page = await queryOne<{ id: number }>(
      `SELECT pg.id FROM sb_pages pg
       JOIN sb_projects p ON p.id = pg.project_id
       WHERE pg.id = ? AND p.user_id = ?`,
      [id, auth.userId]
    );
    if (!page) return apiError('Page not found', 404);

    await execute("UPDATE sb_pages SET status = 'draft' WHERE id = ?", [id]);
    return apiSuccess({ success: true, message: 'Page unpublished' });
  } catch {
    return apiError('Unauthorized', 401);
  }
}
