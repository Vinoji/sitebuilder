'use client';
import { HeroProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function HeroSection({ id, props, styles, elementStyles, isPreview = false }: HeroProps & { isPreview?: boolean }) {
  const {
    title, subtitle, description,
    primaryButtonText, primaryButtonLink,
    secondaryButtonText, secondaryButtonLink,
    backgroundImage, overlay, overlayColor, overlayOpacity,
    layout = 'centered', minHeight = '80vh', badge,
  } = props;

  const { elProps } = useElementEditor(id, isPreview);

  return (
    <section
      {...elProps('container')}
      className={cn(
        'relative flex items-center w-full overflow-hidden',
        layout === 'centered' && 'justify-center text-center',
        layout === 'left' && 'justify-start text-left',
        layout === 'right' && 'justify-end text-right',
        !isPreview && 'cursor-pointer hover:outline hover:outline-1 hover:outline-blue-300 hover:outline-offset-1',
      )}
      style={{
        minHeight,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...styles,
        ...elementStyles?.container,
      }}
    >
      {overlay && backgroundImage && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: overlayColor || '#000', opacity: overlayOpacity ?? 0.5 }}
        />
      )}

      <div className={cn('relative z-10 container mx-auto px-6 py-24', layout === 'split' && 'grid grid-cols-2 gap-12 items-center')}>
        <div className={cn(layout === 'split' ? 'text-left' : 'max-w-3xl mx-auto')}>
          {badge && (
            <div {...elProps('badge')} style={elementStyles?.badge}>
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full bg-indigo-100 text-indigo-700">
                {badge}
              </span>
            </div>
          )}
          <div {...elProps('title')} style={elementStyles?.title}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 text-gray-900">
              {title}
            </h1>
          </div>
          {subtitle && (
            <div {...elProps('subtitle')} style={elementStyles?.subtitle}>
              <p className="text-xl sm:text-2xl text-gray-600 mb-4 font-medium">{subtitle}</p>
            </div>
          )}
          {description && (
            <div {...elProps('description')} style={elementStyles?.description}>
              <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">{description}</p>
            </div>
          )}
          <div className={cn('flex gap-4 flex-wrap mt-8', layout === 'centered' && 'justify-center')}>
            {primaryButtonText && (
              <div {...elProps('primaryButton')} style={elementStyles?.primaryButton}>
                <a
                  href={isPreview ? (primaryButtonLink || '#') : '#'}
                  className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 text-lg"
                >
                  {primaryButtonText}
                </a>
              </div>
            )}
            {secondaryButtonText && (
              <div {...elProps('secondaryButton')} style={elementStyles?.secondaryButton}>
                <a
                  href={isPreview ? (secondaryButtonLink || '#') : '#'}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-indigo-400 hover:text-indigo-600 transition-all text-lg"
                >
                  {secondaryButtonText}
                </a>
              </div>
            )}
          </div>
        </div>
        {layout === 'split' && (
          <div className="relative">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
              <div className="text-8xl">🚀</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
