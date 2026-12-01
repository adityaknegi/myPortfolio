export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

// Interactive side projects that live on their own routes (no longer listed on the home page).
export const EXPERIMENTS = [
  {
    title: 'Looking at the sky',
    href: '/looking-at-sky',
    description:
      'Open your eyes to a night sky rendered in WebGL: a star dome with a Milky Way band, a glowing moon, shooting stars, and generated ambient sound.',
    tech: ['Three.js', 'GLSL', 'Web Audio'],
  },
  {
    title: 'Exploration',
    href: '/exploration',
    description:
      'A warp-speed starfield you can steer. Scroll to change speed, double-tap to boost.',
    tech: ['Three.js', 'React Three Fiber'],
  },
  {
    title: 'Moon Mission',
    href: '/moon-mission',
    description:
      'Fly from Earth to the Moon and back, dodging debris across four difficulty levels, with a leaderboard.',
    tech: ['Canvas 2D', 'Supabase'],
  },
  {
    title: 'Survival Arena',
    href: '/survival-arena',
    description:
      'Top-down arena survival: dodge hazards, collect fruit, chain combos, and pick from eight characters.',
    tech: ['Canvas 2D', 'Supabase'],
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/adityaknegi', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/negi1/', icon: 'linkedin' },
  { label: 'Kaggle', href: 'https://www.kaggle.com/negi009', icon: 'kaggle' },
];

// The first six are shown in the hero; the full list is shown in About.
export const TECH_STACK = [
  'TypeScript', 'Node.js', 'Python', 'PostgreSQL',
  'Next.js', 'Django', 'AWS', 'Docker', 'LLMs', 'Supabase',
  'JavaScript', 'Express.js', 'React', 'Render',
];

export const HERO_STATS = [
  { value: '5+ years', label: 'building production systems' },
  { value: 'Multiple products', label: 'shipped for clients since 2024' },
  { value: '2 silver medals', label: 'on Kaggle, top 3% in both' },
  { value: '24 hours', label: 'typical reply time' },
];

export const CURRENT_PROJECT = {
  name: 'MarketingWhere',
  href: 'https://marketingwhere.com/',
  linkLabel: 'marketingwhere.com',
  description:
    "A marketing tool for founders and indie hackers. Paste your URL and it finds the subreddits, Facebook groups, YouTube creators and search terms that fit your product, then gives you a weekly ranked list of actions with drafts you approve. I'm building it together with a friend.",
};

export const EXPERIENCE = [
  {
    period: 'Jun 2024 — Present',
    role: 'Senior Full Stack Developer',
    company: 'UniqueSide.io',
    description:
      'Own multiple client projects end to end: requirements, feasibility, timelines, tech stack, MVP build, deployment, and ongoing maintenance. Manage production infrastructure on Render, Supabase, and AWS. Selected projects:',
    highlights: [
      {
        name: 'Screenplayer.ai',
        text: 'backend audio-generation pipeline that parses screenplays and generates full audio readings with ElevenLabs AI voices.',
      },
      {
        name: 'ValidateMySaaS',
        text: 'backend APIs and an agent-style LLM workflow producing structured competitor analysis reports for SaaS founders.',
      },
      {
        name: 'Vaga.ai',
        text: 'LLM-based translation of PDFs, HTML pages, and other formats while preserving structure.',
      },
    ],
    tech: ['TypeScript', 'Node.js', 'Next.js', 'PostgreSQL', 'AWS', 'Python', 'LLMs', 'ElevenLabs'],
  },
  {
    period: 'May 2021 — May 2024',
    role: 'Full Stack Developer',
    company: 'Napses Technologies',
    description:
      'Primary developer on Lissun (lissun.app), an online mental-health platform. Built therapy session booking, one-to-one chat, video-call sessions, content modules, and admin panel. Designed the PostgreSQL schema and API architecture. Also built Sunshine, a child-focused product on the same system. Mentored junior developers and set up CI/CD pipelines.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Angular', 'AWS'],
  },
  {
    period: 'Oct 2020 — Apr 2021',
    role: 'Associate Software Engineer',
    company: 'Knitter',
    description:
      'Django backend development: REST API design, query optimisation, and Redis caching. Improved slow API endpoints and built a proof-of-concept for real-time chat integration.',
    tech: ['Python', 'Django', 'PostgreSQL', 'Redis'],
  },
];

export const SIDE_PROJECTS = [
  {
    name: 'FocusWall',
    meta: '2026',
    description:
      'Chrome extension that blocks distracting websites and makes unblocking a decision instead of a reflex: timed breaks that re-lock, blocking hours, and an optional PIN. No account and no server; everything stays on the device.',
    tech: ['Chrome Extension'],
    link: {
      label: 'Chrome Web Store',
      href: 'https://chromewebstore.google.com/detail/focuswall/loedhnjlfpkpafhmlhndkooapcaljbfo',
    },
  },
  {
    name: 'MemePe',
    meta: '2025',
    description:
      'AI tool for creating brand-related memes. Designed, built, and deployed solo, including the LLM-based meme generation flow.',
    tech: ['Next.js', 'TypeScript', 'AI/LLM'],
  },
  {
    name: 'BoringLead',
    meta: '2024',
    description:
      'Lead-generation tool: professional email lookup by job title, company, or location, with bulk search and CSV export. Generated $600+ in revenue.',
    tech: ['Next.js', 'TypeScript', 'Python', 'PostgreSQL'],
  },
  {
    name: 'WeeklyAPI',
    meta: '2024',
    description:
      'Collection of 50+ free web tools (SEO checkers, image editors, and more) shipped on a single platform.',
    tech: ['Next.js', 'TypeScript', 'Node.js'],
  },
  {
    name: 'MoneyFit.io',
    meta: '2020 — 2021',
    description:
      'Multi-asset portfolio tracking and management platform covering mutual funds, stocks, crypto, fixed deposits, recurring deposits, gold, and silver, with real-time portfolio updates and no passwords asked for.',
    tech: [],
  },
  {
    name: 'Kaggle',
    tag: 'Achievements',
    meta: '2019 — 2020',
    description:
      'Two Silver Medals, top 3% in both: Data Science Bowl 2019 (Rank 75 / 3,497) and ASHRAE Great Energy Predictor III (Rank 88 / 3,614). Built custom model ensembles and feature engineering pipelines.',
    tech: ['Python', 'Machine Learning', 'Deep Learning'],
    link: { label: 'Kaggle profile', href: 'https://www.kaggle.com/negi009' },
  },
];

