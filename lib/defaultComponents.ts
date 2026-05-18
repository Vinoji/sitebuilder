import { generateId, DEFAULT_ANIMATION } from '@/lib/utils';
import {
  ComponentType,
  PageComponent,
  ComponentLibraryItem,
} from '@/types/builder';

export const COMPONENT_LIBRARY: ComponentLibraryItem[] = [
  // Sections
  { type: 'hero', label: 'Hero', icon: 'Layout', category: 'sections', defaultProps: {} },
  { type: 'navbar', label: 'Navbar', icon: 'Navigation', category: 'sections', defaultProps: {} },
  { type: 'footer', label: 'Footer', icon: 'PanelBottom', category: 'sections', defaultProps: {} },
  { type: 'pricing', label: 'Pricing', icon: 'CreditCard', category: 'sections', defaultProps: {} },
  { type: 'testimonials', label: 'Testimonials', icon: 'MessageSquare', category: 'sections', defaultProps: {} },
  { type: 'gallery', label: 'Gallery', icon: 'Image', category: 'sections', defaultProps: {} },
  { type: 'contact', label: 'Contact', icon: 'Mail', category: 'sections', defaultProps: {} },
  { type: 'faq', label: 'FAQ', icon: 'HelpCircle', category: 'sections', defaultProps: {} },
  { type: 'cta', label: 'CTA', icon: 'Zap', category: 'sections', defaultProps: {} },
  { type: 'stats', label: 'Stats', icon: 'BarChart2', category: 'sections', defaultProps: {} },
  // Elements
  { type: 'text', label: 'Text', icon: 'Type', category: 'elements', defaultProps: {} },
  { type: 'image', label: 'Image', icon: 'Image', category: 'elements', defaultProps: {} },
  { type: 'button', label: 'Button', icon: 'MousePointerClick', category: 'elements', defaultProps: {} },
  { type: 'divider', label: 'Divider', icon: 'Minus', category: 'elements', defaultProps: {} },
  { type: 'spacer', label: 'Spacer', icon: 'AlignVerticalSpaceBetween', category: 'elements', defaultProps: {} },
  // Layout
  { type: 'columns', label: 'Columns', icon: 'Columns', category: 'layout', defaultProps: {} },
];

