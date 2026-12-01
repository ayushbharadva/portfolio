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
  // Each phrase completes "I build React Native apps that are …"
  rotating: [
    "AI-powered",
    "production-ready",
    "built to scale",
    "real-time",
    "offline-first",
  ],
  summary:
    "I build production React Native apps for Android and iOS, with a focus on AI features and codebases that hold up as they grow. At ZURU Tech I built Qe'ra, an AI assistant that turns natural language into app actions through LLM function calling, led two major React Native version upgrades and the move to the New Architecture, and shipped apps that are live on the App Store and Google Play.",
};

export const stats = [
  { value: 3, suffix: "+", label: "years shipping React Native" },
  { value: 2, suffix: "", label: "apps live on the App Store & Google Play" },
  { value: 2, suffix: "", label: "major React Native version upgrades led" },
  { value: 4, suffix: "", label: "products built at ZURU Tech" },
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
      tagline: "Consumer app with an AI assistant",
      points: [
        "Designed and developed Qe'ra, an AI assistant that lets users control and monitor their home by voice and text, built on the OpenAI SDK with LLM function calling to run the matching action.",
        "Led two major React Native version upgrades, 0.65 to 0.75 and 0.75 to 0.82, moving the app onto the New Architecture and from React 17 to React 19.",
        "Engineered real-time state sync over MQTT across 8 device types, with live status updates in the app.",
        "Built in-app video calling: push-notification incoming calls, live audio/video over WebRTC and in-app call controls.",
      ],
      tags: [
        "LLM function calling",
        "OpenAI SDK",
        "New Architecture",
        "WebRTC",
      ],
    },
    {
      name: "Octopus Home",
      tagline: "Live video streaming app",
      points: [
        "Integrated a third-party SDK's sign-in and device pairing over Bluetooth and Wi-Fi.",
        "Exposed the SDK to React Native through TurboModules on Android and iOS.",
        "Delivered live video streaming and remote control of smart cameras and video doorbells through these native modules.",
      ],
      tags: ["TurboModules", "Native SDK bridging", "Live video"],
      inStores: true,
    },
    {
      name: "Robot Lawn Mower",
      tagline: "Real-time control app",
      points: [
        "Built BLE connectivity and real-time control, with a live map of the mower's position, path, mowed areas, boundary and zones, plus joystick manual driving.",
      ],
      tags: ["BLE", "Live map", "Joystick"],
    },
    {
      name: "PopCons",
      tagline: "3D companion app",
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
  status?: string;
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
    status: "Pre-release",
    repo: "https://github.com/ayushbharadva/chesspal",
    accent: "from-lime-300 via-emerald-400 to-teal-500",
  },
  {
    name: "PatchPilot",
    blurb:
      "Incident memory that never goes stale. It remembers incidents from GitHub issues, recalls evidence-backed root causes through graph-based retrieval, and forgets workarounds a new release has replaced. Built for the WeMakeDevs × Cognee hackathon.",
    stack: ["Cognee", "RAG", "LLMs", "Python"],
    status: "Live",
    repo: "https://github.com/ayushbharadva/patch-pilot",
    live: "https://patchpilotapp.vercel.app",
    accent: "from-sky-300 via-indigo-400 to-violet-500",
  },
  {
    name: "Overgrowth",
    blurb:
      "Feed it a GitHub username and it grows a living, generative tree from years of commits, languages, stars and abandoned side projects. Built for the DEV Weekend Challenge.",
    stack: ["Gemini", "ElevenLabs", "GitHub API", "Generative art"],
    status: "Live",
    repo: "https://github.com/ayushbharadva/overgrowth",
    live: "https://overgrowth-one.vercel.app",
    accent: "from-amber-300 via-orange-400 to-rose-500",
  },
  {
    name: "react-native-frame-metrics",
    blurb:
      "A jank diagnoser for React Native: measures UI-thread and JS-thread frame drops independently through a TurboModule, so the number points at the layer that needs fixing.",
    stack: ["TurboModules", "Performance", "Library"],
    repo: "https://github.com/ayushbharadva/react-native-frame-metrics",
    accent: "from-fuchsia-300 via-pink-400 to-red-500",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Kotlin", "Swift", "Python", "SQL"],
  },
  {
    group: "AI & LLMs",
    items: [
      "LLM function calling",
      "OpenAI SDK",
      "RAG",
      "Knowledge graphs (Cognee)",
      "Gemini API",
      "ElevenLabs",
      "Prompt engineering",
    ],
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
    group: "Native & Real-time",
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
  "LLM function calling",
  "RAG",
  "New Architecture",
  "TurboModules",
  "OpenAI SDK",
  "WebRTC",
  "Python",
  "Reanimated",
  "Expo",
  "Three.js",
];

export const education = {
  school: "Gujarat Technological University",
  degree: "B.E. in Computer Engineering",
  period: "2020 – 2024",
  location: "Rajkot, Gujarat",
};
