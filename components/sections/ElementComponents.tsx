'use client';
import { TextProps, ImageProps, ButtonProps, DividerProps, SpacerProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

export function TextElement({ props, styles }: TextProps) {
  const { content, tag = 'p' } = props;
  const Tag = tag as React.ElementType;
  return <Tag className="leading-relaxed" style={styles}>{content}</Tag>;
}

export function ImageElement({ props, styles }: ImageProps) {
  const { src, alt, caption, link, objectFit = 'cover' } = props;
  const img = (
    <figure style={styles}>
      <img src={src} alt={alt} className="w-full rounded-xl" style={{ objectFit }} />
      {caption && <figcaption className="text-sm text-gray-500 text-center mt-2">{caption}</figcaption>}
    </figure>
  );
  if (link) return <a href={link} target="_blank" rel="noopener noreferrer">{img}</a>;
  return img;
}

export function ButtonElement({ props, styles }: ButtonProps) {
  const { text, link, target, variant = 'primary', size = 'md' } = props;

  const variantClass = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md',
    secondary: 'bg-gray-900 text-white hover:bg-gray-800',
    outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50',
    ghost: 'text-indigo-600 hover:bg-indigo-50',
  }[variant];

  const sizeClass = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-base', lg: 'px-8 py-4 text-lg' }[size];

  return (
    <a
      href={link || '#'}
      target={target}
      className={cn('inline-flex items-center gap-2 font-semibold rounded-xl transition-all', variantClass, sizeClass)}
      style={styles}
    >
      {text}
      {target === '_blank' && <ExternalLink className="w-4 h-4" />}
    </a>
  );
}

export function DividerElement({ props, styles }: DividerProps) {
  const { style = 'solid', color = '#e5e7eb', thickness = 1 } = props;
  return (
    <div className="w-full py-2" style={styles}>
      <hr style={{ borderStyle: style, borderColor: color, borderTopWidth: `${thickness}px` }} />
    </div>
  );
}

export function SpacerElement({ props, styles }: SpacerProps) {
  return <div style={{ height: props.height, ...styles }} aria-hidden="true" />;
}
