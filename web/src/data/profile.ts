export const profile = {
  name: 'Sagar Hathi',
  role: 'Software Test Engineer',
  siteUrl: 'https://sagarjhathi.github.io/portfolio2.0/',
  tagline: 'I make sure software works the way it should.',
  heroIntro: 'Hi, my name is',
  heroDescription:
    'SDET / Test Engineer working with Java + Selenium, Playwright + TypeScript and API testing. Every project has a repository and a live CI report you can open.',
  heroStack: ['Java', 'Selenium', 'Playwright', 'TypeScript', 'CI/CD'],
  resume: 'Sagar_Hathi_Resume_Test_Engineer.pdf',
  links: {
    github: 'https://github.com/sagarjhathi',
    linkedin: 'https://www.linkedin.com/in/sagar-hathi-a72054241/',
    email: 'sagarjhathii@gmail.com',
    emailCompose: 'https://mail.google.com/mail/?view=cm&fs=1&to=sagarjhathii@gmail.com',
  },
  about: {
    lead: "I'm a Software Test Engineer focused on improving product quality and reliability through thoughtful testing. Currently, I'm building practical automation solutions that help teams maintain quality as products scale.",
    focusHeading: 'A few things I focus on',
    focus: [
      'Building practical automation that helps teams maintain quality at scale',
      'Improving test reliability through framework design and execution strategies',
      'Exploring CI-driven testing and reporting workflows',
      'Creating testing solutions that balance coverage, maintainability, and speed',
    ],
    stats: [
      { value: '2023', label: 'started in QA, Aug 2023' },
      { value: '4', label: 'automation frameworks built' },
      { value: '2', label: 'stacks: Java + Selenium and Playwright + TypeScript' },
      { value: '4', label: 'live CI report sites on GitHub Pages' },
    ],
  },
  contact: {
    title: 'Get In Touch',
    paragraphs: [
      'I’m always open to conversations around software quality, testing challenges, and practical automation.',
      'Whether you’d like to connect, ask a question, or discuss testing ideas, feel free to reach out.',
    ],
  },
  footerNote: 'Designed & Built by Sagar',
} as const

export interface SkillItem {
  name: string
  note?: string
  /** lowercase substring matched against project tool lists to show where it is used */
  match?: string
}
export interface SkillCategory {
  id: string
  title: string
  blurb: string
  items: SkillItem[]
}

export const skillsIntro =
  'The tools and practices I use to build test automation that stays reliable as products scale.'

