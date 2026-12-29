// Everything the site says lives in this one file.
// Edit text, numbers, projects or skills here; the components read from it.

export const profile = {
  name: "Osama Atta",
  eyebrow: "Full-stack software engineer",
  roleShort: "Full-stack engineer", // where space is tight (the narrowest phones, and the pinned header below 1024px)
  location: "Omaha, NE, USA",
  timeZone: "America/Chicago", // drives the live local time next to the location
  coordinates: "41.2565°N 95.9345°W",
  headline: "I build the whole tech stack. AI included.",
  // Wrap words in **double asterisks** to make them bold. It opens with my current role, so update it when that changes.
  intro:
    "**Senior Project Engineer** in FinTech at **Union Pacific**. **Five years** building production systems with **Java/Spring**, **TypeScript/Angular** and **AI**, on a foundation in computer engineering and embedded firmware.",
  email: "osama.obeid@hotmail.com",
  github: "https://github.com/osama-atta",
  linkedin: "https://www.linkedin.com/in/osama-atta3",
  // The résumé: the PDF people download, and a picture of its page for the in-page preview.
  // When you update the résumé, replace both files in /public (see the README).
  resumeFile: "/resume.pdf",
  resumePreview: "/resume-preview.webp",
  resumePreviewSize: { width: 1700, height: 2200 },
  resumeDownloadName: "Osama-Atta-Resume.pdf",
  resumeUpdated: "Oct 2026",
};

// Messages for the LED display. Each entry is one "frame" of up to two lines.
// Supported characters: A–Z, 0–9, space and . , ! ? ' / - $ % + : & ·
export const ledFrames: string[][] = [
  ["HI, I'M", "OSAMA ATTA"],
  ["FULL-STACK", "ENGINEER"],
  ["BASED IN", "OMAHA, NE, USA"],
];

export type Metric = {
  id: string;
  label: string;
  sub: string;
  prefix?: string;
  suffix?: string;
  value: number;
  decimals: number;
  /** What the multimeter shows when a visitor probes this test point. */
  probe: {
    mode: string; // shown on the meter's display, like a multimeter range
    measured: string; // what the number is and how it came about
    role: string;
    dates: string;
    projectId?: string; // links to a project card in "Selected work"
  };
};

export const metrics: Metric[] = [
  {
    id: "TP1",
    label: "Cost savings",
    sub: "from analytics tools",
    prefix: "$",
    suffix: "M",
    value: 4.6,
    decimals: 1,
    probe: {
      mode: "USD · SAVED",
      measured:
        "Two web apps on an Oracle database, Java/Spring back end and TypeScript/Angular front end that collect crew productivity metrics, so locomotives are properly utilized.",
      role: "Project Engineer, Operations · Union Pacific",
      dates: "Oct 2024 – Dec 2025",
      projectId: "utilization",
    },
  },
  {
    id: "TP2",
    label: "Uptime",
    sub: "on the products I support",
    suffix: "%",
    value: 99.94,
    decimals: 2,
    probe: {
      mode: "% · UPTIME",
      measured: "Uptime across multiple products while I provided on-call support, through proactive monitoring and rapid issue resolution.",
      role: "Associate Senior Application Developer, Operations · Union Pacific",
      dates: "May 2023 – Oct 2024",
      projectId: "telemetry",
    },
  },
  {
    id: "TP3",
    label: "Devices connected",
    sub: "sending data to my services",
    suffix: "K+",
    value: 10,
    decimals: 0,
    probe: {
      mode: "DEVICES",
      measured:
        "Android devices in the field whose telemetry I expanded, by building Java-based microservices and optimizing back-end data processing.",
      role: "Associate Senior Application Developer, Operations · Union Pacific",
      dates: "May 2023 – Oct 2024",
      projectId: "telemetry",
    },
  },
  {
    id: "TP4",
    label: "Fewer user issues",
    sub: "after fixes and features",
    suffix: "%",
    value: 63,
    decimals: 0,
    probe: {
      mode: "% · CONCERNS ↓",
      measured: "Drop in user concerns after I shipped customer-requested features and critical fixes across Android and web apps.",
      role: "Project Engineer, Operations · Union Pacific",
      dates: "Oct 2024 – Dec 2025",
      projectId: "customer",
    },
  },
];

export type NowItem = {
  id: string;
  channel: string; // e.g. "At work"
  status: string; // shown next to the blinking activity LED
  title: string;
  detail: string;
  /** Optional live counter, worked out from today's date in the visitor's browser. */
  counter?: { kind: "since" | "until"; year: number; month: number; label: string };
  tags?: string[];
  link?: { href: string; label: string };
};

