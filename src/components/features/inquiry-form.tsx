'use client';

import { useState } from 'react';
import { submitInquiry } from '@/app/actions';
import { isValidEmail } from '@/lib/utils';

interface Props {
  vendorId: string;
  vendorName: string;
}

export function InquiryForm({ vendorId, vendorName }: Props) {
  const [form, setForm] = useState({ senderName: '', senderEmail: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.senderName.trim()) e.senderName = 'Name is required';
    if (!form.senderEmail.trim()) e.senderEmail = 'Email is required';
    else if (!isValidEmail(form.senderEmail)) e.senderEmail = 'Please enter a valid email address';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const firstField = document.getElementById(Object.keys(errs)[0]);
      firstField?.focus();
      return;
    }
    setLoading(true);
    const data = new FormData();
    data.set('vendorId', vendorId);
    data.set('vendorName', vendorName);
    data.set('senderName', form.senderName);
    data.set('senderEmail', form.senderEmail);
    data.set('message', form.message);
    try {
      await submitInquiry(data);
      setSubmitted(true);
    } catch {
      setErrors({ message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mg-card" style={{ padding: '24px 20px', textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>✉️</div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 20, marginBottom: 8 }}>Inquiry sent</div>
        <div style={{ fontSize: 14, color: 'var(--ink-mute)', lineHeight: 1.5 }}>
          {vendorName} usually replies within a day.
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
      <div className="mg-field">
        <label className="mg-field-label" htmlFor="senderName">Your name</label>
        <input
          id="senderName"
          className={`mg-input ${errors.senderName ? 'mg-input--error' : ''}`}
          value={form.senderName}
          onChange={e => setForm(f => ({ ...f, senderName: e.target.value }))}
          placeholder="Diana Chen"
          autoComplete="name"
        />
        {errors.senderName && <span className="mg-field-error">{errors.senderName}</span>}
      </div>

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="senderEmail">Email</label>
        <input
          id="senderEmail"
          className={`mg-input ${errors.senderEmail ? 'mg-input--error' : ''}`}
          type="email"
          value={form.senderEmail}
          onChange={e => setForm(f => ({ ...f, senderEmail: e.target.value }))}
          placeholder="diana@example.com"
          autoComplete="email"
        />
        {errors.senderEmail && <span className="mg-field-error">{errors.senderEmail}</span>}
      </div>

      <div className="mg-field">
        <label className="mg-field-label" htmlFor="message">Message</label>
        <textarea
          id="message"
          className={`mg-textarea ${errors.message ? 'mg-input--error' : ''}`}
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          placeholder={`Tell ${vendorName.split(' ')[0]} about your event, date, and what you're looking for…`}
          rows={4}
        />
        {errors.message && <span className="mg-field-error">{errors.message}</span>}
      </div>

      <button className="mg-btn mg-btn--primary mg-btn--block" type="submit" disabled={loading}>
        {loading ? <span className="mg-spinner" /> : 'Send inquiry'}
      </button>
    </form>
  );
}
