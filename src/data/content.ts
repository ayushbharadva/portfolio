// Single source of truth for the site's copy.
// Drawn from the Applied AI resume and the READMEs and code of each project.

export const profile = {
  name: "Ayush Bharadva",
  headline: "AI Engineer",
  subline: "LLM applications, agents and RAG",
  statement: "I build LLM applications and the Python backends behind them: tool calling, agents and retrieval, with checks in code around what the model does.",
  background: "3+ years of production software at ZURU\u00a0Tech, now working on AI assistants.",
  location: "Ahmedabad, India",
  siteUrl: "https://portfolio-ayushbharadva.vercel.app",
  repo: "https://github.com/ayushbharadva/portfolio",
  email: "aayush.bharadva25@gmail.com",
  resume: "/Ayush_Bharadva_Resume.pdf",
  links: {
    github: "https://github.com/ayushbharadva",
    linkedin: "https://www.linkedin.com/in/ayushbharadva256/",
    x: "https://x.com/aayush_bharadva",
  },
  contactLine: "I'm open to AI Engineer, Applied AI and LLM application roles. Email is the fastest way to reach me.",
};

export type Step = { by: "Model" | "Check" | "App" | "Reply"; text: string; code?: string };

export type ExperienceArea = {
  id: string;
  area: string;
  name: string;
  tagline: string;
  lead: string;
  points: string[];
  tags: string[];
  /** The parts a request passes through, in order. */
  parts?: { name: string; does: string; check?: boolean }[];
};

export const experience = {
  title: "Software Developer I",
  company: "ZURU Tech",
  location: "Ahmedabad, India",
  period: "Aug 2023 – Present",
  summary:
    "I work on two AI systems: a smart-home assistant that acts on requests, and an agent that reviews code. I came to them from backend and product work, so I can build the whole path from the model to the screen.",
  areas: [
    {
      id: "ai-assistant",
      area: "Applied AI",
      name: "AI assistant",
      tagline: "Smart-home control by voice and text",
      lead: "Moved the assistant's LLM orchestration out of the app and onto the server. OpenAI API access, prompts, tool definitions and conversation management now live in backend services; device commands still run in the app.",
      points: [
        "Built a multi-step function-calling workflow that turns a natural-language request into structured device actions, reads back the results the app reports, and writes the confirmation reply.",
        "Added PostgreSQL persistence for conversations, turns and tool calls, with idempotency, a cap on tool rounds, request deadlines, usage limits and safety checks enforced in code.",
        "Works by voice and text: speech-to-text feeds the model, and replies are cleaned of markdown and symbols before text-to-speech. The system prompt keeps it to smart-home requests and has it ask a clarifying question when a request is ambiguous.",
      ],
      tags: ["LLM (OpenAI API)", "Function calling", "PostgreSQL", "Speech-to-text and text-to-speech"],
      parts: [
        { name: "App", does: "Takes a request by voice or text" },
        { name: "Backend", does: "Adds the prompt, the tools and the conversation so far" },
        { name: "Model", does: "Answers with a tool call" },
        { name: "Checks", does: "Stop repeats, extra tool rounds and late requests", check: true },
        { name: "Device", does: "The app runs the command and reports the result" },
      ],
    },
    {
      id: "synex",
      area: "Agentic AI",
      name: "Synex",
      tagline: "Internal agent for engineering teams",
      lead: "Contributed to the agent's merge request review: it responds to GitLab and GitHub events, analyses the code changes and posts review comments in context.",
      points: [
        "Worked on the review flow, which LangGraph orchestrates. The model uses tool calls and repository-context retrieval to inspect the changed files and the code around them.",
        "A critic model then reads the findings and filters out the weak ones before anything is posted.",
      ],
      tags: ["LangGraph", "Tool calling", "Code retrieval", "GitLab and GitHub"],
      parts: [
        { name: "Event", does: "A merge request opens in GitLab or GitHub" },
        { name: "Tools", does: "Read the changed files and the code around them" },
        { name: "Model", does: "Writes its review findings" },
        { name: "Critic", does: "A second model filters out the weak ones", check: true },
        { name: "Comments", does: "Posted on the merge request, in context" },
      ],
    },
    {
      id: "octopus-home",
      area: "Backend",
      name: "Octopus Home",
      tagline: "Camera and video doorbell platform",
      lead: "Contributed to production backend APIs and PostgreSQL-backed workflows for authenticated access, per-camera cloud-storage settings and recording lifecycle management.",
      points: [
        "Worked on asynchronous camera-event and recording-job workflows: deduplication, job coordination, and signed Cloudflare R2 media uploads and downloads.",
      ],
      tags: ["REST APIs", "PostgreSQL", "Async jobs", "Cloudflare R2"],
    },
    {
      id: "web-and-mobile",
      area: "Product",
      name: "Web and mobile",
      tagline: "React and React Native across ZURU\u00a0Tech products",
      lead: "Built React and React Native features across several products, including two major React Native upgrades onto the New Architecture.",
      points: [
        "Real-time device control over MQTT and BLE, WebRTC video calling, and TurboModules that bridge a native SDK into React Native.",
      ],
      tags: ["React", "React Native", "MQTT", "WebRTC"],
    },
  ] satisfies ExperienceArea[],
};