export function createDefaultComponent(type: ComponentType): PageComponent {
  const base = {
    id: generateId(),
    type,
    animation: DEFAULT_ANIMATION,
    styles: {},
  };

  switch (type) {
    case 'hero':
      return {
        ...base,
        type: 'hero',
        props: {
          title: 'Build Something Amazing',
          subtitle: 'A powerful website builder that makes creating beautiful websites easy and fast.',
          primaryButtonText: 'Get Started',
          primaryButtonLink: '#',
          secondaryButtonText: 'Learn More',
          secondaryButtonLink: '#',
          layout: 'centered',
          minHeight: '90vh',
          overlay: false,
          overlayOpacity: 0.5,
          overlayColor: '#000000',
        },
      };

    case 'navbar':
      return {
        ...base,
        type: 'navbar',
        props: {
          logoText: 'Brand',
          links: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' },
          ],
          ctaText: 'Get Started',
          ctaLink: '#',
          sticky: true,
          transparent: false,
          dark: false,
        },
      };

    case 'footer':
      return {
        ...base,
        type: 'footer',
        props: {
          logoText: 'Brand',
          tagline: 'Building the future, one website at a time.',
          columns: [
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Careers', href: '/careers' },
              ],
            },
            {
              title: 'Product',
              links: [
                { label: 'Features', href: '#features' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'FAQ', href: '#faq' },
              ],
            },
          ],
          socialLinks: [
            { platform: 'twitter', href: '#' },
            { platform: 'github', href: '#' },
          ],
          copyright: `© ${new Date().getFullYear()} Brand. All rights reserved.`,
          dark: true,
        },
      };

    case 'pricing':
      return {
        ...base,
        type: 'pricing',
        props: {
          title: 'Simple, Transparent Pricing',
          subtitle: 'Choose the plan that fits your needs.',
          plans: [
            {
              name: 'Starter',
              price: '$9',
              period: '/month',
              description: 'Perfect for individuals',
              features: ['5 Projects', '10GB Storage', 'Basic Analytics', 'Email Support'],
              ctaText: 'Get Started',
              highlighted: false,
            },
            {
              name: 'Pro',
              price: '$29',
              period: '/month',
              description: 'Great for growing teams',
              features: ['Unlimited Projects', '100GB Storage', 'Advanced Analytics', 'Priority Support', 'Custom Domain'],
              ctaText: 'Start Free Trial',
              highlighted: true,
              badge: 'Most Popular',
            },
            {
              name: 'Enterprise',
              price: '$99',
              period: '/month',
              description: 'For large organizations',
              features: ['Unlimited Everything', '1TB Storage', 'Custom Analytics', '24/7 Support', 'SSO & SAML', 'SLA'],
              ctaText: 'Contact Sales',
              highlighted: false,
            },
          ],
        },
      };

    case 'testimonials':
      return {
        ...base,
        type: 'testimonials',
        props: {
          title: 'Loved by Thousands',
          subtitle: 'See what our customers are saying.',
          layout: 'grid',
          testimonials: [
            {
              name: 'Sarah Johnson',
              role: 'CEO',
              company: 'TechCorp',
              content: 'This platform transformed how we build websites. Absolutely incredible tool!',
              rating: 5,
            },
            {
              name: 'Mark Davis',
              role: 'Designer',
              company: 'CreativeStudio',
              content: 'The drag-and-drop interface is so intuitive. I built a full site in under an hour.',
              rating: 5,
            },
            {
              name: 'Emily Chen',
              role: 'Marketing Lead',
              company: 'GrowthHQ',
              content: 'Outstanding results. Our conversion rate improved by 40% after redesigning with this tool.',
              rating: 5,
            },
          ],
        },
      };

    case 'gallery':
      return {
        ...base,
        type: 'gallery',
        props: {
          title: 'Our Work',
          subtitle: 'A showcase of projects we\'re proud of.',
          layout: 'grid',
          columns: 3,
          images: [
            { src: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800', alt: 'Project 1' },
            { src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', alt: 'Project 2' },
            { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', alt: 'Project 3' },
            { src: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=800', alt: 'Project 4' },
            { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', alt: 'Project 5' },
            { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', alt: 'Project 6' },
          ],
        },
      };

    case 'contact':
      return {
        ...base,
        type: 'contact',
        props: {
          title: 'Get In Touch',
          subtitle: 'Have a question? We\'d love to hear from you.',
          email: 'hello@example.com',
          phone: '+1 (555) 000-0000',
          address: '123 Builder St, San Francisco, CA 94102',
          submitText: 'Send Message',
          successMessage: 'Thank you! We\'ll be in touch soon.',
          fields: [
            { name: 'name', label: 'Full Name', type: 'text', required: true },
            { name: 'email', label: 'Email Address', type: 'email', required: true },
            { name: 'message', label: 'Message', type: 'textarea', required: true },
          ],
        },
      };

    case 'faq':
      return {
        ...base,
        type: 'faq',
        props: {
          title: 'Frequently Asked Questions',
          subtitle: 'Everything you need to know.',
          layout: 'accordion',
          items: [
            { question: 'How does it work?', answer: 'Simply drag and drop components onto the canvas, customize their properties, and publish your site in seconds.' },
            { question: 'Do I need coding skills?', answer: 'No! Our visual editor is designed for everyone. No coding required.' },
            { question: 'Can I use a custom domain?', answer: 'Yes, you can connect any custom domain to your published site.' },
            { question: 'Is there a free plan?', answer: 'Yes! Our free plan includes 3 projects and basic features.' },
          ],
        },
      };

    case 'cta':
      return {
        ...base,
        type: 'cta',
        props: {
          title: 'Ready to Get Started?',
          subtitle: 'Join thousands of creators building amazing websites today.',
          primaryButtonText: 'Start Building Free',
          primaryButtonLink: '#',
          secondaryButtonText: 'Watch Demo',
          secondaryButtonLink: '#',
          layout: 'centered',
        },
      };

    case 'stats':
      return {
        ...base,
        type: 'stats',
        props: {
          title: 'Trusted by Creators Worldwide',
          stats: [
            { value: '50K+', label: 'Websites Built' },
            { value: '99.9%', label: 'Uptime' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '24/7', label: 'Support' },
          ],
        },
      };

    case 'text':
      return {
        ...base,
        type: 'text',
        props: {
          content: 'Click to edit this text. You can change the content, style, and formatting using the properties panel.',
          tag: 'p',
        },
      };

    case 'image':
      return {
        ...base,
        type: 'image',
        props: {
          src: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200',
          alt: 'Image',
          objectFit: 'cover',
        },
      };

    case 'button':
      return {
        ...base,
        type: 'button',
        props: {
          text: 'Click Me',
          link: '#',
          variant: 'primary',
          size: 'md',
        },
      };

    case 'divider':
      return {
        ...base,
        type: 'divider',
        props: { style: 'solid', color: '#e5e7eb', thickness: 1 },
      };

    case 'spacer':
      return {
        ...base,
        type: 'spacer',
        props: { height: '64px' },
      };

    case 'columns':
      return {
        ...base,
        type: 'columns',
        props: { columns: 2, gap: '24px', children: [[], []] },
      };

    default:
      return {
        ...base,
        type: 'text',
        props: { content: 'Component', tag: 'p' },
      } as PageComponent;
  }
}
