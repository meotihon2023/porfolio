export type ArtId = "parking" | "skills" | "chat" | "sheet" | "travel" | "shop";

export type Project = {
  id: ArtId;
  name: string;
  /** One line shown under the card. */
  line: string;
  period: string;
  context: string;
  role: string;
  teamSize?: number;
  points: string[];
  tech: string[];
};

export type Job = {
  company: string;
  period: string;
  place?: string;
  role: string;
  about?: string;
  points: string[];
  /** Shown as chips that open the project sheet. */
  projects?: ArtId[];
};

export const site = {
  url: "https://porfolio1998.vercel.app",
  title: "Phan Công Minh, front-end developer",
  description:
    "Front-end developer in Da Nang with 6+ years building web products for Japanese and Korean clients. Vue/Nuxt, React/Next.js, TypeScript, and AI-assisted development with Claude Code and MCP.",
};

export const person = {
  name: "Phan Công Minh",
  role: "Front-end developer",
  phone: "0968932953",
  email: "congminhphan98@gmail.com",
  cv: "/PhanCongMinh_FrontendDeveloper_2026.pdf",
  intro:
    "Front-end developer in Da Nang. I’ve spent 6+ years building web products for Japanese and Korean clients, and I now work on carparking.jp at AZoom.",
};

/** Six projects: the first three fill the top row of the grid. */
export const projects: Project[] = [
  {
    id: "parking",
    name: "carparking.jp",
    line: "Parking search across Japan",
    period: "Mar 2026 to now",
    context: "AZoom",
    role: "Front-end developer",
    points: [
      "Build SEO-critical, server-rendered pages for desktop and mobile, and take on back-end tasks in the Express/MySQL API.",
      "Caught a production email bug outside my task scope, traced the root cause, proposed the fix the team approved, and documented the bug pattern in our knowledge base.",
      "Investigated site-wide rent-display mismatches: wrote production MySQL and Elasticsearch queries to size the impact and found gaps in a related search-index task.",
    ],
    tech: ["Nuxt 2 SSR", "Express", "Knex", "MySQL", "Elasticsearch"],
  },
  {
    id: "skills",
    name: "Claude Code skills",
    line: "AI tooling for the whole task flow",
    period: "2026",
    context: "AZoom",
    role: "Author",
    points: [
      "Built a suite of 10+ Claude Code skills, from requirement analysis to resolving PR comments.",
      "Built the figma-spec plugin, adopted by our Bridge SE to draft a task spec directly from Figma.",
      "Connected Claude to Figma, ClickUp, Playwright and a code-dependency graph through MCP, with helper scripts on the Figma REST API.",
      "Ran an internal seminar for the dev team on building specs from Figma.",
    ],
    tech: ["Claude Code", "MCP", "Figma REST API", "ClickUp", "Playwright"],
  },
  {
    id: "chat",
    name: "Chatwork",
    line: "Business chat, in a team of 30",
    period: "Jun 2023 to Jun 2025",
    context: "Monstarlab, for Chatwork",
    role: "Middle front-end developer",
    teamSize: 30,
    points: [
      "Built UI and business logic from detailed specifications.",
      "Mocked APIs with MSW based on the Ruby back end’s responses, so front-end work could move independently.",
      "Wrote unit tests and self-reviewed to maintain code quality.",
      "Managed permissions and deployments for the development environment.",
    ],
    tech: ["React", "Next.js", "NestJS", "Socket.io", "Redux Toolkit", "TailwindCSS"],
  },
  {
    id: "sheet",
    name: "Minagine",
    line: "Excel specs turned into a web system",
    period: "Mar 2022 to May 2023",
    context: "Monstarlab, for a client in Japan",
    role: "Middle front-end developer",
    teamSize: 20,
    points: [
      "Built UI and system logic from Excel-based specifications.",
      "Added real-time features with Socket.io.",
      "Wrote unit tests and refactored for maintainability.",
    ],
    tech: ["Nuxt 3", "Vue 3 (Composition API)", "TypeScript", "Nitro", "VueUse", "Pinia", "Sass", "Zod", "Axios", "Day.js"],
  },
  {
    id: "travel",
    name: "Travel booking",
    line: "Booking flows for web and mobile",
    period: "Mar 2022 to Mar 2023",
    context: "Monstarlab, for a client in Japan",
    role: "Middle front-end developer",
    teamSize: 30,
    points: [
      "Built booking flows for web and mobile browsers.",
      "Refined the UX and user journeys based on client feedback.",
      "Integrated Firebase Authentication and Realtime Database.",
      "Deployed on Vercel with CI/CD pipelines.",
    ],
    tech: ["React", "Next.js", "Node.js", "Express", "Firebase", "Strapi", "TailwindCSS", "Redux"],
  },
  {
    id: "shop",
    name: "45CM",
    line: "E-commerce for a Korean client",
    period: "Feb 2020 to Jan 2022",
    context: "Freelance, for a client in Korea",
    role: "Front-end developer",
    teamSize: 15,
    points: [
      "Built e-commerce pages, product listing and shopping cart logic.",
      "Integrated Strapi CMS for dynamic product and content management.",
      "Handled deployment to development and staging environments.",
      "Reviewed code and supported the back-end team on API integration.",
    ],
    tech: ["React", "Redux", "Strapi CMS", "MySQL", "Docker", "Laravel 9", "REST API", "SCSS", "Bootstrap"],
  },
];

