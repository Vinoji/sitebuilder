import { NextRequest } from 'next/server';
import { queryOne } from '@/lib/db';
import { comparePasswords, signToken } from '@/lib/auth';
import { apiError, apiSuccess } from '@/lib/utils';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return apiError(parsed.error.issues[0].message);
    }
    const { email, password } = parsed.data;

    const user = await queryOne<{
      id: number; email: string; password: string; name: string; role: string; avatar: string | null;
    }>('SELECT id, email, password, name, role, avatar FROM sb_users WHERE email = ?', [email]);

    if (!user) return apiError('Invalid credentials', 401);

    const valid = await comparePasswords(password, user.password);
    if (!valid) return apiError('Invalid credentials', 401);

    const token = signToken({ userId: user.id, email: user.email, role: user.role });

    return apiSuccess({
      user: { id: user.id, email: user.email, name: user.name, role: user.role, avatar: user.avatar },
      token,
    });
  } catch (err) {
    console.error('Login error:', err);
    return apiError('Internal server error', 500);
  }
}
