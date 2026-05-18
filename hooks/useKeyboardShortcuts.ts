'use client';
import { useEffect } from 'react';
import { useBuilderStore, useCanUndo, useCanRedo } from '@/store/builderStore';

export function useKeyboardShortcuts() {
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const selectedId = useBuilderStore((s) => s.selectedId);
  const deleteSection = useBuilderStore((s) => s.deleteSection);
  const duplicateSection = useBuilderStore((s) => s.duplicateSection);
  const selectComponent = useBuilderStore((s) => s.selectComponent);
  const canUndo = useCanUndo();
  const canRedo = useCanRedo();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
      if (isInput) return;

      const ctrl = e.ctrlKey || e.metaKey;

      if (ctrl && e.key === 'z' && !e.shiftKey && canUndo) {
        e.preventDefault();
        undo();
      }
      if ((ctrl && e.key === 'y') || (ctrl && e.shiftKey && e.key === 'z')) {
        if (canRedo) {
          e.preventDefault();
          redo();
        }
      }
      if (ctrl && e.key === 'd' && selectedId) {
        e.preventDefault();
        duplicateSection(selectedId);
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        deleteSection(selectedId);
      }
      if (e.key === 'Escape') {
        selectComponent(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo, deleteSection, duplicateSection, selectComponent, selectedId, canUndo, canRedo]);
}