// "What I'm working on now". Months are 1–12.
export const nowItems: NowItem[] = [
  {
    id: "work",
    channel: "At work",
    status: "ACTIVE",
    title: "FinTech at Union Pacific",
    detail:
      "Modernizing the financial systems behind America's largest railroad. As a Senior Project Engineer in FinTech, I build and maintain full-stack applications across finance, payroll and marketing, from an AI-powered app that reads payment details out of customer emails to a new platform for managing market dimensions.",
    counter: { kind: "since", year: 2025, month: 12, label: "MONTHS IN ROLE" },
  },
  {
    id: "home",
    channel: "At home",
    status: "BUILDING",
    title: "That looks tasty",
    detail:
      "A calorie tracker built around AI. Snap a photo or describe a meal, and AI works out what's on the plate, then asks about what it can't see, like cooking oil. Two embedded devices will work alongside it: a kitchen scale that gives it real weights instead of guesses, and an e-ink fridge display that shows what's left of the day's budget. The scale already weighs on its own. Next is Wi-Fi, so it can talk to the app.",
    tags: ["Claude AI", "ESP32", "E-ink display", "FastAPI", "React"],
    link: { href: "#project-that-looks-tasty", label: "See the project →" },
  },
];

// Skills, grouped by topic. `plain` holds everyday words for a topic: they aren't shown, but the search finds them.
// `about` says what each skill is, in words anyone can follow. How a skill was used is on the work itself (see `how` below).
export const skillGroups = [
  {
    id: "back",
    label: "Back end",
    plain: "backend, business systems",
    skills: [
      { id: "java", label: "Java", about: "A programming language for large business systems." },
      { id: "spring", label: "Spring / Spring Boot", about: "Ready-made building blocks for Java systems." },
      { id: "jakarta", label: "Jakarta EE", about: "A set of standards for business software in Java." },
      { id: "maven", label: "Maven", about: "Puts Java projects together from their parts." },
      { id: "jms", label: "JMS", about: "Passes messages between systems." },
      { id: "rest", label: "REST APIs", about: "The common way for systems to talk to each other." },
      { id: "micro", label: "Microservices", about: "One big system split into small, separate services." },
      { id: "python", label: "Python / FastAPI", about: "A programming language and a toolkit for building services with it." },
    ],
  },
  {
    id: "front",
    label: "Front end & mobile",
    plain: "frontend, websites & apps",
    skills: [
      { id: "ts", label: "TypeScript", about: "JavaScript with extra checks that catch mistakes early." },
      { id: "js", label: "JavaScript", about: "The language that makes web pages interactive." },
      { id: "angular", label: "Angular", about: "A toolkit for building web apps." },
      { id: "html", label: "HTML/CSS", about: "The structure and styling of every web page." },
      { id: "android", label: "Android", about: "Apps for Android phones and devices." },
      { id: "react", label: "React / Next.js", about: "Toolkits for building websites and web apps." },
      { id: "tailwind", label: "Tailwind CSS", about: "A faster way to style web pages." },
    ],
  },
  {
    id: "data",
    label: "Data",
    plain: "",
    skills: [
      { id: "oracle", label: "Oracle / SQL", about: "A large business database, and the language for asking it questions." },
      { id: "jdbc", label: "JDBC", about: "Connects Java programs to a database." },
      { id: "liquibase", label: "Liquibase", about: "Keeps track of every change to a database." },
      { id: "mysql", label: "MySQL", about: "A widely used free database." },
    ],
  },
  {
    id: "ops",
    label: "Testing & DevOps",
    plain: "testing & releases",
    skills: [
      { id: "junit", label: "JUnit / Mockito", about: "Automatic checks for Java code." },
      { id: "testng", label: "TestNG", about: "Another tool for checking Java code." },
      { id: "jasmine", label: "Jasmine", about: "Automatic checks for web code." },
      { id: "git", label: "Git", about: "Keeps the full history of a project's code." },
      { id: "gha", label: "GitHub Actions", about: "Tests and releases code automatically." },
      { id: "jenkins", label: "Jenkins", about: "Another tool that tests and releases code." },
      { id: "cicd", label: "CI/CD", about: "Testing and releasing every change automatically." },
      { id: "k8s", label: "Kubernetes", about: "Keeps many running services healthy." },
      { id: "linux", label: "Linux/Unix", about: "The operating system most servers run on." },
      { id: "amplify", label: "AWS Amplify", about: "Hosts websites on Amazon's cloud." },
      { id: "docker", label: "Docker", about: "Packs an app so it runs the same anywhere." },
      { id: "tailscale", label: "Tailscale", about: "A private network between your own devices." },
    ],
  },
  {
    id: "ai",
    label: "AI",
    plain: "",
    skills: [
      { id: "aiapps", label: "AI integration", about: "Adding AI features to a product." },
      { id: "openspec", label: "Spec-driven dev (OpenSpec)", about: "Writing down exactly what to build before AI helps build it." },
      { id: "aidev", label: "AI-assisted dev", about: "Using AI tools to write software." },
      { id: "pytorch", label: "Python / PyTorch", about: "A toolkit for training AI models." },
    ],
  },
  {
    id: "hw",
    label: "Hardware",
    plain: "electronics",
    skills: [
      { id: "c", label: "Embedded C", about: "The language that runs inside small devices." },
      { id: "mcu", label: "STM32 / ESP32 / ESP8266", about: "Tiny computers used inside devices." },
      { id: "pcb", label: "PCB design", about: "Drawing the circuit boards inside electronics." },
      { id: "mqtt", label: "MQTT / IoT", about: "How connected devices send messages." },
      { id: "nodered", label: "Node-RED", about: "A visual tool for linking devices together." },
      { id: "pi", label: "Raspberry Pi", about: "A small, low-cost computer." },
    ],
  },
  {
    id: "lead",
    label: "Leadership",
    plain: "working with people",
    skills: [
      { id: "lead", label: "Team leadership", about: "Guiding a team to finish a project." },
      { id: "mentor", label: "Mentoring", about: "Helping newer teammates grow." },
      { id: "stake", label: "Stakeholder partnership", about: "Working closely with the people who need the software." },
      { id: "adopt", label: "Driving adoption", about: "Helping teams start using something new." },
      { id: "xteam", label: "Cross-team coordination", about: "Keeping several teams in step." },
      { id: "own", label: "Ownership & on-call", about: "Being responsible when something breaks." },
      { id: "agile", label: "Agile / Scrum", about: "Working in short steps with regular feedback." },
    ],
  },
] as const;

