'use client';
import { useBuilderStore } from '@/store/builderStore';
import { PageComponent } from '@/types/builder';
import {
  Layout, Navigation, PanelBottom, CreditCard, MessageSquare,
  Image, Mail, HelpCircle, Zap, BarChart2, Type, MousePointerClick,
  Minus, AlignVerticalSpaceBetween, Columns, Eye, EyeOff, Trash2,
  GripVertical, Lock, Unlock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  hero: Layout, navbar: Navigation, footer: PanelBottom,
  pricing: CreditCard, testimonials: MessageSquare, gallery: Image,
  contact: Mail, faq: HelpCircle, cta: Zap, stats: BarChart2,
  text: Type, image: Image, button: MousePointerClick, divider: Minus,
  spacer: AlignVerticalSpaceBetween, columns: Columns,
};

function LayerItem({ section, isSelected, onClick }: {
  section: PageComponent;
  isSelected: boolean;
  onClick: () => void;
}) {
  const updateSection = useBuilderStore((s) => s.updateSection);
  const deleteSection = useBuilderStore((s) => s.deleteSection);
  const Icon = TYPE_ICONS[section.type] || Layout;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: section.id,
    data: { type: section.type, fromLibrary: false },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all select-none',
        isSelected ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-gray-50',
        isDragging && 'opacity-40 ring-2 ring-indigo-400 bg-indigo-50',
      )}
      onClick={onClick}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 p-0.5 -ml-1"
        onClick={(e) => e.stopPropagation()}
        title="Drag to reorder"
      >
        <GripVertical className="w-3.5 h-3.5" />
      </button>

      <Icon className={cn('w-4 h-4 shrink-0', isSelected ? 'text-indigo-600' : 'text-gray-500')} />
      <span className={cn('flex-1 text-sm truncate', isSelected ? 'text-indigo-700 font-medium' : 'text-gray-700')}>
        {section.type.charAt(0).toUpperCase() + section.type.slice(1)}
      </span>

      <div className="hidden group-hover:flex items-center gap-1">
        <button
          onClick={(e) => { e.stopPropagation(); updateSection(section.id, { hidden: !section.hidden }); }}
          className="p-1 rounded hover:bg-gray-200 text-gray-500"
          title={section.hidden ? 'Show' : 'Hide'}
        >
          {section.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); updateSection(section.id, { locked: !section.locked }); }}
          className="p-1 rounded hover:bg-gray-200 text-gray-500"
          title={section.locked ? 'Unlock' : 'Lock'}
        >
          {section.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); deleteSection(section.id); }}
          className="p-1 rounded hover:bg-red-100 text-gray-500 hover:text-red-600"
          title="Delete"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {section.hidden && <EyeOff className="w-3.5 h-3.5 text-gray-300 shrink-0" />}
      {section.locked && <Lock className="w-3.5 h-3.5 text-gray-300 shrink-0" />}
    </div>
  );
}

export function LayerTree() {
  const sections = useBuilderStore((s) => s.sections);
  const selectedId = useBuilderStore((s) => s.selectedId);
  const selectComponent = useBuilderStore((s) => s.selectComponent);

  // Display in reverse order (top section = last in array)
  const reversed = [...sections].reverse();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-3 border-b border-gray-100">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Layers</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sections.length === 0 && (
          <div className="text-center py-8 text-gray-400 text-sm">No layers yet</div>
        )}
        <SortableContext items={reversed.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          {reversed.map((section) => (
            <LayerItem
              key={section.id}
              section={section}
              isSelected={selectedId === section.id}
              onClick={() => selectComponent(section.id)}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
