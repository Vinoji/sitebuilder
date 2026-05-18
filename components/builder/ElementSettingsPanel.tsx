'use client';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  PageComponent, StyleSettings,
  HeroProps, NavbarProps, FooterProps, PricingProps,
  TestimonialsProps, GalleryProps, ContactProps, FAQProps,
  CTAProps, StatsProps,
} from '@/types/builder';

// ─── Shared UI atoms ────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-semibold text-gray-500 mb-1">{children}</label>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
    </div>
  );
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

function Textarea({ value, onChange, placeholder, rows = 3 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <textarea
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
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

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <div className="flex gap-2">
        <input
          type="color"
          value={value || '#ffffff'}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-8 rounded border border-gray-200 cursor-pointer"
        />
        <Input value={value || ''} onChange={onChange} placeholder="#ffffff" />
      </div>
    </Field>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-xs font-semibold text-gray-600">{label}</span>
      <div
        onClick={() => onChange(!checked)}
        className={cn(
          'w-9 h-5 rounded-full transition-colors relative',
          checked ? 'bg-indigo-600' : 'bg-gray-200',
        )}
      >
        <div className={cn(
          'w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-transform shadow-sm',
          checked ? 'translate-x-4' : 'translate-x-0.5',
        )} />
      </div>
    </label>
  );
}

// ─── Typography style controls ──────────────────────────────────────────────────

