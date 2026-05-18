'use client';
import { useBuilderStore } from '@/store/builderStore';
import { PageComponent } from '@/types/builder';
import { ComponentRenderer } from './ComponentRenderer';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import { Trash2, Copy, GripVertical, Plus } from 'lucide-react';

// ─── Sortable canvas item ──────────────────────────────────────────────────────
interface SortableItemProps {
  section: PageComponent;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (v: boolean) => void;
}

function SortableItem({ section, isSelected, isHovered, onSelect, onHover }: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
    data: { type: section.type, fromLibrary: false },
  });
  const deleteSection = useBuilderStore((s) => s.deleteSection);
  const duplicateSection = useBuilderStore((s) => s.duplicateSection);
  const isPreviewMode = useBuilderStore((s) => s.isPreviewMode);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  if (section.hidden) return null;

  if (isPreviewMode) {
    return (
      <div style={style}>
        <ComponentRenderer component={section} isPreview />
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative group/item',
        isSelected && 'outline outline-2 outline-indigo-500 outline-offset-[-2px]',
        isHovered && !isSelected && 'outline outline-2 outline-indigo-300 outline-offset-[-2px]',
        isDragging && 'z-50',
      )}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
    >
      {/* Floating action bar */}
      {(isSelected || isHovered) && (
        <div className="absolute top-0 left-0 z-50 flex items-center gap-0.5 translate-y-[-100%]">
          <span className="px-2 py-0.5 bg-indigo-600 text-white text-xs font-semibold rounded-tl-md capitalize select-none">
            {section.type}
          </span>
          <div className="flex items-center gap-0 bg-indigo-600 rounded-tr-md overflow-hidden">
            {/* Drag handle — only spread dnd listeners here, NOT on the whole item */}
            <button
              {...attributes}
              {...listeners}
              className="px-1.5 py-0.5 cursor-grab active:cursor-grabbing text-white hover:bg-indigo-700"
              onClick={(e) => e.stopPropagation()}
              title="Drag to reorder"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); duplicateSection(section.id); }}
              className="px-1.5 py-0.5 text-white hover:bg-indigo-700"
              title="Duplicate (Ctrl+D)"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); deleteSection(section.id); }}
              className="px-1.5 py-0.5 text-white hover:bg-red-600"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <ComponentRenderer component={section} isPreview={false} />
    </div>
  );
}

// ─── Empty state drop zone ─────────────────────────────────────────────────────
function EmptyDropZone() {
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas-drop-zone' });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex flex-col items-center justify-center min-h-[500px] border-2 border-dashed rounded-2xl m-8 p-12 text-center transition-colors',
        isOver ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-white'
      )}
    >
      <div className={cn('w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-colors', isOver ? 'bg-indigo-100' : 'bg-gray-50')}>
        <Plus className={cn('w-10 h-10 transition-colors', isOver ? 'text-indigo-500' : 'text-indigo-400')} />
      </div>
      <h3 className="text-xl font-bold text-gray-700 mb-2">
        {isOver ? 'Drop to add' : 'Start Building'}
      </h3>
      <p className="text-gray-400 max-w-xs text-sm">
        Drag components from the left panel, or click any component to add it
      </p>
    </div>
  );
}

// ─── Bottom drop zone (always present) ────────────────────────────────────────
function BottomDropZone() {
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas-drop-zone' });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        'h-16 mx-4 mb-4 border-2 border-dashed rounded-xl flex items-center justify-center text-sm transition-colors',
        isOver ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 'border-transparent text-transparent'
      )}
    >
      Drop here to add at the end
    </div>
  );
}

// ─── Main Canvas ───────────────────────────────────────────────────────────────
export function Canvas() {
  const sections = useBuilderStore((s) => s.sections);
  const selectedId = useBuilderStore((s) => s.selectedId);
  const hoveredId = useBuilderStore((s) => s.hoveredId);
  const deviceMode = useBuilderStore((s) => s.deviceMode);
  const zoom = useBuilderStore((s) => s.zoom);
  const isPreviewMode = useBuilderStore((s) => s.isPreviewMode);
  const selectComponent = useBuilderStore((s) => s.selectComponent);
  const setHovered = useBuilderStore((s) => s.setHovered);

  const deviceWidth = { desktop: '100%', tablet: '768px', mobile: '390px' };

  return (
    <div
      className="flex-1 overflow-auto bg-gray-100 flex flex-col items-center py-8"
      onClick={() => selectComponent(null)}
    >
      <div
        className="bg-white shadow-xl transition-all duration-300 rounded-lg overflow-visible"
        style={{
          width: deviceWidth[deviceMode],
          maxWidth: '100%',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top center',
          minHeight: 600,
        }}
      >
        <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          {sections.length === 0 && !isPreviewMode ? (
            <EmptyDropZone />
          ) : (
            <>
              {sections.map((section) => (
                <SortableItem
                  key={section.id}
                  section={section}
                  isSelected={selectedId === section.id}
                  isHovered={hoveredId === section.id}
                  onSelect={() => selectComponent(section.id)}
                  onHover={(v) => setHovered(v ? section.id : null)}
                />
              ))}
              {!isPreviewMode && <BottomDropZone />}
            </>
          )}
        </SortableContext>
      </div>
    </div>
  );
}
