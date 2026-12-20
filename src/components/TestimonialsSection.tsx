import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { TESTIMONIALS } from '@/data/content';

const WEB3FORMS_KEY = 'a3f664e0-3977-44fe-aed2-74a8de0d7f36';

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  if (TESTIMONIALS.length === 0) {
    return (
      <section id="testimonials" className="relative py-6 md:py-8 lg:py-10">
        <div className="container-main">
          <div className="mb-16 max-w-3xl">
            <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted md:text-xs">
              <span>Collaboration</span>
            </div>
            <h2 className="mb-6 text-[clamp(2rem,5vw,3.75rem)] font-light leading-[1.05] tracking-[-0.03em] text-white">
              What colleagues say.
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex min-h-[240px] items-center justify-center rounded-3xl border border-dashed border-border-bright bg-surface/20 p-10"
          >
            <div className="text-center">
              <Icons.Quote className="mx-auto mb-4 h-8 w-8 text-text-dim" />
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-text-dim">
                Feedback coming soon
              </p>
              <p className="max-w-md text-sm text-text-muted">
                Verified feedback from colleagues, managers, and cross-functional teams I've collaborated with will appear here.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  const scrollToCard = (idx: number) => {
    if (!scrollRef.current) return;
    const children = Array.from(scrollRef.current.children);
    const clamped = Math.max(0, Math.min(idx, TESTIMONIALS.length - 1));
    const target = children[clamped] as HTMLElement;
    if (target) {
      scrollRef.current.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
      setActiveIdx(clamped);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft } = scrollRef.current;
    const children = Array.from(scrollRef.current.children);
    let nearest = 0;
    let min = Infinity;
    children.forEach((c, i) => {
      const el = c as HTMLElement;
      const d = Math.abs(el.offsetLeft - scrollLeft);
      if (d < min) {
        min = d;
        nearest = i;
      }
    });
    setActiveIdx(nearest);
  };

  return (
    <section id="testimonials" className="relative py-8 md:py-32 lg:py-10">
      <div className="container-main">
        {/* HEADER */}
        <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted md:text-xs">
              <span>Collaboration</span>
            </div>
            <h2 className="mb-6 text-[clamp(2rem,5vw,3.75rem)] font-light leading-[1.05] tracking-[-0.03em] text-white">
              What colleagues say.
            </h2>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="hidden shrink-0 items-center gap-2 rounded-full border border-silver-dark/50 px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-silver-mid transition-colors hover:border-silver hover:text-white sm:inline-flex"
          >
            <Icons.Plus className="h-3.5 w-3.5" />
            Add testimonial
          </button>
        </div>

        {/* CAROUSEL */}
        <div className="relative">
          {/* Dots */}
          <div className="mb-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToCard(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeIdx === idx
                    ? 'w-8 bg-silver'
                    : 'w-1.5 bg-border hover:bg-silver-dark'
                }`}
              />
            ))}
          </div>

          {/* Scroll track */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex w-full gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth pb-4 hide-scrollbar"
          >
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex w-[85vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-surface/20 p-6 transition-colors duration-500 hover:border-silver/30 hover:bg-surface/30 sm:w-[45vw] md:w-[31.5%] lg:w-[23.5%] md:p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5 shrink-0 text-silver-mid/50"
                    >
                      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9px] tracking-wider text-text-muted uppercase">
                        {testimonial.role}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9px] tracking-wider text-text-muted uppercase">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-[13px] leading-relaxed text-text-secondary md:text-[13.5px]">
                    "{testimonial.quote}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() => scrollToCard(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous testimonial"
            className="absolute left-0 top-[55%] -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-silver-dark bg-bg/90 text-silver shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-silver hover:text-white disabled:cursor-not-allowed disabled:opacity-0 z-10"
          >
            <Icons.ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scrollToCard(activeIdx + 1)}
            disabled={activeIdx === TESTIMONIALS.length - 1}
            aria-label="Next testimonial"
            className="absolute right-0 top-[55%] translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-silver-dark bg-bg/90 text-silver shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-silver hover:text-white disabled:cursor-not-allowed disabled:opacity-0 z-10"
          >
            <Icons.ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* COMPANY LOGO MARQUEE */}
        <div className="mt-10 overflow-hidden border-y border-border/50 py-3 md:mt-12 md:py-4">
          <p className="mb-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted md:mb-4">
            Companies I've collaborated with
          </p>

          <div className="relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 100, ease: 'linear', repeat: Infinity }}
              className="flex w-max shrink-0 items-center gap-6 pr-2 md:gap-3"
            >
              {[
                '1.png', '2.png', '3.png', '4.png', '5.png', '6.png',
                '7.png', '8.png', '9.png', '10.png', '11.png',
                '12.png', '13.png', '14.png', '15.png', '16.png',
                '17.png', '18.png', '19.png',
              ].map((file, i) => (
                <div
                  key={i}
                  className="flex shrink-0 items-center justify-center transition-transform duration-500 hover:scale-105"
                >
                  <div className="w-fit overflow-hidden rounded-md bg-white shadow-sm">
                    <img
                      src={`${import.meta.env.BASE_URL}logos/${file}`}
                      alt={`Partner logo ${i + 1}`}
                      className="h-8 w-auto object-contain md:h-10"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}

              {[
                '1.png', '2.png', '3.png', '4.png', '5.png', '6.png',
                '7.png', '8.png', '9.png', '10.png', '11.png',
                '12.png', '13.png', '14.png', '15.png', '16.png',
                '17.png', '18.png', '19.png',
              ].map((file, i) => (
                <div
                  key={`dup-${i}`}
                  className="flex shrink-0 items-center justify-center transition-transform duration-500 hover:scale-105"
                >
                  <div className="w-fit overflow-hidden rounded-md bg-white shadow-sm">
                    <img
                      src={`${import.meta.env.BASE_URL}logos/${file}`}
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-auto object-contain md:h-10"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <TestimonialModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

/* ───────────────────────────────────────────────────────── */
/*  TESTIMONIAL MODAL                                        */
/* ───────────────────────────────────────────────────────── */

function TestimonialModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setStatus('idle'), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-silver-dark/40 bg-bg p-7 shadow-2xl md:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-silver hover:text-white"
        >
          <Icons.X className="h-4 w-4" />
        </button>

        <div className="mb-6">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-silver-mid">
            Share your experience
          </p>
          <h3 className="text-xl font-light tracking-tight text-white">
            Write a testimonial
          </h3>
        </div>

        {status === 'sent' ? (
          <motion.div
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
              <Icons.Check className="h-7 w-7 text-silver" />
            </motion.div>
            <p className="max-w-md text-sm text-text-muted">
              Thanks — your testimonial was sent. I'll review it and add it to the site soon.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-lg border border-border px-5 py-2 text-xs text-text-secondary hover:border-silver hover:text-white"
            >
              Close
            </button>
          </motion.div>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setStatus('sending');
              const form = e.currentTarget as HTMLFormElement;
              const fd = new FormData(form);

              try {
                const res = await fetch('https://api.web3forms.com/submit', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                  },
                  body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: 'New Testimonial Submission',
                    from_name: 'Portfolio Testimonial Form',
                    name: fd.get('name'),
                    organization: fd.get('organization'),
                    testimonial: fd.get('testimonial'),
                  }),
                });
                const json = await res.json();
                if (json.success) setStatus('sent');
                else setStatus('idle');
              } catch {
                setStatus('idle');
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                Full name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your full name"
                className="w-full rounded-lg border border-border bg-surface/30 px-4 py-3 text-sm text-white placeholder:text-text-dim focus:border-silver focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                Organization
              </label>
              <input
                type="text"
                name="organization"
                required
                placeholder="Company / role"
                className="w-full rounded-lg border border-border bg-surface/30 px-4 py-3 text-sm text-white placeholder:text-text-dim focus:border-silver focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                Testimonial
              </label>
              <textarea
                name="testimonial"
                required
                rows={5}
                placeholder="Your testimonial…"
                className="w-full resize-none rounded-lg border border-border bg-surface/30 px-4 py-3 text-sm text-white placeholder:text-text-dim focus:border-silver focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-lg border border-silver-dark bg-surface/40 px-4 py-3 text-sm text-white transition-colors hover:border-silver disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Submit testimonial'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}