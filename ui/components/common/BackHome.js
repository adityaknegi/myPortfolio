"use client";

import Link from "next/link";

// Small fixed "back to portfolio" link for the full-screen experiment routes.
// `label` is the route name shown next to the arrow, e.g. "/looking-at-sky".
export default function BackHome({ label, className = '' }) {
  return (
    <div className={`fixed left-6 top-6 z-50 flex items-center gap-3 ${className}`}>
      <Link
        href="/#experiments"
        className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
        style={{ textDecoration: 'none' }}
        aria-label="Back to portfolio"
      >
        ← aditya
      </Link>
      {label && (
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/30" aria-hidden="true">
          {label}
        </span>
      )}
    </div>
  );
}
