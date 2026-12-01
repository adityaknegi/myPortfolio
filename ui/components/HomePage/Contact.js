"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EMAIL = "adityaknegi@gmail.com";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  viewport: { once: true },
});

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

export default function Contact({ sectionRef }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 md:px-10"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp()}>
          <p className="font-mono text-xs tracking-[0.18em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Contact
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-5"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}
          >
            Let's work together
          </h2>
          <p className="text-base leading-relaxed max-w-md mb-16" style={{ color: 'var(--text-secondary)' }}>
            Available for freelance and contract projects. Reach out — I respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-12 sm:gap-8">

          <motion.div {...fadeUp(0.08)} className="space-y-8">

            {/* Email row */}
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--text-muted)' }}>
                Email
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: 'var(--text-primary)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}
                >
                  {EMAIL}
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all duration-200"
                  style={{
                    borderColor: copied ? 'var(--accent)' : 'var(--border)',
                    color: copied ? 'var(--accent)' : 'var(--text-muted)',
                    background: copied ? 'var(--accent-faint)' : 'transparent',
                  }}
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Availability */}
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--text-muted)' }}>
                Availability
              </p>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" style={{ background: 'var(--accent)' }} />
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Open to freelance and contract work</span>
              </div>
            </div>

            {/* Elsewhere */}
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase mb-3" style={{ color: 'var(--text-muted)' }}>
                Elsewhere
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'GitHub', href: 'https://github.com/adityaknegi' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/negi1/' },
                  { label: 'Kaggle', href: 'https://www.kaggle.com/negi009' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors duration-200 w-fit"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
