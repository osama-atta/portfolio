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
  // When you update the résumé, rebuild both files in /public (see resume/README.md).
  resumeFile: "/resume.pdf",
  resumePreview: "/resume-preview.webp",
  resumePreviewSize: { width: 1700, height: 2200 },
  resumeDownloadName: "Osama-Atta-Resume.pdf",
  resumeUpdated: "Dec 2026",
};

// My best results, shown under the intro. `project` is the id of the project below that each one opens.
export const keyNumbers = [
  { value: "$4.6M", label: "saved in one quarter", detail: "with an app that tracks locomotives", project: "utilization" },
  { value: "63%", label: "fewer support tickets", detail: "in a year, after app fixes and new features", project: "customer" },
  { value: "99.94%", label: "uptime", detail: "on the products I supported on call", project: "on-call" },
  { value: "1,000s", label: "of code repositories", detail: "covered by QA automation I built alone", project: "qa-automation" },
];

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
    sub: "in one quarter",
    prefix: "$",
    suffix: "M",
    value: 4.6,
    decimals: 1,
    probe: {
      mode: "USD · SAVED",
      measured:
        "Money saved in one quarter across the whole railroad network, by an app that follows locomotives in the train yard and the crews assigned to them. Java/Spring back end, TypeScript/Angular front end, Oracle database.",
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
      "A calorie tracker built around AI. Snap a photo or describe a meal, and AI works out what's on the plate, then asks about what it can't see, like cooking oil. Two devices will work alongside it: a kitchen scale, so AI can use the food's real weight, and an e-ink display that shows the calories left for the day and the week, and whether I'm on track. The scale already weighs on its own. Next is Wi-Fi, so it can talk to the app.",
    tags: ["Claude AI", "ESP32", "E-ink display", "FastAPI", "React"],
    link: { href: "#project-that-looks-tasty", label: "See the project →" },
  },
];

// Skills, grouped by topic. `plain` holds everyday words for a topic: they aren't shown, but the search finds them.
// `note` is for a skill that isn't part of a project here: it says where I used it.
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
      { id: "robot", label: "Robot Framework / Playwright", about: "Tools that test software automatically, the way a person would use it." },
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
      { id: "pytorch", label: "Python / PyTorch", about: "A toolkit for training AI models.", note: "I used it in class for my AI certificate at the University of Nebraska at Omaha." },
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
  /** When it was done, as "YYYY-MM". No `to` means it's still going. Work is listed newest first. */
  when: { from: string; to?: string };
  skills: SkillId[];
  /** How each skill was used here. Skills without a line show the summary. */
  how?: Partial<Record<SkillId, string>>;
  href?: string; // add a link when the case study page exists
  github?: string; // the repository, if it's public
};

/** Newest first: by when it ended (still going comes first), then by when it started. Ties keep the order they're written in. */
export function newestFirst(work: Work[]): Work[] {
  const key = (w: Work) => `${w.when.to ?? "9999-12"} ${w.when.from}`;
  return [...work].sort((a, b) => key(b).localeCompare(key(a)));
}

