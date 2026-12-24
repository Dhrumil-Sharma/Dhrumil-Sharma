import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface FeedbackState {
  type: 'info' | 'success' | 'error';
  message: string;
  draftText?: string;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);

  const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined) ?? '';

  const handleCopyEmail = async () => {
    const ok = await copyTextSafe(CONTACT_INFO.email);
    if (ok) {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } else {
      setFeedback({
        type: 'info',
        message: `Email address: ${CONTACT_INFO.email}`,
      });
    }
  };

  const handleCopyDraft = async (draft: string) => {
    const ok = await copyTextSafe(draft);
    if (ok) {
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2500);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const nextErrors: FormErrors = {};
    if (!trimmedName) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmedSubject) nextErrors.subject = 'Please enter a subject.';
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback(null);
      return;
    }

    setIsSubmitting(true);
    setDraftCopied(false);

    if (!formspreeEndpoint) {
      const formattedDraft = `To: ${CONTACT_INFO.email}\nSubject: ${trimmedSubject}\nFrom: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
      const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        trimmedSubject
      )}&body=${encodeURIComponent(
        `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`
      )}`;

      const anchor = document.createElement('a');
      anchor.href = mailtoUrl;
      anchor.click();

      setFeedback({
        type: 'info',
        message:
          'Opened your default email client with your message pre-filled. You can also copy the message below.',
        draftText: formattedDraft,
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });
      if (!res.ok) throw new Error('Request failed');

      setFeedback({
        type: 'success',
        message: 'Thank you! Your message has been sent.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setFeedback({
        type: 'error',
        message: `Could not send via form service. Please email ${CONTACT_INFO.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-surface-elevated py-section-mobile md:py-section"
    >
      <div className="reveal-item mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            Contact
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Have an Idea? Let&apos;s Build Something.
          </h2>
          <p className="mt-3 font-body text-body-lg text-on-surface-muted text-pretty">
            Whether you have a project in mind, want to collaborate, or simply want to talk about technology, I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Options */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {/* Email Me */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group btn-motion flex items-center justify-between gap-3 rounded-md border border-outline bg-surface p-4 hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-surface-elevated border border-outline text-primary transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-primary-soft/40">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-lg text-on-surface transition-colors duration-200 group-hover:text-primary">
                      Email Me
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-muted truncate">
                      {CONTACT_INFO.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-on-surface-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Call Me */}
              <a
                href={CONTACT_INFO.phoneHref}
                className="group btn-motion flex items-center justify-between gap-3 rounded-md border border-outline bg-surface p-4 hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-surface-elevated border border-outline text-primary transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-primary-soft/40">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-lg text-on-surface transition-colors duration-200 group-hover:text-primary">
                      Call Me
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-muted tabular-nums">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-on-surface-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Connect on LinkedIn */}
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-motion flex items-center justify-between gap-3 rounded-md border border-outline bg-surface p-4 hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-surface-elevated border border-outline text-primary transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-primary-soft/40">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-lg text-on-surface transition-colors duration-200 group-hover:text-primary">
                      Connect on LinkedIn
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-muted truncate">
                      {CONTACT_INFO.linkedinLabel}
                    </span>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 shrink-0 text-on-surface-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Chat on WhatsApp */}
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-motion flex items-center justify-between gap-3 rounded-md border border-outline bg-surface p-4 hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-surface-elevated border border-outline text-primary transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-primary-soft/40">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-lg text-on-surface transition-colors duration-200 group-hover:text-primary">
                      Chat on WhatsApp
                    </span>
                    <span className="block font-body text-body-sm text-on-surface-muted">
                      Direct message
                    </span>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 shrink-0 text-on-surface-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Copy Email Button */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-motion inline-flex w-full items-center justify-center gap-2 rounded border border-outline bg-surface-elevated px-4 py-2.5 text-on-surface font-label text-label-lg hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    <span className="text-success truncate">Copied: {CONTACT_INFO.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-md border border-outline bg-surface p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Full Name *</span>
                  <input
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your full name"
                    className="w-full rounded border border-outline bg-surface-elevated px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.name && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Email Address *</span>
                  <input
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@domain.com"
                    className="w-full rounded border border-outline bg-surface-elevated px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.email && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Subject *</span>
                <input
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Project inquiry, collaboration, or hello"
                  className="w-full rounded border border-outline bg-surface-elevated px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.subject && (
                  <span role="alert" className="font-body text-body-sm text-error">
                    {errors.subject}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Message *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell me about your idea, timeline, or what you'd like to discuss..."
                  className="w-full rounded border border-outline bg-surface-elevated px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.message && (
                  <span role="alert" className="font-body text-body-sm text-error">
                    {errors.message}
                  </span>
                )}
              </label>

              {feedback && (
                <div
                  role="status"
                  className={`rounded border p-3.5 font-body text-body-sm space-y-2 ${
                    feedback.type === 'success'
                      ? 'border-success bg-success-soft text-on-success-soft'
                      : feedback.type === 'error'
                        ? 'border-error bg-error-soft text-on-error-soft'
                        : 'border-primary bg-primary-soft text-on-primary-soft'
                  }`}
                >
                  <p>{feedback.message}</p>
                  {feedback.draftText && (
                    <button
                      type="button"
                      onClick={() => handleCopyDraft(feedback.draftText!)}
                      className="inline-flex items-center gap-1.5 rounded border border-primary/30 bg-surface-elevated px-3 py-1 font-label text-label-md text-on-primary-soft hover:bg-surface cursor-pointer"
                    >
                      {draftCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                          <span>Message copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy message draft</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group btn-motion inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-hover hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {formspreeEndpoint
                    ? 'Messages are sent securely via contact endpoint.'
                    : 'Opens your email client with your message pre-filled.'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
