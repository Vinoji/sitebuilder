'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Page, Project } from '@/types/builder';
import {
  Plus, Edit3, Trash2, Globe, FileText, ChevronLeft,
  Home, Loader2, MoreVertical, Copy, Eye
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const token = useAuthStore((s) => s.token);
  const [project, setProject] = useState<Project | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewPage, setShowNewPage] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchData();
  }, [token, id]);

  const fetchData = async () => {
    try {
      const [projRes, pagesRes] = await Promise.all([
        fetch(`/api/projects/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/projects/${id}/pages`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (!projRes.ok) { router.push('/dashboard'); return; }
      setProject(await projRes.json());
      setPages(await pagesRes.json());
    } finally {
      setLoading(false);
    }
  };

  const createPage = async () => {
    if (!newPageTitle.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`/api/projects/${id}/pages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: newPageTitle }),
      });
      const data = await res.json();
      if (res.ok) {
        setPages([...pages, data]);
        setShowNewPage(false);
        setNewPageTitle('');
        router.push(`/builder/${id}/${data.id}`);
      }
    } finally {
      setCreating(false);
    }
  };

  const deletePage = async (pageId: number) => {
    if (!confirm('Delete this page?')) return;
    await fetch(`/api/pages/${pageId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    setPages(pages.filter((p) => p.id !== pageId));
  };

  const duplicatePage = async (pageId: number) => {
    const res = await fetch(`/api/pages/${pageId}/duplicate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const newPage = await res.json();
      setPages([...pages, newPage]);
    }
  };

  const publishPage = async (pageId: number) => {
    await fetch(`/api/pages/${pageId}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchData();
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 h-16 flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-900">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">Dashboard</span>
          </Link>
          <div className="w-px h-6 bg-gray-200" />
          <h1 className="font-extrabold text-gray-900 text-lg truncate">{project?.name}</h1>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Pages</h2>
            <p className="text-gray-500 text-sm mt-1">{pages.length} page{pages.length !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={() => setShowNewPage(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" /> New Page
          </button>
        </div>

        {showNewPage && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold mb-6">Create New Page</h2>
              <input
                autoFocus
                value={newPageTitle}
                onChange={(e) => setNewPageTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createPage()}
                placeholder="About Us"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
              />
              <div className="flex gap-3">
                <button onClick={() => setShowNewPage(false)} className="flex-1 py-3 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50">Cancel</button>
                <button
                  onClick={createPage}
                  disabled={creating || !newPageTitle.trim()}
                  className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {creating && <Loader2 className="w-4 h-4 animate-spin" />}
                  Create
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pages.map((page) => (
            <PageCard
              key={page.id}
              page={page}
              projectId={Number(id)}
              onDelete={() => deletePage(page.id)}
              onDuplicate={() => duplicatePage(page.id)}
              onPublish={() => publishPage(page.id)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function PageCard({ page, projectId, onDelete, onDuplicate, onPublish }: {
  page: Page; projectId: number;
  onDelete: () => void; onDuplicate: () => void; onPublish: () => void;
}) {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          {page.is_home ? <Home className="w-4 h-4 text-indigo-500 shrink-0" /> : <FileText className="w-4 h-4 text-gray-400 shrink-0" />}
          <div className="min-w-0">
            <h3 className="font-bold text-gray-900 truncate">{page.title}</h3>
            <p className="text-xs text-gray-400">/{page.slug}</p>
          </div>
        </div>
        <div className="relative ml-2">
          <button onClick={() => setShowMenu(!showMenu)} className="p-1.5 rounded-lg hover:bg-gray-100">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
          {showMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                <Link href={`/builder/${projectId}/${page.id}`} className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-gray-50 text-gray-700">
                  <Edit3 className="w-4 h-4" /> Edit
                </Link>
                <Link href={`/preview/${projectId}/${page.id}`} className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-gray-50 text-gray-700" target="_blank">
                  <Eye className="w-4 h-4" /> Preview
                </Link>
                <button onClick={() => { onDuplicate(); setShowMenu(false); }} className="w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-gray-50 text-gray-700">
                  <Copy className="w-4 h-4" /> Duplicate
                </button>
                {page.status !== 'published' && (
                  <button onClick={() => { onPublish(); setShowMenu(false); }} className="w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-green-50 text-green-600">
                    <Globe className="w-4 h-4" /> Publish
                  </button>
                )}
                {!page.is_home && (
                  <button onClick={() => { onDelete(); setShowMenu(false); }} className="w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-red-50 text-red-600">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={cn(
          'px-2 py-0.5 rounded-full text-xs font-semibold',
          page.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
        )}>
          {page.status}
        </span>
        <Link
          href={`/builder/${projectId}/${page.id}`}
          className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Edit
        </Link>
      </div>
    </div>
  );
}
