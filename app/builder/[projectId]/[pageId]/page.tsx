'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useBuilderStore } from '@/store/builderStore';
import { Page, Project, PageStructure } from '@/types/builder';
import { EditorToolbar } from '@/components/builder/EditorToolbar';
import { LeftSidebar } from '@/components/builder/LeftSidebar';
import { Canvas } from '@/components/builder/Canvas';
import { PropertiesPanel } from '@/components/builder/PropertiesPanel';
import { BuilderDndProvider } from '@/components/builder/BuilderDndProvider';
import { useAutosave } from '@/hooks/useAutosave';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { Loader2 } from 'lucide-react';
import { DEFAULT_THEME } from '@/lib/utils';

export default function BuilderPage() {
  const { projectId, pageId } = useParams<{ projectId: string; pageId: string }>();
  const router = useRouter();
  const token = useAuthStore((s) => s.token);
  const setCurrentPage = useBuilderStore((s) => s.setCurrentPage);
  const updateTheme = useBuilderStore((s) => s.updateTheme);
  const isPreviewMode = useBuilderStore((s) => s.isPreviewMode);
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState<Project | null>(null);
  const [page, setPage] = useState<Page | null>(null);

  useAutosave(page ? page.id : null);
  useKeyboardShortcuts();

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    loadData();
  }, [token, projectId, pageId]);

  const loadData = async () => {
    try {
      const [projRes, pageRes] = await Promise.all([
        fetch(`/api/projects/${projectId}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/pages/${pageId}`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      if (!projRes.ok || !pageRes.ok) {
        router.push('/dashboard');
        return;
      }

      const [projData, pageData] = await Promise.all([projRes.json(), pageRes.json()]);
      setProject(projData);
      setPage(pageData);

      const pageStructure: PageStructure = {
        id: pageData.id.toString(),
        title: pageData.title,
        slug: pageData.slug,
        sections: pageData.content?.sections ?? [],
        seo: pageData.seo ?? {},
        theme: projData.theme ?? DEFAULT_THEME,
      };

      setCurrentPage(pageStructure);

      if (projData.theme) {
        updateTheme(projData.theme);
      }
    } catch (err) {
      console.error('Load error:', err);
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">Loading editor…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">
      <EditorToolbar
        projectId={Number(projectId)}
        pageId={Number(pageId)}
        projectName={project?.name}
        pageTitle={page?.title}
      />

      <BuilderDndProvider>
        <div className="flex flex-1 overflow-hidden">
          {!isPreviewMode && (
            <div className="h-full" style={{ width: 268, minWidth: 268 }}>
              <LeftSidebar />
            </div>
          )}

          <div className="flex flex-col flex-1 overflow-hidden">
            <Canvas />
          </div>

          {!isPreviewMode && (
            <div className="h-full bg-white border-l border-gray-200" style={{ width: 280, minWidth: 280 }}>
              <PropertiesPanel />
            </div>
          )}
        </div>
      </BuilderDndProvider>
    </div>
  );
}