export type SkillGroupId = (typeof skillGroups)[number]["id"];
export type SkillId = (typeof skillGroups)[number]["skills"][number]["id"];

/** One piece of work. It shows up under every skill it lists. */
export type Work = {
  id: string;
  title: string;
  /** What it is, in a sentence or two of plain words. */
  summary: string;
  /** One short line at the bottom of its box. */
  result?: string;
  /** Opens with "Read more". Without one, the summary is shown instead. */
  story?: { problem: string; action: string };
  skills: SkillId[];
  /** How each skill was used here. Skills without a line show the summary, and work with a line is listed first. */
  how?: Partial<Record<SkillId, string>>;
  href?: string; // add a link when the case study page exists
};

// The main projects.
export const projects: Work[] = [
  {
    id: "ai-payments",
    title: "AI payment extraction",
    summary: "Reads payment details out of customers' emails and applies them to what those customers owe. Anything unusual goes to a person to check.",
    result: "5% more accurate than the old system",
    story: {
      problem: "Payment details came in through customers' emails, and the old system got more of them wrong.",
      action: "Built an app that reads the emails, applies the payments and asks a person to check anything unusual.",
    },
    skills: ["java", "spring", "rest", "aiapps", "openspec", "aidev", "jdbc", "liquibase"],
    how: {
      java: "The app that reads the payment details is written in Java.",
      spring: "The app that reads the payment details is built on Spring.",
      aiapps: "Reads the payment details out of customers' emails.",
      openspec: "Wrote down exactly what to build first, then built it with AI tools.",
      aidev: "Built the app with the help of AI coding tools.",
    },
  },
  {
    id: "utilization",
    title: "Resource utilization platform",
    summary: "Two web apps that track crew productivity, so expensive equipment gets put to its best use.",
    result: "$4.6M saved",
    story: {
      problem: "Expensive equipment wasn't always put to its best use.",
      action: "Built two web apps that track how productive crews are.",
    },
    skills: ["java", "spring", "ts", "angular", "oracle", "rest", "agile", "jdbc", "liquibase"],
    how: {
      java: "Runs behind the scenes in both web apps.",
      spring: "Runs behind the scenes in both web apps.",
      angular: "Used for the screens of both web apps.",
      oracle: "Stores the data behind both apps.",
    },
  },
  {
    id: "marketing",
    title: "Self-service marketing data",
    summary: "Lets the marketing team keep its own data up to date instead of filing requests for every change.",
    result: "No more manual requests",
    story: {
      problem: "The marketing team had to file a request every time their data needed a change.",
      action: "Built an app that lets them update it themselves and checks what they enter.",
    },
    skills: ["java", "spring", "ts", "angular", "oracle", "rest", "openspec", "aidev", "stake", "adopt", "jdbc", "liquibase"],
    how: {
      openspec: "Wrote down exactly what to build first, then built it with AI tools.",
      aidev: "Built the app with the help of AI coding tools.",
      adopt: "I'm now recommending this way of building to other teams.",
    },
  },
  {
    id: "finance-modernization",
    title: "Finance platform modernization",
    summary: "Moved the apps that track money coming in and going out onto newer technology.",
    result: "Known security problems fixed",
    story: {
      problem: "The apps that track money coming in and going out ran on older technology.",
      action: "Moved them onto newer versions and replaced outdated parts.",
    },
    skills: ["java", "spring", "jakarta", "maven", "jms", "jdbc", "liquibase"],
    how: {
      java: "Moved the apps from Java 8 to Java 17.",
      spring: "Moved the apps onto Spring Boot.",
      jakarta: "Moved the apps from the older Java standards to this one.",
      maven: "Cleaned up the setup files that put the apps together.",
      jms: "Replaced it with direct web calls between systems.",
    },
  },
  {
    id: "modernization",
    title: "Legacy apps rebuilt for today",
    summary: "Led four interns who rebuilt two heavily used older apps.",
    result: "Two busy apps now work on phones",
    story: {
      problem: "Two heavily used apps were built on older technology.",
      action: "Led four interns who rebuilt them.",
    },
    skills: ["ts", "angular", "html", "java", "lead", "mentor", "jdbc", "liquibase"],
    how: {
      angular: "Rebuilt two older apps with it, so they work on phones.",
      lead: "Led four interns who rebuilt two heavily used apps.",
      mentor: "Guided four interns through rebuilding two apps.",
    },
  },
  {
    id: "that-looks-tasty",
    title: "That looks tasty",
    summary: "A calorie tracker I built for myself. Take a photo of a meal and it works out the calories. A matching kitchen scale is in progress.",
    result: "I use it every day",
    story: {
      problem: "I wanted counting calories to work like a daily budget.",
      action: "Built a phone app and a server that log a meal from a photo, a description or a barcode.",
    },
    skills: ["python", "rest", "react", "ts", "tailwind", "aiapps", "docker", "pi", "mcu"],
    how: {
      python: "Wrote the app's server, which keeps the food log and does the math.",
      rest: "Connects the phone app to its server.",
      react: "Built the screens of the phone app.",
      ts: "Wrote the code behind the phone app.",
      tailwind: "Styled the phone app.",
      aiapps: "Claude works out what the food is from a photo or a description.",
      docker: "Packs the app and its server together, so they run on my Raspberry Pi.",
      pi: "The app's server runs on one.",
      mcu: "An ESP32 chip runs the kitchen scale I'm building.",
    },
  },
];

