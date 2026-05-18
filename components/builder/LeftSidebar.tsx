'use client';
import { useBuilderStore } from '@/store/builderStore';
import { ComponentsSidebar } from './ComponentsSidebar';
import { LayerTree } from './LayerTree';
import { Layers, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LeftSidebar() {
  const activePanel = useBuilderStore((s) => s.activePanel);
  const setActivePanel = useBuilderStore((s) => s.setActivePanel);

  const panels = [
    { key: 'components', icon: LayoutGrid, label: 'Components' },
    { key: 'layers', icon: Layers, label: 'Layers' },
  ] as const;

  return (
    <div className="flex h-full border-r border-gray-200 bg-white">
      {/* Icon rail */}
      <div className="w-12 flex flex-col items-center gap-1 py-3 border-r border-gray-100 bg-gray-50">
        {panels.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            onClick={() => setActivePanel(key)}
            title={label}
            className={cn(
              'w-9 h-9 flex items-center justify-center rounded-lg transition-all',
              activePanel === key ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200 hover:text-gray-800'
            )}
          >
            <Icon className="w-4 h-4" />
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="w-56 flex flex-col overflow-hidden">
        {activePanel === 'components' && <ComponentsSidebar />}
        {activePanel === 'layers' && <LayerTree />}
      </div>
    </div>
  );
}
