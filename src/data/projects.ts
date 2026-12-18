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

export interface ProjectScreenshot {
  src: string
  caption: string
}

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  featured?: boolean
  status: 'Live' | 'Prototype'
  year: string
  tagline: string
  description: string
  thumbnail: string
  screenshots: ProjectScreenshot[]
  technologies: string[]
  liveUrl?: string
  liveLabel?: 'Play Game' | 'Live Demo'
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
    featured: true,
    status: 'Live',
    year: '2026',
    tagline: 'Block puzzle game for Web, Offline PWA, and Android',
    description:
      'A playable block-puzzle game built with modular vanilla JavaScript. Supports offline play via Service Worker, bilingual ID/EN localization, and online leaderboards backed by Supabase.',
    thumbnail: '/screenshots/blox-blast-play.png',
    screenshots: [
      {
        src: '/screenshots/blox-blast-play.png',
        caption: 'Classic 8x8 puzzle board with powerups (Bomb, Shuffle, Undo)',
      },
      {
        src: '/screenshots/blox-blast-menu.png',
        caption: 'Main menu with score tracking, leaderboard, and settings',
      },
      {
        src: '/screenshots/blox-blast-feature.png',
        caption: 'Play Store feature banner asset from the Android release folder',
      },
    ],
    technologies: ['JavaScript', 'PWA / Service Worker', 'Supabase', 'Android', 'Web Audio'],
    liveUrl: 'https://moondgame.github.io/blox-blast/',
    liveLabel: 'Play Game',
    sourceUrl: 'https://github.com/moondgame/blox-blast',
    metrics: [
      { label: 'Targets', value: 'Web + APK' },
      { label: 'Offline', value: 'PWA Enabled' },
      { label: 'Languages', value: 'ID / EN' },
    ],
    features: [
      'Modular codebase separating board rules, HUD, sound effects, powerups, and game modes.',
      'Offline support using sw.js and manifest.json, plus an Android wrapper inside the repo.',
      'Local save validation paired with optional Supabase leaderboard and account sync.',
      'Includes Classic, Level, Daily, and Timed modes with synthesized sound effects.',
    ],
    architecture: {
      summary:
        'Browser-first modular JavaScript structure keeping game state, UI rendering, save protection, and Supabase sync clearly separated.',
      layers: [
        {
          name: 'Board & Game Rules',
          stack: 'board.js + moves.js + modes.js',
          detail: 'Manages grid placement, line clears, mode rules, and combo scoring.',
        },
        {
          name: 'State & Local Storage',
          stack: 'state.js + storage.js + security.js',
          detail: 'Saves progress locally with lightweight signature checks.',
        },
        {
          name: 'Offline & Leaderboard Sync',
          stack: 'sw.js + Supabase SQL',
          detail: 'Caches game assets for offline play and syncs high scores online.',
        },
      ],
    },
  },
  {
    id: 'pita-and-petal',
    title: 'Pita & Petal',
    category: 'Web & App',
    featured: true,
    status: 'Live',
    year: '2026',
    tagline: 'Interactive 2D bouquet designer powered by React-Konva',
    description:
      'An interactive web studio for composing custom flower bouquets on a 2D canvas. Built with React 19, TypeScript, React-Konva, Zustand stores, and IndexedDB persistence.',
    thumbnail: '/screenshots/pita-petal-2.png',
    screenshots: [
      {
        src: '/screenshots/pita-petal-2.png',
        caption: '2D Bouquet Designer stage with materials library, layers, and live pricing',
      },
      {
        src: '/screenshots/pita-petal-1.png',
        caption: 'Landing page with template explorer and catalog navigation',
      },
    ],
    technologies: ['React', 'TypeScript', 'React-Konva', 'Zustand', 'Tailwind CSS'],
    sourceUrl: 'https://github.com/moondgame/Pita-and-Petal',
    metrics: [
      { label: 'Canvas', value: 'Konva 2D' },
      { label: 'State', value: 'Zustand' },
      { label: 'Storage', value: 'IndexedDB' },
    ],
    features: [
      'Interactive 2D canvas where users place, resize, rotate, and layer wrapping papers and blooms.',
      'Real-time material cost calculation and WhatsApp order summary integration.',
      'Multi-store Zustand architecture separating catalog, editor stage, and app state.',
      'Offline design saving in the browser via IndexedDB (idb) and PNG export.',
    ],
    architecture: {
      summary:
        'Type-safe React 19 + Vite single-page app combining a React UI shell with an interactive Konva 2D canvas.',
      layers: [
        {
          name: '2D Canvas Stage',
          stack: 'React-Konva + use-image',
          detail: 'Handles drag-and-drop placement, transforms, zoom controls, and PNG export.',
        },
        {
          name: 'State Management',
          stack: 'Zustand Stores',
          detail: 'Synchronizes selected objects, layer order, and material price totals.',
        },
        {
          name: 'Local Persistence',
          stack: 'IndexedDB (idb) + React Router',
          detail: 'Saves custom bouquet drafts locally and routes between templates and editor.',
        },
      ],
    },
  },
  {
    id: 'web-jadwal-v3',
    title: 'Jadwal Kuliah Realtime',
    category: 'Web & App',
    featured: true,
    status: 'Live',
    year: '2026',
    tagline: 'Public student class schedule synced live with Firebase Firestore',
    description:
      'A fast, installable student schedule web app that updates automatically from Firebase Firestore. Includes today-only filtering, .ics calendar export, and a print-ready layout.',
    thumbnail: '/screenshots/web-jadwal-2.png',
    screenshots: [
      {
        src: '/screenshots/web-jadwal-2.png',
        caption: 'Live Informatics class schedule with .ICS export and today filter',
      },
      {
        src: '/screenshots/web-jadwal-1.png',
        caption: 'Department selector synced with the admin portal',
      },
    ],
    technologies: ['JavaScript', 'Firebase Firestore', 'PWA', 'HTML/CSS', 'ICS Export'],
    liveUrl: 'https://moondgame.github.io/web-jadwal-v3/',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/web-jadwal-v3',
    metrics: [
      { label: 'Sync', value: 'Firestore' },
      { label: 'Calendar', value: '.ICS Export' },
      { label: 'Hosting', value: 'GitHub Pages' },
    ],
    features: [
      'Real-time schedule updates powered by Firebase Firestore onSnapshot listeners.',
      'One-click .ics calendar file export so students can import classes into their phone calendar.',
      'Today-only toggle, light/dark theme switch, and clean print styling.',
      'Separated public reader app paired with a dedicated admin portal (admin-jadwal-v2).',
    ],
    architecture: {
      summary:
        'Decoupled public read-only client listening to Firebase Firestore documents updated from a separate admin app.',
      layers: [
        {
          name: 'Realtime Client UI',
          stack: 'app.js + Firestore onSnapshot',
          detail: 'Reflects schedule edits immediately without requiring manual refreshes.',
        },
        {
          name: 'Export & PWA Tools',
          stack: 'ICS Generator + WebManifest',
          detail: 'Generates standard calendar files and supports mobile home-screen install.',
        },
        {
          name: 'Cloud Database',
          stack: 'Firebase Firestore',
          detail: 'Stores structured class schedules separated by department and class.',
        },
      ],
    },
  },
  {
    id: 'pasarku',
    title: 'Pasarku',
    category: 'Web & App',
    featured: false,
    status: 'Live',
    year: '2026',
    tagline: 'Marketplace storefront with multi-seller price comparison',
    description:
      'A responsive marketplace prototype built with React and Vite, featuring category filtering, search, and a multi-seller comparison bar deployed live on Vercel.',
    thumbnail: '/screenshots/pasarku-1.png',
    screenshots: [
      {
        src: '/screenshots/pasarku-1.png',
        caption: 'Marketplace grid with category filters and seller ratings',
      },
      {
        src: '/screenshots/pasarku-2.png',
        caption: 'Side-by-side price comparison tray active at the bottom',
      },
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'CSS', 'Vercel'],
    liveUrl: 'https://pasarku-six.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/pasarku',
    metrics: [
      { label: 'Stack', value: 'React + Vite' },
      { label: 'Hosting', value: 'Vercel' },
      { label: 'Feature', value: 'Price Compare' },
    ],
    features: [
      'Category filtering, keyword search, and sorting by popularity or price.',
      'Multi-seller comparison tray allowing shoppers to compare up to 3 listings.',
      'Fast static delivery deployed on Vercel.',
    ],
    architecture: {
      summary:
        'Clean React + Vite frontend prototype structured around reusable product cards and client-side filtering.',
      layers: [
        {
          name: 'Storefront Components',
          stack: 'React + Hooks',
          detail: 'Handles search, category tabs, comparison tray state, and product cards.',
        },
        {
          name: 'Build & Hosting',
          stack: 'Vite + Vercel',
          detail: 'Bundles static assets for fast global delivery.',
        },
      ],
    },
  },
  {
    id: 'retrolens-trenn',
    title: 'Retrolens (trenn)',
    category: 'Automation',
    featured: false,
    status: 'Prototype',
    year: '2026',
    tagline: 'Python webcam hand-tracking filter & portal prototype',
    description:
      'A desktop computer-vision prototype in Python using OpenCV and MediaPipe hand landmarks to draw a finger-controlled portal with 11 real-time visual filters.',
    thumbnail: '/projects/retrolens-cv.svg',
    screenshots: [
      {
        src: '/projects/retrolens-cv.svg',
        caption: 'Architecture preview: MediaPipe hand landmarks driving OpenCV portal filters',
      },
    ],
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'TFLite'],
    sourceUrl: 'https://github.com/moondgame/trenn',
    metrics: [
      { label: 'Tracking', value: 'MediaPipe' },
      { label: 'Filters', value: '11 Modes' },
      { label: 'Stage', value: 'Prototype' },
    ],
    features: [
      'Tracks hand coordinates via MediaPipe hand_landmarker.task on a live webcam stream.',
      'Applies 11 real-time image effects inside the finger portal: Mono, Dual-Tone, Pixelate, Invert, Sepia, Blur, Thermal, Sketch, Glitch, Neon, and Galaxy.',
      'Includes bundled selfie_segmenter.tflite model for background masking experiments.',
    ],
    architecture: {
      summary:
        'Local Python computer-vision script pairing MediaPipe inference with OpenCV and NumPy frame compositing.',
      layers: [
        {
          name: 'Webcam Capture',
          stack: 'OpenCV VideoCapture',
          detail: 'Reads and flips live webcam frames for interactive display.',
        },
        {
          name: 'Landmark & Mask Inference',
          stack: 'MediaPipe + TFLite',
          detail: 'Detects fingertip coordinates to size and position the filter portal.',
        },
        {
          name: 'Filter Compositing',
          stack: 'NumPy + OpenCV',
          detail: 'Applies the selected visual effect inside the tracked region.',
        },
      ],
    },
  },
  {
    id: 'linktree-moond',
    title: 'Linktree Moond',
    category: 'Web & App',
    featured: false,
    status: 'Live',
    year: '2026',
    tagline: 'Lightweight personal bio-link page hosted on GitHub Pages',
    description:
      'A zero-dependency personal bio-link page built with semantic HTML, CSS, and JavaScript, serving as a central hub for social links, games, and support.',
    thumbnail: '/screenshots/linktree-1.png',
    screenshots: [
      {
        src: '/screenshots/linktree-1.png',
        caption: 'Dark gradient bio-link hub with expandable link categories',
      },
      {
        src: '/screenshots/linktree-2.png',
        caption: 'Expanded view displaying social, game, and Roblox links',
      },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    liveUrl: 'https://moondgame.github.io/linktree-moond/',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/moondgame/linktree-moond',
    metrics: [
      { label: 'Dependencies', value: 'None' },
      { label: 'Hosting', value: 'GitHub Pages' },
      { label: 'Status', value: 'Live' },
    ],
    features: [
      'Zero external frameworks for instant loading on mobile devices.',
      'Expandable accordion groups keeping social and game links organized.',
      'Hosted directly on GitHub Pages.',
    ],
    architecture: {
      summary:
        'Pure static HTML, CSS, and vanilla JavaScript page served directly from GitHub Pages.',
      layers: [
        {
          name: 'Layout & Theme',
          stack: 'index.html + style.css',
          detail: 'Responsive card layout with neon-accented dark background.',
        },
        {
          name: 'Accordion Controls',
          stack: 'script.js',
          detail: 'Handles toggle states for expandable link groups.',
        },
      ],
    },
  },
]