// Smaller work. Listed after the main projects.
export const builds: Work[] = [
  {
    id: "customer",
    title: "Customer-driven app improvements",
    summary: "Added features people asked for and fixed critical problems, on Android and the web.",
    result: "63% fewer support tickets in a year",
    skills: ["android", "angular", "ts", "java", "stake", "agile", "jdbc", "liquibase"],
  },
  {
    id: "go-links",
    title: "Private go links",
    summary: "Short, easy names for the web pages I use, running on a small computer I manage.",
    skills: ["docker", "tailscale", "pi", "linux"],
    how: {
      docker: "Runs my link service on a Raspberry Pi.",
      tailscale: "Runs Tailscale's free link tool, so short names work on all my devices.",
      pi: "The small computer my link service runs on.",
      linux: "Runs on the small computer that hosts my links.",
    },
  },
  {
    id: "telemetry",
    title: "Telemetry microservices",
    summary: "Collects information from more than 10,000 Android devices.",
    skills: ["java", "micro", "android", "jdbc", "liquibase"],
    how: {
      java: "Services that collect information from more than 10,000 Android devices.",
      micro: "Small services that collect information from more than 10,000 Android devices.",
    },
  },
  {
    id: "on-call",
    title: "On-call reliability",
    summary: "Helped keep several products running 99.94% of the time.",
    skills: ["k8s", "linux", "own"],
    how: {
      own: "Helped keep several products running 99.94% of the time.",
    },
  },
  {
    id: "github",
    title: "GitHub and GitHub Actions migration",
    summary: "Led a move to new tools for storing and releasing code, without breaking any releases.",
    skills: ["git", "gha", "jenkins", "cicd", "lead"],
    how: {
      git: "Led the move of our code from GitLab to GitHub.",
      gha: "Led the move to it for testing and releasing code.",
      jenkins: "Led the move away from it, without breaking any releases.",
      lead: "Led the move to new tools for storing and releasing code.",
    },
  },
  {
    id: "boards",
    title: "Microcontroller boards",
    summary: "Designed circuit boards and wrote the code that runs on them.",
    skills: ["c", "mcu", "pcb"],
    how: {
      c: "Wrote the code that runs on the boards.",
      mcu: "Designed two boards, each around a different chip.",
      pcb: "Designed the layout of the boards.",
    },
  },
  {
    id: "ux",
    title: "UX improvement initiative",
    summary: "Work to make software easier to use. Usage went up 15%, and I mentored an intern.",
    skills: ["angular", "html", "mentor"],
    how: {
      mentor: "Mentored an intern working on making software easier to use.",
    },
  },
  {
    id: "ai-tools",
    title: "AI developer tools rollout",
    summary: "Rolled out AI tools for developers. The whole company adopted them later.",
    skills: ["aidev", "adopt"],
    how: {
      aidev: "Rolled out AI coding tools that the whole company adopted later.",
      adopt: "Rolled out AI tools that the whole company adopted later.",
    },
  },
  {
    id: "payroll",
    title: "Off-cycle payroll workflow",
    summary: "Lets people submit, review and approve payments outside the normal pay schedule.",
    skills: ["java", "spring", "angular", "stake", "jdbc", "liquibase"],
  },
  {
    id: "netcontrol",
    title: "Mainframe-to-API cutover",
    summary: "Represented my team in a company-wide move off an older central computer system.",
    skills: ["rest", "xteam"],
    how: {
      xteam: "Represented my team in a company-wide move to newer systems.",
    },
  },
  {
    id: "angular-migration",
    title: "AngularJS to Angular migration",
    summary: "Moved an older web app to newer technology, so it's faster and easier to look after.",
    skills: ["angular", "ts", "js"],
    how: {
      angular: "Moved an older app to a newer version of Angular.",
      ts: "Moved an older app's code over to it.",
    },
  },
  {
    id: "work-orders",
    title: "Mobile work-order app",
    summary: "A work-order app for phones, with automatic checks covering 80% of the code.",
    skills: ["java", "spring", "angular", "junit", "testng", "jasmine", "agile", "jdbc", "liquibase"],
    how: {
      junit: "Part of the automatic checks that cover 80% of the app's code.",
      testng: "Part of the automatic checks that cover 80% of the app's code.",
      jasmine: "Part of the automatic checks that cover 80% of the app's code.",
    },
  },
  {
    id: "thermal",
    title: "Thermal water storage system",
    summary: "A connected water storage system that reports live data.",
    skills: ["c", "mcu", "mqtt", "nodered", "mysql"],
    how: {
      c: "Reads 15 temperature sensors and decides how the pumps and valves run.",
      mcu: "STM32 and ESP8266 chips run the controls and the Wi-Fi.",
      mqtt: "Sends the sensor readings to the dashboard.",
      nodered: "Shows live gauges and charts for 15 sensors.",
      mysql: "Stores the sensor readings over time.",
    },
  },
  {
    id: "portfolio",
    title: "This portfolio",
    summary: "This website. It updates automatically when I change the code.",
    skills: ["react", "ts", "tailwind", "amplify", "cicd"],
    how: {
      react: "Built this website with it.",
      ts: "Wrote this website's code.",
      tailwind: "Styled this website with it.",
      amplify: "Hosts this website.",
      cicd: "This site updates automatically when I change the code.",
    },
  },
];

export const experience = [
  { title: "Senior Project Engineer, FinTech", org: "Union Pacific", dates: "Dec 2025 – now", current: true },
  { title: "Project Engineer, Operations", org: "Union Pacific", dates: "Oct 2024 – Dec 2025" },
  { title: "Associate Senior Application Developer, Operations", org: "Union Pacific", dates: "May 2023 – Oct 2024" },
  { title: "Technology Year-Round Intern, Operations", org: "Union Pacific", dates: "Oct 2021 – May 2023" },
];

export const education = [
  { title: "Artificial Intelligence Certificate", detail: "University of Nebraska at Omaha · Dec 2026" },
  { title: "B.S. Computer Engineering", detail: "University of Nebraska–Lincoln · 2023 · Minors in Math and CS" },
];
