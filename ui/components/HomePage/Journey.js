"use client";

import { motion } from "framer-motion";
import { CURRENT_PROJECT, EXPERIENCE, SIDE_PROJECTS } from "@/utils/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  viewport: { once: true },
});

const ArrowIcon = ({ size = 16 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const hoverTo = (color, rest) => ({
  onMouseEnter: (e) => { e.currentTarget.style.color = color; },
  onMouseLeave: (e) => { e.currentTarget.style.color = rest; },
});

export default function Work({ sectionRef }) {
  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 md:px-10"
      style={{
        background: 'var(--bg-subtle)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div {...fadeUp()}>
          <p
            className="font-mono text-xs tracking-[0.18em] uppercase mb-4"
            style={{ color: 'var(--accent)' }}
          >
            Work
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-14"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Experience &amp; Projects
          </h2>
        </motion.div>

        {/* Experience */}
        <div style={{ borderBottom: '1px solid var(--border)' }}>
          {EXPERIENCE.map((job, i) => (
            <motion.article
              key={job.company}
              {...fadeUp(0.05 * i)}
              className="md:grid md:grid-cols-[200px_1fr] gap-12 py-9"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <p
                className="font-mono text-[13px] whitespace-nowrap tabular-nums mb-3 md:mb-0 md:pt-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {job.period}
              </p>
              <div className="min-w-0">
                <h3
                  className="font-syne font-semibold text-xl sm:text-[22px] leading-snug mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {job.role}{' '}
                  <span className="font-medium" style={{ color: 'var(--text-muted)' }}>at {job.company}</span>
                </h3>
                <p className="text-[15px] leading-relaxed max-w-2xl mb-3" style={{ color: 'var(--text-secondary)' }}>
                  {job.description}
                </p>
                {job.highlights && (
                  <ul className="list-none p-0 m-0 mb-3 max-w-2xl space-y-2">
                    {job.highlights.map((h) => (
                      <li key={h.name} className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{h.name}</span>
                        {' · '}
                        {h.text}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="font-mono text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {job.tech.join(' · ')}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Side projects */}
        <h3
          className="font-mono font-medium text-xs tracking-[0.14em] uppercase mt-16 mb-6"
          style={{ color: 'var(--text-muted)' }}
        >
          Side Projects
        </h3>
        {/* Current personal project */}
        <motion.article
          {...fadeUp()}
          className="mb-4 p-6 sm:p-8 rounded-xl border flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-12"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
        >
          <div className="min-w-0">
            <p
              className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] uppercase mb-3"
              style={{ color: 'var(--accent)' }}
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full shrink-0" style={{ background: 'var(--status)' }} />
              Currently building
            </p>
            <h4
              className="font-syne font-bold text-2xl sm:text-[28px] leading-tight mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {CURRENT_PROJECT.name}
            </h4>
            <p className="text-[15px] leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {CURRENT_PROJECT.description}
            </p>
          </div>
          <a
            href={CURRENT_PROJECT.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 shrink-0 min-h-12 px-5 rounded-lg border text-[15px] font-medium transition-colors duration-200"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)', textDecoration: 'none' }}
            {...hoverTo('var(--accent)', 'var(--text-primary)')}
          >
            {CURRENT_PROJECT.linkLabel}
            <ArrowIcon />
          </a>
        </motion.article>

        <div className="grid sm:grid-cols-2 gap-4">
          {SIDE_PROJECTS.map((project, i) => (
            <motion.article
              key={project.name}
              {...fadeUp(0.05 * i)}
              className="p-6 sm:p-7 rounded-xl border flex flex-col gap-3"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-syne font-semibold text-xl" style={{ color: 'var(--text-primary)' }}>
                  {project.name}
                  {project.tag && (
                    <span className="font-medium text-[15px]" style={{ color: 'var(--text-muted)' }}> · {project.tag}</span>
                  )}
                </h4>
                <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {project.meta}
                </span>
              </div>
              <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="font-mono text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {project.tech.join(' · ')}
                </span>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-11 text-sm transition-colors duration-200"
                    style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                    {...hoverTo('var(--accent)', 'var(--text-secondary)')}
                  >
                    {project.link.label}
                    <ArrowIcon size={14} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
