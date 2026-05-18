'use client';
import { useBuilderStore, useSelectedSection } from '@/store/builderStore';
import {
  HeroProps, NavbarProps, FooterProps, PricingProps, TestimonialsProps,
  GalleryProps, ContactProps, FAQProps, CTAProps, StatsProps,
  TextProps, ImageProps, ButtonProps, DividerProps, SpacerProps,
  PageComponent,
} from '@/types/builder';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

// ─── Shared micro-components ──────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, type = 'text' }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input
      type={type}
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
    />
  );
}

function TextArea({ value, onChange, placeholder, rows = 3 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <textarea
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none bg-white"
    />
  );
}

function SelectInput({ value, onChange, options }: {
  value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value ?? ''}
      onChange={e => onChange(e.target.value)}
      className="w-full px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
    >
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-xs font-semibold text-gray-500">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={cn('relative w-10 h-5 rounded-full transition-colors', value ? 'bg-indigo-600' : 'bg-gray-200')}
      >
        <span className={cn('absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform', value && 'translate-x-5')} />
      </button>
    </label>
  );
}

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">{title}</span>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  );
}

// ─── Hook to update props ─────────────────────────────────────────────────────
function usePropsUpdater<T extends Record<string, unknown>>(section: PageComponent) {
  const updateSection = useBuilderStore(s => s.updateSection);
  const update = (partial: Partial<T>) => {
    const currentProps = (section as unknown as { props: Record<string, unknown> }).props;
    updateSection(section.id, {
      props: { ...currentProps, ...partial },
    } as unknown as Partial<PageComponent>);
  };
  return { props: (section as unknown as { props: T }).props, update };
}

// ─── Per-component editors ────────────────────────────────────────────────────

function HeroEditor({ section }: { section: HeroProps }) {
  const { props, update } = usePropsUpdater<HeroProps['props']>(section);
  return (
    <>
      <Section title="Content">
        <Field label="Badge Text">
          <TextInput value={props.badge ?? ''} onChange={v => update({ badge: v })} placeholder="New · Announcement" />
        </Field>
        <Field label="Headline">
          <TextArea value={props.title} onChange={v => update({ title: v })} rows={2} />
        </Field>
        <Field label="Subtitle">
          <TextArea value={props.subtitle} onChange={v => update({ subtitle: v })} rows={2} />
        </Field>
        <Field label="Description">
          <TextArea value={props.description ?? ''} onChange={v => update({ description: v })} rows={2} />
        </Field>
      </Section>
      <Section title="Primary Button">
        <Field label="Text"><TextInput value={props.primaryButtonText ?? ''} onChange={v => update({ primaryButtonText: v })} placeholder="Get Started" /></Field>
        <Field label="Link"><TextInput value={props.primaryButtonLink ?? ''} onChange={v => update({ primaryButtonLink: v })} placeholder="/signup" /></Field>
      </Section>
      <Section title="Secondary Button" defaultOpen={false}>
        <Field label="Text"><TextInput value={props.secondaryButtonText ?? ''} onChange={v => update({ secondaryButtonText: v })} placeholder="Learn More" /></Field>
        <Field label="Link"><TextInput value={props.secondaryButtonLink ?? ''} onChange={v => update({ secondaryButtonLink: v })} placeholder="#features" /></Field>
      </Section>
      <Section title="Layout & Background" defaultOpen={false}>
        <Field label="Layout">
          <SelectInput value={props.layout ?? 'centered'} onChange={v => update({ layout: v as HeroProps['props']['layout'] })} options={[
            { value: 'centered', label: 'Centered' },
            { value: 'left', label: 'Left Aligned' },
            { value: 'right', label: 'Right Aligned' },
            { value: 'split', label: 'Split (Image)' },
          ]} />
        </Field>
        <Field label="Min Height"><TextInput value={props.minHeight ?? '80vh'} onChange={v => update({ minHeight: v })} placeholder="80vh" /></Field>
        <Field label="Background Image URL"><TextInput value={props.backgroundImage ?? ''} onChange={v => update({ backgroundImage: v })} placeholder="https://…" /></Field>
        {props.backgroundImage && (
          <>
            <Toggle label="Enable Overlay" value={props.overlay ?? false} onChange={v => update({ overlay: v })} />
            {props.overlay && (
              <>
                <Field label="Overlay Color">
                  <div className="flex gap-2">
                    <input type="color" value={props.overlayColor ?? '#000000'} onChange={e => update({ overlayColor: e.target.value })} className="w-10 h-8 rounded border border-gray-200 cursor-pointer" />
                    <TextInput value={props.overlayColor ?? ''} onChange={v => update({ overlayColor: v })} placeholder="#000000" />
                  </div>
                </Field>
                <Field label="Overlay Opacity">
                  <input type="range" min={0} max={1} step={0.05} value={props.overlayOpacity ?? 0.5}
                    onChange={e => update({ overlayOpacity: Number(e.target.value) })}
                    className="w-full accent-indigo-600" />
                  <span className="text-xs text-gray-500">{Math.round((props.overlayOpacity ?? 0.5) * 100)}%</span>
                </Field>
              </>
            )}
          </>
        )}
      </Section>
    </>
  );
}

