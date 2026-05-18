import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { query, execute, queryOne } from '@/lib/db';
import { apiError, apiSuccess, slugify } from '@/lib/utils';
import { z } from 'zod';

const createSchema = z.object({
  title: z.string().min(1).max(255),
  slug: z.string().optional(),
  isHome: z.boolean().optional(),
  templateId: z.number().optional(),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;

    const project = await queryOne<{ id: number }>(
      'SELECT id FROM sb_projects WHERE id = ? AND user_id = ?',
      [id, auth.userId]
    );
    if (!project) return apiError('Project not found', 404);

    const pages = await query(
      'SELECT id, project_id, title, slug, status, is_home, sort_order, created_at, updated_at, published_at FROM sb_pages WHERE project_id = ? ORDER BY sort_order ASC, created_at ASC',
      [id]
    );
    return apiSuccess(pages);
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const projectId = Number(id);

    const project = await queryOne<{ id: number }>(
      'SELECT id FROM sb_projects WHERE id = ? AND user_id = ?',
      [projectId, auth.userId]
    );
    if (!project) return apiError('Project not found', 404);

    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0].message);

    const { title, isHome } = parsed.data;
    const slug = parsed.data.slug ?? slugify(title);

    const existing = await queryOne(
      'SELECT id FROM sb_pages WHERE project_id = ? AND slug = ?',
      [projectId, slug]
    );
    if (existing) return apiError('A page with this slug already exists', 409);

    let content = JSON.stringify({ id: `page_${slug}`, title, slug, sections: [], seo: {} });

    if (parsed.data.templateId) {
      const template = await queryOne<{ content: string }>(
        'SELECT content FROM sb_templates WHERE id = ?',
        [parsed.data.templateId]
      );
      if (template) content = template.content;
    }

    const sortOrder = await query<{ max_order: number }>(
      'SELECT MAX(sort_order) as max_order FROM sb_pages WHERE project_id = ?',
      [projectId]
    );
    const nextOrder = ((sortOrder[0] as { max_order: number }).max_order ?? 0) + 1;

    const result = await execute(
      'INSERT INTO sb_pages (project_id, title, slug, content, seo, is_home, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [projectId, title, slug, content, '{}', isHome ? 1 : 0, nextOrder]
    );

    const page = await queryOne('SELECT * FROM sb_pages WHERE id = ?', [result.insertId]);
    return apiSuccess(page, 201);
  } catch (err) {
    console.error('Create page error:', err);
    return apiError('Internal server error', 500);
  }
}
