export const personalInfo = {
  name: "Sai Narayana B",
  title: "Applied AI Engineer",
  tagline: "Taking LLM systems from prototype to production",
  email: "sainarayana2311@gmail.com",
  phone: "+91 8248881924",
  github: "https://github.com/SaiNarayana-B",
  githubHandle: "SaiNarayana-B",
  linkedin: "https://linkedin.com/in/sai23",
  linkedinHandle: "sai23",
  location: "Bengaluru, India",
  summary:
    "Applied AI Engineer with close to 2 years at Quantiphi taking LLM systems from prototype to production. Works across the full loop: agents and tool integrations, the evaluation and usage analytics that show whether they work, and the cost and latency engineering that keeps them viable at scale. As a Forward Deployed Engineer, took a client's core AI module from 15% to over 90% accuracy in 10 days and helped deliver a project scoped for 15 people with 6, in 50 of 90 planned days. Also builds and runs the company's Claude Code platform, where I traced and fixed a caching bug leaking over $1,000 a week.",
};

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    company: "Quantiphi",
    role: "Machine Learning Engineer (Applied GenAI)",
    location: "Bengaluru, India",
    period: "Jul 2025 - Present",
    highlights: [
      "Embedded as one of two Forward Deployed Engineers with a global academic publisher's developers to build an AI copyediting system for manuscripts and books using self-built spec-driven development (SDD) harnesses. Delivered with 6 people against a planned 15-person team, in 50 days against a 90-day plan.",
      "Learned the project in a day, then re-architected and tuned its core module, which applies copyediting rules to the right text and generates the suggested edits. Raised accuracy from 15% to above 90% in 10 days, keeping it on schedule.",
      "Fixed two other modules and wrote the architecture and implementation plan for the fourth.",
      "On a legal document AI project for a US client, extended the evaluation harness and built a rules correction engine that compares AI output with ground truth, finds the root cause of each miss, and fixes the gap in the rule cards.",
      "Built v2 of the FDE Advisor skill, the single entry point to the SDD harness my team built for Quantiphi, used by all FDEs and engineers working spec-driven. It now plans and executes tasks.",
      "Traced a cost leak of over $1,000 a week in the company-wide Claude Code endpoint to misplaced cache markers: every auto-mode safety-check call was writing a new 1-hour cache. Fixed it and several other endpoint bugs in production.",
      "Shipped to production a skill install command, a Google Search tool, and flex inference for Gemini models.",
      "Built Cypher, AI usage analytics across 2,000+ employees: scripts that capture Copilot, Kiro, and Claude Code logs, and a gateway endpoint that rates every request. Used shadow deployments to move it to a newer model with no increase in cost or latency.",
      "Built a conversational NL2SQL agent used by 50+ PMs and business leads, and designed and presented the QAssure MCP server after analysing the team's BigQuery, Drive and GCS data.",
      "Built TEX Agent, a multi-agent staffing system on Google ADK with RAG over 2,000+ documents. Cut runtime by 95% (45 min to 5 min).",
      "Cut daily inference cost from $4,000 to $2,500 (37%) with prompt caching and model routing across Gemini and Claude.",
    ],
  },
  {
    company: "Quantiphi",
    role: "Machine Learning Engineer Intern",
    location: "Bengaluru, India",
    period: "Jan 2025 - Jun 2025",
    highlights: [
      "Designed the AI Canvas Agent that generates solution docs and slide decks for 4 GTM teams, mapping stakeholders, business impact, and ROI from a single project brief.",
      "Developed the Rapid Pitch Agent that researches a target company's financials, AI/ML initiatives, and competitors, then produces a ready-to-use pitch deck for pre-sales teams.",
      "Implemented Google ADK framework and configured MCP servers to connect enterprise data sources with AI agents across 3 internal pilot projects.",
    ],
  },
];

export interface Project {
  name: string;
  description: string;
  tech: string[];
  links: { label: string; url: string }[];
  highlight: string;
}

