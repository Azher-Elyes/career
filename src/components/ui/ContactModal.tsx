import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Loader2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WEB3FORMS_KEY = 'a3f664e0-3977-44fe-aed2-74a8de0d7f36';

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [data, setData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const update = (key: keyof typeof data, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = 'Name is required.';
    if (!data.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = 'Enter a valid email.';
    if (!data.subject.trim()) e.subject = 'Subject is required.';
    if (!data.message.trim()) e.message = 'Please include a message.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!validate()) return;
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Contact form: ${data.subject}`,
          from_name: 'Portfolio Contact Form',
          name: data.name,
          email: data.email,
          subject_field: data.subject,
          message: data.message,
        }),
      });
      const json = await res.json();
      if (json.success) setStatus('success');
      else {
        setStatus('idle');
        setErrors({ message: json.message || 'Submission failed. Please try again.' });
      }
    } catch {
      setStatus('idle');
      setErrors({ message: 'Network error. Please try again.' });
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStatus('idle');
      setData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-bg/80 backdrop-blur-md"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-2xl md:p-8"
            >
              <button
                onClick={handleClose}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg/50 text-text-muted transition-colors hover:border-silver/50 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10">
                <p className="mb-2 font-mono text-[10px] tracking-[0.3em] text-silver uppercase">
                  Get in Touch
                </p>
                <h2 className="mb-6 text-2xl font-light tracking-tight text-white md:text-3xl">
                  {status === 'success' ? 'Message Sent.' : "Let's connect."}
                </h2>

                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center py-8 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
                        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-silver/40 bg-silver/10"
                      >
                        <Check className="h-7 w-7 text-silver" />
                      </motion.div>
                      <p className="max-w-md text-sm text-text-muted">
                        Thanks {data.name.split(' ')[0] || 'there'} — I'll review your message and get back to you shortly.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={submit}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 flex items-center gap-1 font-mono text-[10px] tracking-widest text-text-dim uppercase">
                            Name <span className="text-silver">*</span>
                          </span>
                          <input
                            type="text"
                            value={data.name}
                            onChange={(e) => update('name', e.target.value)}
                            placeholder="Your name"
                            className={`w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-text-dim outline-none transition-colors ${
                              errors.name
                                ? 'border-red-500/50'
                                : 'border-border-bright focus:border-silver/60'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                          )}
                        </label>

                        <label className="block">
                          <span className="mb-1.5 flex items-center gap-1 font-mono text-[10px] tracking-widest text-text-dim uppercase">
                            Email <span className="text-silver">*</span>
                          </span>
                          <input
                            type="email"
                            value={data.email}
                            onChange={(e) => update('email', e.target.value)}
                            placeholder="you@company.com"
                            className={`w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-text-dim outline-none transition-colors ${
                              errors.email
                                ? 'border-red-500/50'
                                : 'border-border-bright focus:border-silver/60'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                          )}
                        </label>
                      </div>

                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1 font-mono text-[10px] tracking-widest text-text-dim uppercase">
                          Subject <span className="text-silver">*</span>
                        </span>
                        <input
                          type="text"
                          value={data.subject}
                          onChange={(e) => update('subject', e.target.value)}
                          placeholder="What is this about?"
                          className={`w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-text-dim outline-none transition-colors ${
                            errors.subject
                              ? 'border-red-500/50'
                              : 'border-border-bright focus:border-silver/60'
                          }`}
                        />
                        {errors.subject && (
                          <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                        )}
                      </label>

                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1 font-mono text-[10px] tracking-widest text-text-dim uppercase">
                          Message <span className="text-silver">*</span>
                        </span>
                        <textarea
                          value={data.message}
                          onChange={(e) => update('message', e.target.value)}
                          placeholder="How can I help you?"
                          rows={5}
                          className={`w-full resize-none rounded-xl border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-text-dim outline-none transition-colors ${
                            errors.message
                              ? 'border-red-500/50'
                              : 'border-border-bright focus:border-silver/60'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                        )}
                      </label>

                      <div className="mt-6 flex items-center justify-end gap-4 border-t border-border pt-4">
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="group flex items-center gap-2 rounded-full bg-silver px-6 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-silver-bright disabled:opacity-60"
                        >
                          {status === 'sending' ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}