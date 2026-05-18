import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { queryOne } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';

export async function GET(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const user = await queryOne<{
      id: number; email: string; name: string; role: string; avatar: string | null; created_at: string;
    }>('SELECT id, email, name, role, avatar, created_at FROM sb_users WHERE id = ?', [auth.userId]);

    if (!user) return apiError('User not found', 404);
    return apiSuccess(user);
  } catch {
    return apiError('Unauthorized', 401);
  }
}