// The main projects, newest first. The dates come from the roles on Osama's résumé, so work from the same role shares them.
// The wording comes from Osama's own notes, so check with him before changing what it claims.
export const projects: Work[] = newestFirst([
  {
    id: "that-looks-tasty",
    title: "That looks tasty",
    summary: "A calorie tracker I built for myself. Describe a meal or take a photo, and AI helps work out the calories.",
    result: "I use it every day",
    story: {
      problem: "I wanted a calorie tracker I could give more context about my meals, and build my own devices for.",
      action:
        "Built a phone app and a server that log a meal from a photo, a description or a barcode. My goal is for AI to use the photo, the description and the food's weight together. The kitchen scale already weighs on its own, and connecting it is next. After that comes an e-ink display that shows the calories left for the day and the week, and whether I'm on track.",
    },
    when: { from: "2026-12" },
    skills: ["python", "rest", "react", "ts", "tailwind", "aiapps", "docker", "pi", "mcu"],
    how: {
      python: "Wrote the app's server, which keeps the food log and does the math.",
      rest: "Connects the phone app to its server.",
      react: "Built the screens of the phone app with React.",
      ts: "Wrote the code behind the phone app.",
      tailwind: "Styled the phone app.",
      aiapps: "Claude works out what the food is from a photo or a description.",
      docker: "Packs the app and its server together, so they run on my Raspberry Pi.",
      pi: "The app's server runs on one.",
      mcu: "An ESP32 chip runs the kitchen scale I'm building.",
    },
  },
  {
    id: "qa-automation",
    title: "FinTech QA automation",
    summary: "Automatically tests the FinTech team's software to make sure it works. I built it on my own.",
    result: "In use across thousands of code repositories",
    story: {
      problem: "Finance software has to be checked carefully before people rely on it, and that process wasn't fully automated.",
      action: "Built a project that automates the whole QA (quality assurance) process, using Robot Framework and Playwright. I built it on my own, and it's in use today.",
    },
    when: { from: "2025-12" },
    skills: ["robot"],
    how: {
      robot: "Built the automated tests that run the FinTech QA process.",
    },
  },
  {
    id: "finance-modernization",
    title: "Finance platform modernization",
    summary: "Moved two apps that handle money coming in and going out onto newer technology.",
    result: "Known security problems fixed",
    story: {
      problem: "The systems that track what customers owe and what the company pays ran on older technology.",
      action:
        "Moved two of the apps from Java 8 to Java 17 and onto Spring Boot. The hardest part was changing the order things happen in: some steps that used to wait for an answer now run in the background, and some now wait.",
    },
    when: { from: "2025-12" },
    skills: ["java", "spring", "jakarta", "maven", "jms", "jdbc", "liquibase"],
    how: {
      java: "Moved two apps from Java 8 to Java 17.",
      spring: "Moved two apps onto Spring Boot.",
      jakarta: "Moved the apps from the older Java standards to this one.",
      maven: "Cleaned up the setup files that put the apps together.",
      jms: "Replaced it with direct web calls between systems.",
    },
  },
  {
    id: "ai-payments",
    title: "AI payment extraction",
    summary: "Reads payment details from customers' emails and applies each payment to what that customer owes.",
    result: "Processes 5% more payment emails without manual review",
    story: {
      problem: "Payment details arrive by email. The old system sometimes missed who a payment was from, or misread the amount when an email was formatted badly.",
      action: "Worked on the Java services that send each email and its attachments to an AI scanner, read the results and apply the payment to the customer's account.",
    },
    when: { from: "2025-12" },
    skills: ["java", "spring", "rest", "aiapps", "openspec", "aidev", "jdbc", "liquibase"],
    how: {
      java: "Wrote services that send payment emails to be scanned, then apply the results.",
      spring: "The Java services are built on it.",
      aiapps: "Sends each payment email to an AI scanner and uses what it reads.",
      openspec: "Wrote down exactly what to build first, then built it with AI tools.",
      aidev: "Built my part with the help of AI coding tools.",
    },
  },
  {
    id: "marketing",
    title: "Self-service marketing data",
    summary:
      "Lets the marketing team create market dimensions themselves. Those are the ways they split up the market to measure it, like how much grain moves on a certain line.",
    result: "Replaced a manual process",
    story: {
      problem: "Creating market dimensions used to be a manual process.",
      action: "Built the app on my own. It works alongside a larger project, and the marketing team uses it today.",
    },
    when: { from: "2025-12" },
    skills: ["java", "spring", "ts", "angular", "oracle", "rest", "openspec", "aidev", "stake", "adopt", "jdbc", "liquibase"],
    how: {
      openspec: "Planned the work with it, so questions got answered before I started building.",
      aidev: "Built the app with the help of AI coding tools.",
      adopt: "I'm now recommending this way of building to other teams.",
    },
  },
  {
    id: "modernization",
    title: "Legacy apps rebuilt for today",
    summary: "Led four interns who rebuilt two apps the company uses to track trains and train cars.",
    result: "Both apps now work on phones, with a new design",
    story: {
      problem: "Two heavily used apps, one for train movements and one for train car movements, were built on older technology.",
      action: "Led four interns through the rebuild. I planned the work, reviewed their code, taught them along the way and built some of it myself.",
    },
    when: { from: "2024-10", to: "2025-12" },
    skills: ["ts", "angular", "html", "java", "lead", "mentor", "jdbc", "liquibase"],
    how: {
      angular: "Rebuilt two older apps with it, so they work on phones.",
      lead: "Planned the work and reviewed the code for a team of four interns.",
      mentor: "Taught four interns as they rebuilt two apps.",
    },
  },
  {
    id: "utilization",
    title: "Resource utilization platform",
    summary: "Shows which locomotives in a train yard are working, which are sitting still, and why.",
    result: "$4.6M saved in one quarter",
    story: {
      problem: "Locomotives are expensive, and they weren't always put to their best use.",
      action:
        "Worked on an app that follows locomotives by GPS. It splits the yard into areas to tell which job a locomotive is doing and whether it's moving. I also worked on the part that matches crews to locomotives, where they can say why a train is stopped, like a lunch break or an emergency.",
    },
    when: { from: "2024-10", to: "2025-12" },
    skills: ["java", "spring", "ts", "angular", "oracle", "rest", "agile", "jdbc", "liquibase"],
    how: {
      java: "Runs the many services behind the app.",
      spring: "The services behind the app are built on it.",
      angular: "Used for the app's screens.",
      oracle: "Stores the app's data.",
    },
  },
]);

