"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RESUME_DATA } from "@/utils/constants";

export default function ResumeModal({ open, onClose }) {
  // Lock scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          {/* Sticky toolbar — always visible on mobile & desktop */}
          <div
            className="fixed top-0 left-0 right-0 z-[101] flex items-center justify-between px-4 py-3 no-print"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
          >
            {/* Close — prominent on mobile */}
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ color: '#fff', background: 'rgba(255,255,255,0.12)' }}
              aria-label="Close resume"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
              <span className="text-xs">Close</span>
            </button>

            <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Resume — Aditya Kumar
            </span>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-85"
              style={{ background: 'var(--accent)' }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span className="text-xs">Download PDF</span>
            </button>
          </div>

          {/* Resume paper */}
          <motion.div
            id="resume-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 mb-16 w-full max-w-[820px] mx-4 rounded-2xl overflow-hidden shadow-2xl no-print-border"
            style={{ background: '#ffffff', color: '#0f0f0f' }}
          >
            {/* Header band */}
            <div className="px-10 pt-10 pb-8" style={{ borderBottom: '1px solid #e5e5e5' }}>
              <div className="flex items-start justify-between gap-8">

                {/* Name + contact */}
                <div className="flex-1">
                  <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.25rem', fontWeight: 800, lineHeight: 1, color: '#0f0f0f', letterSpacing: '-0.02em' }}>
                    {RESUME_DATA.name}
                  </h1>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#6366f1', fontWeight: 500, marginTop: '6px' }}>
                    Senior Full Stack &amp; AI Engineer
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4">
                    {[
                      { text: RESUME_DATA.email, href: `mailto:${RESUME_DATA.email}`, colored: false },
                      { text: RESUME_DATA.phone, colored: false },
                      { text: RESUME_DATA.linkedin, href: `https://${RESUME_DATA.linkedin}`, colored: true },
                      { text: RESUME_DATA.github, href: `https://${RESUME_DATA.github}`, colored: true },
                    ].map((item) => (
                      <span key={item.text} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem' }}>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: item.colored ? '#6366f1' : '#555',
                              textDecoration: 'underline',
                              textUnderlineOffset: '3px',
                            }}
                          >
                            {item.text}
                          </a>
                        ) : (
                          <span style={{ color: '#555' }}>{item.text}</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Photo */}
                <div style={{ width: '90px', height: '90px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, border: '1px solid #e5e5e5' }}>
                  <Image
                    src="/images/aditya-img-1.png"
                    alt="Aditya Kumar"
                    width={90}
                    height={90}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>

              </div>
            </div>

            {/* Body */}
            <div className="px-10 py-8 space-y-7">

              {/* Summary */}
              <Section title="Summary">
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.83rem', lineHeight: 1.7, color: '#444' }}>
                  {RESUME_DATA.summary}
                </p>
              </Section>

              {/* Skills */}
              <Section title="Technical Skills">
                <div className="space-y-1.5">
                  {Object.entries(RESUME_DATA.skills).map(([cat, val]) => (
                    <div key={cat} style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', lineHeight: 1.6 }}>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, color: '#0f0f0f', minWidth: '120px', flexShrink: 0 }}>
                        {cat}
                      </span>
                      <span style={{ fontFamily: 'Inter, sans-serif', color: '#555' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Experience */}
              <Section title="Experience">
                <div className="space-y-6">
                  {RESUME_DATA.experience.map((exp) => (
                    <div key={exp.company}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                        <div>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0f0f0f' }}>
                            {exp.role}
                          </span>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.83rem', color: '#6366f1', fontWeight: 500 }}>
                            {' — '}{exp.company}
                          </span>
                        </div>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#999', whiteSpace: 'nowrap' }}>
                          {exp.period}
                        </span>
                      </div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>
                        {exp.location}
                      </p>
                      <ul style={{ paddingLeft: '14px', margin: 0 }}>
                        {exp.points.map((pt, i) => (
                          <li key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', lineHeight: 1.7, color: '#444', marginBottom: '2px' }}>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Projects */}
              <Section title="Side Projects">
                <div className="space-y-4">
                  {RESUME_DATA.projects.map((p) => (
                    <div key={p.name}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '2px' }}>
                        <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0f0f0f' }}>
                          {p.name}
                        </span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#888' }}>
                          {p.tech}
                        </span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.68rem', color: '#bbb', marginLeft: 'auto' }}>
                          {p.year}
                        </span>
                      </div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', lineHeight: 1.7, color: '#444', margin: 0 }}>
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Education */}
              <Section title="Education">
                {RESUME_DATA.education.map((e) => (
                  <div key={e.school} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#0f0f0f', margin: 0 }}>
                        {e.degree}
                      </p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#666', margin: 0 }}>
                        {e.school}
                      </p>
                    </div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#999' }}>
                      {e.year}
                    </span>
                  </div>
                ))}
              </Section>

              {/* Achievements */}
              <Section title="Achievements">
                <ul style={{ paddingLeft: '14px', margin: 0 }}>
                  {RESUME_DATA.achievements.map((a, i) => (
                    <li key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', lineHeight: 1.8, color: '#444' }}>
                      {a}
                    </li>
                  ))}
                </ul>
              </Section>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0f0f0f', margin: 0 }}>
          {title}
        </h2>
        <div style={{ flex: 1, height: '1px', background: '#d4d4d4' }} />
      </div>
      {children}
    </div>
  );
}
