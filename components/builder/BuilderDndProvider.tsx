'use client';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  DragOverEvent,
  MouseSensor,
  TouchSensor,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  defaultDropAnimation,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useState } from 'react';
import { useBuilderStore } from '@/store/builderStore';
import { createDefaultComponent } from '@/lib/defaultComponents';
import { ComponentType, PageComponent } from '@/types/builder';
import { ComponentRenderer } from './ComponentRenderer';

interface Props {
  children: React.ReactNode;
}

export function BuilderDndProvider({ children }: Props) {
  const sections = useBuilderStore((s) => s.sections);
  const addSection = useBuilderStore((s) => s.addSection);
  const reorderSections = useBuilderStore((s) => s.reorderSections);
  const setDragging = useBuilderStore((s) => s.setDragging);
  const pushHistory = useBuilderStore((s) => s.pushHistory);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLibraryType, setActiveLibraryType] = useState<ComponentType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveId(id);
    setDragging(true);

    if (event.active.data.current?.fromLibrary) {
      setActiveLibraryType(event.active.data.current.type as ComponentType);
    } else {
      setActiveLibraryType(null);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setDragging(false);
    setActiveId(null);
    setActiveLibraryType(null);

    if (!over) return;

    const fromLibrary = active.data.current?.fromLibrary;

    if (fromLibrary) {
      const componentType = active.data.current?.type as ComponentType;
      pushHistory();
      const newComponent = createDefaultComponent(componentType);

      // If dropped on a canvas item, insert after it; if on drop-zone, append
      if (over.id === 'canvas-drop-zone') {
        addSection(newComponent);
      } else {
        const overIndex = sections.findIndex((s) => s.id === over.id);
        addSection(newComponent, overIndex >= 0 ? overIndex + 1 : undefined);
      }
      return;
    }

    // Reorder existing sections
    if (active.id !== over.id) {
      const oldIndex = sections.findIndex((s) => s.id === active.id);
      const newIndex = sections.findIndex((s) => s.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        pushHistory();
        reorderSections(arrayMove(sections, oldIndex, newIndex));
      }
    }
  };

  // Ghost preview for library drag overlay
  const activeSection = sections.find((s) => s.id === activeId);
  const ghostType = activeLibraryType ? createDefaultComponent(activeLibraryType) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {children}

      <DragOverlay dropAnimation={defaultDropAnimation}>
        {activeSection ? (
          <div className="opacity-70 shadow-2xl rounded-lg overflow-hidden pointer-events-none ring-2 ring-indigo-500">
            <ComponentRenderer component={activeSection} isPreview={false} />
          </div>
        ) : ghostType ? (
          <div className="px-4 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl shadow-xl pointer-events-none flex items-center gap-2 opacity-90">
            <span>+</span>
            <span className="capitalize">{activeLibraryType}</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