export const RESUME_DATA = {
  name: 'Aditya Kumar',
  phone: '+91-9805846331',
  email: 'adityaknegi@gmail.com',
  linkedin: 'linkedin.com/in/negi1',
  github: 'github.com/adityaknegi',
  summary:
    'Software Engineer with 5+ years of experience building SaaS products and AI applications, focused on backend systems in TypeScript, Node.js, Python, and PostgreSQL. Experienced in taking products end to end — breaking down requirements, designing APIs and database schemas, integrating LLMs and AI agent workflows, and deploying and maintaining systems on AWS, Render, and Supabase.',
  skills: {
    'Languages': 'TypeScript, JavaScript, Python',
    'Backend': 'Node.js, Express.js, Django, REST API design, background jobs & pipelines',
    'AI': 'LLM integrations (OpenAI APIs), AI agent workflows, AI voice generation (ElevenLabs), prompt design',
    'Frontend': 'Next.js, React',
    'Database': 'PostgreSQL — schema design, query optimisation',
    'Cloud & DevOps': 'AWS (S3, CloudWatch, EC2), Render, Supabase, Docker, Git, CI/CD',
  },
  experience: [
    {
      role: 'Senior Full Stack Developer',
      company: 'UniqueSide.io',
      location: 'Remote',
      period: 'Jun 2024 – Present',
      points: [
        'Own client projects end to end: requirements, feasibility, timelines, tech stack, MVP build, deployment, and ongoing maintenance.',
        'Built the backend audio-generation pipeline for Screenplayer.ai — parses screenplays and generates full audio readings using AI voices (ElevenLabs), handling multi-step generation, storage, and delivery.',
        'Built the backend APIs and AI report-generation service for ValidateMySaaS — agent-style LLM workflow producing structured competitor analysis reports for SaaS founders.',
        'Developed multilingual translation features for Vaga.ai — LLM-based translation of PDFs, HTML pages, and other formats while preserving structure.',
        'Manage production infrastructure on Render, Supabase, and AWS (S3, CloudWatch).',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Napses Technologies Pvt. Ltd.',
      location: 'Bengaluru, India',
      period: 'May 2021 – May 2024',
      points: [
        'Primary developer on Lissun (lissun.app) — therapy booking, one-to-one chat (SDK integration), video-call sessions, content module, and admin panel.',
        'Extended the platform with Sunshine, a child-focused product on the same system.',
        'Made core technical decisions: API design, PostgreSQL schema, and integration architecture for chat and video.',
        'Resolved slow-query issues through optimisation and indexing; set up CI/CD pipelines and mentored junior developers.',
      ],
    },
    {
      role: 'Associate Software Engineer',
      company: 'Knitter',
      location: 'India',
      period: 'Oct 2020 – Apr 2021',
      points: [
        'Django backend services — improved slow API endpoints through query optimisation and Redis caching.',
        'Built a proof-of-concept real-time chat integration.',
      ],
    },
  ],
  projects: [
    {
      name: 'MarketingWhere',
      tech: 'marketingwhere.com',
      year: '2026 – Present',
      description: 'Marketing tool for founders and indie hackers — finds the subreddits, Facebook groups, YouTube creators, and search terms that fit a product, then produces a weekly ranked list of actions with drafts to approve. Building it together with a friend.',
    },
    {
      name: 'MemePe',
      tech: 'Next.js, TypeScript, AI/LLM',
      year: '2025',
      description: 'AI tool for creating brand-related memes. Designed, built, and deployed solo, including the LLM-based meme generation flow.',
    },
    {
      name: 'BoringLead',
      tech: 'Next.js, TypeScript, Python, PostgreSQL',
      year: '2024',
      description: 'Lead-generation tool — professional email lookup by job title, company, or location with bulk search and CSV export. Generated $600+ in revenue.',
    },
    {
      name: 'WeeklyAPI',
      tech: 'Next.js, TypeScript, Node.js',
      year: '2024',
      description: 'Collection of 50+ free web tools (SEO checkers, image editors, and more) shipped on a single platform.',
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science and Engineering',
      school: 'National Institute of Technology, Karnataka',
      year: '2013 – 2017',
    },
  ],
  achievements: [
    'Kaggle Data Science Bowl 2019 — Silver Medal, Top 3% (Rank 75 / 3,497)',
    'Kaggle ASHRAE Great Energy Predictor III — Silver Medal, Top 3% (Rank 88 / 3,614)',
  ],
};
