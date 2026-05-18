'use client';
import { GalleryProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { useElementEditor } from '@/hooks/useElementEditor';

export function GallerySection({ id, props, styles, elementStyles, isPreview = false }: GalleryProps & { isPreview?: boolean }) {
  const { title, subtitle, images = [], columns = 3, layout = 'grid' } = props;
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { elProps } = useElementEditor(id, isPreview);

  const gridCols = { 2: 'grid-cols-2', 3: 'grid-cols-2 md:grid-cols-3', 4: 'grid-cols-2 md:grid-cols-4' };

  return (
    <section
      {...elProps('container')}
      className={cn('py-24 px-6 bg-white', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto">
        {(title || subtitle) && (
          <div {...elProps('header')} className="text-center mb-12">
            {title && <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500">{subtitle}</p>}
          </div>
        )}

        <div
          {...elProps('images')}
          className={cn(
            'gap-4',
            layout === 'grid' && `grid ${gridCols[columns]}`,
            layout === 'masonry' && `columns-${columns} gap-4`,
            !isPreview && 'cursor-pointer',
          )}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className={cn('relative group overflow-hidden rounded-xl', layout === 'masonry' && 'break-inside-avoid mb-4', isPreview && 'cursor-pointer')}
              onClick={isPreview ? () => setLightbox(img.src) : undefined}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {isPreview && (
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              )}
              {img.caption && (
                <p className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {lightbox && isPreview && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <img src={lightbox} alt="Preview" className="max-w-full max-h-full object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
