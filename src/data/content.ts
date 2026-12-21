// Single source of truth for the portfolio's copy.
// Drawn from the Applied AI resume and project READMEs.

export const profile = {
  name: "Ayush Bharadva",
  firstName: "Ayush",
  headline: "Applied AI Engineer",
  subline: "Python Backend & LLM Applications",
  intro:
    "I build LLM-powered applications and the Python backends behind them: tool calling, agentic workflows and retrieval. 3+ years of production software at ZURU Tech.",
  location: "Ahmedabad, India",
  email: "aayush.bharadva25@gmail.com",
  resume: "/Ayush_Bharadva_Resume.pdf",
  links: {
    github: "https://github.com/ayushbharadva",
    linkedin: "https://www.linkedin.com/in/ayushbharadva256/",
  },
  about:
    "I'm a software engineer with 3+ years at ZURU Tech, where my work has moved from product engineering into Applied AI. On Qe'ra, an AI smart-home assistant, I moved the LLM orchestration to the backend and built its function-calling workflow. I also contributed to Synex, an internal agentic assistant that reviews merge requests. Alongside that, I've built production backend APIs and asynchronous workflows on PostgreSQL. Today I focus on LLM applications, RAG and agentic workflows, with Python and FastAPI.",
  contactLine:
    "Open to Applied AI, AI Engineer and LLM application roles. Email is the fastest way to reach me.",
};

export type ExperienceArea = {
  area: string;
  name: string;
  tagline: string;
  points: string[];
  tags: string[];
};

export const experience = {
  company: "ZURU Tech",
  title: "Software Developer I",
  location: "Ahmedabad, India",
  period: "Aug 2023 – Present",
  summary:
    "Applied AI, agentic code review, backend services, and web and mobile product work.",
  areas: [
    {
      area: "Applied AI",
      name: "Qe'ra",
      tagline: "AI-powered smart-home assistant",
      points: [
        "Moved Qe'ra's AI orchestration from the app to backend services. OpenAI API access, prompts, tool definitions and conversation management now live on the server; device commands still run in the app.",
        "Built a multi-step function-calling workflow that turns a natural-language request into structured device actions, reads back the results the app reports, and writes the confirmation reply.",
        "Added PostgreSQL persistence for conversations, turns and tool calls, with idempotency, a cap on tool rounds, request deadlines, usage limits and safety checks enforced in code.",
        "Works by voice and text: speech-to-text feeds the model, and replies are cleaned of markdown and symbols before text-to-speech. The system prompt keeps Qe'ra to smart-home requests and has it ask a clarifying question when a request is ambiguous.",
      ],
      tags: ["OpenAI API", "Function calling", "PostgreSQL", "Speech-to-text / TTS"],
    },
    {
      area: "Agentic AI",
      name: "Synex",
      tagline: "Internal AI engineering assistant",
      points: [
        "Contributed to its merge request review workflow, which responds to GitLab and GitHub events, analyses code changes and posts contextual review comments.",
        "Worked on the LangGraph-orchestrated review flow: LLM tool calling and repository-context retrieval to inspect changed files and the code around them, with a critic model that filters out weak findings.",
      ],
      tags: ["LangGraph", "Tool calling", "Code retrieval", "GitLab / GitHub"],
    },
    {
      area: "Backend engineering",
      name: "Octopus Home",
      tagline: "Camera and video doorbell platform",
      points: [
        "Contributed to production backend APIs and PostgreSQL-backed workflows for authenticated access, per-camera cloud-storage settings and recording lifecycle management.",
        "Worked on asynchronous camera-event and recording-job workflows: deduplication, job coordination, and signed Cloudflare R2 media uploads and downloads.",
      ],
      tags: ["REST APIs", "PostgreSQL", "Async jobs", "Cloudflare R2"],
    },
    {
      area: "Product engineering",
      name: "Web and mobile",
      tagline: "React and React Native across ZURU products",
      points: [
        "Built React and React Native features across ZURU products: two major React Native upgrades onto the New Architecture, real-time device control over MQTT and BLE, WebRTC video calling, and TurboModules that bridge a native SDK into React Native.",
      ],
      tags: ["React", "React Native", "MQTT", "WebRTC"],
    },
  ] satisfies ExperienceArea[],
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

// Ordered for AI Engineer roles first, full stack second.
export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & LLMs",
    items: [
      "LLM function calling",
      "RAG",
      "Embeddings & vector search",
      "Prompt engineering",
      "OpenAI SDK",
      "Gemini API",
      "Knowledge graphs (Cognee)",
      "ElevenLabs",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Kotlin", "Swift"],
  },
  {
    group: "Backend & Data",
    items: [
      "FastAPI",
      "Pydantic",
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "REST APIs",
      "Firebase",
    ],
  },
  {
    group: "Frontend & Mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "New Architecture",
      "TurboModules",
      "Expo",
      "Reanimated",
      "React Navigation",
      "Zustand",
      "Redux",
    ],
  },
  {
    group: "Native & Real-time",
    items: [
      "Native Modules",
      "WebRTC",
      "MQTT",
      "BLE",
      "CallKit",
      "PushKit",
      "FCM",
      "APNs",
    ],
  },
  {
    group: "Testing & Delivery",
    items: [
      "Jest",
      "RNTL",
      "GitHub Actions",
      "GitLab CI",
      "Vercel",
      "Firebase App Distribution",
      "Sentry",
    ],
  },
];

export const marquee = [
  "LLM applications",
  "Function calling",
  "LangGraph",
  "RAG",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "pgvector",
  "Agentic workflows",
];

export const education = {
  school: "Gujarat Technological University",
  degree: "B.E. in Computer Engineering",
  period: "2020 – 2024",
};
