import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { query, queryOne, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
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

    const versions = await query(
      `SELECT v.id, v.version_number, v.label, v.created_at, u.name as created_by_name
       FROM sb_page_versions v
       JOIN sb_users u ON u.id = v.created_by
       WHERE v.page_id = ?
       ORDER BY v.version_number DESC
       LIMIT 20`,
      [id]
    );
    return apiSuccess(versions);
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const { versionId } = await req.json();

    const page = await queryOne<{ id: number }>(
      `SELECT pg.id FROM sb_pages pg
       JOIN sb_projects p ON p.id = pg.project_id
       WHERE pg.id = ? AND p.user_id = ?`,
      [id, auth.userId]
    );
    if (!page) return apiError('Page not found', 404);

    const version = await queryOne<{ content: string }>(
      'SELECT content FROM sb_page_versions WHERE id = ? AND page_id = ?',
      [versionId, id]
    );
    if (!version) return apiError('Version not found', 404);

    await execute('UPDATE sb_pages SET content = ? WHERE id = ?', [version.content, id]);
    return apiSuccess({ success: true, message: 'Version restored' });
  } catch {
    return apiError('Unauthorized', 401);
  }
}
