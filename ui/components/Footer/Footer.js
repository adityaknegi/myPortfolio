"use client";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6 md:px-10"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Aditya Kumar
        </p>
        <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          Built with Next.js
        </p>
      </div>
    </footer>
  );
}
