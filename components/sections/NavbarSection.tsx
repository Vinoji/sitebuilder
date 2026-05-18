'use client';
import { NavbarProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useElementEditor } from '@/hooks/useElementEditor';

export function NavbarSection({ id, props, styles, elementStyles, isPreview = false }: NavbarProps & { isPreview?: boolean }) {
  const { logoText, logo, links = [], ctaText, ctaLink, sticky, transparent, dark } = props;
  const [open, setOpen] = useState(false);
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <nav
      {...elProps('container')}
      className={cn(
        'w-full z-50 px-6 py-4',
        sticky && 'sticky top-0',
        dark ? 'bg-gray-900 text-white' : transparent ? 'bg-transparent' : 'bg-white border-b border-gray-100 shadow-sm',
        !isPreview && 'cursor-pointer',
      )}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto flex items-center justify-between">
        <div {...elProps('logo')} style={elementStyles?.logo}>
          <a href={isPreview ? '/' : '#'} className="flex items-center gap-2">
            {logo ? (
              <img src={logo} alt="Logo" className="h-8 w-auto" />
            ) : (
              <span className={cn('text-2xl font-extrabold', dark ? 'text-white' : 'text-indigo-600')}>
                {logoText || 'Brand'}
              </span>
            )}
          </a>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <div {...elProps('links')} className="flex items-center gap-8">
            {links.map((link, i) => (
              <a
                key={i}
                href={isPreview ? link.href : '#'}
                target={link.target}
                className={cn(
                  'text-sm font-medium hover:text-indigo-600 transition-colors',
                  dark ? 'text-gray-300 hover:text-white' : 'text-gray-600',
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
          {ctaText && (
            <div {...elProps('cta')} style={elementStyles?.cta}>
              <a
                href={isPreview ? (ctaLink || '#') : '#'}
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-md"
              >
                {ctaText}
              </a>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className={cn('md:hidden px-4 pb-4 pt-2', dark ? 'bg-gray-900' : 'bg-white')}>
          {links.map((link, i) => (
            <a key={i} href={isPreview ? link.href : '#'} className="block py-2 text-sm font-medium text-gray-600 hover:text-indigo-600">
              {link.label}
            </a>
          ))}
          {ctaText && (
            <a href={isPreview ? (ctaLink || '#') : '#'} className="mt-2 block w-full text-center px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold">
              {ctaText}
            </a>
          )}
        </div>
      )}
    </nav>
  );
}
