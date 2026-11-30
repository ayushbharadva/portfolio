// Single source of truth for the portfolio's copy.
// Drawn from the master CV (ai-job-search/cv/main_example.tex) and project READMEs.

export const profile = {
  name: "Ayush Bharadva",
  firstName: "Ayush",
  role: "React Native Engineer",
  platforms: "Android & iOS",
  location: "Ahmedabad, India",
  email: "aayush.bharadva25@gmail.com",
  // Public copy of the resume without the phone number.
  resume: "/Ayush_Bharadva_Resume.pdf",
  links: {
    github: "https://github.com/ayushbharadva",
    linkedin: "https://www.linkedin.com/in/ayushbharadva256/",
  },
  rotating: [
    "smart homes",
    "AI assistants",
    "live video",
    "BLE devices",
    "robot mowers",
  ],
  summary:
    "I build production React Native apps for Android and iOS, focused on smart home and connected-device products. At ZURU Tech I built Qe'ra, an AI assistant that controls devices through LLM function calling, led two major React Native version upgrades and the move to the New Architecture, and delivered real-time device control over MQTT, WebRTC and BLE.",
};

export const stats = [
  { value: 3, suffix: "+", label: "years shipping React Native" },
  { value: 4, suffix: "", label: "products at ZURU Tech" },
  { value: 8, suffix: "", label: "device types controlled over MQTT" },
  { value: 3200, suffix: "", label: "puzzles bundled in ChessPal" },
];

export type Product = {
  name: string;
  tagline: string;
  points: string[];
  tags: string[];
  inStores?: boolean;
};

export const experience = {
  company: "ZURU Tech",
  title: "Software Developer I",
  location: "Ahmedabad, India",
  period: "Aug 2023 – Present",
  products: [
    {
      name: "ZURU Smarthome",
      tagline: "Smart home control app",
      points: [
        "Designed and developed Qe'ra, an AI smart home assistant that controls and monitors devices by voice and text, using the OpenAI SDK with LLM function calling to run the matching device action.",
        "Led two major React Native version upgrades, 0.65 to 0.75 and 0.75 to 0.82, moving the app onto the New Architecture and from React 17 to React 19.",
        "Engineered real-time control for 8 device types over MQTT, with live status sync across lights, doors, locks, fans and more.",
        "Built smart doorbell calling: push-notification incoming calls, live audio/video over WebRTC and in-app call controls.",
      ],
      tags: ["LLM function calling", "New Architecture", "MQTT", "WebRTC"],
    },
    {
      name: "Octopus Home",
      tagline: "Smart camera & video doorbell app",
      points: [
        "Integrated a third-party SDK's sign-in and device pairing over Bluetooth and Wi-Fi.",
        "Exposed the SDK to React Native through TurboModules on Android and iOS.",
        "Delivered live video streaming and remote control of smart cameras and video doorbells through these native modules.",
      ],
      tags: ["TurboModules", "Bluetooth", "Live video"],
      inStores: true,
    },
    {
      name: "Robot Lawn Mower",
      tagline: "Device control app",
      points: [
        "Built BLE connectivity and real-time control, with a live map of the mower's position, path, mowed areas, boundary and zones, plus joystick manual driving.",
      ],
      tags: ["BLE", "Live map", "Joystick"],
    },
    {
      name: "PopCons",
      tagline: "Collectible-toy companion app",
      points: [
        "Built interactive 3D character rendering with Three.js, and BLE control of smart light boards: discovery, pairing, connection lifecycle and real-time lighting.",
      ],
      tags: ["Three.js", "BLE"],
      inStores: true,
    },
  ] satisfies Product[],
};

export type Project = {
  name: string;
  blurb: string;
  stack: string[];
  status: string;
  repo: string;
  live?: string;
  accent: string; // tailwind gradient classes
};

