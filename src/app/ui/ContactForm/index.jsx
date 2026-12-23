'use client';
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useLanguage } from '@/app/i18n';

// Sent in English in the email, whichever language the visitor uses
const projectTypes = [
  { name: 'Website', icon: 'bi:window' },
  { name: 'Online Store', icon: 'bi:cart3' },
  { name: 'Mobile App', icon: 'bi:phone' },
  { name: 'Custom Software', icon: 'bi:code-slash' },
  { name: 'AI Agent', icon: 'bi:robot' },
  { name: 'Branding', icon: 'bi:palette' },
  { name: 'SEO', icon: 'bi:search' },
  { name: 'Other', icon: 'bi:three-dots' },
];

function Field({ as: Input = 'input', name, label, icon, ...props }) {
  const { t } = useLanguage();
  return (
    <div className="cs-contact_field">
      {/* The blank placeholder tells the CSS whether the field is empty */}
      <Input id={`contact-${name}`} name={name} placeholder=" " required {...props} />
      <label htmlFor={`contact-${name}`}>{t(label)}</label>
      <Icon icon={icon} />
    </div>
  );
}

export default function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState('idle'); // idle, sending, sent or failed
  const isSending = status === 'sending';

  const handleSubmit = async e => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(response.ok ? 'sent' : 'failed');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="cs-contact_form cs-contact_sent" role="status">
        <span className="cs-contact_check">
          <Icon icon="bi:check-lg" />
        </span>
        <h2>{t('Message sent successfully!')}</h2>
        <p>{t('Thank you for contacting us. We will get back to you soon.')}</p>
        <button type="button" className="cs-contact_again" onClick={() => setStatus('idle')}>
          {t('Send another message')}
        </button>
      </div>
    );
  }

  return (
    <form className="cs-contact_form" onSubmit={handleSubmit}>
      <fieldset className="cs-contact_types">
        <legend>{t('What do you need?')}</legend>
        {projectTypes.map(({ name, icon }) => (
          <label key={name}>
            <input type="radio" name="projectType" value={name} required />
            <span>
              <Icon icon={icon} />
              {t(name)}
            </span>
          </label>
        ))}
      </fieldset>

      <Field name="fullName" label="Full Name*" icon="bi:person" autoComplete="name" />
      <Field name="email" label="Email*" icon="bi:envelope" type="email" dir="ltr" autoComplete="email" />
      <Field name="mobile" label="Mobile*" icon="bi:telephone" type="tel" dir="ltr" autoComplete="tel" />
      <Field name="description" label="Tell us about your project*" icon="bi:chat-left-text" as="textarea" rows={5} />

      <button type="submit" className="cs-contact_submit" disabled={isSending}>
        {t(isSending ? 'Sending...' : 'Send Message')}
        <Icon icon={isSending ? 'bi:arrow-repeat' : 'bi:send'} className={isSending ? 'spin' : ''} />
      </button>
      {status === 'failed' && (
        <p className="cs-contact_error" role="alert">
          <Icon icon="bi:exclamation-circle" />
          {t('Failed to send message. Please try again.')}
        </p>
      )}
    </form>
  );
}