export const education = {
  school: "Gujarat Technological University",
  degree: "B.E. in Computer Engineering",
  period: "2020 – 2024",
};

export type Block = { heading: string; text?: string; items?: string[] };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  line: string; // one sentence, used on the home page and in link previews
  status: string;
  when: string;
  stack: string[];
  repo: string;
  live?: { url: string; card: string; page: string }; // where to get it, and its button on the front page and the project page
  figure: { title: string; note: string };
  /** The walkthrough on the front page. Each stage has its own picture in src/components/stories. */
  story: { title: string; text: string }[];
  numbers: { value: string; label: string }[];
  blocks: Block[];
};

export const projects: Project[] = [
  {
    slug: "pwork",
    name: "pwork",
    kind: "Agent for insurance renewals",
    line: "Compares a renewal letter with last year's policy and writes the email that asks why the price went up. Nothing is sent without your approval.",
    status: "Live demo with made-up papers",
    when: "Dec 2026, for the Sarvam Year-End Hackathon",
    stack: ["Python", "FastAPI", "LangGraph", "Sarvam AI", "MCP", "Celery", "Redis", "PostgreSQL", "pgvector", "Next.js", "Docker", "AWS", "pytest"],
    repo: "https://github.com/ayushbharadva/agent-pwork",
    live: { url: "https://pwork.site", card: "Live app", page: "Open the live app" },
    figure: {
      title: "Try to get a wrong email past the checks",
      note: "The facts and the first draft come from the project's made-up sample papers. The checks are its own rules, ported from Python to run on this page. No model runs here.",
    },
    story: [
      { title: "A renewal letter arrives", text: "It asks for ₹9,200 and says the no-claim discount is not applied. It doesn't say what you paid last year." },
      { title: "pwork finds what changed", text: "It reads the letter, finds last year's policy and asks you about anything it isn't sure of. Python does the maths: ₹1,400 more, and a 20% discount is gone." },
      { title: "The model writes, code checks", text: "The model writes the email to the insurer. Code compares its numbers with the papers and sends a wrong draft back." },
      { title: "You decide", text: "An approval counts for one exact text. Change a word and you approve again. Only then is the email sent, and only once." },
    ],
    numbers: [
      { value: "168 of 170", label: "facts read correctly from 40 made-up papers, with the other 2 marked for a person to check" },
      { value: "0 of 27", label: "attempts to send an email without approval got through" },
      { value: "326", label: "automatic tests, run on every push" },
    ],
    blocks: [
      {
        heading: "The problem",
        text: "A renewal letter tells you what to pay, but often not what changed. To find out, you have to dig out the old policy, compare the two and write to the insurer. That is easy to put off until the policy ends.",
      },
      {
        heading: "What it does",
        text: "It takes a PDF or a photo of the letter and checks it for hidden instructions to an AI. Then it finds the old policy, compares the two and drafts the email. It can explain the result in 10 Indian languages and read it aloud. If the insurer doesn't reply in three days, it drafts a reminder, which also needs your approval.",
      },
      {
        heading: "Decisions that mattered",
        items: [
          "The model reads and writes. Python does the maths, compares the policies and checks every number in the email.",
          "The tool that sends email takes only the number of an approval, never a text or an address. A fooled agent can't send anything else.",
          "The agent's state is saved in PostgreSQL, so it can wait days for an answer and continue after a restart.",
          "The public demo has a fixed AI budget and daily limits, so a stranger can't use up all the credit.",
        ],
      },
      {
        heading: "What broke along the way",
        items: [
          "The document model read a wrong policy number with high confidence. Code now checks the value too, not only the confidence.",
          "A draft swapped two correct amounts, and the check for invented numbers let it pass. There is now a check for the direction as well.",
          "A hidden instruction scored as harmless once it was cut into two pieces, so whole pages are scored.",
        ],
      },
      {
        heading: "Testing",
        text: "The tests use a pretend model, so they are free and run on every push. A separate script measures the real models on 40 papers: reading, search, emails, and letters that try to trick the agent.",
      },
      {
        heading: "Known limits",
        text: "All test papers are made up, so real letters can still surprise it. It compares only the premium and the discount, and its emails go to a test inbox, not to a real insurer.",
      },
    ],
  },
  {
    slug: "patchpilot",
    name: "PatchPilot",
    kind: "Incident memory for engineering teams",
    line: "Recalls past incidents with the evidence behind each root cause, and forgets workarounds that a new release has replaced.",
    status: "Live",
    when: "Jun to Jul 2026, for the WeMakeDevs × Cognee hackathon",
    stack: ["Python", "FastAPI", "Cognee", "Mistral", "Next.js", "pytest"],
    repo: "https://github.com/ayushbharadva/patch-pilot",
    live: { url: "https://patchpilotapp.vercel.app", card: "Live app", page: "Open the live app" },
    figure: {
      title: "Watch an old fix go stale",
      note: "A replay of the project's own demo, using the three documents in its seed folder. The live app runs this through Cognee and Mistral.",
    },
    story: [
      { title: "A bug comes in", text: "Someone reports that forgot-password emails aren't sending. The team has seen this before, but the answer sits in old tickets and chat." },
      { title: "PatchPilot recalls what happened", text: "Past incidents and release notes live in a knowledge graph. It finds the report on the stuck mail worker, and the workaround the team used in 1.8." },
      { title: "A new release changes the answer", text: "The 1.9 notes say the mail worker is gone. PatchPilot marks the 1.8 workaround as stale, so it can't be recommended any more." },
      { title: "The answer shows its evidence", text: "The recommendation now follows 1.9 and lists the documents behind it. Forgetting the stale workaround leaves the incident record untouched." },
    ],
    numbers: [
      { value: "12", label: "FastAPI endpoints" },
      { value: "68", label: "pytest tests" },
      { value: "19.7 s", label: "for the whole recall, drift and forget loop, measured locally" },
    ],
    blocks: [
      {
        heading: "The problem",
        text: "Incident knowledge is scattered across GitHub issues, tickets and chat. Old workarounds keep getting recommended after a release has replaced them.",
      },
      {
        heading: "What it does",
        text: "It ingests GitHub issues, tickets and changelogs into a knowledge-graph memory. For a new bug, it returns a root-cause recommendation with the past-incident evidence behind it. When a release note replaces a workaround, it flags that workaround as stale and removes just that dataset.",
      },
      {
        heading: "Decisions that mattered",
        items: [
          "Each release gets its own dataset, so forgetting a stale workaround never touches the durable incident records.",
          "The graph answer is combined with the raw retrieved text, so every recommendation shows its evidence.",
          "GitHub sync is incremental, and the server builds every GitHub URL itself, so users can't make it call other sites.",
          "The server refuses to forget the incident records or the newest release, whatever the frontend asks for.",
        ],
      },
      {
        heading: "What broke along the way",
        items: [
          "Pinned the Mistral client to 1.x because 2.x breaks Cognee's import, and patched a Cognee adapter bug.",
          "Ran database migrations at startup, because self-hosting Cognee skips them.",
          "Runs on a single worker because the graph database file is locked by one process.",
        ],
      },
      {
        heading: "Testing",
        text: "A pytest suite, plus a script that drives the whole demo loop over HTTP and fails if it takes longer than 120 seconds.",
      },
      {
        heading: "Known limits",
        text: "The \"accept fix\" feedback is wired up but doesn't yet visibly change results.",
      },
    ],
  },
  {
    slug: "chesspal",
    name: "ChessPal",
    kind: "Offline chess app with engine-checked answers",
    line: "Teaches beginners with 3,200 puzzles, and answers every wrong move with the reply that punishes it. No account and no internet needed.",
    status: "Live on Google Play",
    when: "Since Oct 2026",
    stack: ["React Native", "Expo", "TypeScript", "Stockfish", "Zustand", "Jest"],
    live: { url: "https://play.google.com/store/apps/details?id=com.ayushbharadva.chess", card: "Google Play", page: "Get it on Google Play" },
    repo: "https://github.com/ayushbharadva/chesspal",
    figure: {
      title: "Play a puzzle from the app",
      note: "Puzzle 02NG1 from the app, with its real stored replies. Pieces: RhosGFX, CC0.",
    },
    story: [
      { title: "A beginner tries a move", text: "The rook slides over to attack the queen. It looks right, but it loses the rook." },
      { title: "The app plays the reply", text: "Black takes the rook. Seeing the punishment teaches more than a red cross does." },
      { title: "The reply was checked in advance", text: "The phone doesn't work it out on the spot. Stockfish found the best answer to every wrong move beforehand, and the app looks it up." },
      { title: "Then the right move makes sense", text: "The knight takes on f6 and attacks the king and the queen at once. Black can only save one of them." },
    ],
    numbers: [
      { value: "3,200", label: "puzzles checked with Stockfish" },
      { value: "164,296", label: "wrong moves with a stored reply" },
      { value: "3.6 h", label: "of engine time to find those replies" },
    ],
    blocks: [
      {
        heading: "The problem",
        text: "A wrong move used to shake the board and say \"Not quite\". That doesn't tell a beginner why it was wrong. Seeing the opponent's reply does.",
      },
      {
        heading: "How it works",
        text: "The puzzles need no chess engine on the phone. Stockfish runs ahead of time on a computer, finds the best reply to every legal wrong move in every puzzle, and the results are bundled as data. On the phone, the reply slides in and one line says why it works.",
      },
      {
        heading: "Decisions that mattered",
        items: [
          "Puzzle answers come from data that an engine checked, never from a guess in the app.",
          "Progress stays on the phone. There is no server, no account and no subscription.",
          "Spaced repetition brings puzzles back after a delay, including ones that were solved the first time.",
          "Each big choice has a short decision record in the repo, 21 so far, with what was rejected and why.",
        ],
      },
      {
        heading: "Testing",
        text: "CI runs type checks, lint, tests and an Android bundle build. The tests cover complete workouts, saved state and the legality of every bundled puzzle.",
      },
      {
        heading: "Known limits",
        text: "It's out for Android only, with no iPhone release yet. Progress is stored only on the phone, so uninstalling the app deletes it.",
      },
    ],
  },
];