/** The task flow the Claude Code skills cover, in order. */
export const flow = [
  "Requirement analysis",
  "Technical solution",
  "QA test cases",
  "Playwright E2E",
  "Estimation",
  "Code review",
  "PR comments",
  "Specs from Figma",
];

export const principles = [
  {
    title: "AI drafts, people decide",
    body: "Nothing is posted or pushed without human review.",
  },
  {
    title: "Every claim needs a source",
    body: "Real code, real data or the real design.",
  },
  {
    title: "Knowledge lives in files",
    body: "Rules and bug patterns are written down, so neither the AI nor the team repeats the same mistake.",
  },
];

export const jobs: Job[] = [
  {
    company: "AZoom",
    period: "Mar 2026 to now",
    place: "Da Nang, Vietnam",
    role: "Front-end developer",
    about: "carparking.jp, a parking-search platform in Japan",
    points: [
      "Build server-rendered pages where SEO matters, and work in the Express/MySQL API when a task needs it.",
      "Built 10+ Claude Code skills and the figma-spec plugin, now used by our Bridge SE.",
      "Ran an internal seminar on building specs from Figma with the Figma API and MCP.",
    ],
    projects: ["parking", "skills"],
  },
  {
    company: "Freelance",
    period: "Jul 2025 to Feb 2026",
    place: "Remote",
    role: "Front-end developer",
    points: [
      "Delivered front-end work for remote clients with React/Next.js and Vue/Nuxt, from UI implementation to API integration and deployment.",
    ],
  },
  {
    company: "Monstarlab",
    period: "Mar 2022 to Jun 2025",
    role: "Front-end sub-leader",
    about: "Employee of the Year",
    points: [
      "Led technical direction for the front-end team: kept code quality high through reviews and standardized workflows, and unblocked members on complex UI and architecture problems.",
      "Turned designs into responsive, interactive interfaces consistent with design standards.",
      "Handled critical production issues and performance bottlenecks with back-end, QA and client teams.",
    ],
    projects: ["chat", "sheet", "travel"],
  },
  {
    company: "Freelance",
    period: "Feb 2020 to Feb 2022",
    role: "Front-end developer",
    points: [
      "Built e-commerce features for 45CM, a Korean client: product listing, shopping cart logic and Strapi CMS integration.",
      "Handled deployments to development and staging, reviewed code and supported the back-end team on API integration.",
    ],
    projects: ["shop"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Front end",
    items: ["Vue", "Nuxt", "Pinia", "React", "Next.js", "Redux Toolkit", "TypeScript", "TailwindCSS", "SCSS/SASS", "Ant Design", "MUI", "Bootstrap", "HTML5/CSS3"],
  },
  {
    group: "Back end",
    items: ["Node.js", "Express", "NestJS", "Next.js API Routes", "Strapi CMS", "Laravel 9", "REST API"],
  },
  {
    group: "Data",
    items: ["MySQL", "MongoDB", "Elasticsearch", "Firestore", "Firebase Realtime Database", "Prisma", "Mongoose", "Knex"],
  },
  {
    group: "AI",
    items: ["Claude Code (skills, plugins)", "Model Context Protocol (MCP)", "OpenAI API"],
  },
  { group: "Testing", items: ["Playwright (E2E)", "Unit testing", "MSW"] },
  {
    group: "Tools",
    items: ["Git", "GitHub", "GitLab", "Docker", "Jenkins", "CI/CD", "Figma", "ClickUp", "Postman", "Vercel", "Netlify", "Firebase", "Slack"],
  },
];

export const background: { label: string; title: string; detail: string }[] = [
  { label: "Education", title: "Software Technology", detail: "University of Industry and Trade, 2016 to 2020" },
  { label: "Award", title: "Employee of the Year", detail: "Monstarlab" },
  { label: "Certificate", title: "Monstar Academia", detail: "February 2023" },
  { label: "Off the clock", title: "Soccer, volleyball, traveling", detail: "And team building" },
];
