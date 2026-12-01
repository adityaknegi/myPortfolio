"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EXPERIMENTS } from "@/utils/constants";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
  viewport: { once: true },
});

export default function Experiments({ sectionRef }) {
  return (
    <section
      id="experiments"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 md:px-10"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto">

        <motion.div {...fadeUp()}>
          <p
            className="font-mono text-xs tracking-[0.18em] uppercase mb-4"
            style={{ color: 'var(--accent)' }}
          >
            Experiments
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-4"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}
          >
            Things I built for fun
          </h2>
          <p className="text-base leading-relaxed max-w-md mb-12" style={{ color: 'var(--text-secondary)' }}>
            Small interactive pieces that live on their own pages. Best on a desktop with sound on.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {EXPERIMENTS.map((exp, i) => (
            <motion.div key={exp.href} {...fadeUp(0.05 * i)}>
              <Link
                href={exp.href}
                className="group block h-full p-6 rounded-xl border transition-colors duration-200"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-surface)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3
                    className="font-syne font-semibold text-base leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.title}
                  </h3>
                  <span
                    className="font-mono text-xs transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-0.5 rounded border"
                      style={{
                        color: 'var(--text-muted)',
                        borderColor: 'var(--border)',
                        background: 'var(--bg-subtle)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
