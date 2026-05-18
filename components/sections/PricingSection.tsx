'use client';
import { PricingProps } from '@/types/builder';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function PricingSection({ id, props, styles, elementStyles, isPreview = false }: PricingProps & { isPreview?: boolean }) {
  const { title, subtitle, plans = [] } = props;
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn('py-24 px-6 bg-white', !isPreview && 'cursor-pointer')}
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
          {...elProps('plans')}
          className={cn(
            'grid gap-8',
            plans.length === 1 ? 'max-w-sm mx-auto' :
            plans.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto' :
            'grid-cols-1 md:grid-cols-3',
            !isPreview && 'cursor-pointer',
          )}
        >
          {plans.map((plan, i) => (
            <div
              key={i}
              className={cn(
                'relative rounded-2xl p-8 flex flex-col',
                plan.highlighted
                  ? 'bg-indigo-600 text-white shadow-2xl scale-105'
                  : 'bg-gray-50 border border-gray-200 hover:border-indigo-300 transition-colors',
              )}
            >
              {plan.badge && (
                <span className={cn(
                  'absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold rounded-full',
                  plan.highlighted ? 'bg-amber-400 text-amber-900' : 'bg-indigo-100 text-indigo-700',
                )}>
                  {plan.badge}
                </span>
              )}
              <div className="mb-6">
                <h3 className={cn('text-xl font-bold mb-2', plan.highlighted ? 'text-white' : 'text-gray-900')}>
                  {plan.name}
                </h3>
                {plan.description && (
                  <p className={cn('text-sm', plan.highlighted ? 'text-indigo-200' : 'text-gray-500')}>
                    {plan.description}
                  </p>
                )}
              </div>
              <div className="mb-8">
                <span className={cn('text-5xl font-extrabold', plan.highlighted ? 'text-white' : 'text-gray-900')}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={cn('text-sm ml-1', plan.highlighted ? 'text-indigo-200' : 'text-gray-500')}>
                    {plan.period}
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <Check className={cn('w-4 h-4 flex-shrink-0', plan.highlighted ? 'text-indigo-200' : 'text-indigo-500')} />
                    <span className={cn('text-sm', plan.highlighted ? 'text-indigo-100' : 'text-gray-600')}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={isPreview ? (plan.ctaLink || '#') : '#'}
                className={cn(
                  'w-full py-3 rounded-xl font-semibold text-center transition-all',
                  plan.highlighted
                    ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700',
                )}
              >
                {plan.ctaText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
