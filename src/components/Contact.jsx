import { useEffect, useState } from 'react';
import { CONTACT_INFO } from '../data/siteData';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [statusVisible, setStatusVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!status) {
      setStatusVisible(false);
      return;
    }
    setStatusVisible(true);
    if (submitting) return;

    const fadeTimer = setTimeout(() => setStatusVisible(false), 3500);
    const clearTimer = setTimeout(() => setStatus(''), 4000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(clearTimer);
    };
  }, [status, submitting]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !/^\S+@\S+\.\S+$/.test(trimmedEmail) || !trimmedMessage) {
      setStatus('Please complete all fields with a valid email.');
      return;
    }

    const web3FormsKey =
      import.meta.env.VITE_WEB3FORMS_KEY || '53f43f3c-dd71-4bc1-b6db-a59a7f4d8428';

    setSubmitting(true);
    setStatus('Sending your enquiry...');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          message: trimmedMessage,
          subject: `Project enquiry from ${trimmedName}`,
          from_name: 'Tanahi Architectural Website',
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send enquiry right now.');
      }

      setStatus('Thank you — your enquiry has been sent.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      clearTimeout(timeoutId);
      setStatus(
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again.'
          : 'Unable to send right now. Please try again or email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="text-center py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <div className="eyebrow rv justify-center">Contact</div>
        <h2 className="rv text-[clamp(2.8rem,9vw,7.5rem)] mt-6 mb-9">
          Let’s create <em>together</em>
        </h2>
        <p className="rv text-[var(--mute)] max-w-[34rem] mx-auto">
          Tell us about your space. We reply personally, from Cairo or Dubai.
        </p>

        <div className="rv flex justify-center flex-wrap gap-x-12 gap-y-4 mt-12">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="font-[family-name:var(--serif)] font-light text-[clamp(1.1rem,2.4vw,1.6rem)] border-b border-[var(--line)] pb-1 transition-colors duration-300 hover:text-[var(--gold)] hover:border-[var(--gold)] [overflow-wrap:anywhere]"
          >
            {CONTACT_INFO.email}
          </a>
          <a
            href={`tel:${CONTACT_INFO.cairoPhone}`}
            className="font-[family-name:var(--serif)] font-light text-[clamp(1.1rem,2.4vw,1.6rem)] border-b border-[var(--line)] pb-1 transition-colors duration-300 hover:text-[var(--gold)] hover:border-[var(--gold)]"
          >
            {CONTACT_INFO.cairoPhoneDisplay}
          </a>
          <a
            href={`tel:${CONTACT_INFO.dubaiPhone}`}
            className="font-[family-name:var(--serif)] font-light text-[clamp(1.1rem,2.4vw,1.6rem)] border-b border-[var(--line)] pb-1 transition-colors duration-300 hover:text-[var(--gold)] hover:border-[var(--gold)]"
          >
            {CONTACT_INFO.dubaiPhoneDisplay}
          </a>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--serif)] font-light text-[clamp(1.1rem,2.4vw,1.6rem)] border-b border-[var(--line)] pb-1 transition-colors duration-300 hover:text-[var(--gold)] hover:border-[var(--gold)]"
          >
            {CONTACT_INFO.instagramHandle}
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rv max-w-[640px] mx-auto mt-16 grid gap-6 text-left">
          <div>
            <label
              htmlFor="n"
              className="block text-[0.66rem] tracking-[0.28em] uppercase text-[var(--mute)]"
            >
              Name
            </label>
            <input
              id="n"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-[var(--line)] text-[var(--ink)] font-light text-[1.05rem] py-2.5 rounded-none outline-none focus:outline-none focus-visible:outline-none transition-colors duration-300 focus:border-[var(--gold)]"
            />
          </div>

          <div>
            <label
              htmlFor="e"
              className="block text-[0.66rem] tracking-[0.28em] uppercase text-[var(--mute)]"
            >
              Email
            </label>
            <input
              id="e"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-[var(--line)] text-[var(--ink)] font-light text-[1.05rem] py-2.5 rounded-none outline-none focus:outline-none focus-visible:outline-none transition-colors duration-300 focus:border-[var(--gold)]"
            />
          </div>

          <div>
            <label
              htmlFor="m"
              className="block text-[0.66rem] tracking-[0.28em] uppercase text-[var(--mute)]"
            >
              Your project
            </label>
            <textarea
              id="m"
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full min-h-[110px] resize-y bg-transparent border-0 border-b border-[var(--line)] text-[var(--ink)] font-light text-[1.05rem] py-2.5 rounded-none outline-none focus:outline-none focus-visible:outline-none transition-colors duration-300 focus:border-[var(--gold)]"
            />
          </div>

          <button
            className="btn-editorial justify-self-start text-[var(--ink)] disabled:opacity-50"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Sending...' : 'Send enquiry'}
          </button>

          <p
            role="status"
            className={`text-[0.85rem] text-[var(--gold)] min-h-[1.4em] transition-opacity duration-500 ${
              statusVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
