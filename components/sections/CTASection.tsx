'use client';
import { CTAProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function CTASection({ id, props, styles, elementStyles, isPreview = false }: CTAProps & { isPreview?: boolean }) {
  const { title, subtitle, primaryButtonText, primaryButtonLink, secondaryButtonText, secondaryButtonLink, backgroundImage, layout = 'centered' } = props;
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn(
        'relative py-24 px-6 overflow-hidden',
        !isPreview && 'cursor-pointer',
      )}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...styles,
        ...elementStyles?.container,
      }}
    >
      {!backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700" />
      )}
      {backgroundImage && <div className="absolute inset-0 bg-black/50" />}

      <div className={cn(
        'relative z-10 container mx-auto',
        layout === 'centered' && 'text-center max-w-3xl mx-auto',
        layout === 'split' && 'grid grid-cols-1 md:grid-cols-2 gap-12 items-center',
      )}>
        <div>
          <div {...elProps('title')} style={elementStyles?.title}>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">{title}</h2>
          </div>
          {subtitle && (
            <div {...elProps('subtitle')} style={elementStyles?.subtitle}>
              <p className="text-xl text-indigo-100 mb-8">{subtitle}</p>
            </div>
          )}
        </div>
        <div className={cn('flex flex-wrap gap-4', layout === 'centered' && 'justify-center', layout === 'split' && 'md:justify-end')}>
          {primaryButtonText && (
            <div {...elProps('primaryButton')} style={elementStyles?.primaryButton}>
              <a href={isPreview ? (primaryButtonLink || '#') : '#'} className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg text-lg">
                {primaryButtonText}
              </a>
            </div>
          )}
          {secondaryButtonText && (
            <div {...elProps('secondaryButton')} style={elementStyles?.secondaryButton}>
              <a href={isPreview ? (secondaryButtonLink || '#') : '#'} className="px-8 py-4 border-2 border-white/50 text-white font-bold rounded-xl hover:bg-white/10 transition-colors text-lg">
                {secondaryButtonText}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
