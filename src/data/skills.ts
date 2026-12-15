export type SkillAccent = 'cyan' | 'indigo'

export interface SkillItem {
  name: string
  categoryTag: string
  detail: string
}

export interface SkillCategory {
  id: 'game-dev' | 'web-mobile' | 'automation-hardware'
  title: string
  subtitle: string
  accent: SkillAccent
  skills: SkillItem[]
}

export const techStackMeta = {
  eyebrow: 'INTERACTIVE TECH STACK',
  title: 'Core Engineering Matrix',
  helperText: 'Select any badge to inspect production usage & focus.',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'game-dev',
    title: 'Game Dev',
    subtitle: '3D worlds, netcode & real-time shaders',
    accent: 'cyan',
    skills: [
      {
        name: 'Lua / Luau',
        categoryTag: 'SCRIPTING',
        detail: 'Strict-typed Luau modules, Parallel Actor scheduling, and memory-safe ECS loops.',
      },
      {
        name: 'Roblox Studio',
        categoryTag: 'ENGINE',
        detail: 'Server-authoritative combat, Knit/ProfileService persistence, and Rojo CI workflows.',
      },
      {
        name: 'Unity C#',
        categoryTag: 'ENGINE',
        detail: 'URP custom render passes, procedural mesh generation, and Burst/Jobs optimization.',
      },
      {
        name: 'Blender 3D',
        categoryTag: '3D PIPELINE',
        detail: 'Low-poly modular kitbashing, UV atlasing, and PBR material baking for real-time engines.',
      },
      {
        name: 'HLSL / Shaders',
        categoryTag: 'GRAPHICS',
        detail: 'Custom stylized water, triplanar terrain blending, and GPU-instanced foliage.',
      },
    ],
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile',
    subtitle: 'Full-stack cloud platforms & native clients',
    accent: 'indigo',
    skills: [
      {
        name: 'React',
        categoryTag: 'FRONTEND',
        detail: 'Concurrent UI architecture, custom hooks, and 60fps Framer Motion micro-interactions.',
      },
      {
        name: 'Next.js',
        categoryTag: 'FULLSTACK',
        detail: 'App Router, Server Actions, edge caching, and SEO-optimized interactive web apps.',
      },
      {
        name: 'Flutter',
        categoryTag: 'MOBILE',
        detail: 'Cross-platform iOS/Android field tools with smooth custom painters and local SQLite.',
      },
      {
        name: 'Kotlin',
        categoryTag: 'ANDROID',
        detail: 'Native BLE hardware communication, background foreground services, and Jetpack Compose.',
      },
      {
        name: 'FastAPI',
        categoryTag: 'BACKEND',
        detail: 'High-concurrency async Python APIs, WebSocket telemetry streams, and Pydantic schemas.',
      },
      {
        name: 'Supabase',
        categoryTag: 'DATABASE',
        detail: 'PostgreSQL row-level security, Realtime channels, Edge Functions, and Auth flows.',
      },
    ],
  },
  {
    id: 'automation-hardware',
    title: 'Automation / Hardware',
    subtitle: 'Computer vision pipelines & embedded IoT',
    accent: 'cyan',
    skills: [
      {
        name: 'Python',
        categoryTag: 'AUTOMATION',
        detail: 'Async orchestration scripts, ETL pipelines, and automated build/asset validators.',
      },
      {
        name: 'OpenCV',
        categoryTag: 'VISION',
        detail: 'Real-time defect inspection, ArUco spatial calibration, and multi-camera tracking.',
      },
      {
        name: 'ESP32',
        categoryTag: 'EMBEDDED',
        detail: 'ESP32-S3 firmware with FreeRTOS, MQTT TLS telemetry, BLE mesh, and OTA updates.',
      },
      {
        name: 'MQTT / Serial',
        categoryTag: 'PROTOCOLS',
        detail: 'Low-latency bi-directional hardware control bridges and binary packet framing.',
      },
    ],
  },
]
