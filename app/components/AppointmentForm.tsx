'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name:    string;
  email:   string;
  phone:   string;
  service: string;
  date:    string;
  message: string;
}
interface FormErrors { [key: string]: string }

const SERVICES = [
  'General Check-up & Cleaning',
  'Cosmetic Dentistry / Veneers',
  'Orthodontics / Clear Aligners',
  'Dental Implants',
  'Teeth Whitening',
  'Paediatric Dentistry',
  'Emergency Appointment',
  'Other',
];

export default function AppointmentForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm]       = useState<FormData>({ name: '', email: '', phone: '', service: '', date: '', message: '' });
  const [errors, setErrors]   = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [toast, setToast]         = useState(false);
  const [minDateStr, setMinDateStr] = useState('');

  useEffect(() => {
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 1);
    setMinDateStr(minDate.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.appt-left > *', {
        opacity: 0, x: -40, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from('.appt-form-wrap', {
        opacity: 0, x: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim())    e.name    = 'Full name is required.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address.';
    if (!form.phone.trim())   e.phone   = 'Phone number is required.';
    if (!form.service)        e.service = 'Please select a service.';
    if (!form.date)           e.date    = 'Please select a preferred date.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate async submission
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  const Field = ({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label htmlFor={id} className="form-label">{label}</label>
      {children}
      {error && <div className="form-error">{error}</div>}
    </div>
  );


  return (
    <>
      <section id="appointment" ref={sectionRef} className="section-padding" style={{ background: 'var(--navy-dark)' }}>
        <div className="container-xl">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'start' }}>

            {/* Left Info */}
            <div className="appt-left">
              <div className="section-label" style={{ color: 'var(--teal-light)' }}>Book a Visit</div>
              <div className="ornament-divider"><span style={{ color: 'var(--teal)' }}>✦</span></div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 400,
                color: 'var(--white)',
                lineHeight: 1.2,
                marginBottom: '1.5rem',
              }}>
                Schedule Your Appointment
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
                Take the first step toward a healthier, more beautiful smile. Fill in the form
                and our team will confirm your appointment within 24 hours.
              </p>

              {/* Contact snippets */}
              {[
                { icon: '📍', label: 'Address',  val: '[Clinic Address, City, Postcode]' },
                { icon: '📞', label: 'Phone',    val: '[+XX XXXX XXXXXX]' },
                { icon: '✉️', label: 'Email',    val: '[contact@pearlsmile.com]' },
                { icon: '🕐', label: 'Hours',    val: 'Mon–Fri 8:30am–6pm · Sat 9am–2pm' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '1.1rem', marginTop: '2px' }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: '0.2rem' }}>{item.label}</div>
                    <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>{item.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="appt-form-wrap">
              {submitted ? (
                <div style={{
                  background: 'rgba(14,159,159,0.1)', border: '1px solid rgba(14,159,159,0.3)',
                  borderRadius: '4px', padding: '3rem 2rem', textAlign: 'center',
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 400, color: 'var(--white)', marginBottom: '0.75rem' }}>
                    Appointment Requested!
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                    Thank you, {form.name.split(' ')[0]}. Our team will confirm your appointment within 24 hours.
                    We look forward to welcoming you to PearlSmile Dental.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', date: '', message: '' }); }}
                    className="btn-primary" style={{ marginTop: '2rem' }}
                  >
                    <span>Book Another Appointment</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '4px', padding: '2.5rem',
                  display: 'flex', flexDirection: 'column', gap: '1.25rem',
                }}>
                  {/* Row 1 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Field id="name" label="Full Name *" error={errors.name}>
                      <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
                        className={`form-control ${errors.name ? 'error' : ''}`}
                        placeholder="[Your Full Name]"
                        style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--white)', border: `1.5px solid ${errors.name ? '#E05252' : 'rgba(255,255,255,0.12)'}` }} />
                    </Field>
                    <Field id="email" label="Email Address *" error={errors.email}>
                      <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                        className={`form-control ${errors.email ? 'error' : ''}`}
                        placeholder="[your@email.com]"
                        style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--white)', border: `1.5px solid ${errors.email ? '#E05252' : 'rgba(255,255,255,0.12)'}` }} />
                    </Field>
                  </div>

                  {/* Row 2 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Field id="phone" label="Phone Number *" error={errors.phone}>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                        className={`form-control ${errors.phone ? 'error' : ''}`}
                        placeholder="[+XX XXXX XXXXXX]"
                        style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--white)', border: `1.5px solid ${errors.phone ? '#E05252' : 'rgba(255,255,255,0.12)'}` }} />
                    </Field>
                    <Field id="date" label="Preferred Date *" error={errors.date}>
                      <input id="date" name="date" type="date" value={form.date} onChange={handleChange} min={minDateStr}
                        className={`form-control ${errors.date ? 'error' : ''}`}
                        style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--white)', border: `1.5px solid ${errors.date ? '#E05252' : 'rgba(255,255,255,0.12)'}`, colorScheme: 'dark' }} />
                    </Field>
                  </div>

                  {/* Service */}
                  <Field id="service" label="Service Required *" error={errors.service}>
                    <select id="service" name="service" value={form.service} onChange={handleChange}
                      className={`form-control ${errors.service ? 'error' : ''}`}
                      style={{ background: 'rgba(30,50,80,0.95)', color: form.service ? 'var(--white)' : 'rgba(255,255,255,0.4)', border: `1.5px solid ${errors.service ? '#E05252' : 'rgba(255,255,255,0.12)'}` }}>
                      <option value="" disabled>Select a service…</option>
                      {SERVICES.map(s => <option key={s} value={s} style={{ color: '#fff', background: '#071828' }}>{s}</option>)}
                    </select>
                  </Field>

                  {/* Message */}
                  <Field id="message" label="Additional Notes (Optional)" error={errors.message}>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={3}
                      className="form-control"
                      placeholder="[Any specific concerns or requests…]"
                      style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--white)', border: '1.5px solid rgba(255,255,255,0.12)', resize: 'vertical' }} />
                  </Field>

                  <button type="submit" className="btn-primary" disabled={loading}
                    style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.75 : 1 }}>
                    {loading
                      ? <><span style={{ display: 'inline-block', animation: 'spin-slow 0.8s linear infinite', fontSize: '1rem' }}>⟳</span><span style={{ position: 'relative', zIndex: 1 }}>&nbsp;Submitting…</span></>
                      : <span>Request Appointment</span>
                    }
                  </button>

                  <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 1.5 }}>
                    By submitting this form you agree to our Privacy Policy. Your data is handled securely and never shared.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`}>
        ✓ &nbsp; Appointment request submitted successfully!
      </div>
    </>
  );
}
