// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  your bio, experience, skills and projects — no JSX needed.
// ─────────────────────────────────────────────────────────────
import IMAGES from "../images/images";

const icon = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${path}`;

export const profile = {
  name: "Maharshi Patel",
  firstName: "Maharshi",
  avatar: IMAGES.image1,
  roles: [
    "Software Developer",
    "Full Stack Developer",
    "ML Engineer",
    "Problem Solver",
  ],
  tagline:
    "I build full-stack web apps and machine-learning systems — from clean React interfaces to TensorFlow models in production.",
  about: [
    "I'm a software developer who enjoys working across the stack: designing APIs, building responsive interfaces, and training models that solve real problems.",
    "Lately I've been exploring practical applications of AI — computer vision, model deployment, and integrating ML into everyday products.",
  ],
  // Quick facts shown in the About section — edit freely.
  highlights: [
    { value: "10+", label: "Projects built" },
    { value: "20+", label: "Technologies" },
    { value: "ML + Web", label: "Focus areas" },
  ],
  availability: "Open to new opportunities",
  links: {
    github: "https://github.com/Maharshi2403",
    linkedin: "https://www.linkedin.com/in/maharshi-patel-a87b19227/",
    email: "", // e.g. "you@example.com" — leave empty to hide
    resume: "", // e.g. "/resume.pdf" (put the file in /public) — leave empty to hide
  },
};

// Newest first.
export const experience = [
  {
    role: "Software Development Engineer",
    company: "Lightspeed Commerce",
    period: "July 2025 — Present",
    location: "Toronto, ON",
    points: [
      "Develop and maintain full-stack features for cloud commerce, supporting merchant product, inventory, and order workflows.",
      "Build reusable React and TypeScript components for merchant-facing UIs, managing state, async data fetching, and API calls.",
      "Implement Node.js and .NET backend services and REST APIs for business logic, data processing, and integrations.",
      "Design and optimize database queries and data access patterns for efficient, consistent product and operational data.",
      "Troubleshoot issues, improve error handling, write automated tests, and contribute to Docker, Kubernetes, and CI/CD workflows.",
    ],
    tech: ["React", "TypeScript", "Node.js", ".NET", "REST APIs", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    role: "Software Engineer",
    company: "Celestica",
    period: "Sept 2024 — June 2025",
    location: "Ottawa, ON",
    points: [
      "Developed full-stack enterprise features, translating business requirements into functional frontend and backend solutions.",
      "Implemented backend services and REST APIs for application workflows, data processing, and internal system integrations.",
      "Designed and optimized database queries and data models; documented APIs with Swagger/OpenAPI and structured API tests.",
      "Delivered features in Agile sprints with cross-functional teams, contributing to planning, stand-ups, and retrospectives.",
      "Validated changes across Docker-based dev, QA, and staging environments through debugging and automated testing.",
    ],
    tech: ["REST APIs", "Swagger/OpenAPI", "Relational & NoSQL DBs", "Docker", "Agile"],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Shopify",
    period: "Jan 2024 — Apr 2024",
    location: "Toronto, ON",
    points: [
      "Developed reusable React components and responsive interfaces to support customer-facing product functionality.",
      "Implemented features and backend logic for product workflows, integrating frontends via GraphQL queries and mutations.",
      "Worked in Agile sprints, delivering scoped tickets each sprint and participating in planning, stand-ups, and code reviews.",
      "Tested features in local and staging environments, writing automated tests and debugging issues before release.",
    ],
    tech: ["React", "GraphQL", "Automated testing", "Agile"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: [
      { name: "C#", icon: icon("csharp/csharp-original.svg") },
      { name: "C++", icon: icon("cplusplus/cplusplus-original.svg") },
      { name: "TypeScript", icon: icon("typescript/typescript-original.svg") },
      { name: "JavaScript", icon: icon("javascript/javascript-original.svg") },
      { name: "Python", icon: icon("python/python-original.svg") },
      { name: "Rust", icon: icon("rust/rust-original.svg"), mono: true },
      { name: "Java", icon: icon("java/java-original.svg") },
    ],
  },
  {
    title: "Software Design",
    items: [
      { name: "OOP (C++, C#)" },
      { name: "Encapsulation & inheritance" },
      { name: "Polymorphism & abstraction" },
      { name: "Lock-free concurrency" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: icon("react/react-original.svg") },
      { name: "Next.js", icon: icon("nextjs/nextjs-original.svg"), mono: true },
      { name: "React Native", icon: icon("react/react-original.svg") },
      { name: "Redux", icon: icon("redux/redux-original.svg") },
      { name: "RxJS", icon: icon("rxjs/rxjs-original.svg") },
      { name: "Tailwind CSS", icon: icon("tailwindcss/tailwindcss-original.svg") },
      { name: "HTML5", icon: icon("html5/html5-original.svg") },
      { name: "CSS3", icon: icon("css3/css3-original.svg") },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: ".NET", icon: icon("dot-net/dot-net-original.svg") },
      { name: "ASP.NET Core", icon: icon("dotnetcore/dotnetcore-original.svg") },
      { name: "Node.js", icon: icon("nodejs/nodejs-original.svg") },
      { name: "Express", icon: icon("express/express-original.svg"), mono: true },
      { name: "Django", icon: icon("django/django-plain.svg"), mono: true },
      { name: "GraphQL", icon: icon("graphql/graphql-plain.svg") },
      { name: "Swagger/OpenAPI", icon: icon("swagger/swagger-original.svg") },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: icon("amazonwebservices/amazonwebservices-plain-wordmark.svg"), mono: true },
      { name: "GCP", icon: icon("googlecloud/googlecloud-original.svg") },
      { name: "Docker", icon: icon("docker/docker-original.svg") },
      { name: "Kubernetes", icon: icon("kubernetes/kubernetes-original.svg") },
      { name: "GitHub Actions", icon: icon("githubactions/githubactions-original.svg") },
      { name: "Linux", icon: icon("linux/linux-original.svg") },
      { name: "CI/CD" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: icon("postgresql/postgresql-original.svg") },
      { name: "MySQL", icon: icon("mysql/mysql-original.svg") },
      { name: "SQL Server", icon: icon("microsoftsqlserver/microsoftsqlserver-original.svg") },
      { name: "SQLite", icon: icon("sqlite/sqlite-original.svg") },
      { name: "MongoDB", icon: icon("mongodb/mongodb-original.svg") },
      { name: "DynamoDB", icon: icon("dynamodb/dynamodb-original.svg") },
    ],
  },
  {
    title: "AI / Machine Learning",
    items: [
      { name: "LLMs" },
      { name: "MCP" },
      { name: "Agentic workflows" },
      { name: "Prompt engineering" },
      { name: "Gemini" },
      { name: "TensorFlow", icon: icon("tensorflow/tensorflow-original.svg") },
      { name: "Keras", icon: icon("keras/keras-original.svg") },
    ],
  },
  {
    title: "Testing & Tools",
    items: [
      { name: "Jest", icon: icon("jest/jest-plain.svg") },
      { name: "Selenium", icon: icon("selenium/selenium-original.svg") },
      { name: "Postman", icon: icon("postman/postman-original.svg") },
      { name: "Hurl" },
      { name: "Git", icon: icon("git/git-original.svg") },
      { name: "GitHub", icon: icon("github/github-original.svg"), mono: true },
      { name: "Jira", icon: icon("jira/jira-original.svg") },
      { name: "Figma", icon: icon("figma/figma-original.svg") },
    ],
  },
];

// Prime / recent work — shown as large spotlight cards at the top of Projects.
// `visual` picks the illustration: "terminal" or "pipeline".
export const featuredProjects = [
  {
    name: "Nova",
    kicker: "AI coding harness",
    year: "2026",
    summary:
      "A token-efficient, multi-agent AI coding harness that turns complex ideas into working software through planning, dynamic agent orchestration, model routing and automated verification.",
    architecture:
      "A Rust daemon owns task state, scheduling, permissions, verification and Git integration; a Python intelligence layer proposes plans and coding actions over versioned JSONL. A CLI and a native macOS dashboard talk to it over an authenticated loopback API.",
    tags: ["Rust", "Python", "Swift", "LLM agents", "Git worktrees"],
    github: "https://github.com/Maharshi2403/Nova",
    live: "",
    visual: "terminal", // shown when no video is set
    // Demo video: put the file in /public/videos and set the path, e.g. "/videos/nova-demo.mp4".
    video: "/videos/nova-demo.mp4",
    videoPoster: "/videos/nova-demo-poster.jpg", // still image shown before the video loads
    videoTitle: "nova — parallel agents",
    features: [
      {
        title: "Multi-agent teams",
        text: "Built-in dev, research, explain and career teams. For big tasks an architect splits work into task cards, implementers build in parallel waves, then review, merge and commit.",
      },
      {
        title: "Parallel subagents",
        text: "Up to 32 subagents run at once, each in its own Git worktree. Changes merge back automatically; conflicts are kept on a branch instead of overwriting work.",
      },
      {
        title: "Model routing",
        text: "Connects OpenAI, Anthropic, Gemini, OpenRouter, Ollama and more, routing coding, review and architecture to different models. API keys stay in the OS keychain.",
      },
      {
        title: "Verified output",
        text: "A test checker sends the agent back if no test or build passed after its last edit, and research answers must quote the pages they cite — Nova checks every quote.",
      },
      {
        title: "Permission model",
        text: "Read-only actions run freely; edits and commands need approval. Plan and accept-edits modes, deny/allow rules and per-domain web approvals keep you in control.",
      },
      {
        title: "Live agent dashboard",
        text: "A full-screen terminal view of every agent — current tool, tokens, estimated spend and merge results — plus a native macOS desktop app.",
      },
    ],
  },
  {
    name: "FlashSale",
    kicker: "High-frequency order engine",
    year: "2026",
    summary:
      "A flash-sale backend inspired by high-frequency-trading architecture: a lock-free order book that ingests concurrent purchase requests, reserves inventory atomically and streams live stock to every buyer.",
    architecture:
      "ASP.NET Core minimal APIs publish orders into an LMAX Disruptor ring buffer. A chain of handlers validates, reserves stock and completes each order, while SignalR pushes stock changes to the React frontend in real time.",
    tags: ["C#", ".NET", "LMAX Disruptor", "SignalR", "React", "TypeScript", "Docker"],
    github: "https://github.com/Maharshi2403/FlashSale",
    live: "https://flash-sale-amber.vercel.app",
    visual: "pipeline",
    features: [
      {
        title: "Disruptor ring buffer",
        text: "Moved from channels to an LMAX Disruptor with multiple producers and a busy-spin wait strategy for low-latency, lossless order ingestion.",
      },
      {
        title: "Staged order pipeline",
        text: "Validation → atomic inventory reservation → completion. Failed orders automatically release the stock they reserved.",
      },
      {
        title: "Real-time stock",
        text: "A SignalR hub broadcasts every inventory change, so all buyers see remaining stock update live.",
      },
      {
        title: "Async ticketing",
        text: "Completed orders flow through a bounded channel to issue tickets with built-in backpressure.",
      },
      {
        title: "Role-gated endpoints",
        text: "Buyers place orders; admins get filtered endpoints to view the order queue, inventory and reset stock.",
      },
      {
        title: "Containerised API",
        text: "The .NET API ships with a Dockerfile, alongside a React 19 + Tailwind frontend deployed on Vercel.",
      },
    ],
  },
];

export const projects = [
  {
    name: "Cat vs Dog Classifier",
    description:
      "A convolutional neural network that classifies images of cats and dogs, with a full preprocessing and training pipeline.",
    tags: ["TensorFlow", "Keras", "CNN", "Computer Vision"],
    image: IMAGES.catvdog,
    github: "https://github.com/Maharshi2403/Cat-vs-Dog",
    live: "",
    featured: true,
  },
  {
    name: "Bank Management System",
    description:
      "Desktop banking app with authentication, account management and transactions backed by a relational database.",
    tags: ["Java", "Swing", "MySQL"],
    image: IMAGES.bank,
    github: "https://github.com/Maharshi2403/BankManagement",
    live: "",
  },
  {
    name: "Travel Checklist",
    description:
      "A packing-list app for trips: add, check off, sort and clear items, built around React hooks and state.",
    tags: ["React", "Hooks"],
    image: IMAGES.travel,
    github: "https://github.com/Maharshi2403/Travel-Checklist/tree/main/checklist",
    live: "",
  },
  {
    name: "Encryption / Decryption Tool",
    description:
      "Command-line tool to encrypt and decrypt text, structured with packages, interfaces and abstract classes.",
    tags: ["Java", "OOP"],
    image: IMAGES.encrypt,
    github: "https://github.com/Maharshi2403/Encryption-Decryption-Text",
    live: "",
  },
  {
    name: "Snake Game",
    description:
      "The classic arcade game rebuilt with Python's Turtle graphics and an object-oriented design.",
    tags: ["Python", "Turtle", "OOP"],
    image: IMAGES.snake,
    github: "https://github.com/Maharshi2403/Snake-Game",
    live: "",
  },
];
