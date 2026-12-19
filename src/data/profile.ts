export interface ProfileHighlight {
  label: string
  value: string
  detail: string
}

export interface MultidisciplinaryPillar {
  title: string
  tag: string
  description: string
}

export const siteConfig = {
  brandName: 'moond.dev',
  fullName: 'Moond',
  primaryRole: 'Software Engineer, Game & Full-Stack Developer',
  roleHighlights: [
    'Web & Mobile Builder',
    'Roblox & Unity Game Dev',
    'Computer Vision Explorer',
  ],
  availabilityBadge: 'Open to Collaborations & Junior Engineering Roles',
  heroEyebrow: 'LOMBOK, IDN // WITA (UTC+8)',
  heroSubtitle:
    'Building practical web apps, puzzle games, and interactive tools — from browser games and 2D canvas editors to real-time schedules and Python computer vision experiments.',
  primaryCta: {
    label: 'View Projects',
    href: '#projects',
  },
  secondaryCta: {
    label: 'GitHub Profile',
    href: 'https://github.com/moondgame',
  },
  cvDownload: {
    label: 'Download CV',
    url: '/CV_Developer.pdf',
    fileName: 'Moond_CV.pdf',
  },
  media: {
    heroVideo: '/media/hero-ambient.webm',
    heroBackdrop: '/images/hero-backdrop.png',
    avatar: '/images/moond-avatar.png',
    logo: '/images/moond-logo.png',
  },
  profileCardFacts: [
    { label: 'Focus', value: 'Web Apps & Game Dev' },
    { label: 'Location', value: 'Lombok, IDN (WITA / UTC+8)' },
    { label: 'Public Repos', value: '15 Repositories on GitHub' },
    { label: 'Status', value: 'Active Builder & Student' },
  ],
  email: 'moondgame1@gmail.com',
  location: 'Lombok, Indonesia (WITA / UTC+8)',
  socials: {
    github: 'https://github.com/moondgame',
    linktree: 'https://moondgame.github.io/linktree-moond/',
  },
}

export const projectsSectionData = {
  sectionTag: '01 // FEATURED PROJECTS',
  sectionTitle: 'Selected work you can inspect and try.',
  sectionSubtitle:
    'Live web apps, playable puzzle builds, and open-source tools. Click any card to browse screenshots and explore its architecture.',
  emptyState: 'No projects found in this category.',
}

export const aboutData = {
  sectionTag: '02 // ABOUT',
  sectionTitle: 'From 3D design roots to building real software.',
  sectionSubtitle:
    'A clear look at my background, what I build, and measurable outcomes across shipped projects.',
  bioCard: {
    eyebrow: 'BACKGROUND & APPROACH',
    headline: 'Combining visual structure with practical, user-focused software.',
    paragraphs: [
      'My background spans 3D modeling, game design (Roblox Studio & Unity), and full-stack web development. I enjoy turning ideas into clean interfaces that people can open and use right away.',
      'Across recent projects, I have shipped an offline-capable puzzle game for web and Android, a real-time university schedule synced with Firebase Firestore, a 2D bouquet canvas editor, and Python hand-tracking camera filters.',
    ],
    tags: ['3D & UI Design', 'Web & PWA Apps', 'Game Mechanics'],
  },
  highlights: [
    {
      label: 'SHIPPED DEMOS',
      value: '4 Live Sites',
      detail: 'Blox Blast, Pasarku, Jadwal Kuliah, and Linktree Moond',
    },
    {
      label: 'GAME & PWA',
      value: 'Web + APK',
      detail: 'Blox Blast Mini runs offline via Service Worker & Android build',
    },
    {
      label: 'DATA SYNC',
      value: 'Real-Time',
      detail: 'Firebase Firestore & Supabase integrations across live apps',
    },
  ] satisfies ProfileHighlight[],
  pillars: [
    {
      title: 'Web & App Development',
      tag: 'REACT // TYPESCRIPT // FIREBASE',
      description:
        'Building responsive single-page apps, offline PWAs, and real-time tools using React, TypeScript, Tailwind CSS, and cloud databases.',
    },
    {
      title: 'Game Development',
      tag: 'ROBLOX // UNITY // WEB GAMES',
      description:
        'Designing gameplay loops, scoring systems, and UI flows in Roblox Studio (Luau), Unity (C#), and browser JavaScript.',
    },
    {
      title: 'Automation & Vision',
      tag: 'PYTHON // OPENCV // ESP32',
      description:
        'Prototyping webcam hand-tracking filters with OpenCV & MediaPipe alongside hardware experiments on ESP32.',
    },
  ] satisfies MultidisciplinaryPillar[],
}

export const contactData = {
  sectionTag: '03 // CONTACT',
  sectionTitle: 'Get in touch.',
  sectionSubtitle:
    'Open to software engineering internships, freelance web or game projects, and technical collaborations.',
  directEmailLabel: 'DIRECT EMAIL',
  copyButtonLabel: 'Copy Email',
  copiedButtonLabel: 'Copied!',
  responseNote: 'Based in Lombok, Indonesia (WITA / UTC+8) — typically replies within 24 hours.',
  form: {
    nameLabel: 'Your Name',
    namePlaceholder: 'Alex Mercer',
    emailLabel: 'Email Address',
    emailPlaceholder: 'alex@example.com',
    topicLabel: 'Project / Inquiry Scope',
    topics: [
      'Web / App Development',
      'Roblox Studio / Unity / Web Game',
      'Automation / Computer Vision Prototype',
      'General Collaboration',
    ],
    messageLabel: 'Message',
    messagePlaceholder:
      'Tell me about your project, timeline, or how we can work together...',
    submitLabel: 'Send Message',
    submittingLabel: 'Sending...',
    successToastTitle: 'Message sent',
    successToastDescription:
      'Thank you! Your message was delivered and I will reply to your email soon.',
    errorToastTitle: 'Could not deliver automatically',
    errorToastDescription:
      'Please email moondgame1@gmail.com directly or use the mail app link below.',
  },
  footer: {
    tagline: 'Built with React, TypeScript, Tailwind CSS & Framer Motion.',
    copyright: `© ${new Date().getFullYear()} Moond. All rights reserved.`,
  },
}