// Smaller work, newest first. In "All projects" it comes after the main projects.
export const builds: Work[] = newestFirst([
  {
    id: "go-links",
    title: "Private go links",
    summary: "Short, easy names for the web pages I use, running on a small computer I manage.",
    when: { from: "2026-12" },
    skills: ["docker", "tailscale", "pi", "linux"],
    how: {
      docker: "Runs my link service on a Raspberry Pi.",
      tailscale: "Runs Tailscale's free link tool, so short names work on all my devices.",
      pi: "The small computer my link service runs on.",
      linux: "Runs on the small computer that hosts my links.",
    },
  },
  {
    id: "portfolio",
    title: "This portfolio",
    summary: "This website. It updates automatically when I change the code.",
    when: { from: "2026-10" },
    skills: ["react", "ts", "tailwind", "amplify", "cicd"],
    how: {
      react: "Built this website with it.",
      ts: "Wrote this website's code.",
      tailwind: "Styled this website with it.",
      amplify: "Hosts this website.",
      cicd: "This site updates automatically when I change the code.",
    },
    github: "https://github.com/osama-atta/portfolio",
  },
  {
    id: "payroll",
    title: "Off-cycle payroll workflow",
    summary: "Lets people request payments outside the normal pay schedule, and lets admins approve them.",
    story: {
      problem: "These requests were handled by hand, over email.",
      action: "Built an app with two sides: one where people submit a request, and one where admins approve it.",
    },
    when: { from: "2025-12" },
    skills: ["java", "spring", "angular", "stake", "jdbc", "liquibase"],
  },
  {
    id: "github",
    title: "GitHub and GitHub Actions migration",
    summary: "Led my team's move to GitHub, and from Jenkins to GitHub Actions for testing and releases, working with DevOps.",
    result: "Everything still passed its checks after the move",
    when: { from: "2024-10", to: "2025-12" },
    skills: ["git", "gha", "jenkins", "cicd", "lead", "xteam"],
    how: {
      git: "Led the move of my team's code to GitHub.",
      gha: "Led my team's move to it for testing and releases.",
      jenkins: "Led my team's move off it.",
      cicd: "Made sure everything still passed its checks after the move.",
      lead: "Led my team's move to new tools for storing and releasing code.",
      xteam: "Worked with the DevOps team on the move.",
    },
  },
  {
    id: "customer",
    title: "Customer-driven app improvements",
    summary: "Improved the screens and fixed data problems in Android and web apps, based on what customers asked for.",
    result: "63% fewer support tickets in a year",
    when: { from: "2024-10", to: "2025-12" },
    skills: ["android", "angular", "ts", "java", "stake", "agile", "jdbc", "liquibase"],
  },
  {
    id: "ai-tools",
    title: "AI developer tools rollout",
    summary: "Tested AI coding tools and wrote guides for using them. The whole company adopted the tools later.",
    when: { from: "2024-10", to: "2025-12" },
    skills: ["aidev", "adopt"],
    how: {
      aidev: "Tested AI coding tools that the whole company adopted later.",
      adopt: "Wrote guides that helped other developers start using AI tools.",
    },
  },
  {
    id: "telemetry",
    title: "Telemetry microservices",
    summary: "Monitors the Android devices that conductors and engineers use on locomotives. Other apps use the information too.",
    result: "More than 10,000 devices connected",
    when: { from: "2023-05", to: "2024-10" },
    skills: ["java", "micro", "android", "jdbc", "liquibase"],
    how: {
      java: "Services that collect information from more than 10,000 Android devices.",
      micro: "Small services that collect information from more than 10,000 Android devices.",
    },
  },
  {
    id: "netcontrol",
    title: "Mainframe-to-API cutover",
    summary:
      "Watched over the systems while the company moved off an older central computer. I was the person to contact if anything went wrong with the work-order app.",
    when: { from: "2023-05", to: "2024-10" },
    skills: ["xteam"],
    how: {
      xteam: "Point of contact for the work-order app during a company-wide move.",
    },
  },
  {
    id: "on-call",
    title: "On-call reliability",
    summary: "When something broke, I found the cause. If it was ours, my team fixed it. If it came from another system, I let that team know.",
    result: "Products running 99.94% of the time",
    when: { from: "2023-05", to: "2024-10" },
    skills: ["k8s", "linux", "own"],
    how: {
      own: "Found the cause when something broke, then got it to the team that could fix it.",
    },
  },
  {
    id: "work-order-fixes",
    title: "Work-order correction app",
    summary: "Rebuilt the app people use to fix mistakes in work orders, moving it from AngularJS to modern Angular. I also mentored an intern.",
    result: "Usage went up 15%",
    when: { from: "2023-05", to: "2024-10" },
    skills: ["angular", "ts", "js", "html", "mentor"],
    how: {
      angular: "Rebuilt an older AngularJS app with it.",
      ts: "Moved an older app's code over to it.",
      mentor: "Mentored an intern working on making software easier to use.",
    },
  },
  {
    id: "thermal",
    title: "Thermal water storage system",
    summary: "My university capstone project: a system that saves heat in water during the day to warm a small house at night. I built all the software.",
    story: {
      problem: "A small house that runs on renewable energy still needs heat at night, when there's little power.",
      action:
        "Built all the software on a team of four. It reads 15 temperature sensors, picks one of four modes, runs the pumps and valves, and shows everything on a live dashboard.",
    },
    when: { from: "2022-10", to: "2023-05" },
    skills: ["c", "mcu", "mqtt", "nodered", "mysql"],
    how: {
      c: "Reads 15 temperature sensors and decides how the pumps and valves run.",
      mcu: "STM32 and ESP8266 chips run the controls and the Wi-Fi.",
      mqtt: "Sends the sensor readings to the dashboard.",
      nodered: "Shows live gauges and charts for 15 sensors.",
      mysql: "Stores the sensor readings over time.",
    },
    github: "https://github.com/osama-atta/thermal-water-storage-system",
  },
  {
    id: "work-orders",
    title: "Mobile work-order app",
    summary: "Train conductors and engineers use it to report the work they've finished. I maintained the app, wrote tests for it and fixed problems as they came in.",
    result: "Tests cover 80% of the code",
    when: { from: "2021-10", to: "2023-05" },
    skills: ["java", "spring", "angular", "junit", "testng", "jasmine", "agile", "jdbc", "liquibase"],
    how: {
      junit: "Wrote automatic checks for the app. Together they cover 80% of its code.",
      testng: "Wrote automatic checks for the app. Together they cover 80% of its code.",
      jasmine: "Wrote automatic checks for the app. Together they cover 80% of its code.",
    },
  },
  {
    id: "boards",
    title: "Microcontroller boards",
    summary: "Two circuit boards I designed, soldered and programmed at university. One takes a photo and sends it over Wi-Fi to the other one's screen.",
    when: { from: "2022-01", to: "2022-12" },
    skills: ["c", "mcu", "pcb"],
    how: {
      c: "Wrote the code that runs on both boards.",
      mcu: "An STM32 chip runs the camera board, which also has GPS, a distance sensor and Wi-Fi.",
      pcb: "Designed both boards, had them made and soldered the parts on.",
    },
    github: "https://github.com/osama-atta/embedded-microcontroller-design-project",
  },
]);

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
