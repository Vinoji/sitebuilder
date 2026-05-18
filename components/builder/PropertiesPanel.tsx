'use client';
import { useBuilderStore, useSelectedSection } from '@/store/builderStore';
import { StyleSettings, AnimationSettings } from '@/types/builder';
import { Trash2, Copy, ChevronDown, ChevronUp, ChevronLeft, MousePointer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { ElementSettingsPanel, ELEMENT_LABELS } from './ElementSettingsPanel';

// ─── Shared UI atoms ────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-semibold text-gray-500 mb-1">{children}</label>;
}

function Input({ value, onChange, type = 'text', placeholder }: {
  value: string; onChange: (v: string) => void; type?: string; placeholder?: string;
}) {
  return (
    <input
      type={type}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
  );
}

function Select({ value, onChange, options }: {
  value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function Section({ title, children, defaultOpen = true }: {
  title: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">{title}</span>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  );
}

// ─── Section-level style panel ──────────────────────────────────────────────────

function StylesPanel({ styles, onUpdate }: { styles: StyleSettings; onUpdate: (s: Partial<StyleSettings>) => void }) {
  return (
    <>
      <Section title="Background">
        <div>
          <Label>Background Color</Label>
          <div className="flex gap-2">
            <input type="color" value={styles.backgroundColor || '#ffffff'} onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
              className="w-10 h-8 rounded border border-gray-200 cursor-pointer" />
            <Input value={styles.backgroundColor || ''} onChange={(v) => onUpdate({ backgroundColor: v })} placeholder="#ffffff" />
          </div>
        </div>
        <div>
          <Label>Background Image URL</Label>
          <Input value={styles.backgroundImage || ''} onChange={(v) => onUpdate({ backgroundImage: v })} placeholder="https://..." />
        </div>
      </Section>

      <Section title="Spacing">
        <div className="grid grid-cols-2 gap-2">
          <div><Label>Padding Top</Label><Input value={styles.paddingTop || ''} onChange={(v) => onUpdate({ paddingTop: v })} placeholder="0px" /></div>
          <div><Label>Padding Bottom</Label><Input value={styles.paddingBottom || ''} onChange={(v) => onUpdate({ paddingBottom: v })} placeholder="0px" /></div>
          <div><Label>Padding Left</Label><Input value={styles.paddingLeft || ''} onChange={(v) => onUpdate({ paddingLeft: v })} placeholder="0px" /></div>
          <div><Label>Padding Right</Label><Input value={styles.paddingRight || ''} onChange={(v) => onUpdate({ paddingRight: v })} placeholder="0px" /></div>
        </div>
      </Section>

      <Section title="Size">
        <div><Label>Max Width</Label><Input value={styles.maxWidth || ''} onChange={(v) => onUpdate({ maxWidth: v })} placeholder="1280px" /></div>
        <div><Label>Min Height</Label><Input value={styles.minHeight || ''} onChange={(v) => onUpdate({ minHeight: v })} placeholder="auto" /></div>
      </Section>

      <Section title="Border & Shadow" defaultOpen={false}>
        <div><Label>Border Radius</Label><Input value={styles.borderRadius || ''} onChange={(v) => onUpdate({ borderRadius: v })} placeholder="0px" /></div>
        <div><Label>Border</Label><Input value={styles.border || ''} onChange={(v) => onUpdate({ border: v })} placeholder="1px solid #e5e7eb" /></div>
        <div><Label>Box Shadow</Label><Input value={styles.boxShadow || ''} onChange={(v) => onUpdate({ boxShadow: v })} placeholder="0 1px 3px rgba(0,0,0,0.1)" /></div>
      </Section>

      <Section title="Custom CSS" defaultOpen={false}>
        <textarea
          value={styles.customCSS || ''}
          onChange={(e) => onUpdate({ customCSS: e.target.value })}
          placeholder="/* custom CSS */"
          rows={5}
          className="w-full px-2.5 py-2 text-xs font-mono border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </Section>
    </>
  );
}

// ─── Animation panel ───────────────────────────────────────────────────────────

function AnimationPanel({ animation, onUpdate }: { animation: AnimationSettings; onUpdate: (a: Partial<AnimationSettings>) => void }) {
  return (
    <Section title="Animation">
      <div>
        <Label>Type</Label>
        <Select value={animation?.type || 'none'} onChange={(v) => onUpdate({ type: v as AnimationSettings['type'] })} options={[
          { value: 'none', label: 'None' }, { value: 'fade', label: 'Fade In' },
          { value: 'slide', label: 'Slide Up' }, { value: 'zoom', label: 'Zoom In' },
          { value: 'bounce', label: 'Bounce' }, { value: 'flip', label: 'Flip' },
        ]} />
      </div>
      {animation?.type !== 'none' && (
        <>
          <div>
            <Label>Duration (seconds)</Label>
            <input type="range" min="0.1" max="2" step="0.1" value={animation?.duration ?? 0.5}
              onChange={(e) => onUpdate({ duration: Number(e.target.value) })}
              className="w-full accent-indigo-600" />
            <span className="text-xs text-gray-500">{animation?.duration ?? 0.5}s</span>
          </div>
          <div>
            <Label>Delay (seconds)</Label>
            <input type="range" min="0" max="2" step="0.1" value={animation?.delay ?? 0}
              onChange={(e) => onUpdate({ delay: Number(e.target.value) })}
              className="w-full accent-indigo-600" />
            <span className="text-xs text-gray-500">{animation?.delay ?? 0}s</span>
          </div>
          <div>
            <Label>Trigger</Label>
            <Select value={animation?.trigger || 'onScroll'} onChange={(v) => onUpdate({ trigger: v as AnimationSettings['trigger'] })} options={[
              { value: 'onLoad', label: 'On Page Load' },
              { value: 'onScroll', label: 'On Scroll' },
              { value: 'onHover', label: 'On Hover' },
            ]} />
          </div>
        </>
      )}
    </Section>
  );
}

// ─── Section-level panel (no element selected) ──────────────────────────────────

function SectionLevelPanel() {
  const selected = useSelectedSection();
  const updateSection = useBuilderStore((s) => s.updateSection);
  const deleteSection = useBuilderStore((s) => s.deleteSection);
  const duplicateSection = useBuilderStore((s) => s.duplicateSection);
  const [tab, setTab] = useState<'style' | 'motion'>('style');

  if (!selected) return null;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-gray-800 capitalize">{selected.type}</span>
          <div className="flex gap-1">
            <button onClick={() => duplicateSection(selected.id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Duplicate">
              <Copy className="w-4 h-4" />
            </button>
            <button onClick={() => deleteSection(selected.id)} className="p-1.5 rounded-lg hover:bg-red-100 text-gray-500 hover:text-red-600" title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex bg-gray-100 rounded-lg p-0.5 gap-0.5">
          {(['style', 'motion'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'flex-1 py-1 text-xs font-medium rounded-md transition-all capitalize',
                tab === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Hint */}
      <div className="mx-4 mt-3 mb-1 px-3 py-2 bg-indigo-50 rounded-lg flex items-start gap-2">
        <MousePointer className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-indigo-600">Click elements in the canvas to edit them</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'style' && (
          <StylesPanel
            styles={selected.styles || {}}
            onUpdate={(s) => updateSection(selected.id, { styles: { ...selected.styles, ...s } })}
          />
        )}
        {tab === 'motion' && (
          <AnimationPanel
            animation={selected.animation as AnimationSettings}
            onUpdate={(a) => updateSection(selected.id, { animation: { ...selected.animation, ...a } as AnimationSettings })}
          />
        )}
      </div>
    </div>
  );
}

// ─── Element-level panel (element selected) ──────────────────────────────────────

function ElementLevelPanel() {
  const selected = useSelectedSection();
  const selectedElementKey = useBuilderStore((s) => s.selectedElementKey)!;
  const selectComponent = useBuilderStore((s) => s.selectComponent);
  const updateSection = useBuilderStore((s) => s.updateSection);
  const deleteSection = useBuilderStore((s) => s.deleteSection);
  const duplicateSection = useBuilderStore((s) => s.duplicateSection);

  if (!selected) return null;

  const elementLabel = ELEMENT_LABELS[selectedElementKey] ?? selectedElementKey;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-1">
          {/* Breadcrumb with back button */}
          <button
            onClick={() => selectComponent(selected.id)}
            className="flex items-center gap-1 text-gray-400 hover:text-indigo-600 transition-colors"
            title="Back to section"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-xs font-medium capitalize">{selected.type}</span>
          </button>
          <div className="flex gap-1">
            <button onClick={() => duplicateSection(selected.id)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Duplicate section">
              <Copy className="w-4 h-4" />
            </button>
            <button onClick={() => deleteSection(selected.id)} className="p-1.5 rounded-lg hover:bg-red-100 text-gray-500 hover:text-red-600" title="Delete section">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <h3 className="text-sm font-bold text-gray-800">{elementLabel}</h3>
      </div>

      {/* Element settings */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <ElementSettingsPanel
          section={selected}
          elementKey={selectedElementKey}
          onUpdate={(updates) => updateSection(selected.id, updates)}
        />
      </div>
    </div>
  );
}

// ─── Main panel ─────────────────────────────────────────────────────────────────

export function PropertiesPanel() {
  const selected = useSelectedSection();
  const selectedElementKey = useBuilderStore((s) => s.selectedElementKey);

  if (!selected) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <MousePointer className="w-7 h-7 text-indigo-400" />
        </div>
        <p className="text-sm font-medium text-gray-700">Select a component</p>
        <p className="text-xs text-gray-400 mt-1">Click any section, then click its elements to edit them</p>
      </div>
    );
  }

  if (selectedElementKey) {
    return <ElementLevelPanel />;
  }

  return <SectionLevelPanel />;
}
