import { useState, useRef } from 'react';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const { addToast } = useToast();
  const dialogRef = useRef(null);

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, subject: false, message: false });

  const errors = {
    name: form.name.trim().length < 2 ? 'Name must be at least 2 characters' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Enter a valid email' : '',
    subject: form.subject.trim().length < 3 ? 'Select or write a subject' : '',
    message: form.message.trim().length < 10 ? 'Message must be at least 10 characters' : '',
  };

  const isValid = !errors.name && !errors.email && !errors.subject && !errors.message;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!isValid) return;
    dialogRef.current?.showModal();
  };

  const handleConfirm = () => {
    dialogRef.current?.close();
    addToast('toki sina li pona — Message sent successfully!', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTouched({ name: false, email: false, subject: false, message: false });
  };

  const handleCancel = () => {
    dialogRef.current?.close();
  };

  const fieldClass = (field) =>
    `w-full rounded-none border-b-2 bg-transparent px-0 py-3 text-sm text-text-primary placeholder:text-text-muted/0 transition-all duration-300 focus:outline-none focus:ring-0 peer ${
      touched[field] && errors[field]
        ? 'border-error focus:border-error'
        : 'border-surface-lighter focus:border-primary'
    }`;

  const labelClass = (field) =>
    `absolute left-0 top-3 -translate-y-6 text-xs text-text-muted transition-all duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:text-text-muted/70 peer-focus:-translate-y-6 peer-focus:text-xs ${
      touched[field] && errors[field] ? 'peer-focus:text-error text-error' : 'peer-focus:text-primary'
    }`;

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
          o toki tawa mi
        </h1>
        <p className="mt-3 text-lg text-text-secondary max-w-2xl mx-auto">
          Do you have questions, suggestions, or just want to practice toki pona? 
          Send us a message and we'll get back to you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-start">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-2 rounded-3xl bg-surface-lighter/50 p-8 sm:p-10 border border-surface-lighter flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Contact Info</h2>
          
          <div className="space-y-8 flex flex-col items-center">
            <div className="flex flex-col items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface flex items-center justify-center text-primary shadow-sm border border-surface-lighter">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Email (ilo pi toki linja)</p>
                <p className="mt-1 text-sm text-text-secondary">toki@toki-sona.com</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface flex items-center justify-center text-primary shadow-sm border border-surface-lighter">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Location (ma)</p>
                <p className="mt-1 text-sm text-text-secondary">Toki Pona Global Community<br/>Internet, ma ale</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface flex items-center justify-center text-primary shadow-sm border border-surface-lighter">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Community (kulupu)</p>
                <p className="mt-1 text-sm text-text-secondary hover:text-primary transition-colors cursor-pointer">Join our Discord</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 rounded-3xl bg-surface p-8 sm:p-10 border border-surface-lighter shadow-sm flex flex-col text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-8">Send us a message</h2>
          
          <div className="space-y-8 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Name (Floating Label) */}
              <div className="relative">
                <input type="text" id="contact-name" name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} placeholder="Your name" className={fieldClass('name')} aria-describedby={touched.name && errors.name ? 'name-error' : undefined} />
                <label htmlFor="contact-name" className={labelClass('name')}>Full Name</label>
                {touched.name && errors.name && <p id="name-error" className="absolute -bottom-5 left-0 text-[10px] text-error">{errors.name}</p>}
              </div>

              {/* Email (Floating Label) */}
              <div className="relative">
                <input type="email" id="contact-email" name="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="you@email.com" className={fieldClass('email')} aria-describedby={touched.email && errors.email ? 'email-error' : undefined} />
                <label htmlFor="contact-email" className={labelClass('email')}>Email Address</label>
                {touched.email && errors.email && <p id="email-error" className="absolute -bottom-5 left-0 text-[10px] text-error">{errors.email}</p>}
              </div>
            </div>

            {/* Subject (Floating Label) */}
            <div className="relative">
              <input type="text" id="contact-subject" name="subject" value={form.subject} onChange={handleChange} onBlur={handleBlur} placeholder="Subject" className={fieldClass('subject')} aria-describedby={touched.subject && errors.subject ? 'subject-error' : undefined} />
              <label htmlFor="contact-subject" className={labelClass('subject')}>Subject</label>
              {touched.subject && errors.subject && <p id="subject-error" className="absolute -bottom-5 left-0 text-[10px] text-error">{errors.subject}</p>}
            </div>

            {/* Message (Floating Label) */}
            <div className="relative pt-2">
              <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} onBlur={handleBlur} rows="4" placeholder="Write your message here..." className={`${fieldClass('message')} resize-none`} aria-describedby={touched.message && errors.message ? 'message-error' : undefined} />
              <label htmlFor="contact-message" className={labelClass('message')}>Message (toki sina)</label>
              {touched.message && errors.message && <p id="message-error" className="absolute -bottom-5 left-0 text-[10px] text-error">{errors.message}</p>}
            </div>

            {/* Submit */}
            <div className="pt-4 flex justify-center">
              <button type="submit" disabled={!isValid} className={`group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-10 py-4 text-base font-semibold transition-all duration-300 ${isValid ? 'bg-primary text-surface-card shadow-md hover:bg-primary-dark hover:shadow-lg active:scale-95 cursor-pointer' : 'bg-surface-lighter text-text-muted cursor-not-allowed opacity-70'}`} aria-label="Send message">
                <span className="relative z-10">Send message</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`w-5 h-5 relative z-10 transition-transform duration-300 ${isValid ? 'group-hover:translate-x-1 group-hover:-translate-y-1' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Native dialog for confirm */}
      <dialog ref={dialogRef} onClose={handleCancel} className="m-auto rounded-3xl border border-surface-lighter/50 bg-surface p-0 shadow-2xl backdrop:bg-primary-dark/20 backdrop:backdrop-blur-sm max-w-sm w-[calc(100%-2rem)] sm:w-full" aria-labelledby="contact-dialog-title">
        <div className="p-8 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </div>
          <h2 id="contact-dialog-title" className="text-xl font-bold text-text-primary">Send message?</h2>
          <p className="mt-3 text-sm text-text-secondary leading-relaxed">We will review your inquiry as soon as possible and respond to {form.email}</p>
          <div className="mt-8 flex flex-col gap-3">
            <button onClick={handleConfirm} className="rounded-full px-6 py-3.5 text-sm font-semibold text-surface-card bg-primary hover:bg-primary-dark active:scale-95 transition-all">Yes, send message</button>
            <button onClick={handleCancel} className="rounded-full px-6 py-3.5 text-sm font-medium text-text-secondary hover:bg-surface-lighter transition-all">Cancel</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
