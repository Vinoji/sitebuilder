'use client';
import { ContactProps } from '@/types/builder';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useElementEditor } from '@/hooks/useElementEditor';

export function ContactSection({ id, props, styles, elementStyles, isPreview = false }: ContactProps & { isPreview?: boolean }) {
  const { title, subtitle, email, phone, address, fields = [], submitText = 'Send Message', successMessage } = props;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const { elProps } = useElementEditor(id, isPreview);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPreview) setSubmitted(true);
  };

  return (
    <section
      {...elProps('container')}
      className={cn('py-24 px-6 bg-white', !isPreview && 'cursor-pointer')}
      style={{ ...styles, ...elementStyles?.container }}
    >
      <div className="container mx-auto">
        {(title || subtitle) && (
          <div {...elProps('header')} className="text-center mb-16">
            {title && <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <div {...elProps('info')}>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
            <div className="space-y-6">
              {email && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 rounded-xl"><Mail className="w-5 h-5 text-indigo-600" /></div>
                  <div><p className="font-semibold text-gray-900 text-sm">Email</p><p className="text-gray-600">{email}</p></div>
                </div>
              )}
              {phone && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 rounded-xl"><Phone className="w-5 h-5 text-indigo-600" /></div>
                  <div><p className="font-semibold text-gray-900 text-sm">Phone</p><p className="text-gray-600">{phone}</p></div>
                </div>
              )}
              {address && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 rounded-xl"><MapPin className="w-5 h-5 text-indigo-600" /></div>
                  <div><p className="font-semibold text-gray-900 text-sm">Address</p><p className="text-gray-600">{address}</p></div>
                </div>
              )}
            </div>
          </div>

          <div {...elProps('form')}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">{successMessage || "Thank you! We'll be in touch soon."}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field, i) => (
                  <div key={i}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      {field.label}{field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        rows={4}
                        value={form[field.name] || ''}
                        onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        name={field.name}
                        required={field.required}
                        value={form[field.name] || ''}
                        onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">Select an option</option>
                        {field.options?.map((opt, j) => <option key={j} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        required={field.required}
                        value={form[field.name] || ''}
                        onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    )}
                  </div>
                ))}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {submitText}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
