'use client';
import { useBuilderStore } from '@/store/builderStore';
import { cn } from '@/lib/utils';
import type { CSSProperties, MouseEvent } from 'react';

export function useElementEditor(sectionId: string, isPreview: boolean) {
  const selectedId = useBuilderStore((s) => s.selectedId);
  const selectedElementKey = useBuilderStore((s) => s.selectedElementKey);
  const selectElement = useBuilderStore((s) => s.selectElement);

  const isSectionSelected = selectedId === sectionId;

  const isSelected = (key: string) => isSectionSelected && selectedElementKey === key;

  function elProps(key: string, baseClass?: string): {
    className?: string;
    style?: CSSProperties;
    onClick?: (e: MouseEvent) => void;
    'data-element'?: string;
  } {
    if (isPreview) return { className: baseClass };
    const sel = isSelected(key);
    return {
      onClick: (e: MouseEvent) => {
        e.stopPropagation();
        selectElement(sectionId, key);
      },
      'data-element': key,
      className: cn(
        baseClass,
        'cursor-pointer',
        sel
          ? 'outline outline-2 outline-blue-500 outline-offset-2'
          : 'hover:outline hover:outline-1 hover:outline-blue-300 hover:outline-offset-1',
      ),
    };
  }

  return { isSelected, elProps, isSectionSelected };
}
