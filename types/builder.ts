export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export type ComponentType =
  | 'hero'
  | 'navbar'
  | 'footer'
  | 'pricing'
  | 'testimonials'
  | 'gallery'
  | 'contact'
  | 'faq'
  | 'cta'
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'spacer'
  | 'columns'
  | 'card'
  | 'video'
  | 'map'
  | 'countdown'
  | 'stats';

export interface AnimationSettings {
  type: 'none' | 'fade' | 'slide' | 'zoom' | 'bounce' | 'flip';
  duration: number;
  delay: number;
  easing: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
  trigger: 'onLoad' | 'onScroll' | 'onHover';
}

export interface ResponsiveSettings {
  desktop: Partial<StyleSettings>;
  tablet: Partial<StyleSettings>;
  mobile: Partial<StyleSettings>;
}

import type { CSSProperties } from 'react';

export interface StyleSettings extends Omit<CSSProperties, 'flexDirection' | 'textAlign' | 'justifyContent' | 'alignItems' | 'display'> {
  backgroundColor?: string;
  color?: string;
  padding?: string;
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  margin?: string;
  marginTop?: string;
  marginBottom?: string;
  fontSize?: string;
  fontWeight?: string;
  fontFamily?: string;
  textAlign?: CSSProperties['textAlign'];
  borderRadius?: string;
  border?: string;
  borderColor?: string;
  borderWidth?: string;
  boxShadow?: string;
  width?: string;
  maxWidth?: string;
  minHeight?: string;
  height?: string;
  display?: CSSProperties['display'];
  flexDirection?: CSSProperties['flexDirection'];
  justifyContent?: CSSProperties['justifyContent'];
  alignItems?: CSSProperties['alignItems'];
  gap?: string;
  gridTemplateColumns?: string;
  opacity?: number;
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
  letterSpacing?: string;
  lineHeight?: string;
  customCSS?: string;
}

export interface BaseComponentProps {
  id: string;
  type: ComponentType;
  styles?: StyleSettings;
  animation?: AnimationSettings;
  responsive?: ResponsiveSettings;
  hidden?: boolean;
  locked?: boolean;
  customId?: string;
  customClass?: string;
  elementStyles?: Record<string, Partial<StyleSettings>>;
}

export interface HeroProps extends BaseComponentProps {
  type: 'hero';
  props: {
    title: string;
    subtitle: string;
    description?: string;
    primaryButtonText?: string;
    primaryButtonLink?: string;
    secondaryButtonText?: string;
    secondaryButtonLink?: string;
    backgroundImage?: string;
    backgroundVideo?: string;
    overlay?: boolean;
    overlayColor?: string;
    overlayOpacity?: number;
    layout?: 'centered' | 'left' | 'right' | 'split';
    minHeight?: string;
    badge?: string;
  };
}

export interface NavbarProps extends BaseComponentProps {
  type: 'navbar';
  props: {
    logo?: string;
    logoText?: string;
    links: Array<{ label: string; href: string; target?: string }>;
    ctaText?: string;
    ctaLink?: string;
    sticky?: boolean;
    transparent?: boolean;
    dark?: boolean;
  };
}

export interface FooterProps extends BaseComponentProps {
  type: 'footer';
  props: {
    logo?: string;
    logoText?: string;
    tagline?: string;
    columns: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
    socialLinks?: Array<{ platform: string; href: string }>;
    copyright?: string;
    dark?: boolean;
  };
}

export interface PricingProps extends BaseComponentProps {
  type: 'pricing';
  props: {
    title?: string;
    subtitle?: string;
    plans: Array<{
      name: string;
      price: string;
      period?: string;
      description?: string;
      features: string[];
      ctaText: string;
      ctaLink?: string;
      highlighted?: boolean;
      badge?: string;
    }>;
    billingToggle?: boolean;
  };
}

export interface TestimonialsProps extends BaseComponentProps {
  type: 'testimonials';
  props: {
    title?: string;
    subtitle?: string;
    testimonials: Array<{
      name: string;
      role?: string;
      company?: string;
      avatar?: string;
      content: string;
      rating?: number;
    }>;
    layout?: 'grid' | 'carousel' | 'masonry';
  };
}

export interface GalleryProps extends BaseComponentProps {
  type: 'gallery';
  props: {
    title?: string;
    subtitle?: string;
    images: Array<{ src: string; alt: string; caption?: string }>;
    columns?: 2 | 3 | 4;
    layout?: 'grid' | 'masonry' | 'carousel';
  };
}

export interface ContactProps extends BaseComponentProps {
  type: 'contact';
  props: {
    title?: string;
    subtitle?: string;
    email?: string;
    phone?: string;
    address?: string;
    showMap?: boolean;
    fields?: Array<{
      name: string;
      label: string;
      type: 'text' | 'email' | 'phone' | 'textarea' | 'select';
      required?: boolean;
      options?: string[];
    }>;
    submitText?: string;
    successMessage?: string;
  };
}

export interface FAQProps extends BaseComponentProps {
  type: 'faq';
  props: {
    title?: string;
    subtitle?: string;
    items: Array<{ question: string; answer: string }>;
    layout?: 'accordion' | 'grid';
  };
}

