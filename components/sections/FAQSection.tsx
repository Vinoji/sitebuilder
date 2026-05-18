'use client';
import { FAQProps } from '@/types/builder';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function FAQSection({ id, props, styles, elementStyles, isPreview = false }: FAQProps & { isPreview?: boolean }) {
  const { title, subtitle, items = [], layout = 'accordion' } = props;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn('py-24 px-6 bg-gray-50', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto max-w-4xl">
        {(title || subtitle) && (
          <div {...elProps('header')} className="text-center mb-16">
            {title && <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500">{subtitle}</p>}
          </div>
        )}

        <div {...elProps('items')} className={!isPreview ? 'cursor-pointer' : undefined}>
          {layout === 'accordion' ? (
            <div className="space-y-3">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-indigo-200 transition-colors"
                >
                  <button
                    className="w-full flex items-center justify-between p-6 text-left"
                    onClick={isPreview ? () => setOpenIndex(openIndex === i ? null : i) : undefined}
                  >
                    <span className="font-semibold text-gray-900 pr-4">{item.question}</span>
                    <ChevronDown className={cn('w-5 h-5 text-gray-500 flex-shrink-0 transition-transform', openIndex === i && 'rotate-180')} />
                  </button>
                  {(isPreview ? openIndex === i : true) && (
                    <div className={cn('px-6 pb-6', !isPreview && 'block')}>
                      <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">{item.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
