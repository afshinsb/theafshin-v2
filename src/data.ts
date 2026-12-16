import type { WorkExperience, ProjectData, SkillCategory } from "./types";

// Public by design. Both the browser and the server consume this module.
export const PERSONAL_INFO = {
  name: "Afshin Saberi",
  title: "Independent Software Developer",
  market: "Toronto & remote across Canada",
  email: "contact@theafshin.com",
  linkedin: "https://linkedin.com/in/theafshin",
  github: "https://github.com/afshinsb",
  portfolio: "https://theafshin.com",
  summary: "I build AI tools and backend services. Years of troubleshooting networks and managing access shaped how I write software. I test what happens when a payment arrives twice, a model skips a line or a service stops reporting.",
};

export const EDUCATION = [
  {
    degree: "Master of Engineering, Information Systems Security",
    institution: "Concordia University", period: "2022 – 2024",
    focus: "Network and operating systems security, cryptographic protocols and security evaluation. Machine learning coursework included classification and train/test splits.",
  },
  {
    degree: "Bachelor of Engineering, Information Technology",
    institution: "Fasa University", period: "2011 – 2015",
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "independent", role: PERSONAL_INFO.title, company: "BlushTime and independent projects", period: "2025 – Present",
    bullets: [
      "Built BlushTime, a bilingual booking application with separate paths for staff approval and immediate payment. Integrated PostgreSQL, Stripe and Google Calendar.",
      "Tested competing bookings, duplicate payment notifications and late payments. A local verification run passed 618 Vitest tests and 43 Playwright checks across desktop and mobile.",
      "Published PencilTap for Chrome and developed a Python translation service that detects missing dialogue and repairs it without changing subtitle timing.",
    ],
  },
  {
    id: "systems", role: "Systems Administrator", company: "Business systems and integrations", period: "Jan 2023 – Jan 2025",
    bullets: [
      "Worked with sales and administrative staff to reproduce and fix failures in Python scripts connecting a website to internal systems.",
      "Managed Microsoft 365 permissions and MFA. Investigated VPN failures using firewall rules, DNS records and connection logs.",
      "Patched Windows and Linux workloads, checked VMware services and supported recovery tests. Wrote Python scripts for AWS instance provisioning and PowerShell for routine administration.",
    ],
  },
  {
    id: "network-analyst", role: "Network Systems Analyst", company: "Multi-site operations", period: "Mar 2018 – Jan 2022",
    bullets: [
      "Maintained LAN and WAN connectivity across sites. Configured routing, switching, VPNs, firewall policies and network segmentation.",
      "Used Wireshark and device logs to isolate connectivity problems and documented network changes.",
    ],
  },
  {
    id: "technician", role: "Network Technician", company: "Network services", period: "Mar 2016 – Feb 2018",
    bullets: ["Installed network equipment and resolved device connectivity and service access problems across business sites."],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: "Applied AI", skills: ["Python and LLM integrations", "Prompt and cost comparisons", "Structured output validation", "Batch processing and retries"] },
  { title: "Backend", skills: ["FastAPI, REST and webhooks", "TypeScript, Next.js and React", "PostgreSQL and SQLite", "pytest, Vitest and Playwright"] },
  { title: "Security", skills: ["Identity, MFA and OAuth", "Role-based access controls", "VPNs, firewalls and segmentation", "Log analysis and patching"] },
  { title: "Infrastructure", skills: ["Linux, Windows and VMware", "Docker, Proxmox and GitHub Actions", "PowerShell and AWS provisioning", "Monitoring and restore tests"] },
];

