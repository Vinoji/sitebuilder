import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { NextRequest } from 'next/server';
import { User } from '@/types/builder';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-me';
const JWT_EXPIRES = process.env.JWT_EXPIRES_IN || '7d';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePasswords(
  plain: string,
  hashed: string
): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}

export function signToken(payload: { userId: number; email: string; role: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES } as jwt.SignOptions);
}

export function verifyToken(token: string): { userId: number; email: string; role: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number; email: string; role: string };
  } catch {
    return null;
  }
}

export function extractToken(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  const cookieToken = req.cookies.get('token')?.value;
  return cookieToken ?? null;
}

export function getAuthUser(req: NextRequest): { userId: number; email: string; role: string } | null {
  const token = extractToken(req);
  if (!token) return null;
  return verifyToken(token);
}

export function requireAuth(req: NextRequest): { userId: number; email: string; role: string } {
  const user = getAuthUser(req);
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

export function createAuthResponse(user: Omit<User, 'created_at'>, token: string) {
  return { user, token };
}
