"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORK_ITEMS } from "@/utils/constants";

function sortByPeriod(items) {
  return [...items].sort((a, b) => {
    const parse = (s) => parseInt(s.split('—')[0].trim().replace('Present', '9999'));
    return parse(b.period) - parse(a.period);
  });
}

export default function Work({ sectionRef }) {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'job', label: 'Experience' },
    { id: 'project', label: 'Projects' },
  ];

  const jobs     = sortByPeriod(WORK_ITEMS.filter((w) => w.type === 'job'));
  const projects = sortByPeriod(WORK_ITEMS.filter((w) => w.type === 'project'));
  const filtered = activeTab === 'all'
    ? WORK_ITEMS
    : sortByPeriod(WORK_ITEMS.filter((w) => w.type === activeTab));

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 md:px-10"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <p
            className="font-mono text-xs tracking-[0.18em] uppercase mb-4"
            style={{ color: 'var(--accent)' }}
          >
            Work
          </p>
          <h2
            className="font-syne font-bold leading-tight tracking-tight mb-10"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}
          >
            Experience &amp; Projects
          </h2>
        </motion.div>

        {/* Tabs */}
        <div
          className="flex gap-1 mb-12 p-1 rounded-lg w-fit border"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-1.5 text-xs font-mono rounded-md transition-all duration-200"
              style={
                activeTab === tab.id
                  ? { background: 'var(--accent)', color: '#ffffff' }
                  : { color: 'var(--text-muted)' }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'all' ? (
              <>
                <GroupLabel label="Experience" />
                {jobs.map((item, i) => <WorkRow key={item.company + item.period} item={item} i={i} />)}
                <GroupLabel label="Projects" className="mt-14" />
                {projects.map((item, i) => <WorkRow key={item.company + item.period} item={item} i={i} />)}
              </>
            ) : (
              filtered.map((item, i) => <WorkRow key={item.company + item.period} item={item} i={i} />)
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

function GroupLabel({ label, className = '' }) {
  return (
    <p
      className={`font-mono text-xs tracking-[0.15em] uppercase mb-1 ${className}`}
      style={{ color: 'var(--text-muted)' }}
    >
      {label}
    </p>
  );
}

function WorkRow({ item, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, delay: i * 0.04 }}
      className="group"
    >
      <div
        className="md:grid md:grid-cols-[160px_1fr] gap-10 py-6 transition-colors duration-200"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        {/* Left: period + status */}
        <div className="flex flex-row md:flex-col gap-3 md:gap-2 items-center md:items-start mb-3 md:mb-0 pt-0.5">
          <p
            className="font-mono text-xs whitespace-nowrap tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            {item.period}
          </p>
          {item.status === 'discontinued' && (
            <span
              className="font-mono text-xs px-2 py-0.5 rounded border"
              style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}
            >
              discontinued
            </span>
          )}
        </div>

        {/* Right: content */}
        <div>
          <h3
            className="font-syne font-semibold text-base leading-snug mb-2 transition-colors duration-200"
            style={{ color: 'var(--text-primary)' }}
          >
            <span
              className="group-hover:underline underline-offset-2"
              style={{ textDecorationColor: 'var(--accent)' }}
            >
              {item.role}
            </span>
            <span className="mx-2 font-normal" style={{ color: 'var(--border)' }}>·</span>
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-normal transition-colors"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {item.company} ↗
              </a>
            ) : (
              <span className="font-normal" style={{ color: 'var(--text-secondary)' }}>
                {item.company}
              </span>
            )}
          </h3>

          <p
            className="text-sm leading-relaxed max-w-xl mb-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            {item.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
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
        </div>
      </div>
    </motion.div>
  );
}
