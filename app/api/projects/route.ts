import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { query, execute } from '@/lib/db';
import { apiError, apiSuccess, slugify, DEFAULT_THEME } from '@/lib/utils';
import { z } from 'zod';

const createSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  domain: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const projects = await query(
      `SELECT p.*, COUNT(pg.id) as page_count
       FROM sb_projects p
       LEFT JOIN sb_pages pg ON pg.project_id = p.id
       WHERE p.user_id = ? AND p.status = 'active'
       GROUP BY p.id
       ORDER BY p.updated_at DESC`,
      [auth.userId]
    );
    return apiSuccess(projects);
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0].message);

    const { name, description, domain } = parsed.data;
    const theme = JSON.stringify(DEFAULT_THEME);

    const result = await execute(
      'INSERT INTO sb_projects (user_id, name, description, domain, theme) VALUES (?, ?, ?, ?, ?)',
      [auth.userId, name, description ?? null, domain ?? null, theme]
    );
    const projectId = result.insertId;

    // Create default home page
    const homeContent = JSON.stringify({
      id: 'page_home',
      title: 'Home',
      slug: '/',
      sections: [],
      seo: {},
    });
    await execute(
      'INSERT INTO sb_pages (project_id, title, slug, content, seo, is_home, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [projectId, 'Home', '/', homeContent, '{}', 1, 0]
    );

    const project = await query('SELECT * FROM sb_projects WHERE id = ?', [projectId]);
    return apiSuccess((project as unknown[])[0], 201);
  } catch (err) {
    console.error('Create project error:', err);
    return apiError('Internal server error', 500);
  }
}
