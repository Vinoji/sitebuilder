'use client';
import { useBuilderStore, useCanUndo, useCanRedo } from '@/store/builderStore';
import { useAuthStore } from '@/store/authStore';
import {
  Undo2, Redo2, Monitor, Tablet, Smartphone, Eye, EyeOff,
  Save, Globe, ZoomIn, ZoomOut, ChevronLeft, Loader2, Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface EditorToolbarProps {
  projectId: number;
  pageId: number;
  projectName?: string;
  pageTitle?: string;
}

export function EditorToolbar({ projectId, pageId, projectName, pageTitle }: EditorToolbarProps) {
  const deviceMode = useBuilderStore((s) => s.deviceMode);
  const setDeviceMode = useBuilderStore((s) => s.setDeviceMode);
  const isPreviewMode = useBuilderStore((s) => s.isPreviewMode);
  const setPreviewMode = useBuilderStore((s) => s.setPreviewMode);
  const zoom = useBuilderStore((s) => s.zoom);
  const setZoom = useBuilderStore((s) => s.setZoom);
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const isSaving = useBuilderStore((s) => s.isSaving);
  const lastSaved = useBuilderStore((s) => s.lastSaved);
  const isDirty = useBuilderStore((s) => s.isDirty);
  const sections = useBuilderStore((s) => s.sections);
  const canUndo = useCanUndo();
  const canRedo = useCanRedo();
  const token = useAuthStore((s) => s.token);
  const router = useRouter();
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const handlePublish = async () => {
    setPublishing(true);
    try {
      // Save first
      const currentPage = useBuilderStore.getState().currentPage;
      await fetch(`/api/pages/${pageId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content: { ...currentPage, sections } }),
      });
      // Then publish
      await fetch(`/api/pages/${pageId}/publish`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      setPublished(true);
      setTimeout(() => setPublished(false), 3000);
      useBuilderStore.getState().markSaved();
    } catch (err) {
      console.error('Publish failed:', err);
    } finally {
      setPublishing(false);
    }
  };

  const handleSave = async () => {
    const store = useBuilderStore.getState();
    store.setSaving(true);
    try {
      await fetch(`/api/pages/${pageId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content: { ...store.currentPage, sections: store.sections } }),
      });
      store.markSaved();
    } catch {
      store.setSaving(false);
    }
  };

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center gap-2 px-3 shrink-0 z-50 shadow-sm">
      {/* Back */}
      <button
        onClick={() => router.push(`/dashboard/projects/${projectId}`)}
        className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors mr-1"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="text-sm hidden sm:block">{projectName}</span>
      </button>

      <div className="w-px h-6 bg-gray-200 mx-1" />

      {/* Page name */}
      <span className="text-sm font-semibold text-gray-800 hidden md:block truncate max-w-32">{pageTitle}</span>

      <div className="w-px h-6 bg-gray-200 mx-1 hidden md:block" />

      {/* Undo/Redo */}
      <div className="flex items-center gap-0.5">
        <ToolbarButton onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)">
          <Undo2 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Y)">
          <Redo2 className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-gray-200 mx-1" />

      {/* Device modes */}
      <div className="flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
        {(['desktop', 'tablet', 'mobile'] as const).map((mode) => {
          const icons = { desktop: Monitor, tablet: Tablet, mobile: Smartphone };
          const Icon = icons[mode];
          return (
            <button
              key={mode}
              onClick={() => setDeviceMode(mode)}
              title={mode.charAt(0).toUpperCase() + mode.slice(1)}
              className={cn(
                'p-1.5 rounded-md transition-all',
                deviceMode === mode ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-800'
              )}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      {/* Zoom */}
      <div className="flex items-center gap-1 ml-1">
        <ToolbarButton onClick={() => setZoom(Math.max(25, zoom - 10))} title="Zoom Out">
          <ZoomOut className="w-4 h-4" />
        </ToolbarButton>
        <span className="text-xs font-mono text-gray-600 w-10 text-center">{zoom}%</span>
        <ToolbarButton onClick={() => setZoom(Math.min(150, zoom + 10))} title="Zoom In">
          <ZoomIn className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="flex-1" />

      {/* Status */}
      <div className="flex items-center gap-1 text-xs text-gray-400">
        {isSaving && (
          <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Saving…</span></>
        )}
        {!isSaving && lastSaved && !isDirty && (
          <><Check className="w-3.5 h-3.5 text-green-500" /><span>Saved</span></>
        )}
        {!isSaving && isDirty && <span className="text-amber-500">Unsaved changes</span>}
      </div>

      {/* Preview */}
      <button
        onClick={() => setPreviewMode(!isPreviewMode)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
          isPreviewMode
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        )}
      >
        {isPreviewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        <span className="hidden sm:block">{isPreviewMode ? 'Edit' : 'Preview'}</span>
      </button>

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={isSaving || !isDirty}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-40 transition-all"
      >
        <Save className="w-4 h-4" />
        <span className="hidden sm:block">Save</span>
      </button>

      {/* Publish */}
      <button
        onClick={handlePublish}
        disabled={publishing}
        className={cn(
          'flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all shadow-sm',
          published
            ? 'bg-green-500 text-white'
            : 'bg-indigo-600 text-white hover:bg-indigo-700',
          publishing && 'opacity-70 cursor-wait'
        )}
      >
        {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : published ? <Check className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
        <span className="hidden sm:block">{published ? 'Published!' : 'Publish'}</span>
      </button>
    </header>
  );
}

function ToolbarButton({ children, disabled, onClick, title }: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        'p-1.5 rounded-lg transition-all',
        disabled ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      )}
    >
      {children}
    </button>
  );
}