export const libraries = [
  {
    name: "react-native-frame-metrics",
    kind: "npm library for React Native",
    line: "Built to time the UI thread and the JS thread separately, so dropped frames point at the thread that caused them. It uses a TurboModule, with Kotlin on Android and Objective-C++ on iOS.",
    status: "0.0.1, pre-release",
    npm: "https://www.npmjs.com/package/react-native-frame-metrics",
    repo: "https://github.com/ayushbharadva/react-native-frame-metrics",
  },
];

// Ordered by how central each competency is to AI engineering roles. `usedIn` points at the proof.
export const skills: { group: string; items: string[]; usedIn: { label: string; href: string }[] }[] = [
  {
    group: "LLM applications",
    items: ["OpenAI API", "LiteLLM", "Function and tool calling", "Structured outputs", "Prompt engineering"],
    usedIn: [
      { label: "AI assistant", href: "/#ai-assistant" },
      { label: "pwork", href: "/work/pwork" },
      { label: "PatchPilot", href: "/work/patchpilot" },
    ],
  },
  {
    group: "Agents",
    items: ["LangGraph", "Agentic workflows", "MCP (Model Context Protocol)"],
    usedIn: [
      { label: "pwork", href: "/work/pwork" },
      { label: "Synex", href: "/#synex" },
    ],
  },
  {
    group: "RAG and retrieval",
    items: ["RAG", "Embeddings", "Vector search", "Knowledge graphs (Cognee)"],
    usedIn: [
      { label: "PatchPilot", href: "/work/patchpilot" },
      { label: "pwork", href: "/work/pwork" },
      { label: "Synex", href: "/#synex" },
    ],
  },
  {
    group: "Python backend",
    items: ["Python", "FastAPI", "Pydantic", "REST API design", "Async processing", "Background jobs"],
    usedIn: [
      { label: "pwork", href: "/work/pwork" },
      { label: "PatchPilot", href: "/work/patchpilot" },
    ],
  },
  {
    group: "Data and infrastructure",
    items: ["PostgreSQL", "pgvector", "Redis", "SQLite", "SQL", "Docker", "AWS", "Cloudflare R2"],
    usedIn: [
      { label: "AI assistant", href: "/#ai-assistant" },
      { label: "pwork", href: "/work/pwork" },
      { label: "Octopus Home", href: "/#octopus-home" },
    ],
  },
  {
    group: "Testing and delivery",
    items: ["pytest", "Jest", "API testing", "LLM output validation", "GitHub Actions", "GitLab CI"],
    usedIn: [
      { label: "pwork", href: "/work/pwork" },
      { label: "PatchPilot", href: "/work/patchpilot" },
      { label: "ChessPal", href: "/work/chesspal" },
    ],
  },
  {
    group: "Web and mobile",
    items: ["TypeScript", "JavaScript", "React", "React Native", "MQTT", "WebRTC"],
    usedIn: [
      { label: "Web and mobile work", href: "/#web-and-mobile" },
      { label: "ChessPal", href: "/work/chesspal" },
    ],
  },
];