export const projects: Project[] = [
  {
    name: "ChessPal",
    blurb:
      "An offline-first chess learning app with 3,200 bundled puzzles, opening guides, spaced repetition and on-device progress. Puzzle and opening content is verified with Stockfish, and CI runs type checks, lint, tests and an Android bundle build.",
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "Jest"],
    status: "In development",
    repo: "https://github.com/ayushbharadva/chesspal",
    accent: "from-lime-300 via-emerald-400 to-teal-500",
  },
  {
    name: "Overgrowth",
    blurb:
      "Feed it a GitHub username and it grows a living, generative tree from years of commits, languages, stars and abandoned side projects. Built for the DEV Weekend Challenge.",
    stack: ["Generative art", "GitHub API", "Gemini", "ElevenLabs"],
    status: "Live",
    repo: "https://github.com/ayushbharadva/overgrowth",
    live: "https://overgrowth-one.vercel.app",
    accent: "from-amber-300 via-orange-400 to-rose-500",
  },
  {
    name: "PatchPilot",
    blurb:
      "Incident memory that never goes stale. It remembers incidents from GitHub issues, recalls evidence-backed root causes, and forgets workarounds a new release has replaced. Built for the WeMakeDevs × Cognee hackathon.",
    stack: ["Cognee", "LLMs", "GitHub OAuth", "Python"],
    status: "Hackathon",
    repo: "https://github.com/ayushbharadva/patch-pilot",
    live: "https://patchpilotapp.vercel.app",
    accent: "from-sky-300 via-indigo-400 to-violet-500",
  },
  {
    name: "react-native-frame-metrics",
    blurb:
      "A jank diagnoser for React Native: measures UI-thread and JS-thread frame drops independently through a TurboModule, so the number points at the layer that needs fixing.",
    stack: ["TurboModules", "Performance", "Library"],
    status: "Pre-release",
    repo: "https://github.com/ayushbharadva/react-native-frame-metrics",
    accent: "from-fuchsia-300 via-pink-400 to-red-500",
  },
  {
    name: "SplitLedger",
    blurb:
      "An offline-first shared expense ledger: a durable mutation outbox over encrypted SQLite, where the network is a background sync channel rather than a dependency. Tuned for low-end Android.",
    stack: ["React Native", "SQLite", "Offline sync"],
    status: "Pre-release",
    repo: "https://github.com/ayushbharadva/splitledger",
    accent: "from-cyan-300 via-teal-400 to-emerald-500",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Kotlin", "Swift", "Python", "SQL"],
  },
  {
    group: "React Native",
    items: [
      "New Architecture",
      "Fabric",
      "TurboModules",
      "Hermes",
      "Reanimated",
      "Gesture Handler",
      "React Navigation",
      "Expo",
      "Zustand",
      "Redux",
      "Three.js",
      "@react-three/fiber",
    ],
  },
  {
    group: "Native & Device",
    items: [
      "Native Modules",
      "BLE",
      "MQTT",
      "WebRTC",
      "CallKit",
      "PushKit",
      "FCM",
      "APNs",
      "Keychain",
      "Keystore",
      "Xcode",
      "Gradle",
    ],
  },
  {
    group: "Data & APIs",
    items: [
      "REST",
      "axios",
      "SQLite",
      "AsyncStorage",
      "Protocol Buffers",
      "Firebase",
    ],
  },
  {
    group: "Testing & Delivery",
    items: [
      "Jest",
      "RNTL",
      "GitHub Actions",
      "GitLab CI",
      "Firebase App Distribution",
      "Sentry",
      "ESLint/Prettier",
    ],
  },
];

export const marquee = [
  "React Native",
  "TypeScript",
  "New Architecture",
  "TurboModules",
  "MQTT",
  "WebRTC",
  "BLE",
  "LLM function calling",
  "Reanimated",
  "Three.js",
  "Expo",
  "Zustand",
];

export const education = {
  school: "Darshan University",
  degree: "B.E. in Computer Engineering",
  period: "2020 – 2024",
  location: "Rajkot, Gujarat",
};
