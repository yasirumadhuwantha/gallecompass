import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkrdlgo';

interface ContactPageProps {
  prefillTopic?: string;
  prefillSubject?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  arrival?: string;
  topic?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefillTopic = '',
  prefillSubject = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [arrival, setArrival] = useState('');
  const [topic, setTopic] = useState(prefillTopic);
  const [message, setMessage] = useState(
    prefillSubject ? `Hello, I would like to enquire about ${prefillSubject}. ` : '',
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [lastSummary, setLastSummary] = useState<{
    subject: string;
    body: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillTopic) setTopic(prefillTopic);
    if (prefillSubject) {
      setMessage(`Hello, I would like to enquire about ${prefillSubject}. `);
    }
  }, [prefillTopic, prefillSubject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!arrival) {
      nextErrors.arrival = 'Select how you are travelling.';
    }
    if (!topic) {
      nextErrors.topic = 'Choose a topic.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter at least 10 characters.';
    }

    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      setConfirmation(null);
      setLastSummary(null);
      return;
    }

    const summaryBody = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Travelling by: ${arrival}`,
      `Topic: ${topic}`,
      '',
      trimmedMessage,
    ].join('\n');
    const summarySubject = `Galle Compass Enquiry: ${topic}`;

    setSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          arrival,
          topic,
          message: trimmedMessage,
          _subject: summarySubject,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        const apiError =
          payload?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(' ') ||
          'Unable to send your enquiry right now. Please try again.';
        throw new Error(apiError);
      }

      setLastSummary({ subject: summarySubject, body: summaryBody });
      setCopied(false);
      setConfirmation(
        `Thank you, ${trimmedName}. Your ${topic.toLowerCase()} enquiry (${arrival}) has been sent.`,
      );
      setName('');
      setEmail('');
      setArrival('');
      setTopic('');
      setMessage('');
    } catch (err) {
      setConfirmation(null);
      setLastSummary({ subject: summarySubject, body: summaryBody });
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while sending. Please try again or use your email app.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full min-h-[44px] px-gutter-md rounded-lg bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary';

  return (
    <main className="flex-1">
      <div className="max-w-[1320px] mx-auto px-gutter-md md:px-gutter-lg lg:px-gutter-xl py-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Contact &amp; Enquiry
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Ask the Galle Visitor Desk about stays, transport, beaches, or heritage walks.
            </p>

            <div className="p-gutter-md bg-surface-card border border-outline-variant rounded-lg flex flex-col gap-gutter-xs">
              <div className="flex justify-between gap-gutter-sm font-body text-body-md text-on-surface-variant tabular-nums">
                <span>Visitor Info Desk</span>
                <span>08:30–18:30 Daily</span>
              </div>
              <div className="flex justify-between gap-gutter-sm font-body text-body-md text-on-surface-variant tabular-nums">
                <span>Location</span>
                <span>Main Gate, Galle Fort</span>
              </div>
              <div className="flex justify-between gap-gutter-sm font-body text-body-md text-on-surface-variant pt-1 border-t border-outline-variant">
                <span>Email</span>
                <a
                  href="mailto:gallcompass@gmail.com?subject=Galle%20Compass%20Visitor%20Enquiry"
                  className="text-primary hover:underline font-medium"
                >
                  gallcompass@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitError && (
              <div
                role="alert"
                className="panel-enter mb-gutter-lg p-gutter-md bg-error-container border border-error rounded-lg flex items-start gap-gutter-sm"
              >
                <AlertCircle
                  className="w-5 h-5 text-error shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h2 className="font-label text-label-lg text-on-error-container">
                    Could not send enquiry
                  </h2>
                  <p className="font-body text-body-md text-on-error-container">
                    {submitError}
                  </p>
                </div>
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                className="panel-enter mb-gutter-lg p-gutter-md bg-primary-container border border-primary rounded-lg flex items-start gap-gutter-sm"
              >
                <CheckCircle2
                  className="w-5 h-5 text-on-primary-container shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h2 className="font-label text-label-lg text-on-primary-container">
                    Enquiry sent
                  </h2>
                  <p className="font-body text-body-md text-on-primary-container">
                    {confirmation}
                  </p>
                  {lastSummary && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(lastSummary.body);
                            setCopied(true);
                            window.setTimeout(() => setCopied(false), 2200);
                          } catch {
                            // clipboard blocked
                          }
                        }}
                        className="btn-smooth inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-surface-card border border-primary/40 text-on-surface font-label text-[12px] font-medium hover:border-primary cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                            <span>Copied summary!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                            <span>Copy Summary</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`mailto:gallcompass@gmail.com?subject=${encodeURIComponent(lastSummary.subject)}&body=${encodeURIComponent(lastSummary.body)}`}
                        className="btn-smooth inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-primary text-on-primary font-label text-[12px] font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-gutter-lg bg-surface-card border border-outline-variant rounded-xl flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Full name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amaya Perera"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-2 border-error'
                        : 'border border-outline-variant'
                    }`}
                  />
                  {errors.name && (
                    <span
                      id="error-name"
                      role="alert"
                      className="font-body text-label-sm text-error"
                    >
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Email address *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-2 border-error'
                        : 'border border-outline-variant'
                    }`}
                  />
                  {errors.email && (
                    <span
                      id="error-email"
                      role="alert"
                      className="font-body text-label-sm text-error"
                    >
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Travelling by *
                  </span>
                  <select
                    required
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    aria-invalid={Boolean(errors.arrival)}
                    aria-describedby={errors.arrival ? 'error-arrival' : undefined}
                    className={`${inputBaseClass} ${
                      errors.arrival
                        ? 'border-2 border-error'
                        : 'border border-outline-variant'
                    }`}
                  >
                    <option value="">Select travel mode</option>
                    <option value="Coastal train">Coastal train</option>
                    <option value="Expressway / Bus">Expressway or Bus</option>
                    <option value="Private car / Tuk-tuk">Private car or Tuk-tuk</option>
                    <option value="Already in Galle">Already in Galle</option>
                  </select>
                  {errors.arrival && (
                    <span
                      id="error-arrival"
                      role="alert"
                      className="font-body text-label-sm text-error"
                    >
                      {errors.arrival}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Topic *
                  </span>
                  <select
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    aria-invalid={Boolean(errors.topic)}
                    aria-describedby={errors.topic ? 'error-topic' : undefined}
                    className={`${inputBaseClass} ${
                      errors.topic
                        ? 'border-2 border-error'
                        : 'border border-outline-variant'
                    }`}
                  >
                    <option value="">Select a topic</option>
                    <option value="Transport">Transport &amp; directions</option>
                    <option value="Heritage stays">Hotels &amp; stays</option>
                    <option value="Attractions">Fort &amp; coastal attractions</option>
                    <option value="Dining">Dining guidance</option>
                  </select>
                  {errors.topic && (
                    <span
                      id="error-topic"
                      role="alert"
                      className="font-body text-label-sm text-error"
                    >
                      {errors.topic}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Message *
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your arrival date or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full p-gutter-md rounded-lg bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary ${
                    errors.message
                      ? 'border-2 border-error'
                      : 'border border-outline-variant'
                  }`}
                />
                {errors.message && (
                  <span
                    id="error-message"
                    role="alert"
                    className="font-body text-label-sm text-error"
                  >
                    {errors.message}
                  </span>
                )}
              </label>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-smooth cta-primary-btn inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg rounded-full bg-primary text-on-primary font-label font-semibold text-label-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending…' : 'Send enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};