export interface CTAProps extends BaseComponentProps {
  type: 'cta';
  props: {
    title: string;
    subtitle?: string;
    primaryButtonText?: string;
    primaryButtonLink?: string;
    secondaryButtonText?: string;
    secondaryButtonLink?: string;
    backgroundImage?: string;
    layout?: 'centered' | 'left' | 'split';
  };
}

export interface TextProps extends BaseComponentProps {
  type: 'text';
  props: {
    content: string;
    tag?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span' | 'div';
  };
}

export interface ImageProps extends BaseComponentProps {
  type: 'image';
  props: {
    src: string;
    alt: string;
    caption?: string;
    link?: string;
    objectFit?: 'cover' | 'contain' | 'fill' | 'none';
  };
}

export interface ButtonProps extends BaseComponentProps {
  type: 'button';
  props: {
    text: string;
    link?: string;
    target?: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    icon?: string;
  };
}

export interface StatsProps extends BaseComponentProps {
  type: 'stats';
  props: {
    title?: string;
    subtitle?: string;
    stats: Array<{ value: string; label: string; description?: string }>;
  };
}

export interface ColumnsProps extends BaseComponentProps {
  type: 'columns';
  props: {
    columns: number;
    gap?: string;
    children?: PageComponent[][];
  };
}

export interface DividerProps extends BaseComponentProps {
  type: 'divider';
  props: {
    style?: 'solid' | 'dashed' | 'dotted';
    color?: string;
    thickness?: number;
  };
}

export interface SpacerProps extends BaseComponentProps {
  type: 'spacer';
  props: { height: string };
}

export type PageComponent =
  | HeroProps
  | NavbarProps
  | FooterProps
  | PricingProps
  | TestimonialsProps
  | GalleryProps
  | ContactProps
  | FAQProps
  | CTAProps
  | TextProps
  | ImageProps
  | ButtonProps
  | StatsProps
  | ColumnsProps
  | DividerProps
  | SpacerProps;

export interface SEOSettings {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  headingFont: string;
  borderRadius: string;
  customCSS?: string;
}

export interface PageStructure {
  id: string;
  title: string;
  slug: string;
  sections: PageComponent[];
  seo?: SEOSettings;
  theme?: ThemeSettings;
  settings?: {
    backgroundColor?: string;
    fontFamily?: string;
  };
}

export interface HistoryState {
  past: PageComponent[][];
  present: PageComponent[];
  future: PageComponent[][];
}

export interface BuilderState {
  // Page data
  currentPage: PageStructure | null;
  sections: PageComponent[];
  // Selection
  selectedId: string | null;
  selectedElementKey: string | null;
  hoveredId: string | null;
  multiSelected: string[];
  // Device/view
  deviceMode: DeviceMode;
  zoom: number;
  // History
  history: HistoryState;
  // UI state
  isDragging: boolean;
  isPreviewMode: boolean;
  isSaving: boolean;
  lastSaved: Date | null;
  isDirty: boolean;
  // Panel
  activePanel: 'components' | 'layers' | 'pages' | 'theme';
  activeRightPanel: 'properties' | 'styles' | 'animation' | 'seo' | 'responsive';
  // Theme
  theme: ThemeSettings;
  // Actions
  setCurrentPage: (page: PageStructure) => void;
  setSections: (sections: PageComponent[]) => void;
  addSection: (section: PageComponent, index?: number) => void;
  updateSection: (id: string, updates: Partial<PageComponent>) => void;
  deleteSection: (id: string) => void;
  duplicateSection: (id: string) => void;
  moveSection: (fromIndex: number, toIndex: number) => void;
  selectComponent: (id: string | null) => void;
  selectElement: (sectionId: string, elementKey: string) => void;
  setHovered: (id: string | null) => void;
  setDeviceMode: (mode: DeviceMode) => void;
  setZoom: (zoom: number) => void;
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
  setDragging: (isDragging: boolean) => void;
  setPreviewMode: (isPreview: boolean) => void;
  setSaving: (isSaving: boolean) => void;
  markSaved: () => void;
  setActivePanel: (panel: BuilderState['activePanel']) => void;
  setActiveRightPanel: (panel: BuilderState['activeRightPanel']) => void;
  updateTheme: (theme: Partial<ThemeSettings>) => void;
  toggleMultiSelect: (id: string) => void;
  clearMultiSelect: () => void;
  reorderSections: (sections: PageComponent[]) => void;
}

// API types
export interface User {
  id: number;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface Project {
  id: number;
  user_id: number;
  name: string;
  description?: string;
  domain?: string;
  favicon?: string;
  status: 'active' | 'archived';
  theme: ThemeSettings;
  created_at: string;
  updated_at: string;
  page_count?: number;
}

export interface Page {
  id: number;
  project_id: number;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  content: PageStructure;
  seo: SEOSettings;
  is_home: boolean;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface PageVersion {
  id: number;
  page_id: number;
  content: PageStructure;
  version_number: number;
  label?: string;
  created_at: string;
  created_by: number;
}

export interface Asset {
  id: number;
  user_id: number;
  project_id?: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  alt?: string;
  created_at: string;
}

export interface Template {
  id: number;
  name: string;
  description?: string;
  thumbnail?: string;
  category: string;
  content: PageStructure;
  is_public: boolean;
  created_by: number;
  created_at: string;
}

export interface ComponentLibraryItem {
  type: ComponentType;
  label: string;
  icon: string;
  category: 'layout' | 'sections' | 'elements' | 'media';
  defaultProps: Partial<PageComponent>;
}