export const projects: Project[] = [
  {
    name: "Forward Deployed Engineering: Spec-Driven Delivery",
    description:
      "Self-built spec-driven development harnesses that take requirements to specs, code, tests, and deployment, plus v2 of the FDE Advisor skill, the single entry point to the harness for all of Quantiphi's FDEs and spec-driven engineers, which plans and executes tasks. Embedded with a global academic publisher's developers on an AI copyediting system for manuscripts and books: re-architected the core module that applies copyediting rules and generates suggested edits, fixed two more modules, and designed the fourth.",
    tech: ["Claude Code", "Coding Agents", "Spec-Driven Development", "Python"],
    links: [],
    highlight:
      "Module accuracy from 15% to over 90% in 10 days. Project delivered with 6 people against a planned 15, in 50 of 90 days.",
  },
  {
    name: "patchwork-conventions",
    description:
      "AST-based codebase scanner that auto-generates CONVENTIONS.md for AI coding agents. Tree-sitter analysis detecting naming conventions, import patterns, error handling, testing frameworks, and API shapes across 5 languages with confidence scores and real code examples.",
    tech: ["Python", "Tree-sitter", "MCP", "PyPI", "CLI"],
    links: [
      { label: "GitHub", url: "https://github.com/SaiNarayana-B/patchwork" },
      { label: "PyPI", url: "https://pypi.org/project/patchwork-conventions/" },
    ],
    highlight:
      "Published to PyPI and MCP Registry. Integrates with Claude Code, Cursor, and GitHub Copilot.",
  },
  {
    name: "TEX Agent",
    description:
      "Multi-agent staffing system using Google ADK that takes a project ID or role description, spawns parallel agents for each required role, and returns top candidate recommendations with fit rationale. Backed by an ingestion pipeline that pulls 2,000+ project documents from Google Drive, summarises them via LLM, and indexes them into Vertex AI Vector Search for RAG retrieval.",
    tech: ["Google ADK", "RAG", "Vertex AI Vector Search", "BigQuery", "Python"],
    links: [],
    highlight: "95% runtime reduction — 45 min down to 5 min via dynamic parallel orchestration.",
  },
  {
    name: "QAssure: NL2SQL Agent & MCP Server",
    description:
      "Conversational NL2SQL agent that lets PMs and business leads query project health data in plain English, converts it to BigQuery SQL via an MCP server, and returns summarized results. Designed the QAssure MCP server after analysing the team's BigQuery tables, Drive and GCS data, then documented and presented it to the team.",
    tech: ["MCP", "BigQuery", "NL2SQL", "Python", "FastAPI"],
    links: [],
    highlight:
      "Used by 50+ PMs and business leads.",
  },
  {
    name: "Cypher",
    description:
      "AI usage analytics in two parts: scripts on developers' machines that capture interaction logs from Copilot, Kiro, and Claude Code, and an LLM gateway endpoint that analyses every Codeaira web app and Claude Code request, rates it, and classifies work as SDD or non-SDD. Shadow deployments in production moved it off a deprecated model to the latest one.",
    tech: ["Python", "LLM Gateway", "Flex Inference", "Shadow Deployment"],
    links: [],
    highlight:
      "Covers 2,000+ employees. Model upgrade with no increase in cost or latency.",
  },
  {
    name: "Codeaira: Company Claude Code Platform",
    description:
      "The company's AI coding platform: Claude Code and a web app behind an internal LLM gateway. Traced a cost leak to misplaced cache markers on auto-mode safety-check calls and fixed it, and shipped a skill install command, a Google Search tool, and flex inference for Gemini models. Earlier benchmarked the assistant against 5 open-source agents and rewrote its system prompts.",
    tech: ["Claude Code", "LLM Gateway", "Flex Inference", "TypeScript", "CLI"],
    links: [],
    highlight:
      "Caching fix stopped a cost leak of over $1,000 a week. All changes live in production.",
  },
  {
    name: "LLM Caching & Cost Optimization",
    description:
      "Ran implicit vs. explicit caching POC and restructured all agent system prompts. Set up dynamic LLM routing across Gemini and Claude model families to pick cheaper/faster models based on task complexity.",
    tech: ["Python", "Vertex AI", "Prompt Engineering", "Caching"],
    links: [],
    highlight:
      "Cut daily inference cost from $4,000 to $2,500 (37% reduction).",
  },
];

export const skills = {
  "AI & ML": [
    "Multi-Agent Orchestration",
    "Large Language Models",
    "RAG Pipelines",
    "NL2SQL",
    "Prompt Engineering",
    "Prompt Caching",
    "Chain-of-Thought",
    "Few-Shot Prompting",
    "Token Optimization",
    "LLM Evaluation",
    "Agentic AI",
    "MCP Servers",
    "A2A Protocol",
    "Function Calling",
    "Model Routing",
    "Guardrails",
  ],
  "Agent Frameworks & LLMs": [
    "Google ADK",
    "LangChain",
    "LangGraph",
    "Claude Agent SDK",
    "Copilot SDK",
    "OpenAI API",
    "Gemini API",
    "Anthropic API",
    "LLM Wiki",
    "Graphify",
  ],
  "Languages & Backend": [
    "Python",
    "SQL",
    "FastAPI",
    "Streamlit",
    "REST APIs",
    "Tree-sitter",
  ],
  "Cloud (GCP)": [
    "Vertex AI",
    "BigQuery",
    "Cloud Storage",
    "Cloud Run",
  ],
  "Dev Tools": [
    "VS Code Extensions",
    "FAISS",
    "Vertex AI Vector Search",
    "Embeddings",
    "Git",
    "GitLab CI/CD",
  ],
};

export const certifications = [
  {
    name: "Claude Certified Developer (Foundations)",
    issuer: "Anthropic",
    credlyUrl: "https://www.credly.com/badges/8a87f2f0-b7a9-44bd-aba3-441badc600eb/public_url",
  },
  {
    name: "Gemini Enterprise Forward Deployed Engineer Bootcamp",
    issuer: "Google Cloud",
    credlyUrl: "https://www.credly.com/badges/fab96f94-b05a-4974-8dda-7a991671dfaa/public_url",
  },
  {
    name: "Google Cloud Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    credlyUrl: "https://www.credly.com/badges/45d56da1-4f31-4a20-8e6e-58a8c726600a/public_url",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    issuer: "Google Cloud",
    credlyUrl: "https://www.credly.com/badges/f8ad1ba5-e2c4-4946-afed-0c52f53937c6/public_url",
  },
  {
    name: "Google Cloud Generative AI Leader",
    issuer: "Google Cloud",
    credlyUrl: "https://www.credly.com/badges/67700c4a-0d9e-4541-a207-04ce5cdc9b08/public_url",
  },
  {
    name: "Machine Learning Specialization",
    issuer: "Stanford University & DeepLearning.AI",
    credlyUrl: "https://www.coursera.org/account/accomplishments/specialization/FD6IL9KOCZKR",
  },
];

export const education = {
  institution: "SRM Institute of Science and Technology",
  degree: "B.Tech in Computer Science Engineering",
  period: "2021 - 2025",
  cgpa: "9.17",
};
