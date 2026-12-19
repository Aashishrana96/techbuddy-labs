import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import {
  getFirstName,
  INITIAL_FORM_VALUES,
  PROJECT_TYPES,
  validateField,
  validateForm,
} from '../lib/validation.js';

const FIELD_ORDER = ['fullName', 'email', 'projectType', 'message'];
const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || '').trim();

async function submitInquiry(payload) {
  if (!FORM_ENDPOINT) {
    // Fallback simulated delivery when VITE_FORM_ENDPOINT is not configured.
    await new Promise((resolve) => window.setTimeout(resolve, 1200));
    return { mode: 'simulated' };
  }

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let serverMessage = 'Could not send your message. Please try again.';
    try {
      const data = await response.json();
      if (data?.errors?.[0]?.message) {
        serverMessage = data.errors[0].message;
      }
    } catch {
      // Ignore non-JSON error responses.
    }
    throw new Error(serverMessage);
  }

  return { mode: 'live' };
}

const INPUT_BASE =
  'block w-full rounded-md border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-[var(--placeholder)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent';

export function ContactForm({ prefill }) {
  const [values, setValues] = useState(INITIAL_FORM_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [deliveryMode, setDeliveryMode] = useState(
    FORM_ENDPOINT ? 'live' : 'simulated'
  );
  const [submittedName, setSubmittedName] = useState('');

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    projectType: useRef(null),
    message: useRef(null),
  };
  const successRef = useRef(null);
  const focusTargetRef = useRef(null);
  const { ref: revealRef, visible } = useScrollReveal();

  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      projectType: prefill.projectType || prev.projectType,
      message: prefill.message || prev.message,
    }));
    setErrors((prev) => ({ ...prev, projectType: '', message: '' }));
    setSubmitError('');
    setStatus('idle');
    focusTargetRef.current = 'fullName';

    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    const timer = window.setTimeout(() => {
      fieldRefs.fullName.current?.focus({ preventScroll: true });
    }, 320);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  useEffect(() => {
    if (status === 'idle' && focusTargetRef.current === 'fullName') {
      focusTargetRef.current = null;
      fieldRefs.fullName.current?.focus({ preventScroll: true });
    } else if (status === 'success') {
      successRef.current?.focus();
    }
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');

    if (touched[name]) {
      const nextError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: nextError }));
  };

  const submitCurrentForm = async () => {
    if (status === 'submitting') return;

    // Silent success for spam bots filling the hidden honeypot field.
    if (honeypot.trim()) {
      setSubmittedName(getFirstName(values.fullName));
      setDeliveryMode('simulated');
      setStatus('success');
      return;
    }

    const validationErrors = validateForm(values);
    setTouched({
      fullName: true,
      email: true,
      projectType: true,
      message: true,
    });
    setErrors(validationErrors);

    const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    setSubmitError('');
    setStatus('submitting');
    try {
      const result = await submitInquiry({
        name: values.fullName.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        message: values.message.trim(),
        _gotcha: honeypot,
      });
      setDeliveryMode(result.mode);
      setSubmittedName(getFirstName(values.fullName));
      setStatus('success');
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Network error while sending. Your message was kept below.'
      );
      setStatus('error');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    void submitCurrentForm();
  };

  const handleReset = () => {
    focusTargetRef.current = 'fullName';
    setValues(INITIAL_FORM_VALUES);
    setHoneypot('');
    setErrors({});
    setTouched({});
    setSubmitError('');
    setStatus('idle');
    setSubmittedName('');
  };

  const isSubmitting = status === 'submitting';

  const getFieldClass = (name) =>
    `${INPUT_BASE} ${
      errors[name]
        ? 'border-[var(--danger-border)] bg-[var(--danger-subtle)]'
        : 'border-border hover:border-border-strong'
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div
        ref={revealRef}
        className={`reveal mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
              03 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-text sm:text-4xl"
            >
              Tell us what you are building.
            </h2>
            <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-muted">
              Send a short note about the product, timeline, or problem you want
              solved. An engineer reads every message and replies directly.
            </p>

            <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted">Response time</dt>
                <dd className="font-mono text-xs text-text">
                  Within 1 business day
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-mono text-xs text-text">
                  {FORM_ENDPOINT ? 'Direct email' : 'Simulated preview'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card rounded-xl p-6 sm:p-8">
              {status === 'success' ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start py-6 focus:outline-none"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent-border bg-accent-subtle text-accent-text">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-text">
                    Thanks, {submittedName}. We&apos;ll reply within 1 business
                    day.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {deliveryMode === 'live'
                      ? 'Your note has been delivered. We will follow up by email.'
                      : 'This preview build simulated delivery because no form endpoint is configured yet.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex h-10 items-center justify-center rounded-md border border-border bg-bg px-4 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-alt"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field for basic spam filtering */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-px w-px overflow-hidden"
                  >
                    <label htmlFor="_gotcha">Leave this field empty</label>
                    <input
                      id="_gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 rounded-md border border-[var(--danger-border)] bg-[var(--danger-subtle)] px-4 py-3 text-sm text-danger sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span>{submitError}</span>
                      <button
                        type="button"
                        onClick={() => void submitCurrentForm()}
                        className="inline-flex h-8 shrink-0 items-center justify-center rounded-md border border-[var(--danger-border)] bg-surface px-3 text-xs font-medium text-danger transition-colors hover:bg-bg"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-sm font-medium text-text"
                      >
                        Full Name
                      </label>
                      <input
                        ref={fieldRefs.fullName}
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Aarav Mehta"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'fullName-error' : undefined
                        }
                        className={getFieldClass('fullName')}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="mt-1.5 text-xs font-medium text-danger"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-text"
                      >
                        Work Email
                      </label>
                      <input
                        ref={fieldRefs.email}
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="aarav@company.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        className={getFieldClass('email')}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs font-medium text-danger"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="mb-1.5 block text-sm font-medium text-text"
                    >
                      Project Type
                    </label>
                    <select
                      ref={fieldRefs.projectType}
                      id="projectType"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'projectType-error' : undefined
                      }
                      className={getFieldClass('projectType')}
                    >
                      <option value="">Select a project type</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p
                        id="projectType-error"
                        className="mt-1.5 text-xs font-medium text-danger"
                      >
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-text"
                    >
                      Message
                    </label>
                    <textarea
                      ref={fieldRefs.message}
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Briefly describe what you need built and your rough timeline."
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message
                          ? 'message-hint message-error'
                          : 'message-hint'
                      }
                      className={`${getFieldClass('message')} resize-y`}
                    />
                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      {errors.message ? (
                        <p
                          id="message-error"
                          className="text-xs font-medium text-danger"
                        >
                          {errors.message}
                        </p>
                      ) : (
                        <span aria-hidden="true" />
                      )}
                      <p
                        id="message-hint"
                        className="shrink-0 font-mono text-[11px] text-muted tabular-nums"
                      >
                        {values.message.trim().length}/10 min
                      </p>
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending message...</span>
                        </>
                      ) : (
                        <span>Send Message</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
