import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { queryOne, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';
import { z } from 'zod';

const updateSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().optional(),
  domain: z.string().optional(),
  favicon: z.string().optional(),
  theme: z.record(z.string(), z.unknown()).optional(),
});

async function getProject(id: number, userId: number) {
  return queryOne<{ id: number; user_id: number }>(
    'SELECT * FROM sb_projects WHERE id = ? AND user_id = ?',
    [id, userId]
  );
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const project = await getProject(Number(id), auth.userId);
    if (!project) return apiError('Project not found', 404);
    return apiSuccess(project);
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const project = await getProject(Number(id), auth.userId);
    if (!project) return apiError('Project not found', 404);

    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0].message);

    const updates = parsed.data;
    const fields: string[] = [];
    const values: unknown[] = [];

    if (updates.name !== undefined) { fields.push('name = ?'); values.push(updates.name); }
    if (updates.description !== undefined) { fields.push('description = ?'); values.push(updates.description); }
    if (updates.domain !== undefined) { fields.push('domain = ?'); values.push(updates.domain); }
    if (updates.favicon !== undefined) { fields.push('favicon = ?'); values.push(updates.favicon); }
    if (updates.theme !== undefined) { fields.push('theme = ?'); values.push(JSON.stringify(updates.theme)); }

    if (fields.length === 0) return apiError('No fields to update');
    values.push(id);
    await execute(`UPDATE sb_projects SET ${fields.join(', ')} WHERE id = ?`, values);

    const updated = await getProject(Number(id), auth.userId);
    return apiSuccess(updated);
  } catch (err) {
    console.error('Update project error:', err);
    return apiError('Internal server error', 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = requireAuth(req);
    const { id } = await params;
    const project = await getProject(Number(id), auth.userId);
    if (!project) return apiError('Project not found', 404);

    await execute("UPDATE sb_projects SET status = 'archived' WHERE id = ?", [id]);
    return apiSuccess({ success: true });
  } catch {
    return apiError('Unauthorized', 401);
  }
}
