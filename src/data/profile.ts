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
  roles: ['Software Engineer', 'Game Developer', 'Full-Stack Builder'],
  availabilityBadge: 'Open for Engineering & Game Dev Collaborations',
  heroEyebrow: 'SYSTEMS // 3D WORLDS // FULL-STACK',
  heroHeadlinePrefix: 'Engineering',
  heroSubtitle:
    'Bridging architectural 3D design thinking with high-throughput software systems — from deterministic Roblox & Unity game loops to scalable full-stack platforms and edge hardware automation.',
  primaryCta: {
    label: 'Explore Projects',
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
  },
  telemetryStream: [
    'roblox.luau :: ECS_TICK 60.0Hz',
    'react.konva :: STAGE_RENDER 16ms',
    'opencv.mp   :: PORTAL_FPS 60',
    'vite.build  :: BUNDLE_OK 1.1s',
  ],
  email: 'moondgame1@gmail.com',
  location: 'Indonesia (UTC+7)',
  socials: {
    github: 'https://github.com/moondgame',
    linktree: 'https://moondgame.github.io/linktree-moond/',
  },
}

export const aboutData = {
  sectionTag: '01 // ABOUT & CAPABILITIES',
  sectionTitle: 'Spatial precision meets production engineering.',
  sectionSubtitle:
    'A bento overview of multidisciplinary roots, engineering craft, and core technical stack.',
  bioCard: {
    eyebrow: 'MULTIDISCIPLINARY BACKGROUND',
    headline: 'From Architectural & 3D Spatial Design to Full-Stack Software Engineering.',
    paragraphs: [
      'Started in architectural visualization and 3D spatial modeling — learning how lighting, structural constraints, and human ergonomics shape an environment.',
      'Today I channel that same spatial rigor into deterministic game mechanics in Roblox Studio & Unity, resilient web & mobile backends, and real-time computer vision / ESP32 hardware pipelines.',
    ],
    tags: ['3D Spatial Thinking', 'Deterministic Loops', 'Clean Architecture'],
  },
  highlights: [
    {
      label: 'ENGINE RUNTIME',
      value: '60 FPS',
      detail: 'Frame-budgeted Luau ECS & Unity URP pipelines',
    },
    {
      label: 'FULL-STACK',
      value: 'End-to-End',
      detail: 'Next.js, Flutter, FastAPI & Supabase Realtime',
    },
    {
      label: 'EDGE & VISION',
      value: '< 15ms',
      detail: 'OpenCV inference & ESP32 MQTT telemetry',
    },
  ] satisfies ProfileHighlight[],
  pillars: [
    {
      title: 'Game Systems & Worlds',
      tag: 'ROBLOX // UNITY',
      description:
        'Authoritative server netcode, parallel Luau task scheduling, custom URP shaders, and procedural geometry.',
    },
    {
      title: 'Product & Cloud Stack',
      tag: 'WEB // MOBILE',
      description:
        'Type-safe React/Next.js interfaces, offline-first Flutter/Kotlin apps, and async Python FastAPI microservices.',
    },
    {
      title: 'Physical Computing',
      tag: 'CV // IOT',
      description:
        'Real-time OpenCV inspection streams paired with low-power ESP32-S3 sensor nodes and hardware actuation.',
    },
  ] satisfies MultidisciplinaryPillar[],
}

export const projectsSectionData = {
  sectionTag: '02 // FEATURED WORK',
  sectionTitle: 'Selected builds across engines, cloud, and hardware.',
  sectionSubtitle:
    'Filter by discipline or click any project card to inspect core features and system architecture.',
  emptyState: 'No projects found in this category yet.',
}

export const contactData = {
  sectionTag: '03 // INITIATE CONTACT',
  sectionTitle: "Let's build something resilient.",
  sectionSubtitle:
    'Available for software engineering roles, Roblox/Unity technical consulting, or full-stack product builds.',
  directEmailLabel: 'DIRECT EMAIL',
  copyButtonLabel: 'Copy Email',
  copiedButtonLabel: 'Copied!',
  responseNote: 'Typical response latency: < 24 hours',
  form: {
    nameLabel: 'Your Name',
    namePlaceholder: 'Alex Mercer',
    emailLabel: 'Email Address',
    emailPlaceholder: 'alex@studio.dev',
    topicLabel: 'Project / Inquiry Scope',
    topics: [
      'Full-Stack Web / Mobile App',
      'Roblox Studio / Unity Game Dev',
      'Automation / Computer Vision / IoT',
      'Engineering Collaboration',
    ],
    messageLabel: 'Message',
    messagePlaceholder:
      'Share your timeline, technical stack, or what we are building together...',
    submitLabel: 'Send Transmission',
    submittingLabel: 'Sending...',
    successToastTitle: 'Message sent successfully',
    successToastDescription:
      'Thanks for reaching out! Your inquiry has been logged and I will reply shortly.',
  },
  footer: {
    tagline: 'Crafted with React, TypeScript, Tailwind CSS & Framer Motion.',
    copyright: `© ${new Date().getFullYear()} Moond. All systems operational.`,
  },
}