export const skills: SkillCategory[] = [
  {
    id: 'core',
    title: 'Core stack',
    blurb: 'What I reach for every day',
    items: [
      { name: 'Java 21', note: 'Language', match: 'java' },
      { name: 'Selenium 4', note: 'Browser automation', match: 'selenium' },
      { name: 'Playwright', note: 'Modern E2E', match: 'playwright' },
      { name: 'TypeScript', note: 'Typed automation', match: 'typescript' },
      { name: 'TestNG', note: 'Test runner', match: 'testng' },
      { name: 'GitHub Actions', note: 'CI/CD pipelines', match: 'github actions' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    blurb: 'Types of coverage',
    items: [
      { name: 'UI Testing' },
      { name: 'API Testing' },
      { name: 'End-to-End Testing', match: 'end-to-end' },
      { name: 'Cross-Browser Testing', match: 'cross-browser' },
      { name: 'Localization Testing', match: 'language detection' },
      { name: 'Parallel Test Execution', match: 'parallel' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Design',
    blurb: 'How the code is shaped',
    items: [
      { name: 'Page Object Model', match: 'page object' },
      { name: 'Framework Design' },
      { name: 'Data-Driven Testing', match: 'data-driven' },
      { name: 'Soft Assertions', match: 'soft assertions' },
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting & Debugging',
    blurb: 'Making results readable',
    items: [
      { name: 'Extent Reports', match: 'extent' },
      { name: 'Allure', match: 'allure' },
      { name: 'Playwright HTML Reports', match: 'html reporter' },
      { name: 'Log4j2', match: 'log4j2' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Delivery',
    blurb: 'From commit to report',
    items: [
      { name: 'Git', match: 'git &' },
      { name: 'GitHub', match: 'github' },
      { name: 'GitHub Actions', match: 'github actions' },
      { name: 'Sharded Parallel CI', match: 'sharded' },
      { name: 'GitHub Pages', match: 'github pages' },
      { name: 'Jenkins' },
      { name: 'Discord Webhooks', match: 'discord' },
    ],
  },
  {
    id: 'tooling',
    title: 'Libraries & Tooling',
    blurb: 'Supporting cast',
    items: [
      { name: 'Maven', match: 'maven' },
      { name: 'Node.js', match: 'node.js' },
      { name: 'WebDriverManager', match: 'webdrivermanager' },
      { name: 'Apache POI', match: 'apache poi' },
      { name: 'Lingua (Language Detection)', match: 'lingua' },
      { name: 'eld (Language Detection)', match: 'eld (' },
      { name: 'ESLint', match: 'eslint' },
      { name: 'Postman' },
    ],
  },
]

export interface Job {
  id: string
  date: string
  role: string
  company: string
  tags: string[]
  impact: { value: string; label: string }[]
  points: string[]
  morePoints: string[]
}

export const experience: Job[] = [
  {
    id: 'altoura',
    date: '2025 Feb - Present',
    role: 'Test Engineer',
    company: 'Altoura India Pvt Ltd',
    tags: ['Cross-platform', 'Web automation', 'API testing', 'CI/CD', 'Azure DevOps'],
    impact: [
      { value: '4', label: 'platform types covered: Web, iOS, Android and headsets' },
      { value: 'CI', label: 'web regression suite with nightly scheduled runs' },
      { value: 'API', label: 'endpoint behavior and error handling verified' },
      { value: 'E2E', label: 'defect lifecycle owned in Azure DevOps' },
    ],
    points: [
      'Led end-to-end validation of the Altoura Frontline web authoring platform: workflows, business logic, REST integrations, 3D/GLB rendering and cross-device compatibility across Meta Quest, HoloLens 2 and Apple Vision Pro.',
      'Tested the Android and iOS applications, including cross-platform state persistence between web and the other platforms.',
      'Built web automation for CRUD-based workflows as a regression suite connected to CI pipelines and nightly scheduled runs, reducing manual validation effort.',
      'Owned the defect lifecycle in Azure DevOps: root cause analysis, impact assessment, severity classification and cross-team resolution during sprints.',
      'Verified the API endpoints behind the AI chatbot, Video-to-step services and other application workflows, covering request and response structures, error handling (4xx/5xx) and backend data consistency.',
    ],
    morePoints: [
      'Evaluated Remote Expert behavior under different network conditions, from 2G to WiFi, looking at call stability, latency, retry logic and failure recovery.',
      'Supported sprint and release workflows in a Scrum framework: tracking dependencies, validating releases and confirming go-live readiness.',
      'Tested nested CRUD workflows across components that handle media, audio and 3D assets, checking data integrity and isolation at the interface level.',
      'Checked platform-specific access control (RBAC) and how simultaneous edits from different platforms stay consistent.',
    ],
  },
  {
    id: 'surreal',
    date: 'Aug 2023 - Jan 2025',
    role: 'Quality Assurance Analyst',
    company: 'Surreal Technologies',
    tags: ['API testing', 'Postman', 'RBAC', 'JIRA', 'ClickUp', 'Test planning'],
    impact: [
      { value: 'REST', label: 'APIs and third-party integrations validated' },
      { value: 'RBAC', label: 'role-permission mappings and least-privilege access verified' },
      { value: 'Staged', label: 'release checkpoints in QA and Stage environments' },
      { value: 'Triage', label: 'defects and releases handled with engineering and product' },
    ],
    points: [
      'Designed risk-based functional, non-functional and regression testing strategies through early requirement reviews and impact analysis, covering the critical business workflows.',
      'Led validation of the vehicle tracking platform: its REST endpoints and third-party integrations, cross-service data consistency, and bugs fixed in priority order.',
      'Validated authorization flows and Role-Based Access Control (RBAC) across the user roles, checking role-permission mappings and least-privilege access.',
      'Worked as the primary QA stakeholder across engineering and product teams, driving defect triage and release validation, and shortening defect resolution time.',
      'Set up a dedicated QA environment and a two-stage (QA and Stage) release validation checkpoint, improving release predictability and reducing post-deployment issues.',
    ],
    morePoints: [
      'Tested profile management features such as employee profile creation, login and access control.',
      'Tracked and prioritized bugs in JIRA and ClickUp by severity and business impact.',
      'Analyzed logs to confirm API calls succeeded and that responses and data were correct, and tested APIs with Postman.',
      'Wrote test plans and test reports, kept a stable test environment and ran regression testing before releases.',
    ],
  },
]
