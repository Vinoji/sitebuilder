'use client';
import { TestimonialsProps } from '@/types/builder';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function TestimonialsSection({ id, props, styles, elementStyles, isPreview = false }: TestimonialsProps & { isPreview?: boolean }) {
  const { title, subtitle, testimonials = [], layout = 'grid' } = props;
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn('py-24 px-6 bg-gray-50', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto">
        {(title || subtitle) && (
          <div {...elProps('header')} className="text-center mb-16">
            {title && <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
        )}

        <div
          {...elProps('items')}
          className={cn(
            'gap-8',
            layout === 'grid' && 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
            layout === 'masonry' && 'columns-1 md:columns-2 lg:columns-3',
            layout === 'carousel' && 'flex gap-6 overflow-x-auto pb-4 snap-x',
            !isPreview && 'cursor-pointer',
          )}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={cn(
                'bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow',
                layout === 'carousel' && 'flex-shrink-0 w-80 snap-start',
                layout === 'masonry' && 'break-inside-avoid mb-8',
              )}
            >
              {t.rating && (
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}
              <blockquote className="text-gray-700 text-base leading-relaxed mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                {t.avatar ? (
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  {(t.role || t.company) && (
                    <p className="text-gray-500 text-xs">{[t.role, t.company].filter(Boolean).join(' at ')}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
