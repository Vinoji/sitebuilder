import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { query, execute } from '@/lib/db';
import { apiError, apiSuccess } from '@/lib/utils';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { v4 as uuid } from 'uuid';

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'public/uploads';
const MAX_SIZE = Number(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
  'video/mp4', 'video/webm',
  'application/pdf',
];

export async function GET(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    let sql = 'SELECT * FROM sb_assets WHERE user_id = ?';
    const params: unknown[] = [auth.userId];
    if (projectId) { sql += ' AND project_id = ?'; params.push(projectId); }
    sql += ' ORDER BY created_at DESC';

    const assets = await query(sql, params);
    return apiSuccess(assets);
  } catch {
    return apiError('Unauthorized', 401);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const projectId = formData.get('projectId') as string | null;
    const alt = formData.get('alt') as string | null;

    if (!file) return apiError('No file provided');
    if (!ALLOWED_TYPES.includes(file.type)) return apiError('File type not allowed');
    if (file.size > MAX_SIZE) return apiError('File too large (max 10MB)');

    const ext = file.name.split('.').pop() || 'bin';
    const filename = `${uuid()}.${ext}`;
    const uploadPath = path.join(process.cwd(), UPLOAD_DIR, filename);

    await mkdir(path.dirname(uploadPath), { recursive: true });
    const bytes = await file.arrayBuffer();
    await writeFile(uploadPath, Buffer.from(bytes));

    const url = `/uploads/${filename}`;

    const result = await execute(
      'INSERT INTO sb_assets (user_id, project_id, filename, original_name, mime_type, size, url, alt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [auth.userId, projectId ? Number(projectId) : null, filename, file.name, file.type, file.size, url, alt ?? null]
    );

    const asset = { id: result.insertId, url, filename, original_name: file.name, mime_type: file.type, size: file.size, alt };
    return apiSuccess(asset, 201);
  } catch (err) {
    console.error('Upload error:', err);
    return apiError('Upload failed', 500);
  }
}
