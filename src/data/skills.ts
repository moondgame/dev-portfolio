export type SkillAccent = 'cyan' | 'indigo'

export interface SkillItem {
  name: string
  categoryTag: string
  detail: string
  projectIds: string[]
  status?: 'Production' | 'Prototype' | 'Learning'
}

export interface SkillCategory {
  id: 'game-dev' | 'web-mobile' | 'automation-hardware'
  title: string
  subtitle: string
  accent: SkillAccent
  skills: SkillItem[]
}

export const techStackMeta = {
  eyebrow: '03 // TECH STACK & PROOF OF USE',
  title: 'Technologies connected to real projects.',
  helperText: 'Click any technology badge to inspect where and how it is used.',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'web-mobile',
    title: 'Web & App',
    subtitle: 'Interfaces, state management, and real-time data',
    accent: 'cyan',
    skills: [
      {
        name: 'React & TypeScript',
        categoryTag: 'FRONTEND',
        status: 'Production',
        detail: 'Used to build Pita & Petal (2D Konva editor), Pasarku storefront, and this portfolio.',
        projectIds: ['pita-and-petal', 'pasarku'],
      },
      {
        name: 'JavaScript & PWA',
        categoryTag: 'WEB / OFFLINE',
        status: 'Production',
        detail: 'Powers Blox Blast Mini offline Service Worker and Jadwal Kuliah real-time web app.',
        projectIds: ['blox-blast', 'web-jadwal-v3', 'linktree-moond'],
      },
      {
        name: 'Tailwind CSS',
        categoryTag: 'STYLING',
        status: 'Production',
        detail: 'Used for responsive layouts and design systems in Pita & Petal and this portfolio.',
        projectIds: ['pita-and-petal'],
      },
      {
        name: 'Firebase Firestore',
        categoryTag: 'REALTIME DB',
        status: 'Production',
        detail: 'Streams live class schedule updates via onSnapshot in Jadwal Kuliah Realtime.',
        projectIds: ['web-jadwal-v3'],
      },
      {
        name: 'Supabase',
        categoryTag: 'BACKEND',
        status: 'Production',
        detail: 'Handles online leaderboard and account persistence in Blox Blast Mini.',
        projectIds: ['blox-blast'],
      },
      {
        name: 'Next.js / Flutter / Kotlin / FastAPI',
        categoryTag: 'FULL-STACK',
        status: 'Prototype',
        detail: 'Used in internal prototypes and mobile/API learning builds; public demos coming soon.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'game-dev',
    title: 'Game Dev',
    subtitle: 'Puzzle mechanics, 2D canvas, and 3D engines',
    accent: 'indigo',
    skills: [
      {
        name: 'Browser Game Engines',
        categoryTag: 'WEB GAME',
        status: 'Production',
        detail: 'Built Blox Blast Mini with grid placement, line-clear rules, audio, and Android APK packaging.',
        projectIds: ['blox-blast'],
      },
      {
        name: 'React-Konva (2D Canvas)',
        categoryTag: 'INTERACTIVE 2D',
        status: 'Production',
        detail: 'Powers drag, scale, and layer composition in the Pita & Petal bouquet designer.',
        projectIds: ['pita-and-petal'],
      },
      {
        name: 'Roblox Studio (Luau)',
        categoryTag: '3D ENGINE',
        status: 'Prototype',
        detail: 'Developing gameplay scripts, combat hitboxes, and UI systems in Roblox Studio.',
        projectIds: [],
      },
      {
        name: 'Unity (C#)',
        categoryTag: '3D ENGINE',
        status: 'Prototype',
        detail: 'Prototyping 3D level layouts, shaders, and physics-based mechanics in Unity.',
        projectIds: [],
      },
    ],
  },
  {
    id: 'automation-hardware',
    title: 'Automation / Hardware',
    subtitle: 'Computer vision and embedded prototypes',
    accent: 'cyan',
    skills: [
      {
        name: 'Python',
        categoryTag: 'SCRIPTING',
        status: 'Prototype',
        detail: 'Core runtime for the Retrolens webcam filter and hand-tracking application.',
        projectIds: ['retrolens-trenn'],
      },
      {
        name: 'OpenCV & MediaPipe',
        categoryTag: 'COMPUTER VISION',
        status: 'Prototype',
        detail: 'Tracks hand landmarks and renders 11 real-time visual portal filters in Retrolens.',
        projectIds: ['retrolens-trenn'],
      },
      {
        name: 'ESP32',
        categoryTag: 'EMBEDDED',
        status: 'Learning',
        detail: 'Experimenting with sensor telemetry, Wi-Fi/MQTT messaging, and small IoT prototypes.',
        projectIds: [],
      },
    ],
  },
]
