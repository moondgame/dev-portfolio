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
    id: 'aether-combat-ecs',
    title: 'Aether Combat ECS',
    category: 'Game Dev',
    year: '2026',
    tagline: 'Server-authoritative action RPG framework for Roblox Studio',
    description:
      'Modular combat engine built with strict-typed Luau and Parallel Actors, featuring spatial raycast hitboxes, client prediction, and zero-desync cooldown replication.',
    thumbnail: '/projects/aether-combat.svg',
    technologies: ['Roblox Studio', 'Luau', 'Parallel ECS', 'Rojo', 'ProfileService'],
    liveUrl: 'https://www.roblox.com/discover',
    liveLabel: 'Play Demo',
    sourceUrl: 'https://github.com/rakapratama/aether-combat-ecs',
    metrics: [
      { label: 'Server Tick', value: '60 Hz' },
      { label: 'Hitbox Cost', value: '1.8 ms' },
      { label: 'Max Concurrent', value: '64 Players' },
    ],
    features: [
      'Deterministic melee & projectile hitbox validation using spatial hash grids on the server.',
      'Client-side VFX prediction with automatic server reconciliation and rollback smoothing.',
      'Parallel Luau actor pool handling AI pathfinding and status-effect ticks off the main thread.',
      'External Rojo + GitHub Actions pipeline with automated Luau type-checking and place builds.',
    ],
    architecture: {
      summary:
        'Decoupled Client-Server ECS architecture keeping authority strictly on Roblox server actors while offloading visual interpolation to lightweight client controllers.',
      layers: [
        {
          name: 'Client Prediction Layer',
          stack: 'Luau Controllers + Spring IK',
          detail: 'Executes immediate animation, camera impulse, and particle feedback on input.',
        },
        {
          name: 'Network Replication Bus',
          stack: 'UnreliableRemote + Buffer Pack',
          detail: 'Bit-packed CFrame & action packets minimizing bandwidth below 4 KB/s per player.',
        },
        {
          name: 'Authoritative Server ECS',
          stack: 'Parallel Luau Actors + ProfileService',
          detail: 'Runs state machines, damage formulas, anti-exploit sanity checks, and session locks.',
        },
      ],
    },
  },
  {
    id: 'terra-architect-unity',
    title: 'Terra Architect Engine',
    category: 'Game Dev',
    year: '2026',
    tagline: 'Procedural 3D world-building & architectural massing sandbox in Unity',
    description:
      'Real-time Unity URP toolkit combining compute-shader terrain sculpting, snap-grid architectural modules, and async NavMesh baking at 140+ FPS.',
    thumbnail: '/projects/terra-architect.svg',
    technologies: ['Unity C#', 'URP', 'Compute Shaders', 'Shader Graph', 'Burst'],
    liveUrl: 'https://play.unity.com',
    liveLabel: 'Play Demo',
    sourceUrl: 'https://github.com/rakapratama/terra-architect-unity',
    metrics: [
      { label: 'Frame Rate', value: '142 FPS' },
      { label: 'Active Chunks', value: '1,024' },
      { label: 'NavMesh Bake', value: '4.2 ms' },
    ],
    features: [
      'GPU-accelerated heightmap & triplanar erosion brushes via HLSL Compute Shaders.',
      'Parametric architectural wall/roof snapping inspired by CAD and BIM constraint solvers.',
      'Unity Jobs + Burst compiler batching for zero-GC structural integrity checks.',
      'Custom atmospheric fog and volumetric sun shafts tuned for low-overhead URP passes.',
    ],
    architecture: {
      summary:
        'Data-oriented spatial chunking pipeline where terrain vertices and architectural prefabs share a unified octree spatial index.',
      layers: [
        {
          name: 'GPU Compute Terrain',
          stack: 'HLSL Compute + RWTexture2D',
          detail: 'Displaces terrain chunks in parallel and generates LOD normal maps on the GPU.',
        },
        {
          name: 'Parametric Snap Solver',
          stack: 'C# + Burst Spatial Hash',
          detail: 'Evaluates sockets, structural load paths, and alignment angles in sub-millisecond time.',
        },
        {
          name: 'Rendering & Lighting',
          stack: 'Unity URP + GPU Instancing',
          detail: 'Draws 50k+ modular props in minimal draw calls via indirect instanced buffers.',
        },
      ],
    },
  },
  {
    id: 'nexabim-cloud-telemetry',
    title: 'NexaBIM Cloud Telemetry',
    category: 'Web & App',
    year: '2026',
    tagline: 'Full-stack spatial spec & real-time engineering dashboard',
    description:
      'Collaborative web platform connecting architectural metadata with live telemetry streams, built with Next.js, FastAPI async workers, and Supabase Realtime.',
    thumbnail: '/projects/nexa-bim.svg',
    technologies: ['Next.js', 'TypeScript', 'FastAPI', 'Supabase', 'Tailwind CSS'],
    liveUrl: 'https://nexabim-demo.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/rakapratama/nexabim-telemetry',
    metrics: [
      { label: 'API P95', value: '18.4 ms' },
      { label: 'Uptime', value: '99.98%' },
      { label: 'Sync Nodes', value: '4,290' },
    ],
    features: [
      'Real-time collaborative issue pinning and spec revisions synced over Supabase Realtime.',
      'High-throughput FastAPI ingestion pipeline validating JSON/IFC spatial payloads with Pydantic v2.',
      'Role-based access control (RBAC) enforced at PostgreSQL Row-Level Security boundaries.',
      'Keyboard-first command palette and virtualized telemetry tables handling 50k+ rows smoothly.',
    ],
    architecture: {
      summary:
        'Edge-rendered Next.js frontend backed by an async Python FastAPI compute tier and PostgreSQL/Supabase event bus.',
      layers: [
        {
          name: 'Client Workspace',
          stack: 'Next.js App Router + React Query',
          detail: 'Optimistic mutations, streaming RSC views, and interactive telemetry charts.',
        },
        {
          name: 'Async Compute API',
          stack: 'FastAPI + Uvicorn + Redis',
          detail: 'Parses geometry diffs, batches webhook alerts, and exposes OpenAPI 3.1 endpoints.',
        },
        {
          name: 'Persistence & Auth',
          stack: 'Supabase Postgres + RLS',
          detail: 'Multi-tenant isolation, audit logs, and instant WebSocket change broadcasts.',
        },
      ],
    },
  },
  {
    id: 'fieldsync-mobile-companion',
    title: 'FieldSync Mobile Companion',
    category: 'Web & App',
    year: '2025',
    tagline: 'Offline-first Flutter & Kotlin BLE site inspection app',
    description:
      'Cross-platform mobile application for field engineers to capture spatial checklists, pair with BLE sensors via native Kotlin channels, and auto-sync deltas.',
    thumbnail: '/projects/fieldsync-mobile.svg',
    technologies: ['Flutter', 'Kotlin', 'Supabase', 'SQLite CRDT', 'BLE'],
    liveUrl: 'https://fieldsync-preview.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/rakapratama/fieldsync-companion',
    metrics: [
      { label: 'Delta Sync', value: '32 ms' },
      { label: 'Offline Cache', value: '100%' },
      { label: 'BLE Latency', value: '14 ms' },
    ],
    features: [
      'Offline-first local SQLite store with deterministic conflict resolution when connectivity returns.',
      'Native Kotlin PlatformChannel bridge for resilient background Bluetooth Low Energy scanning.',
      'Instant photo annotation with GPS coordinates and architectural zone tags.',
      'Background chunked media uploader with automatic retry and bandwidth throttling.',
    ],
    architecture: {
      summary:
        'Clean MVVM Flutter client communicating with native Android Kotlin hardware services and a Supabase delta-sync backend.',
      layers: [
        {
          name: 'Cross-Platform UI',
          stack: 'Flutter + Riverpod',
          detail: '60fps field inspection forms, custom canvas markup, and reactive sync indicators.',
        },
        {
          name: 'Native Hardware Bridge',
          stack: 'Kotlin + Android BLE GATT',
          detail: 'Maintains persistent sensor streams even when the screen locks in the field.',
        },
        {
          name: 'Conflict-Free Sync',
          stack: 'SQLite + Supabase Edge',
          detail: 'Pushes timestamped operation logs and reconciles multi-inspector edits cleanly.',
        },
      ],
    },
  },
  {
    id: 'visionguard-inspector',
    title: 'VisionGuard Inspector',
    category: 'Automation',
    year: '2026',
    tagline: 'Real-time OpenCV optical alignment & defect detection pipeline',
    description:
      'Automated quality-control vision pipeline in Python & OpenCV running at 60 FPS, streaming bounding-box telemetry and inspection alerts to a web console.',
    thumbnail: '/projects/vision-inspector.svg',
    technologies: ['Python', 'OpenCV', 'ONNX Runtime', 'FastAPI', 'WebRTC'],
    liveUrl: 'https://visionguard-demo.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/rakapratama/visionguard-inspector',
    metrics: [
      { label: 'Inference', value: '11.2 ms' },
      { label: 'Throughput', value: '60 FPS' },
      { label: 'Precision', value: '99.1%' },
    ],
    features: [
      'Sub-millimeter alignment verification using ArUco fiducial calibration and homography transforms.',
      'Dual-stage OpenCV contour filtering + quantized ONNX model for surface anomaly detection.',
      'Zero-copy ring-buffer camera capture decoupling frame acquisition from inference workers.',
      'Automated snapshot archiving and CSV/JSON shift reports pushed to cloud storage.',
    ],
    architecture: {
      summary:
        'Multi-process Python producer-consumer pipeline isolating camera I/O, GPU/CPU inference, and WebSocket telemetry.',
      layers: [
        {
          name: 'Capture & Pre-Processing',
          stack: 'OpenCV + Multiprocessing SharedMem',
          detail: 'Undistorts lens frames, normalizes exposure, and writes directly to shared memory.',
        },
        {
          name: 'Vision Inference Engine',
          stack: 'ONNX Runtime + NumPy',
          detail: 'Classifies alignment & defect bounding boxes within an 11.2 ms frame budget.',
        },
        {
          name: 'Telemetry & Alerting',
          stack: 'FastAPI WebSockets + React',
          detail: 'Streams annotated overlays and triggers PLC/relay rejection signals on failure.',
        },
      ],
    },
  },
  {
    id: 'esp32-sentinel-mesh',
    title: 'ESP32 Sentinel Mesh',
    category: 'Automation',
    year: '2025',
    tagline: 'Low-power ESP32-S3 IoT sensor network with MQTT & live dashboard',
    description:
      'Distributed environmental & actuator firmware built for ESP32-S3 nodes, communicating over TLS MQTT with OTA firmware rollouts and a React control panel.',
    thumbnail: '/projects/esp32-sentinel.svg',
    technologies: ['ESP32', 'C++ / FreeRTOS', 'Python', 'MQTT TLS', 'React'],
    liveUrl: 'https://esp32-sentinel-demo.vercel.app',
    liveLabel: 'Live Demo',
    sourceUrl: 'https://github.com/rakapratama/esp32-sentinel-mesh',
    metrics: [
      { label: 'Sleep Draw', value: '42.6 mA' },
      { label: 'Broker Ping', value: '8.4 ms' },
      { label: 'Node Uptime', value: '99.94%' },
    ],
    features: [
      'Dual-core FreeRTOS task isolation separating Wi-Fi/MQTT TLS handshakes from PWM sensor sampling.',
      'Zero-downtime Over-The-Air (OTA) signed firmware rollouts with automatic rollback on boot failure.',
      'Python edge bridge aggregating local serial/BLE nodes and caching readings during WAN outages.',
      'Live React telemetry console displaying GPIO states, power draw, and threshold automation rules.',
    ],
    architecture: {
      summary:
        'Resilient edge-to-cloud IoT topology with hardware watchdog recovery, encrypted MQTT transport, and a reactive web control plane.',
      layers: [
        {
          name: 'Embedded Node Firmware',
          stack: 'ESP32-S3 + FreeRTOS',
          detail: 'Samples environmental sensors, drives actuators, and enters deep sleep between bursts.',
        },
        {
          name: 'Edge Broker & Bridge',
          stack: 'Mosquitto TLS + Python Worker',
          detail: 'Validates device certificates, persists time-series batches, and dispatches OTA URLs.',
        },
        {
          name: 'Operator Dashboard',
          stack: 'React + Tailwind + WebSockets',
          detail: 'Visualizes live node health, latency histograms, and remote pin overrides.',
        },
      ],
    },
  },
]
