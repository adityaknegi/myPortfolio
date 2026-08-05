"use client";

import { motion } from "framer-motion";
import { TECH_STACK } from "@/utils/constants";

const SERVICES = [
  {
    title: "API & Backend",
    desc: "REST & GraphQL APIs, microservices architecture, auth systems, and database design that scales.",
  },
  {
    title: "Full Stack",
    desc: "End-to-end web applications with React/Next.js frontends backed by robust server-side logic.",
  },
  {
    title: "Data & ML",
    desc: "Pipeline design, model deployment, and data engineering for analytics-heavy products.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  viewport: { once: true },
});

export default function About({ sectionRef }) {
  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 md:px-10"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div {...fadeUp()}>
          <p
            className="font-mono text-xs tracking-[0.18em] uppercase mb-4"
            style={{ color: 'var(--accent)' }}
          >
            About
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-14"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}
          >
            Building things that matter
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">

          {/* Left: Bio + Stack */}
          <motion.div {...fadeUp(0.1)} className="space-y-5">
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I'm a backend-focused engineer with 5+ years of experience building
              production-grade systems. I've worked across the full stack —
              from Django APIs and Node.js services to React/Next.js frontends —
              but my core strength is in the server side.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Currently freelancing — helping startups and businesses ship reliable
              software fast. I also build my own products; a handful have reached
              paying users. Open to full-time roles where I can own large technical
              problems end-to-end.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              When I'm not building software, I'm hiking or competing in ML challenges
              on Kaggle — where I've earned two silver medals.
            </p>

            {/* Stack */}
            <div className="pt-6">
              <p
                className="font-mono text-xs tracking-[0.15em] uppercase mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-3 py-1 rounded-full border"
                    style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)', background: 'var(--bg-subtle)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Services */}
          <div className="space-y-4">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp(0.1 + i * 0.08)}
                className="group p-6 rounded-xl border transition-all duration-300"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.background = 'var(--bg-subtle)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.background = 'var(--bg-surface)';
                }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="font-mono text-xs mt-0.5 shrink-0 tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3
                      className="font-syne font-semibold text-sm mb-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
