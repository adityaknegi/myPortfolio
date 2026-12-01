import React from 'react'
import "../styles/globals.css";

export const metadata = {
  title: 'Aditya Kumar — Senior Software Engineer',
  description: 'Backend-focused software engineer building SaaS products and AI applications end to end: APIs, databases, LLM integrations, and deployment.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Web fonts. Loaded here because the CSS @import was dropped from the production build. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300..600;1,14..32,300..400&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        {/* Theme initialization script - runs before hydration to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})();`,
          }}
          suppressHydrationWarning
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
