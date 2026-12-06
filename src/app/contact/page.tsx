'use client';

import Link from 'next/link';
import { CONTACT_INFO } from '@/lib/constants';
import { useState, type FormEvent, type ChangeEvent } from 'react';

type FormState = 'idle' | 'notConnected';

interface FormData {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  department: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  department?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    department: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [state, setState] = useState<FormState>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address';
    }
    if (!form.message.trim()) next.message = 'Message is required';
    if (!form.department) next.department = 'Please select a department';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (form.honeypot) return; // spam bot caught
    // No backend delivery endpoint exists yet (form routing pending C5 approval).
    // Do not claim the message was delivered — surface the pending state and
    // point users to the verified direct contact channels instead.
    setState('notConnected');
  };

  const infoCards = [
    {
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      ),
      subpath: "M15 11a3 3 0 11-6 0 3 3 0 016 0z",
      title: 'Corporate Office',
      lines: [
        typeof CONTACT_INFO.corporateAddress === 'string' && !CONTACT_INFO.corporateAddress.includes('[CONTENT')
          ? CONTACT_INFO.corporateAddress
          : '[ADDRESS_PENDING_APPROVAL]',
      ],
      note: typeof CONTACT_INFO.corporateAddress === 'string' && !CONTACT_INFO.corporateAddress.includes('[CONTENT')
        ? 'Address verified from the Siflon Drugs contact page (www.siflondrugs.com crawl, 2026-12-05).'
        : undefined,
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l.335 1.005a1 1 0 01-.488 1.243l-1.287.715a11.022 11.022 0 004.496 4.496l.715-1.287a1 1 0 011.243-.488l1.005.335A1 1 0 0117.316 8.28V11a2 2 0 01-2 2h0a10.017 10.017 0 01-9-4.757A10.017 10.017 0 011.243 5.68L2.248 5A2 2 0 013 5z" />,
      subpath: '',
      title: 'Phone',
      lines: [
        CONTACT_INFO.phones.main || '[P2 pending]',
        CONTACT_INFO.phones.sales || '[C2/C5 pending]',
      ].filter(Boolean),
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
      subpath: '',
      title: 'Email',
      lines: [
        CONTACT_INFO.emails.info || '[C5 pending]',
        CONTACT_INFO.emails.marketing || '[C5 pending]',
      ].filter(Boolean),
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
      subpath: '',
      title: 'Website',
      lines: ['www.siflondrugs.com'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-border" aria-label="Breadcrumb">
        <ol className="max-w-screen-xl mx-auto px-4 md:px-6 py-3 flex items-center gap-2 text-sm text-text-muted">
          <li>
            <Link href="/" className="hover:text-accent-teal transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="text-text-primary font-medium" aria-current="page">
            Contact
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-primary-mid/5 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Get in Touch
          </h1>
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            Whether you have a product enquiry, need technical support, or want to discuss
            export arrangements — our team is ready to help.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Office Info Cards */}
        <section className="py-12 md:py-16 bg-white border-b border-border" aria-labelledby="info-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <h2 id="info-heading" className="sr-only">Contact information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {infoCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-background rounded-xl border border-border p-5"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-mid/10 flex items-center justify-center mb-3">
                    <svg
                      className="w-5 h-5 text-primary-mid"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      {card.icon}
                      {card.subpath && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={card.subpath} />}
                    </svg>
                  </div>
                  <h3 className="font-display font-semibold text-text-primary mb-2">{card.title}</h3>
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm text-text-secondary leading-relaxed">
                      {line}
                    </p>
                  ))}
                  {card.note && (
                    <p className="text-xs text-amber-700 italic mt-1.5">{card.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form + Map split */}
        <section className="py-12 md:py-16 bg-background" aria-labelledby="form-heading">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 id="form-heading" className="font-display text-2xl font-bold text-text-primary mb-2">
                  Send Us a Message
                </h2>
                <p className="text-text-secondary text-sm mb-6">
                  Fields marked with{' '}
                  <span className="text-red-500" aria-label="required">*</span> are required.
                </p>

                {state === 'notConnected' ? (
                  <div
                    className="bg-amber-50 border border-amber-200 rounded-xl p-6"
                    role="status"
                    aria-live="polite"
                  >
                    <p className="font-display font-semibold text-amber-800 mb-2">
                      Online submission is not yet available
                    </p>
                    <p className="text-sm text-amber-700 mb-4">
                      Our web form is not yet connected to a delivery system.
                      To reach us, email{' '}
                      <a
                        href={`mailto:${CONTACT_INFO.emails.info}`}
                        className="font-medium underline"
                      >
                        {CONTACT_INFO.emails.info}
                      </a>{' '}
                      or call {CONTACT_INFO.phones.main}. We respond to all
                      enquiries via phone or email.
                    </p>
                    <button
                      onClick={() => setState('idle')}
                      className="text-sm text-amber-800 underline hover:no-underline"
                    >
                      Start again
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Honeypot field — hidden from real users */}
                    <div className="absolute left-0 -translate-x-full opacity-0 pointer-events-none" aria-hidden="true">
                      <input
                        type="text"
                        name="honeypot"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.honeypot}
                        onChange={handleChange}
                        placeholder="Leave this empty"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field
                        label="Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        error={errors.name}
                        required
                        placeholder="Your full name"
                      />
                      <Field
                        label="Company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name (optional)"
                      />
                    </div>

                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                      placeholder="you@company.com"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field
                        label="Subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Brief subject line"
                      />
                      <div>
                        <label htmlFor="department" className="block text-sm font-medium text-text-primary mb-1.5">
                          Department <span className="text-red-500" aria-label="required">*</span>
                        </label>
                        <select
                          id="department"
                          name="department"
                          value={form.department}
                          onChange={handleChange}
                          className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-teal ${
                            errors.department
                              ? 'border-red-400'
                              : 'border-border'
                          }`}
                          aria-invalid={!!errors.department}
                          aria-describedby={errors.department ? 'department-err' : undefined}
                        >
                          <option value="">Select a department</option>
                          <option value="sales">Sales Enquiry</option>
                          <option value="technical">Technical Support</option>
                          <option value="exports">Export / International</option>
                          <option value="careers">Careers</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.department && (
                          <p id="department-err" className="mt-1 text-xs text-red-500" role="alert">
                            {errors.department}
                          </p>
                        )}
                      </div>
                    </div>

                    <Field
                      label="Message"
                      name="message"
                      as="textarea"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      error={errors.message}
                      required
                      placeholder="Describe your enquiry…"
                    />

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-mid text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2"
                      >
                        Send Message
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </button>
                    </div>

                    <p className="text-xs text-text-muted pt-1">
                      Online submission will be enabled once form routing is
                      confirmed (C5). Until then, please email{' '}
                      {CONTACT_INFO.emails.info} or call {CONTACT_INFO.phones.main}.
                    </p>
                  </form>
                )}
              </div>

              {/* Map placeholder */}
              <div className="flex flex-col">
                <div className="bg-white rounded-xl border border-border overflow-hidden flex-1 min-h-[400px]">
                  <MapPlaceholder />
                </div>
                <p className="text-xs text-text-muted mt-3 text-center sm:text-left italic">
                  Map view pending geolocation data integration.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ─── Sub-components ──────────────────────────────────────────── */

function Field({
  label,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  error,
  required,
  placeholder,
  rows,
}: {
  label: string;
  name: string;
  type?: string;
  as?: 'input' | 'textarea';
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
}) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-text-primary mb-1.5">
        {label}{' '}
        {required && <span className="text-red-500" aria-label="required">*</span>}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={rows ?? 4}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-teal resize-y ${
            error ? 'border-red-400' : 'border-border'
          }`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-teal"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function MapPlaceholder() {
  return (
    <div className="aspect-[4/3] bg-primary-mid/5 flex flex-col items-center justify-center p-8">
      <svg
        className="w-16 h-16 text-primary-mid/20 mb-4"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
      <p className="text-sm text-text-secondary text-center">
        Plot No. 76 &amp; 77, Madinaguda, Near Miyapur<br />
        Hyderabad-500050, Telangana, INDIA
      </p>
      <p className="text-xs text-text-secondary italic mt-2">
        Map integration pending geolocation data approval
      </p>
      <p className="text-xs text-text-muted italic mt-3 max-w-sm text-center leading-relaxed">
        <span className="font-mono text-emerald-700 not-italic">✓ Verified:</span>{' '}
        address verified from the Siflon Drugs contact page (www.siflondrugs.com
        crawl, 2026-12-05)
      </p>
    </div>
  );
}
