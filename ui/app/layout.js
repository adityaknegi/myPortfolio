import React from 'react'
import "../styles/globals.css";

export const metadata = {
  title: 'Aditya Kumar — Backend Engineer',
  description: 'Senior backend engineer specializing in scalable APIs, distributed systems, and full-stack development.',
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
