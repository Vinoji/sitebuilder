'use client';
import { FooterProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { Link2, GitBranch, AtSign, PlayCircle, Share2, Globe2 } from 'lucide-react';
import { useElementEditor } from '@/hooks/useElementEditor';

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  twitter: AtSign,
  github: GitBranch,
  linkedin: Link2,
  instagram: Share2,
  youtube: PlayCircle,
  facebook: Globe2,
};

export function FooterSection({ id, props, styles, elementStyles, isPreview = false }: FooterProps & { isPreview?: boolean }) {
  const { logoText, logo, tagline, columns = [], socialLinks = [], copyright, dark = true } = props;
  const { elProps } = useElementEditor(id, isPreview);

  return (
    <footer
      {...elProps('container')}
      className={cn('w-full py-16 px-6', dark ? 'bg-gray-900 text-gray-300' : 'bg-gray-50 text-gray-600', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div {...elProps('logo')} style={elementStyles?.logo}>
              {logo ? (
                <img src={logo} alt="Logo" className="h-8 mb-4" />
              ) : (
                <span className={cn('text-2xl font-extrabold block mb-3', dark ? 'text-white' : 'text-gray-900')}>
                  {logoText || 'Brand'}
                </span>
              )}
              {tagline && <p className="text-sm leading-relaxed mb-4">{tagline}</p>}
            </div>
            {socialLinks.length > 0 && (
              <div className="flex gap-3 mt-4">
                {socialLinks.map((s, i) => {
                  const Icon = SOCIAL_ICONS[s.platform.toLowerCase()];
                  return Icon ? (
                    <a key={i} href={isPreview ? s.href : '#'} className="p-2 rounded-lg bg-gray-800 hover:bg-indigo-600 transition-colors text-gray-400 hover:text-white">
                      <Icon className="w-4 h-4" />
                    </a>
                  ) : null;
                })}
              </div>
            )}
          </div>

          {/* Link columns */}
          <div {...elProps('columns')} className={cn('col-span-2 md:col-span-3 lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8', !isPreview && 'cursor-pointer')}>
            {columns.map((col, i) => (
              <div key={i}>
                <h4 className={cn('font-bold text-sm uppercase tracking-wider mb-4', dark ? 'text-white' : 'text-gray-900')}>
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href={isPreview ? link.href : '#'} className="text-sm hover:text-indigo-400 transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={cn('border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4', dark ? 'border-gray-800' : 'border-gray-200')}>
          <div {...elProps('copyright')} style={elementStyles?.copyright}>
            <p className="text-sm">{copyright || `© ${new Date().getFullYear()} All rights reserved.`}</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