export const PROJECTS = {
  blushtime: {
    title: "BlushTime", subtitle: "Booking and payments", areas: ["Backend", "Security"], featured: true,
    description: "Two customers can pick the same appointment. BlushTime holds the slot in PostgreSQL while one checks out and blocks times already taken in Google Calendar.",
    details: "The bilingual app supports approval and immediate payment. It verifies Stripe events, handles duplicate deliveries and flags payments received after a hold expires. Administrative changes are scoped to the business and recorded in an audit trail.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Playwright"],
  },
  penciltap: {
    title: "PencilTap", subtitle: "Published Chrome extension", areas: ["Applied AI", "Security"], featured: true,
    description: "Rewrite a selection without leaving the page. Preview the new wording, keep it or undo the change. Choose between hosted and local language models.",
    details: "The extension uses session storage by default and clears credentials when switching endpoints. Tests exercise editing and provider requests with a mock server and disposable browser profiles.",
    tech: ["TypeScript", "OpenAI Responses API", "Ollama", "LM Studio"],
    githubUrl: "https://github.com/afshinsb/PencilTap",
    storeUrl: "https://chromewebstore.google.com/detail/penciltap/gbknniblmhmibdbifkhbgjjcoidfncdo",
  },
  home_ops: {
    title: "Home Ops", subtitle: "Service monitoring", areas: ["Infrastructure", "Security"], featured: true,
    description: "A running container can still be serving errors. Home Ops shows service health, host metrics and backup checks together, and clears stale readings when monitoring stops.",
    details: "Guest sessions see only the apps shared with them. Release checks confirm that anonymous catalog requests are rejected. GitHub Actions runs tests on Linux, Windows and macOS. A public demo mode uses synthetic readings.",
    tech: ["Python", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/afshinsb/home-ops",
  },
  subtitle_translator: {
    title: "Universal Subtitle Translator", subtitle: "Translation and recovery", areas: ["Applied AI", "Backend"], featured: true,
    description: "A Python service extracts subtitles with FFmpeg, translates dialogue in batches and checks the returned cue IDs before writing the file.",
    details: "Retries missing lines without shifting timestamps. SQLite tracks progress and cancellation for up to ten concurrent files. Regression tests simulate incomplete replies, and an atomic write keeps interrupted output out of the final file.",
    tech: ["Python", "FastAPI", "OpenAI API", "SQLite", "Docker", "pytest"],
    githubUrl: "https://github.com/afshinsb/universal-subtitle-translator",
  },
  docshape: {
    title: "DocShape", subtitle: "Document permissions", areas: ["Security", "Backend"], featured: true,
    description: "A document workspace where owners, editors and viewers have different permissions. Revision checks prevent an older edit from overwriting newer work.",
    details: "OAuth protects project-scoped Model Context Protocol tools. A sandboxed browser handles previews and PDF export separately from the editing environment.",
    tech: ["TypeScript", "OAuth", "MCP", "Cloudflare Workers"],
  },
  recovery: {
    title: "Backup verification", subtitle: "Restore testing", areas: ["Infrastructure", "Security"], featured: true,
    description: "A backup coordinator checks workload coverage and verifies archive contents and checksums before rotating older copies.",
    details: "Test restores import PostgreSQL and MariaDB dumps in isolation and check recovered SQLite databases. This lab exercise covers selected workloads and keeps recovery procedures separate from live services.",
    tech: ["Python", "Bash", "systemd", "SHA-256"],
  },
  voxa: {
    title: "Voxa", subtitle: "Voice studio · Prerelease", areas: ["Applied AI", "Backend"],
    description: "Prepare a script for narration, translate between English and Persian and generate speech with a choice of providers.",
    details: "Server-side adapters separate speaker selection from delivery instructions. A mock provider supports interface testing without paid requests.",
    tech: ["Next.js", "TypeScript", "OpenAI", "Gemini", "ElevenLabs"],
    githubUrl: "https://github.com/afshinsb/voxa",
  },
  ai_rail: {
    title: "AI Rail", subtitle: "Developer automation · Alpha", areas: ["Applied AI", "Infrastructure"],
    description: "A Python CLI keeps AI-assisted development scoped to one GitHub issue. It prepares a work plan, checks and handoff notes for external coding tools.",
    details: "A verified snapshot helps detect changes made between testing and release. The CLI coordinates the work and does not run models itself.",
    tech: ["Python", "Git", "GitHub CLI", "pytest"],
    githubUrl: "https://github.com/afshinsb/ai-rail",
  },
  recruiter_chatbot: {
    title: "Portfolio AI Recruiter Chatbot", subtitle: "Public Q&A", areas: ["Applied AI", "Security", "Backend"],
    description: "The assistant on this site answers common hiring questions from reviewed professional information.",
    details: "Common questions resolve directly. For other questions, the OpenAI Responses API selects answer IDs. The server validates the selection and returns only approved text.",
    tech: ["TypeScript", "Cloudflare Pages Functions", "OpenAI", "Zod"],
    githubUrl: "https://github.com/afshinsb/theafshin-v2",
  },
  model_frontier: {
    title: "Model Frontier", subtitle: "Model comparison", areas: ["Applied AI"],
    description: "Compare published benchmark scores and estimated costs for the same workload across model configurations.",
    details: "Each score keeps its source and evaluation settings. The dashboard restricts comparisons to compatible measurements and includes a review step for imports.",
    tech: ["React", "TypeScript", "Zod"],
  },
  homelab: {
    title: "Self-hosted service lab", subtitle: "Systems operations", areas: ["Infrastructure", "Security"],
    description: "An independent lab for deploying Linux services, monitoring workloads and testing maintenance and rollback procedures.",
    details: "Exercises cover storage dependencies, separating administrative access from public services and tracing failures through DNS, routing and application logs.",
    tech: ["Linux", "Proxmox", "Docker Compose", "ZFS"],
  },
  dns: {
    title: "DNS failover", subtitle: "Network automation", areas: ["Infrastructure"],
    description: "A health monitor switches resolver priority after repeated failures. Separate recovery checks prevent rapid switching when a resolver is unstable.",
    details: "The monitor waits for repeated successful probes before restoring the preferred resolver. Configuration updates are atomic.",
    tech: ["Python", "Shell", "dnsmasq"],
  },
  isolation: {
    title: "Windows usage monitor", subtitle: "Process isolation", areas: ["Security"],
    description: "A desktop viewer displays usage data through a one-way pipe while a separate process handles account access.",
    details: "The viewer checks its sandbox before opening. Synthetic test files verify access restrictions without using live credentials.",
    tech: ["C#", ".NET", "Windows AppContainer"],
  },
  altkeeper: {
    title: "AltKeeper Multi-Device", subtitle: "Open-source fork", areas: ["Infrastructure", "Backend"],
    description: "Extended AltKeeper to handle multiple paired devices on a single server. Requests for different devices can run concurrently.",
    details: "The fork serializes operations for each device and rejects ambiguous matches. The original AltKeeper project provides the underlying server.",
    tech: ["Rust", "Linux", "Docker"],
    githubUrl: "https://github.com/afshinsb/altkeeper",
  },
  aida: {
    title: "AIDA", subtitle: "Desktop integration", areas: ["Backend"],
    description: "A Windows download manager with browser integration, persistent history and controls to pause and resume a transfer.",
    details: "Upgrade checks cover completed transfers, paused data and saved preferences. The browser can handle unsupported downloads directly.",
    tech: ["Rust", "Tauri", "TypeScript", "SQLite"],
  },
  glowbook: {
    title: "GlowBook", subtitle: "Multi-tenant prototype", areas: ["Backend", "Security"],
    description: "A scheduling demo with separate customer, staff and administrator workflows and business-specific permissions.",
    details: "The prototype records changes to appointments and client records. It is a separate project from BlushTime.",
    tech: ["React", "TypeScript", "Express"],
  },
  workflow: {
    title: "Document workflow", subtitle: "Background jobs", areas: ["Backend", "Applied AI"],
    description: "A document processing prototype extracts facts from PDF and LaTeX sources for manual review while keeping the originals intact.",
    details: "Collection, deduplication and document generation run as separate jobs. A review step handles exceptions and the system tracks previously generated files.",
    tech: ["PDF", "LaTeX", "Google Drive", "Google Sheets"],
  },
} satisfies Record<string, ProjectData>;

export const SUGGESTED_QUESTIONS = {
  recent_work: "What has Afshin built recently?",
  blushtime: "How does BlushTime handle duplicate payments?",
  ai_projects: "Which products use language models?",
  python_backend: "Where has he used Python and SQL?",
  security: "What security experience does he have?",
  infrastructure: "How has he tested service recovery?",
  employment: "Walk me through his career.",
  education: "What did he study?",
  role_fit: "Which roles fit his background?",
};
