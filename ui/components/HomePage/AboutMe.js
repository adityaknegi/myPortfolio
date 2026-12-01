"use client";

import { motion } from "framer-motion";
import { TECH_STACK } from "@/utils/constants";

const SERVICES = [
  {
    title: "Backend & APIs",
    desc: "Node.js, Express.js and Django services, REST API design, background jobs and pipelines, and PostgreSQL schema design and query optimisation.",
  },
  {
    title: "AI & LLM integrations",
    desc: "LLM integrations with OpenAI APIs, AI agent workflows, AI voice generation with ElevenLabs, and prompt design.",
  },
  {
    title: "Full stack & deployment",
    desc: "Next.js and React frontends, deployed and maintained on AWS, Render and Supabase with Docker and CI/CD.",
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
              I'm a software engineer with 5+ years of experience building SaaS products and AI applications, focused on backend systems in TypeScript, Node.js, Python, and PostgreSQL. I've worked across the full stack, but my core strength is the server side.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I take products end to end: breaking down requirements, designing APIs and database schemas, integrating LLMs and AI agent workflows, and deploying and maintaining systems on AWS, Render, and Supabase. I also build my own products; a handful have reached paying users.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              When I'm not building software, I enjoy hiking and exploring new technologies.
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

            {/* Education */}
            <div className="pt-4">
              <p
                className="font-mono text-xs tracking-[0.15em] uppercase mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Education
              </p>
              <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                B.Tech, Computer Science and Engineering · National Institute of Technology, Karnataka · 2013 – 2017
              </p>
            </div>
          </motion.div>

          {/* Right: Services */}
          <div style={{ borderBottom: '1px solid var(--border)' }}>
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp(0.1 + i * 0.08)}
                className="py-6"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <div className="flex items-start gap-6">
                  <span
                    className="font-mono text-[13px] mt-1 shrink-0 tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3
                      className="font-syne font-semibold text-xl mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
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
