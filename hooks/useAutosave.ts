'use client';
import { useEffect, useRef } from 'react';
import { useBuilderStore } from '@/store/builderStore';
import { useAuthStore } from '@/store/authStore';

const AUTOSAVE_DELAY = 3000;

export function useAutosave(pageId: number | null) {
  const sections = useBuilderStore((s) => s.sections);
  const isDirty = useBuilderStore((s) => s.isDirty);
  const setSaving = useBuilderStore((s) => s.setSaving);
  const markSaved = useBuilderStore((s) => s.markSaved);
  const currentPage = useBuilderStore((s) => s.currentPage);
  const theme = useBuilderStore((s) => s.theme);
  const token = useAuthStore((s) => s.token);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!isDirty || !pageId || !token) return;

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      setSaving(true);
      try {
        const pageData = {
          ...currentPage,
          sections,
          theme,
        };
        await fetch(`/api/pages/${pageId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content: pageData }),
        });
        markSaved();
      } catch (err) {
        console.error('Autosave failed:', err);
        setSaving(false);
      }
    }, AUTOSAVE_DELAY);

    return () => clearTimeout(timerRef.current);
  }, [sections, isDirty, pageId, token, setSaving, markSaved, currentPage, theme]);
}
