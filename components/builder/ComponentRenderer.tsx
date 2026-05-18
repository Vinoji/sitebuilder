'use client';
import { PageComponent } from '@/types/builder';
import { HeroSection } from '@/components/sections/HeroSection';
import { NavbarSection } from '@/components/sections/NavbarSection';
import { FooterSection } from '@/components/sections/FooterSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { CTASection } from '@/components/sections/CTASection';
import { StatsSection } from '@/components/sections/StatsSection';
import { TextElement, ImageElement, ButtonElement, DividerElement, SpacerElement } from '@/components/sections/ElementComponents';
import { motion, type Variants, type Transition } from 'framer-motion';

type SectionComponent = React.ComponentType<PageComponent & { isPreview?: boolean }>;

const componentMap: Record<string, SectionComponent> = {
  hero: HeroSection as SectionComponent,
  navbar: NavbarSection as SectionComponent,
  footer: FooterSection as SectionComponent,
  pricing: PricingSection as SectionComponent,
  testimonials: TestimonialsSection as SectionComponent,
  gallery: GallerySection as SectionComponent,
  contact: ContactSection as SectionComponent,
  faq: FAQSection as SectionComponent,
  cta: CTASection as SectionComponent,
  stats: StatsSection as SectionComponent,
  text: TextElement as SectionComponent,
  image: ImageElement as SectionComponent,
  button: ButtonElement as SectionComponent,
  divider: DividerElement as SectionComponent,
  spacer: SpacerElement as SectionComponent,
};

const animationVariants: Record<string, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  zoom: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } },
  bounce: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, bounce: 0.4 } as Transition },
  },
  flip: { hidden: { opacity: 0, rotateX: -15 }, visible: { opacity: 1, rotateX: 0 } },
  none: { hidden: {}, visible: {} },
};

interface ComponentRendererProps {
  component: PageComponent;
  isPreview?: boolean;
}

export function ComponentRenderer({ component, isPreview = true }: ComponentRendererProps) {
  const Component = componentMap[component.type];
  if (!Component) return <div className="p-4 bg-red-50 text-red-500 text-sm">Unknown component: {component.type}</div>;

  const animType = component.animation?.type ?? 'none';
  const variant = animationVariants[animType] ?? animationVariants.none;

  const rendered = <Component {...component} isPreview={isPreview} />;

  if (animType === 'none' || !isPreview) return rendered;

  return (
    <motion.div
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: component.animation?.duration ?? 0.5,
        delay: component.animation?.delay ?? 0,
      }}
    >
      {rendered}
    </motion.div>
  );
}

export function PageRenderer({ sections }: { sections: PageComponent[] }) {
  return (
    <div className="w-full">
      {sections.map((section) => (
        <ComponentRenderer key={section.id} component={section} isPreview />
      ))}
    </div>
  );
}
