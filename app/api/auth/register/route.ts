import { NextRequest } from 'next/server';
import { query, execute } from '@/lib/db';
import { hashPassword, signToken } from '@/lib/auth';
import { apiError, apiSuccess } from '@/lib/utils';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return apiError(parsed.error.issues[0].message);
    }
    const { name, email, password } = parsed.data;

    const existing = await query('SELECT id FROM sb_users WHERE email = ?', [email]);
    if ((existing as unknown[]).length > 0) {
      return apiError('Email already registered', 409);
    }

    const hashed = await hashPassword(password);
    const result = await execute(
      'INSERT INTO sb_users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashed, 'user']
    );

    const userId = result.insertId;
    const token = signToken({ userId, email, role: 'user' });

    return apiSuccess({
      user: { id: userId, name, email, role: 'user' },
      token,
    }, 201);
  } catch (err) {
    console.error('Register error:', err);
    return apiError('Internal server error', 500);
  }
}
