export type ProjectCategory = 'All' | 'Game Dev' | 'Web & App' | 'Automation'

export interface ArchitectureLayer {
  name: string
  stack: string
  detail: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  year: string
  tagline: string
  description: string
  thumbnail: string
  /** Optional MP4/WebM URL for interactive hover/modal video preview */
  videoUrl?: string
  technologies: string[]
  liveUrl: string
  liveLabel: 'Play Demo' | 'Live Demo'
  sourceUrl: string
  metrics: ProjectMetric[]
  features: string[]
  architecture: {
    summary: string
    layers: ArchitectureLayer[]
  }
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Game Dev',
  'Web & App',
  'Automation',
]

export const projects: ProjectItem[] = [
  {
    id: 'blox-blast',
    title: 'Blox Blast Mini',
    category: 'Game Dev',
    year: '2026',
    tagline: 'Block puzzle game for Web, Offline PWA, and Android APK',
    description:
      'Modular block-puzzle game built with vanilla JavaScript, offline Service Worker caching, bilingual ID/EN localization, and Supabase online leaderboard integration.',
    thumbnail: '/projects/blox-blast.svg',
    videoUrl: '/media/blox-blast-preview.webm',
    technologies: ['JavaScript', 'PWA / Service Worker', 'Supabase', 'Android', 'Web Audio'],
    liveUrl: 'https://moondgame.github.io/blox-blast/',
    liveLabel: 'Play Demo',
    sourceUrl: 'https://github.com/moondgame/blox-blast',
    metrics: [
      { label: 'Platform', value: 'Web + APK' },
      { label: 'Offline Mode', value: 'PWA Ready' },
      { label: 'Languages', value: 'ID / EN' },
    ],
    features: [
      'Modular game engine splitting board logic, HUD, effects, powerups, levels, and move validation.',
      'Offline-capable Progressive Web App via sw.js and manifest.json alongside an Android project build.',
      'Signed local save validation (security.js) paired with Supabase SQL leaderboard & online config.',
      'Built-in audio synthesizer, haptics, skins, and bilingual Indonesian/English translation layer.',
    ],
    architecture: {
      summary:
        'Layered browser-first game architecture separating pure board state, UI rendering, save security, and optional Supabase online sync.',
      layers: [
        {
          name: 'Core Board & Rules',
          stack: 'board.js + moves.js + config.js',
          detail: 'Handles grid placement, line clears, level progression, and block definitions.',
        },
        {
          name: 'State & Save Security',
          stack: 'state.js + storage.js + security.js',
          detail: 'Persists player progress locally with signature verification against tampering.',
        },
        {
          name: 'Offline & Cloud Sync',
          stack: 'sw.js + Supabase SQL',
          detail: 'Serves assets offline as a PWA while syncing online scores via Supabase.',
        },
      ],
    },
  },
  {
    id: 'pita-and-petal',
    title: 'Pita & Petal',
    category: 'Web & App',
    year: '2026',
    tagline: 'Interactive 2D bouquet designer built with React-Konva',
    description:
      'Interactive web studio for designing custom flower bouquets on a 2D canvas with transform physics, persistent IndexedDB storage, and Zustand state stores.',
    thumbnail: '/projects/pita-petal.svg',
    videoUrl: '/media/pita-petal-preview.webm',
    technologies: ['React 19', 'TypeScript', 'React-Konva', 'Zustand', 'Tailwind CSS'],
    liveUrl: 'https://github.com/moondgame/Pita-and-Petal',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/Pita-and-Petal',
    metrics: [
      { label: 'Canvas Engine', value: 'Konva 2D' },
      { label: 'State Store', value: 'Zustand' },
      { label: 'Local Storage', value: 'IndexedDB' },
    ],
    features: [
      '2D interactive canvas editor powered by Konva & React-Konva with transform manipulation.',
      'Multi-store Zustand state management separating app, catalog, and editor state cleanly.',
      'Client-side IndexedDB (idb) persistence for saving custom bouquet designs locally.',
      'Deep-linkable templates via React Router paired with Framer Motion micro-interactions.',
    ],
    architecture: {
      summary:
        'Type-safe Vite + React 19 single-page editor combining declarative React UI with a GPU-accelerated Konva 2D stage.',
      layers: [
        {
          name: 'Interactive 2D Stage',
          stack: 'React-Konva + use-image',
          detail: 'Renders layered stems, ribbons, and transforms with smooth pointer manipulation.',
        },
        {
          name: 'Modular State Layer',
          stack: 'Zustand (App / Catalog / Editor)',
          detail: 'Coordinates selection, undoable canvas actions, and catalog filtering.',
        },
        {
          name: 'Persistence & Routing',
          stack: 'IndexedDB (idb) + React Router',
          detail: 'Stores user creations offline in the browser and supports template deep links.',
        },
      ],
    },
  },
  {
    id: 'retrolens-trenn',
    title: 'Retrolens (trenn)',
    category: 'Automation',
    year: '2026',
    tagline: 'Real-time webcam hand-tracking filter & portal app',
    description:
      'Interactive computer vision camera pipeline using Python, OpenCV, and MediaPipe hand landmarks to create finger-controlled visual portals with 11 real-time filters.',
    thumbnail: '/projects/retrolens-cv.svg',
    videoUrl: '/media/retrolens-preview.webm',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'TFLite'],
    liveUrl: 'https://github.com/moondgame/trenn',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/trenn',
    metrics: [
      { label: 'Vision Model', value: 'MediaPipe' },
      { label: 'Filter Modes', value: '11 Effects' },
      { label: 'Input Source', value: 'Live Webcam' },
    ],
    features: [
      'Real-time hand landmark detection using MediaPipe hand_landmarker.task model.',
      'Interactive finger-drawn portal region applying live shader-like OpenCV image effects.',
      'Includes 11 visual modes: Mono, Dual-Tone, Pixelate, Invert, Sepia, Blur, Thermal, Sketch, Glitch, Neon, and Galaxy.',
      'On-device selfie segmentation support via bundled selfie_segmenter.tflite model.',
    ],
    architecture: {
      summary:
        'Local Python computer-vision loop pairing MediaPipe inference models with vectorized OpenCV and NumPy frame compositing.',
      layers: [
        {
          name: 'Camera Frame Pipeline',
          stack: 'OpenCV VideoCapture',
          detail: 'Captures and normalizes live webcam frames with minimal per-frame latency.',
        },
        {
          name: 'Hand & Mask Inference',
          stack: 'MediaPipe HandLandmarker + TFLite',
          detail: 'Tracks finger coordinates to dynamically shape and move the portal region.',
        },
        {
          name: 'Effect Compositor',
          stack: 'NumPy + OpenCV Filters',
          detail: 'Applies selected retro/glitch/thermal filters strictly inside the tracked portal.',
        },
      ],
    },
  },
  {
    id: 'pasarku',
    title: 'Pasarku',
    category: 'Web & App',
    year: '2026',
    tagline: 'Modern React + Vite marketplace web application',
    description:
      'Responsive storefront and marketplace web application built with React and Vite, deployed live on Vercel for fast browsing and product discovery.',
    thumbnail: '/projects/pasarku.svg',
    videoUrl: '/media/pasarku-preview.webm',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS', 'Vercel'],
    liveUrl: 'https://pasarku-six.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/pasarku',
    metrics: [
      { label: 'Bundler', value: 'Vite' },
      { label: 'Hosting', value: 'Vercel' },
      { label: 'Frontend', value: 'React' },
    ],
    features: [
      'Component-driven React UI bundled with Vite for fast startup and optimized production assets.',
      'Responsive product browsing experience deployed to Vercel production hosting.',
      'Clean static asset pipeline and ESLint-verified codebase.',
    ],
    architecture: {
      summary:
        'Streamlined React + Vite client application built for fast static edge delivery on Vercel.',
      layers: [
        {
          name: 'UI Component Layer',
          stack: 'React + Hooks',
          detail: 'Manages catalog presentation, interactive filtering, and responsive layout.',
        },
        {
          name: 'Build & Edge Delivery',
          stack: 'Vite + Vercel CDN',
          detail: 'Produces hashed production chunks served globally over Vercel edge network.',
        },
      ],
    },
  },
  {
    id: 'web-jadwal-v3',
    title: 'Jadwal Kuliah Realtime',
    category: 'Web & App',
    year: '2026',
    tagline: 'Realtime student schedule PWA synced with Firebase Firestore',
    description:
      'Public university schedule web app powered by Firebase Firestore onSnapshot listeners, featuring today highlighting, .ics calendar export, print mode, and PWA support.',
    thumbnail: '/projects/web-jadwal.svg',
    videoUrl: '/media/web-jadwal-preview.webm',
    technologies: ['JavaScript', 'Firebase Firestore', 'PWA', 'HTML/CSS', 'ICS Export'],
    liveUrl: 'https://moondgame.github.io/web-jadwal-v3/',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/web-jadwal-v3',
    metrics: [
      { label: 'Sync', value: 'Firestore Live' },
      { label: 'Calendar', value: '.ICS Export' },
      { label: 'Hosting', value: 'GitHub Pages' },
    ],
    features: [
      'Real-time schedule updates powered by Firebase Firestore onSnapshot subscriptions.',
      'Automatic current-day class highlighting for quick daily lookup.',
      'One-click .ics calendar file export and print-ready layout for offline reference.',
      'Installable PWA manifest with dedicated companion admin portal (admin-jadwal-v2).',
    ],
    architecture: {
      summary:
        'Decoupled public reader and admin writer architecture backed by Firebase Firestore real-time document streams.',
      layers: [
        {
          name: 'Realtime Subscriber UI',
          stack: 'app.js + Firestore onSnapshot',
          detail: 'Streams schedule changes live without manual page reloads.',
        },
        {
          name: 'Calendar & PWA Utilities',
          stack: 'ICS Generator + WebManifest',
          detail: 'Exports classes to external calendar apps and supports mobile home-screen install.',
        },
        {
          name: 'Cloud Persistence',
          stack: 'Firebase Firestore',
          detail: 'Separates public read-only schedule views from the admin-jadwal-v2 console.',
        },
      ],
    },
  },
  {
    id: 'linktree-moond',
    title: 'Linktree Moond',
    category: 'Web & App',
    year: '2026',
    tagline: 'Custom lightweight bio-link hub hosted on GitHub Pages',
    description:
      'Minimalist personal link hub crafted with clean HTML, CSS, and JavaScript, serving as a fast central directory for Moond profiles and social links.',
    thumbnail: '/projects/linktree-moond.svg',
    videoUrl: '/media/linktree-preview.webm',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    liveUrl: 'https://moondgame.github.io/linktree-moond/',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/linktree-moond',
    metrics: [
      { label: 'Runtime', value: 'Zero Deps' },
      { label: 'Load Speed', value: 'Instant' },
      { label: 'Hosting', value: 'GitHub Pages' },
    ],
    features: [
      'Zero-dependency static architecture for instant first-paint performance.',
      'Custom responsive styling and interactive script enhancements without heavy frameworks.',
      'Published directly on GitHub Pages at moondgame.github.io/linktree-moond.',
    ],
    architecture: {
      summary:
        'Pure static frontend delivery with custom assets, semantic HTML, and lightweight DOM interactivity.',
      layers: [
        {
          name: 'Presentation & Motion',
          stack: 'index.html + style.css',
          detail: 'Delivers responsive card layout and visual hierarchy with minimal CSS payload.',
        },
        {
          name: 'Client Enhancements',
          stack: 'script.js + GitHub Pages',
          detail: 'Handles interactive behaviors and static edge delivery via GitHub Pages.',
        },
      ],
    },
  },
]
