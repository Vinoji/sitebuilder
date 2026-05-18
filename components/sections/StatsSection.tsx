'use client';
import { StatsProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function StatsSection({ id, props, styles, elementStyles, isPreview = false }: StatsProps & { isPreview?: boolean }) {
  const { title, subtitle, stats = [] } = props;
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn('py-20 px-6 bg-indigo-600', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <div {...elProps('title')} style={elementStyles?.title}>
                <h2 className="text-3xl font-extrabold text-white mb-3">{title}</h2>
              </div>
            )}
            {subtitle && (
              <div {...elProps('subtitle')} style={elementStyles?.subtitle}>
                <p className="text-indigo-200 text-lg">{subtitle}</p>
              </div>
            )}
          </div>
        )}
        <div
          {...elProps('items')}
          className={cn(`grid grid-cols-2 md:grid-cols-${Math.min(stats.length, 4)} gap-8`, !isPreview && 'cursor-pointer')}
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl font-extrabold text-white mb-2">{stat.value}</div>
              <div className="text-indigo-200 font-semibold text-lg">{stat.label}</div>
              {stat.description && <div className="text-indigo-300 text-sm mt-1">{stat.description}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
