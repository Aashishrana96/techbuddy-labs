import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import {
  getFirstName,
  INITIAL_FORM_VALUES,
  PROJECT_TYPES,
  validateField,
  validateForm,
} from '../lib/validation.js';

const FIELD_ORDER = ['fullName', 'email', 'projectType', 'message'];

// Replace this body with fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) }) to connect a real backend.
function submitInquiry() {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ ok: true });
    }, 1200);
  });
}

const INPUT_BASE =
  'block w-full rounded-md border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-[var(--placeholder)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent';

export function ContactForm() {
  const [values, setValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [submittedName, setSubmittedName] = useState('');

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    projectType: useRef(null),
    message: useRef(null),
  };
  const successRef = useRef(null);
  const focusFirstFieldRef = useRef(false);

  useEffect(() => {
    if (status === 'idle' && focusFirstFieldRef.current) {
      focusFirstFieldRef.current = false;
      fieldRefs.fullName.current?.focus();
    } else if (status === 'success') {
      successRef.current?.focus();
    }
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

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

    setStatus('submitting');
    try {
      await submitInquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        message: values.message.trim(),
      });
      setSubmittedName(getFirstName(values.fullName));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    focusFirstFieldRef.current = true;
    setValues(INITIAL_FORM_VALUES);
    setErrors({});
    setTouched({});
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
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
              03 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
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
                <dt className="text-muted">Submission mode</dt>
                <dd className="font-mono text-xs text-text">
                  Simulated preview
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="theme-surface rounded-lg border border-border bg-surface p-6 sm:p-8">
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
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-text">
                    Thanks, {submittedName}. We&apos;ll reply within 1 business
                    day.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    This preview build simulates form delivery. Use the button
                    below to send another message.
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
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-md border border-[var(--danger-border)] bg-[var(--danger-subtle)] px-4 py-3 text-sm text-danger"
                    >
                      Something went wrong while sending your message. Please
                      try again.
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
                      rows={4}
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
