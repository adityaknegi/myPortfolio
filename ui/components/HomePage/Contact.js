"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/utils/constants";

const EMAIL = "adityaknegi@gmail.com";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  viewport: { once: true },
});

function CopyIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp()}>
          <p className="font-mono text-xs tracking-[0.18em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Contact
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-5"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Let's work together
          </h2>
          <p className="text-lg leading-relaxed max-w-lg mb-10" style={{ color: 'var(--text-secondary)' }}>
            Open to new roles and projects. Reach out — I respond within 24 hours.
          </p>
        </motion.div>

        {/* Email */}
        <motion.div {...fadeUp(0.08)} className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center min-h-[52px] px-6 rounded-lg text-base font-semibold break-all transition-opacity hover:opacity-85"
            style={{ background: 'var(--accent)', color: 'var(--on-accent)', textDecoration: 'none' }}
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 min-h-[52px] px-5 rounded-lg border text-[15px] font-medium transition-colors duration-200 cursor-pointer"
            style={{
              borderColor: copied ? 'var(--accent)' : 'var(--border)',
              color: copied ? 'var(--accent)' : 'var(--text-primary)',
              background: copied ? 'var(--accent-faint)' : 'transparent',
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
        </motion.div>

        {/* Availability + links */}
        <motion.div
          {...fadeUp(0.14)}
          className="mt-14 pt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-2 h-2 rounded-full shrink-0" style={{ background: 'var(--status)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Open to work</span>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-1">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-11 text-sm transition-colors duration-200"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
