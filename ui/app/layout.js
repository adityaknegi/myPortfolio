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