function NavbarEditor({ section }: { section: NavbarProps }) {
  const { props, update } = usePropsUpdater<NavbarProps['props']>(section);
  const links = props.links ?? [];

  const updateLink = (i: number, key: 'label' | 'href', val: string) => {
    const next = links.map((l, idx) => idx === i ? { ...l, [key]: val } : l);
    update({ links: next });
  };
  const addLink = () => update({ links: [...links, { label: 'Link', href: '#' }] });
  const removeLink = (i: number) => update({ links: links.filter((_, idx) => idx !== i) });

  return (
    <>
      <Section title="Brand">
        <Field label="Logo Text"><TextInput value={props.logoText ?? ''} onChange={v => update({ logoText: v })} placeholder="Brand" /></Field>
        <Field label="Logo Image URL"><TextInput value={props.logo ?? ''} onChange={v => update({ logo: v })} placeholder="https://…" /></Field>
      </Section>
      <Section title="Navigation Links">
        <div className="space-y-2">
          {links.map((link, i) => (
            <div key={i} className="flex gap-1.5 items-center">
              <div className="flex-1 space-y-1">
                <TextInput value={link.label} onChange={v => updateLink(i, 'label', v)} placeholder="Label" />
                <TextInput value={link.href} onChange={v => updateLink(i, 'href', v)} placeholder="/page" />
              </div>
              <button onClick={() => removeLink(i)} className="p-1 text-red-400 hover:text-red-600 shrink-0">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={addLink} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Link
        </button>
      </Section>
      <Section title="CTA Button" defaultOpen={false}>
        <Field label="Button Text"><TextInput value={props.ctaText ?? ''} onChange={v => update({ ctaText: v })} placeholder="Get Started" /></Field>
        <Field label="Button Link"><TextInput value={props.ctaLink ?? ''} onChange={v => update({ ctaLink: v })} placeholder="/signup" /></Field>
      </Section>
      <Section title="Options" defaultOpen={false}>
        <Toggle label="Sticky" value={props.sticky ?? false} onChange={v => update({ sticky: v })} />
        <Toggle label="Transparent" value={props.transparent ?? false} onChange={v => update({ transparent: v })} />
        <Toggle label="Dark Mode" value={props.dark ?? false} onChange={v => update({ dark: v })} />
      </Section>
    </>
  );
}

function FooterEditor({ section }: { section: FooterProps }) {
  const { props, update } = usePropsUpdater<FooterProps['props']>(section);
  const columns = props.columns ?? [];

  const updateColumn = (ci: number, title: string) => {
    const next = columns.map((c, i) => i === ci ? { ...c, title } : c);
    update({ columns: next });
  };
  const updateColumnLink = (ci: number, li: number, key: 'label' | 'href', val: string) => {
    const next = columns.map((c, i) => i === ci ? {
      ...c,
      links: c.links.map((l, j) => j === li ? { ...l, [key]: val } : l),
    } : c);
    update({ columns: next });
  };
  const addColumn = () => update({ columns: [...columns, { title: 'Column', links: [] }] });
  const addLink = (ci: number) => {
    const next = columns.map((c, i) => i === ci ? { ...c, links: [...c.links, { label: 'Link', href: '#' }] } : c);
    update({ columns: next });
  };
  const removeLink = (ci: number, li: number) => {
    const next = columns.map((c, i) => i === ci ? { ...c, links: c.links.filter((_, j) => j !== li) } : c);
    update({ columns: next });
  };

  return (
    <>
      <Section title="Brand">
        <Field label="Logo Text"><TextInput value={props.logoText ?? ''} onChange={v => update({ logoText: v })} /></Field>
        <Field label="Tagline"><TextInput value={props.tagline ?? ''} onChange={v => update({ tagline: v })} /></Field>
        <Field label="Copyright"><TextInput value={props.copyright ?? ''} onChange={v => update({ copyright: v })} /></Field>
      </Section>
      <Section title="Link Columns">
        {columns.map((col, ci) => (
          <div key={ci} className="border border-gray-200 rounded-lg p-3 space-y-2">
            <TextInput value={col.title} onChange={v => updateColumn(ci, v)} placeholder="Column Title" />
            {col.links.map((link, li) => (
              <div key={li} className="flex gap-1 items-center">
                <div className="flex-1 space-y-1">
                  <TextInput value={link.label} onChange={v => updateColumnLink(ci, li, 'label', v)} placeholder="Label" />
                  <TextInput value={link.href} onChange={v => updateColumnLink(ci, li, 'href', v)} placeholder="/page" />
                </div>
                <button onClick={() => removeLink(ci, li)} className="p-1 text-red-400 hover:text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button onClick={() => addLink(ci)} className="w-full py-1 border border-dashed border-gray-300 rounded text-xs text-gray-400 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
              <Plus className="w-3 h-3" /> Add Link
            </button>
          </div>
        ))}
        <button onClick={addColumn} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Column
        </button>
      </Section>
      <Section title="Options" defaultOpen={false}>
        <Toggle label="Dark Mode" value={props.dark ?? true} onChange={v => update({ dark: v })} />
      </Section>
    </>
  );
}

function PricingEditor({ section }: { section: PricingProps }) {
  const { props, update } = usePropsUpdater<PricingProps['props']>(section);
  const plans = props.plans ?? [];
  const [openPlan, setOpenPlan] = useState<number | null>(0);

  const updatePlan = (i: number, key: string, val: unknown) => {
    const next = plans.map((p, j) => j === i ? { ...p, [key]: val } : p);
    update({ plans: next });
  };
  const updateFeature = (pi: number, fi: number, val: string) => {
    const next = plans.map((p, j) => j === pi ? { ...p, features: p.features.map((f, k) => k === fi ? val : f) } : p);
    update({ plans: next });
  };
  const addFeature = (pi: number) => {
    const next = plans.map((p, j) => j === pi ? { ...p, features: [...p.features, 'New feature'] } : p);
    update({ plans: next });
  };
  const removeFeature = (pi: number, fi: number) => {
    const next = plans.map((p, j) => j === pi ? { ...p, features: p.features.filter((_, k) => k !== fi) } : p);
    update({ plans: next });
  };
  const addPlan = () => update({ plans: [...plans, { name: 'Plan', price: '$0', features: [], ctaText: 'Get Started' }] });
  const removePlan = (i: number) => update({ plans: plans.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
      </Section>
      <Section title="Plans">
        {plans.map((plan, i) => (
          <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
            <div
              className="flex items-center justify-between px-3 py-2 bg-gray-50 cursor-pointer"
              onClick={() => setOpenPlan(openPlan === i ? null : i)}
            >
              <span className="text-sm font-semibold text-gray-700">{plan.name || `Plan ${i + 1}`}</span>
              <div className="flex items-center gap-1">
                {plan.highlighted && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">Featured</span>}
                <button onClick={e => { e.stopPropagation(); removePlan(i); }} className="p-1 text-red-400 hover:text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                {openPlan === i ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
              </div>
            </div>
            {openPlan === i && (
              <div className="p-3 space-y-2">
                <Field label="Name"><TextInput value={plan.name} onChange={v => updatePlan(i, 'name', v)} /></Field>
                <Field label="Price"><TextInput value={plan.price} onChange={v => updatePlan(i, 'price', v)} placeholder="$29" /></Field>
                <Field label="Period"><TextInput value={plan.period ?? ''} onChange={v => updatePlan(i, 'period', v)} placeholder="/month" /></Field>
                <Field label="Description"><TextInput value={plan.description ?? ''} onChange={v => updatePlan(i, 'description', v)} /></Field>
                <Field label="CTA Button Text"><TextInput value={plan.ctaText} onChange={v => updatePlan(i, 'ctaText', v)} /></Field>
                <Field label="CTA Link"><TextInput value={plan.ctaLink ?? ''} onChange={v => updatePlan(i, 'ctaLink', v)} placeholder="#" /></Field>
                <Field label="Badge"><TextInput value={plan.badge ?? ''} onChange={v => updatePlan(i, 'badge', v)} placeholder="Most Popular" /></Field>
                <Toggle label="Highlighted / Featured" value={plan.highlighted ?? false} onChange={v => updatePlan(i, 'highlighted', v)} />
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Features</label>
                  {plan.features.map((f, fi) => (
                    <div key={fi} className="flex gap-1 mb-1">
                      <TextInput value={f} onChange={v => updateFeature(i, fi, v)} />
                      <button onClick={() => removeFeature(i, fi)} className="p-1 text-red-400 hover:text-red-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => addFeature(i)} className="w-full py-1 border border-dashed border-gray-300 rounded text-xs text-gray-400 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1 mt-1">
                    <Plus className="w-3 h-3" /> Add Feature
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        <button onClick={addPlan} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Plan
        </button>
      </Section>
    </>
  );
}

function FAQEditor({ section }: { section: FAQProps }) {
  const { props, update } = usePropsUpdater<FAQProps['props']>(section);
  const items = props.items ?? [];

  const updateItem = (i: number, key: 'question' | 'answer', val: string) => {
    update({ items: items.map((it, j) => j === i ? { ...it, [key]: val } : it) });
  };
  const addItem = () => update({ items: [...items, { question: 'New question?', answer: 'Your answer here.' }] });
  const removeItem = (i: number) => update({ items: items.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
      </Section>
      <Section title="Layout">
        <Field label="Display">
          <SelectInput value={props.layout ?? 'accordion'} onChange={v => update({ layout: v as FAQProps['props']['layout'] })} options={[
            { value: 'accordion', label: 'Accordion' },
            { value: 'grid', label: 'Grid' },
          ]} />
        </Field>
      </Section>
      <Section title="Questions">
        {items.map((item, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-3 space-y-2">
            <div className="flex justify-between items-start gap-1">
              <span className="text-xs font-semibold text-gray-400">Q{i + 1}</span>
              <button onClick={() => removeItem(i)} className="p-0.5 text-red-400 hover:text-red-600">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <TextArea value={item.question} onChange={v => updateItem(i, 'question', v)} placeholder="Question?" rows={2} />
            <TextArea value={item.answer} onChange={v => updateItem(i, 'answer', v)} placeholder="Answer…" rows={3} />
          </div>
        ))}
        <button onClick={addItem} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Question
        </button>
      </Section>
    </>
  );
}

function TestimonialsEditor({ section }: { section: TestimonialsProps }) {
  const { props, update } = usePropsUpdater<TestimonialsProps['props']>(section);
  const items = props.testimonials ?? [];

  const updateItem = (i: number, key: string, val: unknown) => {
    update({ testimonials: items.map((t, j) => j === i ? { ...t, [key]: val } : t) });
  };
  const addItem = () => update({ testimonials: [...items, { name: 'Person Name', role: 'Role', content: 'Great product!', rating: 5 }] });
  const removeItem = (i: number) => update({ testimonials: items.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
        <Field label="Layout">
          <SelectInput value={props.layout ?? 'grid'} onChange={v => update({ layout: v as TestimonialsProps['props']['layout'] })} options={[
            { value: 'grid', label: 'Grid' },
            { value: 'carousel', label: 'Carousel' },
            { value: 'masonry', label: 'Masonry' },
          ]} />
        </Field>
      </Section>
      <Section title="Testimonials">
        {items.map((t, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-3 space-y-2">
            <div className="flex justify-between">
              <span className="text-xs font-semibold text-gray-400">{t.name || `Person ${i + 1}`}</span>
              <button onClick={() => removeItem(i)} className="p-0.5 text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
            <Field label="Name"><TextInput value={t.name} onChange={v => updateItem(i, 'name', v)} /></Field>
            <Field label="Role"><TextInput value={t.role ?? ''} onChange={v => updateItem(i, 'role', v)} /></Field>
            <Field label="Company"><TextInput value={t.company ?? ''} onChange={v => updateItem(i, 'company', v)} /></Field>
            <Field label="Quote"><TextArea value={t.content} onChange={v => updateItem(i, 'content', v)} rows={3} /></Field>
            <Field label="Avatar URL"><TextInput value={t.avatar ?? ''} onChange={v => updateItem(i, 'avatar', v)} placeholder="https://…" /></Field>
            <Field label="Rating (1-5)">
              <SelectInput value={String(t.rating ?? 5)} onChange={v => updateItem(i, 'rating', Number(v))} options={[5,4,3,2,1].map(n => ({ value: String(n), label: '★'.repeat(n) }))} />
            </Field>
          </div>
        ))}
        <button onClick={addItem} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Testimonial
        </button>
      </Section>
    </>
  );
}

function CTAEditor({ section }: { section: CTAProps }) {
  const { props, update } = usePropsUpdater<CTAProps['props']>(section);
  return (
    <>
      <Section title="Content">
        <Field label="Headline"><TextArea value={props.title} onChange={v => update({ title: v })} rows={2} /></Field>
        <Field label="Subtitle"><TextArea value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} rows={2} /></Field>
      </Section>
      <Section title="Primary Button">
        <Field label="Text"><TextInput value={props.primaryButtonText ?? ''} onChange={v => update({ primaryButtonText: v })} /></Field>
        <Field label="Link"><TextInput value={props.primaryButtonLink ?? ''} onChange={v => update({ primaryButtonLink: v })} /></Field>
      </Section>
      <Section title="Secondary Button" defaultOpen={false}>
        <Field label="Text"><TextInput value={props.secondaryButtonText ?? ''} onChange={v => update({ secondaryButtonText: v })} /></Field>
        <Field label="Link"><TextInput value={props.secondaryButtonLink ?? ''} onChange={v => update({ secondaryButtonLink: v })} /></Field>
      </Section>
      <Section title="Layout" defaultOpen={false}>
        <Field label="Layout">
          <SelectInput value={props.layout ?? 'centered'} onChange={v => update({ layout: v as CTAProps['props']['layout'] })} options={[
            { value: 'centered', label: 'Centered' },
            { value: 'left', label: 'Left' },
            { value: 'split', label: 'Split' },
          ]} />
        </Field>
        <Field label="Background Image URL"><TextInput value={props.backgroundImage ?? ''} onChange={v => update({ backgroundImage: v })} placeholder="https://…" /></Field>
      </Section>
    </>
  );
}

function StatsEditor({ section }: { section: StatsProps }) {
  const { props, update } = usePropsUpdater<StatsProps['props']>(section);
  const stats = props.stats ?? [];

  const updateStat = (i: number, key: string, val: string) => {
    update({ stats: stats.map((s, j) => j === i ? { ...s, [key]: val } : s) });
  };
  const addStat = () => update({ stats: [...stats, { value: '0', label: 'Stat' }] });
  const removeStat = (i: number) => update({ stats: stats.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
      </Section>
      <Section title="Stats">
        {stats.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 grid grid-cols-2 gap-1">
              <TextInput value={s.value} onChange={v => updateStat(i, 'value', v)} placeholder="100K+" />
              <TextInput value={s.label} onChange={v => updateStat(i, 'label', v)} placeholder="Users" />
            </div>
            <button onClick={() => removeStat(i)} className="p-1 text-red-400 hover:text-red-600 shrink-0"><Trash2 className="w-3.5 h-3.5" /></button>
          </div>
        ))}
        <button onClick={addStat} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Stat
        </button>
      </Section>
    </>
  );
}

function ContactEditor({ section }: { section: ContactProps }) {
  const { props, update } = usePropsUpdater<ContactProps['props']>(section);
  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
      </Section>
      <Section title="Contact Info">
        <Field label="Email"><TextInput value={props.email ?? ''} onChange={v => update({ email: v })} type="email" /></Field>
        <Field label="Phone"><TextInput value={props.phone ?? ''} onChange={v => update({ phone: v })} /></Field>
        <Field label="Address"><TextArea value={props.address ?? ''} onChange={v => update({ address: v })} rows={2} /></Field>
      </Section>
      <Section title="Form" defaultOpen={false}>
        <Field label="Submit Button Text"><TextInput value={props.submitText ?? ''} onChange={v => update({ submitText: v })} placeholder="Send Message" /></Field>
        <Field label="Success Message"><TextInput value={props.successMessage ?? ''} onChange={v => update({ successMessage: v })} /></Field>
      </Section>
    </>
  );
}

function GalleryEditor({ section }: { section: GalleryProps }) {
  const { props, update } = usePropsUpdater<GalleryProps['props']>(section);
  const images = props.images ?? [];

  const updateImage = (i: number, key: 'src' | 'alt' | 'caption', val: string) => {
    update({ images: images.map((img, j) => j === i ? { ...img, [key]: val } : img) });
  };
  const addImage = () => update({ images: [...images, { src: '', alt: 'Image' }] });
  const removeImage = (i: number) => update({ images: images.filter((_, j) => j !== i) });

  return (
    <>
      <Section title="Header">
        <Field label="Title"><TextInput value={props.title ?? ''} onChange={v => update({ title: v })} /></Field>
        <Field label="Subtitle"><TextInput value={props.subtitle ?? ''} onChange={v => update({ subtitle: v })} /></Field>
      </Section>
      <Section title="Layout">
        <Field label="Style">
          <SelectInput value={props.layout ?? 'grid'} onChange={v => update({ layout: v as GalleryProps['props']['layout'] })} options={[
            { value: 'grid', label: 'Grid' },
            { value: 'masonry', label: 'Masonry' },
            { value: 'carousel', label: 'Carousel' },
          ]} />
        </Field>
        <Field label="Columns">
          <SelectInput value={String(props.columns ?? 3)} onChange={v => update({ columns: Number(v) as 2 | 3 | 4 })} options={[
            { value: '2', label: '2 Columns' },
            { value: '3', label: '3 Columns' },
            { value: '4', label: '4 Columns' },
          ]} />
        </Field>
      </Section>
      <Section title="Images">
        {images.map((img, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-2 space-y-1">
            <div className="flex justify-between">
              <span className="text-xs text-gray-400">Image {i + 1}</span>
              <button onClick={() => removeImage(i)} className="p-0.5 text-red-400 hover:text-red-600"><Trash2 className="w-3 h-3" /></button>
            </div>
            <TextInput value={img.src} onChange={v => updateImage(i, 'src', v)} placeholder="Image URL" />
            <TextInput value={img.alt} onChange={v => updateImage(i, 'alt', v)} placeholder="Alt text" />
            <TextInput value={img.caption ?? ''} onChange={v => updateImage(i, 'caption', v)} placeholder="Caption (optional)" />
            {img.src && <img src={img.src} alt={img.alt} className="w-full h-16 object-cover rounded" />}
          </div>
        ))}
        <button onClick={addImage} className="w-full py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add Image
        </button>
      </Section>
    </>
  );
}

function TextEditor({ section }: { section: TextProps }) {
  const { props, update } = usePropsUpdater<TextProps['props']>(section);
  return (
    <Section title="Text Content">
      <Field label="Tag / Element">
        <SelectInput value={props.tag ?? 'p'} onChange={v => update({ tag: v as TextProps['props']['tag'] })} options={[
          { value: 'h1', label: 'H1 - Heading 1' },
          { value: 'h2', label: 'H2 - Heading 2' },
          { value: 'h3', label: 'H3 - Heading 3' },
          { value: 'h4', label: 'H4 - Heading 4' },
          { value: 'p', label: 'Paragraph' },
          { value: 'span', label: 'Span (inline)' },
          { value: 'div', label: 'Div (block)' },
        ]} />
      </Field>
      <Field label="Content">
        <TextArea value={props.content} onChange={v => update({ content: v })} rows={6} placeholder="Type your text here…" />
      </Field>
    </Section>
  );
}

function ButtonEditor({ section }: { section: ButtonProps }) {
  const { props, update } = usePropsUpdater<ButtonProps['props']>(section);
  return (
    <Section title="Button">
      <Field label="Label"><TextInput value={props.text} onChange={v => update({ text: v })} placeholder="Click Me" /></Field>
      <Field label="Link / URL"><TextInput value={props.link ?? ''} onChange={v => update({ link: v })} placeholder="https:// or /page" /></Field>
      <Field label="Open in">
        <SelectInput value={props.target ?? '_self'} onChange={v => update({ target: v })} options={[
          { value: '_self', label: 'Same Tab' },
          { value: '_blank', label: 'New Tab' },
        ]} />
      </Field>
      <Field label="Variant">
        <SelectInput value={props.variant ?? 'primary'} onChange={v => update({ variant: v as ButtonProps['props']['variant'] })} options={[
          { value: 'primary', label: 'Primary (filled)' },
          { value: 'secondary', label: 'Secondary (dark)' },
          { value: 'outline', label: 'Outline (bordered)' },
          { value: 'ghost', label: 'Ghost (text only)' },
        ]} />
      </Field>
      <Field label="Size">
        <SelectInput value={props.size ?? 'md'} onChange={v => update({ size: v as ButtonProps['props']['size'] })} options={[
          { value: 'sm', label: 'Small' },
          { value: 'md', label: 'Medium' },
          { value: 'lg', label: 'Large' },
        ]} />
      </Field>
    </Section>
  );
}

function ImageEditor({ section }: { section: ImageProps }) {
  const { props, update } = usePropsUpdater<ImageProps['props']>(section);
  return (
    <Section title="Image">
      <Field label="Image URL">
        <TextInput value={props.src} onChange={v => update({ src: v })} placeholder="https://…" />
        {props.src && <img src={props.src} alt={props.alt} className="mt-2 w-full h-28 object-cover rounded-lg border border-gray-200" />}
      </Field>
      <Field label="Alt Text"><TextInput value={props.alt} onChange={v => update({ alt: v })} placeholder="Description of image" /></Field>
      <Field label="Caption"><TextInput value={props.caption ?? ''} onChange={v => update({ caption: v })} placeholder="Optional caption" /></Field>
      <Field label="Link URL"><TextInput value={props.link ?? ''} onChange={v => update({ link: v })} placeholder="https://…" /></Field>
      <Field label="Object Fit">
        <SelectInput value={props.objectFit ?? 'cover'} onChange={v => update({ objectFit: v as ImageProps['props']['objectFit'] })} options={[
          { value: 'cover', label: 'Cover (fill & crop)' },
          { value: 'contain', label: 'Contain (letterbox)' },
          { value: 'fill', label: 'Fill (stretch)' },
          { value: 'none', label: 'None (original size)' },
        ]} />
      </Field>
    </Section>
  );
}

function DividerEditor({ section }: { section: DividerProps }) {
  const { props, update } = usePropsUpdater<DividerProps['props']>(section);
  return (
    <Section title="Divider">
      <Field label="Style">
        <SelectInput value={props.style ?? 'solid'} onChange={v => update({ style: v as DividerProps['props']['style'] })} options={[
          { value: 'solid', label: 'Solid' },
          { value: 'dashed', label: 'Dashed' },
          { value: 'dotted', label: 'Dotted' },
        ]} />
      </Field>
      <Field label="Color">
        <div className="flex gap-2">
          <input type="color" value={props.color ?? '#e5e7eb'} onChange={e => update({ color: e.target.value })} className="w-10 h-8 rounded border border-gray-200 cursor-pointer" />
          <TextInput value={props.color ?? ''} onChange={v => update({ color: v })} placeholder="#e5e7eb" />
        </div>
      </Field>
      <Field label="Thickness (px)">
        <input type="range" min={1} max={10} value={props.thickness ?? 1} onChange={e => update({ thickness: Number(e.target.value) })} className="w-full accent-indigo-600" />
        <span className="text-xs text-gray-500">{props.thickness ?? 1}px</span>
      </Field>
    </Section>
  );
}

function SpacerEditor({ section }: { section: SpacerProps }) {
  const { props, update } = usePropsUpdater<SpacerProps['props']>(section);
  return (
    <Section title="Spacer">
      <Field label="Height">
        <TextInput value={props.height} onChange={v => update({ height: v })} placeholder="64px" />
      </Field>
      <div className="flex gap-1 flex-wrap">
        {['16px','32px','48px','64px','96px','128px'].map(h => (
          <button key={h} onClick={() => update({ height: h })}
            className={cn('px-2 py-1 text-xs rounded border transition-colors', props.height === h ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold' : 'border-gray-200 text-gray-500 hover:border-indigo-300')}>
            {h}
          </button>
        ))}
      </div>
    </Section>
  );
}

// ─── Main PropsEditor router ──────────────────────────────────────────────────
export function PropsEditor() {
  const selected = useSelectedSection();
  if (!selected) return null;

  switch (selected.type) {
    case 'hero':         return <HeroEditor section={selected as HeroProps} />;
    case 'navbar':       return <NavbarEditor section={selected as NavbarProps} />;
    case 'footer':       return <FooterEditor section={selected as FooterProps} />;
    case 'pricing':      return <PricingEditor section={selected as PricingProps} />;
    case 'testimonials': return <TestimonialsEditor section={selected as TestimonialsProps} />;
    case 'gallery':      return <GalleryEditor section={selected as GalleryProps} />;
    case 'contact':      return <ContactEditor section={selected as ContactProps} />;
    case 'faq':          return <FAQEditor section={selected as FAQProps} />;
    case 'cta':          return <CTAEditor section={selected as CTAProps} />;
    case 'stats':        return <StatsEditor section={selected as StatsProps} />;
    case 'text':         return <TextEditor section={selected as TextProps} />;
    case 'button':       return <ButtonEditor section={selected as ButtonProps} />;
    case 'image':        return <ImageEditor section={selected as ImageProps} />;
    case 'divider':      return <DividerEditor section={selected as DividerProps} />;
    case 'spacer':       return <SpacerEditor section={selected as SpacerProps} />;
    default:
      return <div className="px-4 py-6 text-sm text-gray-400 text-center">No content editor for this component type.</div>;
  }
}
