import { useState, type FormEvent } from 'react';
import { submitCmsInquiry } from '../services/cmsService';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await submitCmsInquiry({
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      company: String(form.get('company') || ''),
      message: String(form.get('message') || ''),
    });
    setStatus(result.success ? 'ok' : 'error');
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-4xl font-semibold text-navy-900">Contact</h1>
      <p className="mt-2 text-navy-700/80">Send a message — it appears in the admin Inquiries inbox.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input name="name" required placeholder="Name" className="field-input" />
        <input name="email" type="email" required placeholder="Email" className="field-input" />
        <input name="company" placeholder="Company" className="field-input" />
        <textarea name="message" required rows={5} placeholder="Message" className="field-input" />
        <button type="submit" className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800">
          Send message
        </button>
        {status === 'ok' && <p className="text-sm text-green-700">Message sent. Thank you!</p>}
        {status === 'error' && <p className="text-sm text-red-600">Could not send message. Try again.</p>}
      </form>
    </div>
  );
}