function TypographyControls({ elementKey, elementStyles, onUpdateStyle }: {
  elementKey: string;
  elementStyles?: Record<string, Partial<StyleSettings>>;
  onUpdateStyle: (key: string, style: Partial<StyleSettings>) => void;
}) {
  const s = elementStyles?.[elementKey] || {};
  const upd = (patch: Partial<StyleSettings>) => onUpdateStyle(elementKey, patch);
  return (
    <div className="space-y-3">
      <ColorRow label="Text Color" value={s.color || ''} onChange={(v) => upd({ color: v })} />
      <Field label="Font Size">
        <Input value={s.fontSize || ''} onChange={(v) => upd({ fontSize: v })} placeholder="inherit" />
      </Field>
      <Field label="Font Weight">
        <Select value={s.fontWeight || ''} onChange={(v) => upd({ fontWeight: v })} options={[
          { value: '', label: 'Default' },
          { value: '300', label: 'Light' }, { value: '400', label: 'Regular' },
          { value: '500', label: 'Medium' }, { value: '600', label: 'Semibold' },
          { value: '700', label: 'Bold' }, { value: '800', label: 'Extrabold' },
        ]} />
      </Field>
      <Field label="Text Align">
        <Select value={s.textAlign as string || ''} onChange={(v) => upd({ textAlign: v as StyleSettings['textAlign'] })} options={[
          { value: '', label: 'Default' },
          { value: 'left', label: 'Left' }, { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ]} />
      </Field>
      <Field label="Letter Spacing">
        <Input value={s.letterSpacing || ''} onChange={(v) => upd({ letterSpacing: v })} placeholder="normal" />
      </Field>
      <Field label="Line Height">
        <Input value={s.lineHeight || ''} onChange={(v) => upd({ lineHeight: v })} placeholder="normal" />
      </Field>
    </div>
  );
}

// ─── Button style controls ───────────────────────────────────────────────────────

function ButtonStyleControls({ elementKey, elementStyles, onUpdateStyle }: {
  elementKey: string;
  elementStyles?: Record<string, Partial<StyleSettings>>;
  onUpdateStyle: (key: string, style: Partial<StyleSettings>) => void;
}) {
  const s = elementStyles?.[elementKey] || {};
  const upd = (patch: Partial<StyleSettings>) => onUpdateStyle(elementKey, patch);
  return (
    <div className="space-y-3">
      <ColorRow label="Background" value={s.backgroundColor || ''} onChange={(v) => upd({ backgroundColor: v })} />
      <ColorRow label="Text Color" value={s.color || ''} onChange={(v) => upd({ color: v })} />
      <Field label="Border Radius">
        <Input value={s.borderRadius || ''} onChange={(v) => upd({ borderRadius: v })} placeholder="0.75rem" />
      </Field>
      <Field label="Border">
        <Input value={s.border || ''} onChange={(v) => upd({ border: v })} placeholder="none" />
      </Field>
      <Field label="Padding">
        <Input value={s.padding || ''} onChange={(v) => upd({ padding: v })} placeholder="1rem 2rem" />
      </Field>
      <Field label="Font Size">
        <Input value={s.fontSize || ''} onChange={(v) => upd({ fontSize: v })} placeholder="inherit" />
      </Field>
      <Field label="Font Weight">
        <Select value={s.fontWeight || ''} onChange={(v) => upd({ fontWeight: v })} options={[
          { value: '', label: 'Default' }, { value: '400', label: 'Regular' },
          { value: '600', label: 'Semibold' }, { value: '700', label: 'Bold' }, { value: '800', label: 'Extrabold' },
        ]} />
      </Field>
    </div>
  );
}

// ─── Container style controls ────────────────────────────────────────────────────

function ContainerStyleControls({ elementStyles, onUpdateStyle }: {
  elementStyles?: Record<string, Partial<StyleSettings>>;
  onUpdateStyle: (key: string, style: Partial<StyleSettings>) => void;
}) {
  const s = elementStyles?.container || {};
  const upd = (patch: Partial<StyleSettings>) => onUpdateStyle('container', patch);
  return (
    <div className="space-y-3">
      <ColorRow label="Background Color" value={s.backgroundColor || ''} onChange={(v) => upd({ backgroundColor: v })} />
      <Field label="Padding Top">
        <Input value={s.paddingTop || ''} onChange={(v) => upd({ paddingTop: v })} placeholder="inherit" />
      </Field>
      <Field label="Padding Bottom">
        <Input value={s.paddingBottom || ''} onChange={(v) => upd({ paddingBottom: v })} placeholder="inherit" />
      </Field>
    </div>
  );
}

// ─── Links array editor ──────────────────────────────────────────────────────────

function LinksEditor({ links, onChange }: {
  links: Array<{ label: string; href: string; target?: string }>;
  onChange: (links: Array<{ label: string; href: string; target?: string }>) => void;
}) {
  return (
    <div className="space-y-2">
      {links.map((link, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">Link {i + 1}</span>
            <button onClick={() => onChange(links.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input
            value={link.label}
            onChange={(v) => onChange(links.map((l, j) => j === i ? { ...l, label: v } : l))}
            placeholder="Label"
          />
          <Input
            value={link.href}
            onChange={(v) => onChange(links.map((l, j) => j === i ? { ...l, href: v } : l))}
            placeholder="URL or #anchor"
          />
        </div>
      ))}
      <button
        onClick={() => onChange([...links, { label: 'New Link', href: '#' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Link
      </button>
    </div>
  );
}

// ─── Stats items editor ──────────────────────────────────────────────────────────

type StatItem = { value: string; label: string; description?: string };
function StatsEditor({ stats, onChange }: {
  stats: StatItem[];
  onChange: (items: StatItem[]) => void;
}) {
  return (
    <div className="space-y-2">
      {stats.map((stat, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">Stat {i + 1}</span>
            <button onClick={() => onChange(stats.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input value={stat.value} onChange={(v) => onChange(stats.map((s, j) => j === i ? { ...s, value: v } : s))} placeholder="100+" />
          <Input value={stat.label} onChange={(v) => onChange(stats.map((s, j) => j === i ? { ...s, label: v } : s))} placeholder="Label" />
          <Input value={stat.description || ''} onChange={(v) => onChange(stats.map((s, j) => j === i ? { ...s, description: v } : s))} placeholder="Description (optional)" />
        </div>
      ))}
      <button
        onClick={() => onChange([...stats, { value: '0', label: 'New Stat' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Stat
      </button>
    </div>
  );
}

// ─── FAQ items editor ────────────────────────────────────────────────────────────

type FAQItem = { question: string; answer: string };
function FAQEditor({ items, onChange }: {
  items: FAQItem[];
  onChange: (items: FAQItem[]) => void;
}) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">Q{i + 1}</span>
            <button onClick={() => onChange(items.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input value={item.question} onChange={(v) => onChange(items.map((it, j) => j === i ? { ...it, question: v } : it))} placeholder="Question" />
          <Textarea value={item.answer} onChange={(v) => onChange(items.map((it, j) => j === i ? { ...it, answer: v } : it))} placeholder="Answer" rows={2} />
        </div>
      ))}
      <button
        onClick={() => onChange([...items, { question: 'New question?', answer: 'Answer here.' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Item
      </button>
    </div>
  );
}

// ─── Testimonials items editor ───────────────────────────────────────────────────

type TestimonialItem = { name: string; role?: string; company?: string; avatar?: string; content: string; rating?: number };
function TestimonialsEditor({ testimonials, onChange }: {
  testimonials: TestimonialItem[];
  onChange: (items: TestimonialItem[]) => void;
}) {
  return (
    <div className="space-y-2">
      {testimonials.map((t, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">#{i + 1}</span>
            <button onClick={() => onChange(testimonials.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input value={t.name} onChange={(v) => onChange(testimonials.map((x, j) => j === i ? { ...x, name: v } : x))} placeholder="Name" />
          <Input value={t.role || ''} onChange={(v) => onChange(testimonials.map((x, j) => j === i ? { ...x, role: v } : x))} placeholder="Role" />
          <Input value={t.company || ''} onChange={(v) => onChange(testimonials.map((x, j) => j === i ? { ...x, company: v } : x))} placeholder="Company" />
          <Textarea value={t.content} onChange={(v) => onChange(testimonials.map((x, j) => j === i ? { ...x, content: v } : x))} placeholder="Testimonial text" rows={2} />
        </div>
      ))}
      <button
        onClick={() => onChange([...testimonials, { name: 'New Person', content: 'Great product!' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Testimonial
      </button>
    </div>
  );
}

// ─── Gallery images editor ───────────────────────────────────────────────────────

type GalleryImage = { src: string; alt: string; caption?: string };
function GalleryImagesEditor({ images, onChange }: {
  images: GalleryImage[];
  onChange: (items: GalleryImage[]) => void;
}) {
  return (
    <div className="space-y-2">
      {images.map((img, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">Image {i + 1}</span>
            <button onClick={() => onChange(images.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input value={img.src} onChange={(v) => onChange(images.map((x, j) => j === i ? { ...x, src: v } : x))} placeholder="Image URL" />
          <Input value={img.alt} onChange={(v) => onChange(images.map((x, j) => j === i ? { ...x, alt: v } : x))} placeholder="Alt text" />
          <Input value={img.caption || ''} onChange={(v) => onChange(images.map((x, j) => j === i ? { ...x, caption: v } : x))} placeholder="Caption (optional)" />
        </div>
      ))}
      <button
        onClick={() => onChange([...images, { src: '', alt: 'Image' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Image
      </button>
    </div>
  );
}

// ─── Pricing plans editor ────────────────────────────────────────────────────────

type PricingPlan = { name: string; price: string; period?: string; description?: string; features: string[]; ctaText: string; ctaLink?: string; highlighted?: boolean; badge?: string };
function PricingPlansEditor({ plans, onChange }: {
  plans: PricingPlan[];
  onChange: (items: PricingPlan[]) => void;
}) {
  return (
    <div className="space-y-2">
      {plans.map((plan, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-gray-500">{plan.name || `Plan ${i + 1}`}</span>
            <button onClick={() => onChange(plans.filter((_, j) => j !== i))} className="p-0.5 hover:text-red-500 text-gray-400">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <Input value={plan.name} onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, name: v } : p))} placeholder="Plan name" />
          <Input value={plan.price} onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, price: v } : p))} placeholder="$29" />
          <Input value={plan.period || ''} onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, period: v } : p))} placeholder="/month" />
          <Input value={plan.ctaText} onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, ctaText: v } : p))} placeholder="Get Started" />
          <Textarea
            value={plan.features.join('\n')}
            onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, features: v.split('\n').filter(Boolean) } : p))}
            placeholder="Feature per line"
            rows={3}
          />
          <Toggle label="Highlighted" checked={!!plan.highlighted} onChange={(v) => onChange(plans.map((p, j) => j === i ? { ...p, highlighted: v } : p))} />
        </div>
      ))}
      <button
        onClick={() => onChange([...plans, { name: 'New Plan', price: '$0', features: [], ctaText: 'Get Started' }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Plan
      </button>
    </div>
  );
}

// ─── Footer columns editor ───────────────────────────────────────────────────────

function FooterColumnsEditor({ columns, onChange }: {
  columns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  onChange: (cols: typeof columns) => void;
}) {
  return (
    <div className="space-y-2">
      {columns.map((col, i) => (
        <div key={i} className="bg-gray-50 rounded-lg p-2.5 space-y-1.5">
          <div className="flex items-center justify-between mb-1">
            <Input value={col.title} onChange={(v) => onChange(columns.map((c, j) => j === i ? { ...c, title: v } : c))} placeholder="Column title" />
            <button onClick={() => onChange(columns.filter((_, j) => j !== i))} className="ml-2 p-0.5 hover:text-red-500 text-gray-400 flex-shrink-0">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          {col.links.map((link, k) => (
            <div key={k} className="flex gap-1">
              <Input value={link.label} onChange={(v) => onChange(columns.map((c, j) => j === i ? { ...c, links: c.links.map((l, m) => m === k ? { ...l, label: v } : l) } : c))} placeholder="Label" />
              <Input value={link.href} onChange={(v) => onChange(columns.map((c, j) => j === i ? { ...c, links: c.links.map((l, m) => m === k ? { ...l, href: v } : l) } : c))} placeholder="URL" />
              <button onClick={() => onChange(columns.map((c, j) => j === i ? { ...c, links: c.links.filter((_, m) => m !== k) } : c))} className="p-0.5 hover:text-red-500 text-gray-400 flex-shrink-0">
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button
            onClick={() => onChange(columns.map((c, j) => j === i ? { ...c, links: [...c.links, { label: 'Link', href: '#' }] } : c))}
            className="text-xs text-indigo-500 hover:text-indigo-700"
          >
            + Add link
          </button>
        </div>
      ))}
      <button
        onClick={() => onChange([...columns, { title: 'New Column', links: [] }])}
        className="w-full py-1.5 text-xs font-semibold text-indigo-600 border border-dashed border-indigo-300 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Column
      </button>
    </div>
  );
}

// ─── Main content router ─────────────────────────────────────────────────────────

function ElementContent({ section, elementKey, onUpdate }: {
  section: PageComponent;
  elementKey: string;
  onUpdate: (updates: Partial<PageComponent>) => void;
}) {
  const updateProps = (patch: Record<string, unknown>) =>
    onUpdate({ props: { ...(section as PageComponent & { props: Record<string, unknown> }).props, ...patch } } as Partial<PageComponent>);

  const p = (section as PageComponent & { props: Record<string, unknown> }).props as Record<string, unknown>;

  // ── Hero ──────────────────────────────────────────────────────────────────────
  if (section.type === 'hero') {
    const hero = section as HeroProps;
    if (elementKey === 'container') return (
      <div className="space-y-3">
        <Field label="Layout">
          <Select value={hero.props.layout || 'centered'} onChange={(v) => updateProps({ layout: v })} options={[
            { value: 'centered', label: 'Centered' }, { value: 'left', label: 'Left Aligned' },
            { value: 'right', label: 'Right Aligned' }, { value: 'split', label: 'Split (with image)' },
          ]} />
        </Field>
        <Field label="Min Height">
          <Input value={hero.props.minHeight || ''} onChange={(v) => updateProps({ minHeight: v })} placeholder="80vh" />
        </Field>
        <Field label="Background Image URL">
          <Input value={hero.props.backgroundImage || ''} onChange={(v) => updateProps({ backgroundImage: v })} placeholder="https://..." />
        </Field>
        {hero.props.backgroundImage && (
          <>
            <Toggle label="Show Overlay" checked={!!hero.props.overlay} onChange={(v) => updateProps({ overlay: v })} />
            {hero.props.overlay && (
              <>
                <ColorRow label="Overlay Color" value={hero.props.overlayColor || '#000000'} onChange={(v) => updateProps({ overlayColor: v })} />
                <Field label="Overlay Opacity">
                  <input type="range" min="0" max="1" step="0.05" value={hero.props.overlayOpacity ?? 0.5}
                    onChange={(e) => updateProps({ overlayOpacity: Number(e.target.value) })}
                    className="w-full accent-indigo-600" />
                  <span className="text-xs text-gray-500">{hero.props.overlayOpacity ?? 0.5}</span>
                </Field>
              </>
            )}
          </>
        )}
      </div>
    );
    if (elementKey === 'badge') return (
      <Field label="Badge Text">
        <Input value={hero.props.badge || ''} onChange={(v) => updateProps({ badge: v })} placeholder="New announcement" />
      </Field>
    );
    if (elementKey === 'title') return (
      <Field label="Headline">
        <Input value={hero.props.title} onChange={(v) => updateProps({ title: v })} placeholder="Build Something Amazing" />
      </Field>
    );
    if (elementKey === 'subtitle') return (
      <Field label="Subtitle">
        <Textarea value={hero.props.subtitle} onChange={(v) => updateProps({ subtitle: v })} placeholder="Subtitle text" />
      </Field>
    );
    if (elementKey === 'description') return (
      <Field label="Description">
        <Textarea value={hero.props.description || ''} onChange={(v) => updateProps({ description: v })} placeholder="Longer description..." rows={4} />
      </Field>
    );
    if (elementKey === 'primaryButton') return (
      <div className="space-y-3">
        <Field label="Button Text"><Input value={hero.props.primaryButtonText || ''} onChange={(v) => updateProps({ primaryButtonText: v })} placeholder="Get Started" /></Field>
        <Field label="Button Link"><Input value={hero.props.primaryButtonLink || ''} onChange={(v) => updateProps({ primaryButtonLink: v })} placeholder="#" /></Field>
      </div>
    );
    if (elementKey === 'secondaryButton') return (
      <div className="space-y-3">
        <Field label="Button Text"><Input value={hero.props.secondaryButtonText || ''} onChange={(v) => updateProps({ secondaryButtonText: v })} placeholder="Learn More" /></Field>
        <Field label="Button Link"><Input value={hero.props.secondaryButtonLink || ''} onChange={(v) => updateProps({ secondaryButtonLink: v })} placeholder="#" /></Field>
      </div>
    );
  }

  // ── CTA ───────────────────────────────────────────────────────────────────────
  if (section.type === 'cta') {
    const cta = section as CTAProps;
    if (elementKey === 'container') return (
      <div className="space-y-3">
        <Field label="Layout">
          <Select value={cta.props.layout || 'centered'} onChange={(v) => updateProps({ layout: v })} options={[
            { value: 'centered', label: 'Centered' }, { value: 'left', label: 'Left' }, { value: 'split', label: 'Split' },
          ]} />
        </Field>
        <Field label="Background Image URL">
          <Input value={cta.props.backgroundImage || ''} onChange={(v) => updateProps({ backgroundImage: v })} placeholder="https://..." />
        </Field>
      </div>
    );
    if (elementKey === 'title') return (
      <Field label="Title"><Input value={cta.props.title} onChange={(v) => updateProps({ title: v })} /></Field>
    );
    if (elementKey === 'subtitle') return (
      <Field label="Subtitle"><Textarea value={cta.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
    );
    if (elementKey === 'primaryButton') return (
      <div className="space-y-3">
        <Field label="Button Text"><Input value={cta.props.primaryButtonText || ''} onChange={(v) => updateProps({ primaryButtonText: v })} placeholder="Get Started" /></Field>
        <Field label="Button Link"><Input value={cta.props.primaryButtonLink || ''} onChange={(v) => updateProps({ primaryButtonLink: v })} placeholder="#" /></Field>
      </div>
    );
    if (elementKey === 'secondaryButton') return (
      <div className="space-y-3">
        <Field label="Button Text"><Input value={cta.props.secondaryButtonText || ''} onChange={(v) => updateProps({ secondaryButtonText: v })} placeholder="Learn More" /></Field>
        <Field label="Button Link"><Input value={cta.props.secondaryButtonLink || ''} onChange={(v) => updateProps({ secondaryButtonLink: v })} placeholder="#" /></Field>
      </div>
    );
  }

  // ── Stats ─────────────────────────────────────────────────────────────────────
  if (section.type === 'stats') {
    const stats = section as StatsProps;
    if (elementKey === 'title') return (
      <Field label="Title"><Input value={stats.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
    );
    if (elementKey === 'subtitle') return (
      <Field label="Subtitle"><Textarea value={stats.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
    );
    if (elementKey === 'items') return (
      <StatsEditor stats={stats.props.stats} onChange={(items) => updateProps({ stats: items })} />
    );
  }

  // ── Navbar ────────────────────────────────────────────────────────────────────
  if (section.type === 'navbar') {
    const nav = section as NavbarProps;
    if (elementKey === 'container') return (
      <div className="space-y-3">
        <Toggle label="Sticky" checked={!!nav.props.sticky} onChange={(v) => updateProps({ sticky: v })} />
        <Toggle label="Transparent" checked={!!nav.props.transparent} onChange={(v) => updateProps({ transparent: v })} />
        <Toggle label="Dark Mode" checked={!!nav.props.dark} onChange={(v) => updateProps({ dark: v })} />
      </div>
    );
    if (elementKey === 'logo') return (
      <div className="space-y-3">
        <Field label="Logo Text"><Input value={nav.props.logoText || ''} onChange={(v) => updateProps({ logoText: v })} placeholder="Brand" /></Field>
        <Field label="Logo Image URL"><Input value={nav.props.logo || ''} onChange={(v) => updateProps({ logo: v })} placeholder="https://..." /></Field>
      </div>
    );
    if (elementKey === 'links') return (
      <LinksEditor links={nav.props.links} onChange={(links) => updateProps({ links })} />
    );
    if (elementKey === 'cta') return (
      <div className="space-y-3">
        <Field label="CTA Text"><Input value={nav.props.ctaText || ''} onChange={(v) => updateProps({ ctaText: v })} placeholder="Get Started" /></Field>
        <Field label="CTA Link"><Input value={nav.props.ctaLink || ''} onChange={(v) => updateProps({ ctaLink: v })} placeholder="#" /></Field>
      </div>
    );
  }

  // ── Footer ────────────────────────────────────────────────────────────────────
  if (section.type === 'footer') {
    const footer = section as FooterProps;
    if (elementKey === 'container') return (
      <Toggle label="Dark Theme" checked={!!footer.props.dark} onChange={(v) => updateProps({ dark: v })} />
    );
    if (elementKey === 'logo') return (
      <div className="space-y-3">
        <Field label="Logo Text"><Input value={footer.props.logoText || ''} onChange={(v) => updateProps({ logoText: v })} placeholder="Brand" /></Field>
        <Field label="Logo Image URL"><Input value={footer.props.logo || ''} onChange={(v) => updateProps({ logo: v })} placeholder="https://..." /></Field>
        <Field label="Tagline"><Textarea value={footer.props.tagline || ''} onChange={(v) => updateProps({ tagline: v })} placeholder="Your tagline here" /></Field>
      </div>
    );
    if (elementKey === 'columns') return (
      <FooterColumnsEditor columns={footer.props.columns} onChange={(cols) => updateProps({ columns: cols })} />
    );
    if (elementKey === 'copyright') return (
      <Field label="Copyright Text">
        <Input value={footer.props.copyright || ''} onChange={(v) => updateProps({ copyright: v })} placeholder={`© ${new Date().getFullYear()} All rights reserved.`} />
      </Field>
    );
  }

  // ── Pricing ───────────────────────────────────────────────────────────────────
  if (section.type === 'pricing') {
    const pricing = section as PricingProps;
    if (elementKey === 'header') return (
      <div className="space-y-3">
        <Field label="Title"><Input value={pricing.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
        <Field label="Subtitle"><Textarea value={pricing.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
      </div>
    );
    if (elementKey === 'plans') return (
      <PricingPlansEditor plans={pricing.props.plans} onChange={(plans) => updateProps({ plans })} />
    );
  }

  // ── Testimonials ──────────────────────────────────────────────────────────────
  if (section.type === 'testimonials') {
    const t = section as TestimonialsProps;
    if (elementKey === 'header') return (
      <div className="space-y-3">
        <Field label="Title"><Input value={t.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
        <Field label="Subtitle"><Textarea value={t.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
        <Field label="Layout">
          <Select value={t.props.layout || 'grid'} onChange={(v) => updateProps({ layout: v })} options={[
            { value: 'grid', label: 'Grid' }, { value: 'carousel', label: 'Carousel' }, { value: 'masonry', label: 'Masonry' },
          ]} />
        </Field>
      </div>
    );
    if (elementKey === 'items') return (
      <TestimonialsEditor testimonials={t.props.testimonials} onChange={(items) => updateProps({ testimonials: items })} />
    );
  }

  // ── Gallery ───────────────────────────────────────────────────────────────────
  if (section.type === 'gallery') {
    const g = section as GalleryProps;
    if (elementKey === 'header') return (
      <div className="space-y-3">
        <Field label="Title"><Input value={g.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
        <Field label="Subtitle"><Textarea value={g.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
        <Field label="Layout">
          <Select value={g.props.layout || 'grid'} onChange={(v) => updateProps({ layout: v })} options={[
            { value: 'grid', label: 'Grid' }, { value: 'masonry', label: 'Masonry' }, { value: 'carousel', label: 'Carousel' },
          ]} />
        </Field>
        <Field label="Columns">
          <Select value={String(g.props.columns || 3)} onChange={(v) => updateProps({ columns: Number(v) })} options={[
            { value: '2', label: '2 columns' }, { value: '3', label: '3 columns' }, { value: '4', label: '4 columns' },
          ]} />
        </Field>
      </div>
    );
    if (elementKey === 'images') return (
      <GalleryImagesEditor images={g.props.images} onChange={(images) => updateProps({ images })} />
    );
  }

  // ── Contact ───────────────────────────────────────────────────────────────────
  if (section.type === 'contact') {
    const c = section as ContactProps;
    if (elementKey === 'header') return (
      <div className="space-y-3">
        <Field label="Title"><Input value={c.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
        <Field label="Subtitle"><Textarea value={c.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
      </div>
    );
    if (elementKey === 'info') return (
      <div className="space-y-3">
        <Field label="Email"><Input value={c.props.email || ''} onChange={(v) => updateProps({ email: v })} placeholder="hello@example.com" /></Field>
        <Field label="Phone"><Input value={c.props.phone || ''} onChange={(v) => updateProps({ phone: v })} placeholder="+1 (555) 000-0000" /></Field>
        <Field label="Address"><Textarea value={c.props.address || ''} onChange={(v) => updateProps({ address: v })} placeholder="123 Main St, City" /></Field>
      </div>
    );
    if (elementKey === 'form') return (
      <div className="space-y-3">
        <Field label="Submit Button Text"><Input value={c.props.submitText || ''} onChange={(v) => updateProps({ submitText: v })} placeholder="Send Message" /></Field>
        <Field label="Success Message"><Input value={c.props.successMessage || ''} onChange={(v) => updateProps({ successMessage: v })} placeholder="Thank you!" /></Field>
      </div>
    );
  }

  // ── FAQ ───────────────────────────────────────────────────────────────────────
  if (section.type === 'faq') {
    const faq = section as FAQProps;
    if (elementKey === 'header') return (
      <div className="space-y-3">
        <Field label="Title"><Input value={faq.props.title || ''} onChange={(v) => updateProps({ title: v })} /></Field>
        <Field label="Subtitle"><Textarea value={faq.props.subtitle || ''} onChange={(v) => updateProps({ subtitle: v })} /></Field>
        <Field label="Layout">
          <Select value={faq.props.layout || 'accordion'} onChange={(v) => updateProps({ layout: v })} options={[
            { value: 'accordion', label: 'Accordion' }, { value: 'grid', label: 'Grid' },
          ]} />
        </Field>
      </div>
    );
    if (elementKey === 'items') return (
      <FAQEditor items={faq.props.items} onChange={(items) => updateProps({ items })} />
    );
  }

  // ── Generic fallback ──────────────────────────────────────────────────────────
  const textVal = String(p[elementKey] ?? '');
  return (
    <Field label={elementKey.charAt(0).toUpperCase() + elementKey.slice(1)}>
      <Input value={textVal} onChange={(v) => updateProps({ [elementKey]: v })} />
    </Field>
  );
}

// ─── Element style router ────────────────────────────────────────────────────────

function ElementStyle({ section, elementKey, onUpdate }: {
  section: PageComponent;
  elementKey: string;
  onUpdate: (updates: Partial<PageComponent>) => void;
}) {
  const onUpdateStyle = (key: string, style: Partial<StyleSettings>) =>
    onUpdate({ elementStyles: { ...section.elementStyles, [key]: { ...(section.elementStyles?.[key] || {}), ...style } } });

  const textElements = ['title', 'subtitle', 'description', 'badge', 'copyright', 'logoText'];
  const buttonElements = ['primaryButton', 'secondaryButton', 'cta'];

  if (elementKey === 'container') return <ContainerStyleControls elementStyles={section.elementStyles} onUpdateStyle={onUpdateStyle} />;
  if (textElements.includes(elementKey)) return <TypographyControls elementKey={elementKey} elementStyles={section.elementStyles} onUpdateStyle={onUpdateStyle} />;
  if (buttonElements.includes(elementKey)) return <ButtonStyleControls elementKey={elementKey} elementStyles={section.elementStyles} onUpdateStyle={onUpdateStyle} />;

  return (
    <p className="text-xs text-gray-400 text-center py-4">No style overrides for this element.</p>
  );
}

// ─── Element label map ────────────────────────────────────────────────────────────

const ELEMENT_LABELS: Record<string, string> = {
  container: 'Container', title: 'Title', subtitle: 'Subtitle',
  description: 'Description', badge: 'Badge', primaryButton: 'Primary Button',
  secondaryButton: 'Secondary Button', logo: 'Logo', links: 'Nav Links',
  cta: 'CTA Button', columns: 'Columns', social: 'Social Links',
  copyright: 'Copyright', header: 'Header', plans: 'Plans', items: 'Items',
  images: 'Images', info: 'Contact Info', form: 'Form',
};

// ─── Public API ──────────────────────────────────────────────────────────────────

interface ElementSettingsPanelProps {
  section: PageComponent;
  elementKey: string;
  onUpdate: (updates: Partial<PageComponent>) => void;
}

export function ElementSettingsPanel({ section, elementKey, onUpdate }: ElementSettingsPanelProps) {
  const [tab, setTab] = useState<'content' | 'style'>('content');

  const elementLabel = ELEMENT_LABELS[elementKey] ?? elementKey;

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="px-4 pb-3">
        <div className="flex bg-gray-100 rounded-lg p-0.5 gap-0.5">
          {(['content', 'style'] as const).map((t) => (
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

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {tab === 'content' ? (
          <ElementContent section={section} elementKey={elementKey} onUpdate={onUpdate} />
        ) : (
          <ElementStyle section={section} elementKey={elementKey} onUpdate={onUpdate} />
        )}
      </div>
    </div>
  );
}

export { ELEMENT_LABELS };
