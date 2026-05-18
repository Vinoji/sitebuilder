'use client';
import { useBuilderStore } from '@/store/builderStore';
import { COMPONENT_LIBRARY } from '@/lib/defaultComponents';
import { createDefaultComponent } from '@/lib/defaultComponents';
import { ComponentType, ComponentLibraryItem } from '@/types/builder';
import { useDraggable } from '@dnd-kit/core';
import {
  Layout, Navigation, CreditCard, MessageSquare, Image, Mail,
  HelpCircle, Zap, BarChart2, Type, MousePointerClick, Minus,
  AlignVerticalSpaceBetween, Columns, PanelBottom, Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Layout, Navigation, CreditCard, MessageSquare, Image, Mail,
  HelpCircle, Zap, BarChart2, Type, MousePointerClick, Minus,
  AlignVerticalSpaceBetween, Columns, PanelBottom,
};

const CATEGORIES = [
  { key: 'sections', label: 'Sections' },
  { key: 'elements', label: 'Elements' },
  { key: 'layout', label: 'Layout' },
];

interface DraggableComponentProps {
  item: ComponentLibraryItem;
  onAdd: (type: ComponentType) => void;
}

function DraggableComponent({ item, onAdd }: DraggableComponentProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `library-${item.type}`,
    data: { type: item.type, fromLibrary: true },
  });

  const Icon = ICONS[item.icon] || Layout;

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all select-none group relative',
        isDragging
          ? 'opacity-40 scale-95 cursor-grabbing'
          : 'hover:bg-indigo-50 cursor-grab active:cursor-grabbing'
      )}
    >
      {/* Drag handle area — attach dnd listeners here */}
      <div
        {...listeners}
        {...attributes}
        className="flex items-center gap-3 flex-1 min-w-0"
      >
        <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-indigo-100 transition-colors shrink-0">
          <Icon className="w-4 h-4 text-gray-600 group-hover:text-indigo-600" />
        </div>
        <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-700 truncate">
          {item.label}
        </span>
      </div>

      {/* Click-to-add button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAdd(item.type);
        }}
        className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center rounded-md bg-indigo-600 text-white hover:bg-indigo-700 shrink-0"
        title={`Add ${item.label}`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function ComponentsSidebar() {
  const addSection = useBuilderStore((s) => s.addSection);
  const pushHistory = useBuilderStore((s) => s.pushHistory);
  const [search, setSearch] = useState('');

  const filtered = COMPONENT_LIBRARY.filter(
    (item) =>
      !search ||
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.type.includes(search.toLowerCase())
  );

  const handleAdd = (type: ComponentType) => {
    pushHistory();
    addSection(createDefaultComponent(type));
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b border-gray-100">
        <input
          type="text"
          placeholder="Search components…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {CATEGORIES.map((cat) => {
          const items = filtered.filter((i) => i.category === cat.key);
          if (items.length === 0) return null;

          return (
            <div key={cat.key} className="mb-4">
              <div className="px-3 py-1.5 mb-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {cat.label}
                </span>
              </div>
              {items.map((item) => (
                <DraggableComponent key={item.type} item={item} onAdd={handleAdd} />
              ))}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-400 text-sm">No components found</div>
        )}
      </div>

      <div className="p-3 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">Drag to canvas · click <span className="font-bold">+</span> to add</p>
      </div>
    </div>
  );
}
