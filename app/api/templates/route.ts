import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { query, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';
import { z } from 'zod';

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  category: z.string().default('general'),
  content: z.record(z.string(), z.unknown()),
  thumbnail: z.string().optional(),
  isPublic: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    let sql = "SELECT id, name, description, thumbnail, category, is_public, created_at FROM sb_templates WHERE is_public = 1";
    const params: unknown[] = [];
    if (category) { sql += ' AND category = ?'; params.push(category); }
    sql += ' ORDER BY created_at DESC';

    const templates = await query(sql, params);
    return apiSuccess(templates);
  } catch (err) {
    console.error('Templates error:', err);
    return apiError('Internal server error', 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0].message);

    const { name, description, category, content, thumbnail, isPublic } = parsed.data;
    const result = await execute(
      'INSERT INTO sb_templates (name, description, category, content, thumbnail, is_public, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, description ?? null, category, JSON.stringify(content), thumbnail ?? null, isPublic ? 1 : 0, auth.userId]
    );

    return apiSuccess({ id: result.insertId, name, category }, 201);
  } catch {
    return apiError('Unauthorized', 401);
  }
}
