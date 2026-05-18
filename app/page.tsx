import Link from 'next/link';
import { ArrowRight, Zap, Layers, Globe, Shield, BarChart2, Palette } from 'lucide-react';

const features = [
  { icon: Layers, title: 'Drag & Drop Builder', desc: 'Visually compose pages by dragging pre-built sections onto your canvas.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Built on Next.js 15 with App Router for server-side rendering and blazing performance.' },
  { icon: Globe, title: 'One-Click Publish', desc: 'Publish your page live with a single click and share it with the world.' },
  { icon: Shield, title: 'Secure & Reliable', desc: 'JWT auth, MySQL with connection pooling, and production-ready architecture.' },
  { icon: BarChart2, title: 'Analytics Ready', desc: 'Built-in SEO settings and structured for seamless analytics integration.' },
  { icon: Palette, title: 'Full Customization', desc: 'Control every pixel — colors, fonts, spacing, animations, and custom CSS.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-extrabold text-sm">SB</span>
          </div>
          <span className="font-extrabold text-gray-900 text-lg">Site Builder</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Sign In</Link>
          <Link href="/register" className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-28 px-6 text-center bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
            🚀 The No-Code Website Builder
          </span>
          <h1 className="text-6xl sm:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Build <span className="text-indigo-600">Beautiful</span> Websites Visually
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Drag, drop, and publish. Create stunning websites with our professional component library — no code required. Powered by Next.js 15 & MySQL.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/register"
              className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 text-lg"
            >
              Start Building Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/login" className="px-8 py-4 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all text-lg">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything You Need</h2>
            <p className="text-xl text-gray-500">A complete platform to build, manage, and publish your website.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all group">
                <div className="p-3 bg-indigo-50 rounded-xl w-fit mb-4 group-hover:bg-indigo-100 transition-colors">
                  <f.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-indigo-600 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Build?</h2>
        <p className="text-indigo-200 text-xl mb-10 max-w-xl mx-auto">Join creators building beautiful websites with Site Builder today.</p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all shadow-lg text-lg"
        >
          Create Free Account <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Site Builder. Built with Next.js 15 & MySQL.</p>
      </footer>
    </div>
  );
}
