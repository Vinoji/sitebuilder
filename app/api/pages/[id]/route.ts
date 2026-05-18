import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { queryOne, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';
import { z } from 'zod';

const updateSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  slug: z.string().optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  seo: z.record(z.string(), z.unknown()).optional(),
  status: z.enum(['draft', 'published']).optional(),
});

async function getPageWithAuth(pageId: number, userId: number) {
  return queryOne<{ id: number; project_id: number; title: string; slug: string; content: string; seo: string; status: string; is_home: number }>(
    `SELECT pg.* FROM sb_pages pg
     JOIN sb_projects p ON p.id = pg.project_id
     WHERE pg.id = ? AND p.user_id = ?`,
    [pageId, userId]
  );
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const page = await getPageWithAuth(Number(id), auth.userId);
    if (!page) return apiError('Page not found', 404);

    return apiSuccess({
      ...page,
      content: typeof page.content === 'string' ? JSON.parse(page.content) : page.content,
      seo: typeof page.seo === 'string' ? JSON.parse(page.seo) : page.seo,
    });
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const page = await getPageWithAuth(Number(id), auth.userId);
    if (!page) return apiError('Page not found', 404);

    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0].message);

    const updates = parsed.data;
    const fields: string[] = [];
    const values: unknown[] = [];

    if (updates.title !== undefined) { fields.push('title = ?'); values.push(updates.title); }
    if (updates.slug !== undefined) { fields.push('slug = ?'); values.push(updates.slug); }
    if (updates.content !== undefined) { fields.push('content = ?'); values.push(JSON.stringify(updates.content)); }
    if (updates.seo !== undefined) { fields.push('seo = ?'); values.push(JSON.stringify(updates.seo)); }
    if (updates.status !== undefined) {
      fields.push('status = ?');
      values.push(updates.status);
      if (updates.status === 'published') {
        fields.push('published_at = NOW()');
      }
    }

    if (fields.length === 0) return apiError('No fields to update');
    values.push(id);
    await execute(`UPDATE sb_pages SET ${fields.join(', ')} WHERE id = ?`, values);

    // Save version snapshot
    const currentContent = typeof page.content === 'string' ? page.content : JSON.stringify(page.content);
    const versionCount = await queryOne<{ count: number }>(
      'SELECT COUNT(*) as count FROM sb_page_versions WHERE page_id = ?',
      [id]
    );
    const nextVersion = ((versionCount as { count: number })?.count ?? 0) + 1;
    await execute(
      'INSERT INTO sb_page_versions (page_id, content, version_number, created_by) VALUES (?, ?, ?, ?)',
      [id, updates.content ? JSON.stringify(updates.content) : currentContent, nextVersion, auth.userId]
    );

    const updated = await getPageWithAuth(Number(id), auth.userId);
    return apiSuccess({
      ...updated,
      content: typeof updated!.content === 'string' ? JSON.parse(updated!.content) : updated!.content,
      seo: typeof updated!.seo === 'string' ? JSON.parse(updated!.seo) : updated!.seo,
    });
  } catch (err) {
    console.error('Update page error:', err);
    return apiError('Internal server error', 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const page = await getPageWithAuth(Number(id), auth.userId);
    if (!page) return apiError('Page not found', 404);
    if (page.is_home) return apiError('Cannot delete home page', 400);

    await execute('DELETE FROM sb_pages WHERE id = ?', [id]);
    return apiSuccess({ success: true });
  } catch {
    return apiError('Unauthorized', 401);
  }
}
