/**
 * Single source of truth for the four automation projects.
 * Content is ported from the original static site; nothing here is invented.
 * Unknown figures are left undefined (the UI links to the live report instead).
 */

import type { FlowSpec } from '@/components/diagram/flow-types'

export type Framework = 'Selenium' | 'Playwright'
export type Language = 'Java' | 'TypeScript'
export type Family = 'amazon' | 'youtube'

export interface Stat {
  value: string
  label: string
}

export interface ProjectMetrics {
  /** number of tests, only where the old pages state it */
  tests?: Stat
  /** pass rate: never hard-coded, see the live report */
  passRate?: Stat
  coverage?: Stat
  runtime?: Stat
  /** extra figures stated on the original project pages */
  facts: Stat[]
}

export interface CodeSnippet {
  id: string
  label: string
  lang: 'bash' | 'java' | 'typescript'
  code: string
  caption?: string
}

export interface Tier {
  label: string
  tools: { name: string; role: string; body: string }[]
}

export interface Project {
  slug: string
  family: Family
  framework: Framework
  language: Language
  /** e.g. "Amazon Filter Automation" */
  name: string
  /** e.g. "Java + Selenium" */
  stack: string
  /** card title on home page */
  cardTitle: string
  summary: string
  lead: string
  /** badges under the title */
  badges: string[]
  /** full tool list (used for skill matching) */
  tools: string[]
  specs: { label: string; value: string }[]
  repo: string
  /** "owner/name" for CI badges */
  repoSlug: string
  /** main CI workflow file name in the project repo (for the status badge) */
  ciWorkflow: string
  ciReportUrl: string
  demoVideoId?: string
  thumb: string
  thumbAlt: string
  overview: string[]
  /** bulleted list that follows overview, if any */
  overviewList?: string[]
  metrics: ProjectMetrics
  highlights: { tag: string; title: string; body: string }[]
  architectureIntro: string
  architecture: { name: string; body: string }[]
  pipelineIntro: string
  pipelineNote?: string
  pipeline: { title: string; body: string; fan?: string[] }[]
  /** flowcharts shown in the Architecture and CI pipeline sections (same facts as the text above) */
  flows: FlowSpec[]
  tiers: Tier[]
  snippets: CodeSnippet[]
  limits: string
}

export const projects: Project[] = [
  {
    slug: 'amazon-java',
    family: 'amazon',
    framework: 'Selenium',
    language: 'Java',
    name: 'Amazon Filter Automation',
    stack: 'Java + Selenium',
    cardTitle: 'Amazon Automation Framework · Java + Selenium',
    summary:
      'An end-to-end UI automation framework that verifies the accuracy of Amazon search filters. It interacts with real product pages to ensure filtered results truly match the selected criteria. Built with a focus on stability, maintainability, and real-world execution in CI environments.',
    lead: 'A test framework that checks whether Amazon’s search filters really work. It applies a filter, opens the real products, and confirms that each one matches what was selected. I built it like a small software product, not a pile of scripts.',
    badges: ['Java 21', 'Selenium 4', 'TestNG', 'Maven', 'GitHub Actions', 'Extent + Allure'],
    tools: [
      'Java 21', 'Selenium 4', 'TestNG', 'Page Object Model', 'Data-Driven Testing', 'Parallel Test Execution',
      'Cross-Browser Testing (Chrome, Firefox, Edge)', 'Maven', 'GitHub Actions (CI/CD)', 'Extent Reports (Spark HTML Reporting)',
      'Apache POI', 'Log4j2', 'WebDriverManager', 'GitHub Pages', 'Discord Webhooks',
    ],
    specs: [
      { label: 'Language', value: 'Java 21' },
      { label: 'Runner', value: 'TestNG 7.10' },
      { label: 'Browsers', value: 'Chrome, Firefox, Edge' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
    repo: 'https://github.com/sagarjhathi/amazon-filter-e2e-automation-selenium-java',
    repoSlug: 'sagarjhathi/amazon-filter-e2e-automation-selenium-java',
    ciWorkflow: 'main-suite.yml',
    ciReportUrl: 'https://sagarjhathi.github.io/amazon-filter-e2e-automation-selenium-java/',
    demoVideoId: 'KpBcAjqDjUI',
    thumb: 'assets/thumb-amazon-java.svg',
    thumbAlt: 'Amazon filter automation with Java and Selenium',
    overview: [
      'The framework searches for a product category, opens the listing page and applies filter combinations from a configuration file. After each filter it collects the product list, opens the product pages, and validates their details against the filter that was applied.',
      'The project has two flows. The main suite goes deep: it applies a filter, opens the product pages and compares their details with the filter. The card checks are a second, newer flow that is still being extended (see below).',
      'The main suite covers 11 filter areas: storage, battery, processor, discount, brands, display size, display type, camera, delivery options, the price slider and operating system. Every step is logged and every important action is captured in a screenshot, so a failed run can be understood without re-running it.',
    ],
    metrics: {
      facts: [
        { value: '11', label: 'filter areas validated against real product pages' },
        { value: '3', label: 'parallel CI shards, one per TestNG group' },
        { value: '3', label: 'browsers supported: Chrome, Firefox and Edge' },
        { value: '2', label: 'report formats per run: Extent and Allure' },
      ],
    },
    highlights: [
      { tag: 'Design', title: 'Layered, like a product', body: 'Tests, flows, pages, a reliability layer and utilities each have one job. Adding a new filter means adding a flow, not rewriting tests.' },
      { tag: 'Reliability', title: 'SafeActions layer', body: 'A custom wrapper around Selenium that adds waits, retries for stale or unavailable elements and consistent logging in one place. Screenshots are captured by the filter flows at the key steps. Tests stay short and stable.' },
      { tag: 'Speed', title: 'Parallel and isolated', body: 'Each test gets its own WebDriver through ThreadLocal, so tests run in parallel without interfering with each other.' },
      { tag: 'CI', title: 'Configurable test depth', body: 'How many filter options and products are checked per run is a setting, not code. A push can use a small, fast sample and the nightly CRON run can go as wide as needed.' },
      { tag: 'Evidence', title: 'One folder per run', body: 'Every run writes to its own timestamped folder with reports, a log file per test and screenshots grouped by test, so output from parallel tests never mixes.' },
      { tag: 'Delivery', title: 'Results reach people', body: 'Extent reports and a merged Allure report go to GitHub Pages. Discord messages announce each run start and finish with links to the report and artifacts.' },
      { tag: 'Resilience', title: 'Reports publish even after failures', body: 'The publish job runs even when some shards fail, so the failing run is the one with a report to read, not the one without.' },
      { tag: 'Data', title: 'Data-driven and configurable', body: 'The search terms each filter runs for live in JSON files, so adding a product category is a data change. Excel (Apache POI) is still supported as a data source. Run depth, browser and headless mode come from a central properties file and Maven flags.' },
      { tag: 'Second flow', title: 'Card checks (in progress)', body: 'Some filters show an exact result on the page: a rating, a price, a printed discount, a delivery label. The card checks compare these with the product cards in the results list, or with the product page, without opening every product. Each item is judged as fits, does not fit or no value, and a check passes when enough judged items fit. When nothing can be judged the check is marked inconclusive, not failed. It runs as its own suite and workflow.' },
    ],
    architectureIntro: 'Each layer only talks to the layer below it, so a change in one place stays in that place.',
    architecture: [
      { name: 'Test layer', body: 'AmazonTests and TestNG data providers decide what is verified.' },
      { name: 'Flow layer', body: 'Shared and specialised flows for brand, discount, operating system, delivery and price.' },
      { name: 'Page layer', body: 'AmazonLandingPage and ProductListingPage hold locators and single-page actions.' },
      { name: 'SafeActions layer', body: 'Stable click and lookup with retries and waits.' },
      { name: 'Driver & utilities', body: 'DriverManager, ConfigManager, WaitUtility, GenericUtility and the JSON and Excel readers.' },
      { name: 'Reporting & logging', body: 'ExtentReports, Allure and Log4j2 produce the per-run artifacts.' },
    ],
    pipelineIntro: 'One GitHub Actions workflow takes a trigger all the way to a published report and a chat message.',
    pipeline: [
      { title: 'Trigger', body: 'Push, pull request, nightly CRON or a manual run.' },
      { title: 'Choose depth', body: 'Filter and product counts come from configuration, so pushes and the nightly run can use different sizes.' },
      { title: 'Parallel shards', body: 'One runner per TestNG group, each uploading logs, screenshots and reports.', fan: ['BatteryProcessorStorage', 'BrandsScreenSizeTypeCamEtc', 'DeliveryPriceOs'] },
      { title: 'Publish', body: 'Merges Allure results, builds a hub page with the Extent reports and deploys to GitHub Pages.' },
      { title: 'Notify', body: 'Discord messages for run start and finish, with report links.' },
    ],
    flows: [
      {id:'ci',section:'pipeline',title:'How an Amazon (Java) test run flows through CI',desc:'A push, pull request, nightly CRON or manual run starts the workflow. The filter and product counts come from configuration. Three parallel shards run, one per TestNG group, each going through tests, flows and pages. A publish job merges Allure results and builds a hub page with the Extent reports, deploys it to GitHub Pages and announces the run on Discord. The publish job runs even when a shard fails.',caption:'ci-pipeline.diagram',range:'trigger..publish',nodes:[{id:'trig',label:'Trigger',col:0,row:1,sub:'push · PR · CRON · manual',w:190},{id:'depth',label:'Choose depth',col:1,row:1,sub:'set in configuration'},{id:'s1',label:'BatteryProcessorStorage',col:2,row:0,sub:'TestNG group',w:210},{id:'s2',label:'BrandsScreenSizeTypeCamEtc',col:2,row:1,sub:'TestNG group',w:210},{id:'s3',label:'DeliveryPriceOs',col:2,row:2,sub:'TestNG group',w:210},{id:'pub',label:'Publish',col:3,row:1,sub:'merge Allure, Extent hub',w:170},{id:'pages',label:'GitHub Pages',col:4,row:0.5},{id:'dc',label:'Discord',col:4,row:1.5,sub:'run start + finish'}],edges:[{from:'trig',to:'depth'},{from:'depth',to:'s1'},{from:'depth',to:'s2'},{from:'depth',to:'s3'},{from:'s1',to:'pub'},{from:'s2',to:'pub'},{from:'s3',to:'pub',fail:true},{from:'pub',to:'pages'},{from:'pub',to:'dc'}],groups:[{label:'each shard: tests → flows → pages',nodes:['s1','s2','s3']}],legend:'a failing shard. The publish job runs anyway, so the failing run is the one with a report.'},
      {id:'layers',section:'architecture',title:'Layers of the Amazon (Java) framework',desc:'Each layer only talks to the layer below it: tests, flows, page objects, SafeActions, then a WebDriver that each test gets through ThreadLocal.',caption:'layers.diagram',range:'tests..driver',gap:40,nodes:[{id:'l0',label:'Tests',col:0,row:0,sub:'AmazonTests + data providers',w:190},{id:'l1',label:'Flows',col:1,row:0,sub:'shared + specialised flows',w:190},{id:'l2',label:'Page objects',col:2,row:0,sub:'locators, single-page actions',w:190},{id:'l3',label:'SafeActions',col:3,row:0,sub:'waits, retries, logging',w:190},{id:'l4',label:'WebDriver',col:4,row:0,sub:'one per test (ThreadLocal)',w:190}],edges:[{from:'l0',to:'l1'},{from:'l1',to:'l2'},{from:'l2',to:'l3'},{from:'l3',to:'l4'}]},
    ],
    tiers: [
      { label: 'Core', tools: [
        { name: 'Java 21', role: 'Language', body: 'Strong typing and a mature ecosystem, which keeps a large framework easy to refactor.' },
        { name: 'Selenium 4.40', role: 'Browser automation', body: 'W3C-compliant WebDriver control of Chrome, Firefox and Edge, with configurable headless mode, window size and user agent.' },
        { name: 'TestNG 7.10', role: 'Test engine', body: 'Method-level parallelism, data providers, listeners, groups and retry analyzers, all of which a UI suite needs.' },
      ] },
      { label: 'Framework design', tools: [
        { name: 'Page Object Model + flows', role: 'Structure', body: 'Locators live in pages and multi-step journeys live in flows, so tests read like a checklist.' },
        { name: 'SafeActions', role: 'Custom reliability layer', body: 'Waits, retries for stale elements and logging for browser actions, in one place.' },
        { name: 'JSON + Apache POI 5.4.1 + ConfigManager', role: 'Data and configuration', body: 'JSON test data, optional Excel through Apache POI, and a central properties file, so new cases and run depth are data changes.' },
      ] },
      { label: 'Reporting & observability', tools: [
        { name: 'ExtentReports (Spark)', role: 'HTML report', body: 'A self-contained report per shard with embedded screenshots and linked logs.' },
        { name: 'Allure', role: 'Merged dashboard', body: 'Results from every shard combined into one report in the publish job.' },
        { name: 'Log4j2', role: 'Logging', body: 'Routing appenders write a folder per run and a file per test, so parallel output stays separate.' },
      ] },
      { label: 'Build & delivery', tools: [
        { name: 'Maven + WebDriverManager 6.1.0', role: 'Build and drivers', body: 'One command runs the suite, and the right browser driver is resolved automatically.' },
        { name: 'GitHub Actions', role: 'CI/CD', body: 'Push, pull request, nightly CRON and manual triggers, with a matrix of parallel shards.' },
        { name: 'GitHub Pages + Discord webhooks', role: 'Sharing results', body: 'The latest report is one click away from the chat message and the CI page.' },
      ] },
    ],
    snippets: [
      {
        id: "safe-actions",
        label: "SafeActions.java",
        lang: 'java',
        caption: "Excerpt from the repository: eclipse-workspace/Intro/src/main/java/amazonfilterapplicatione2e/safeActions/SafeActions.java",
        code: "public class SafeActions extends BasePage{\n\n    private  final Logger log = LoggerUtility.getLogger(SafeActions.class);\n\n\n    private WebDriverWait safeWait;\n\n    private WebDriverWait getSafeWait() {\n        if (safeWait == null) {\n            safeWait = new WebDriverWait(driver, Duration.ofSeconds(ConfigManager.getInt(\"safeActionsWaitTime\", 10)));\n        }\n        return safeWait;\n    }\n\n    // How many tries an action gets in total (1 = no retry). Set per action in UtilData.properties\n    // as retries.SafeActions.<action>; the second number is the value used when the key is missing.\n    private int attemptsFor(String action, int defaultAttempts) {\n        return Math.max(1, ConfigManager.getInt(\"retries.SafeActions.\" + action, defaultAttempts));\n    }\n\n    // ---- Required actions: retry, and THROW ElementNotFoundException when the element still cannot be used. ----\n    // Use these when the test cannot go on without the element, so the failure names the locator instead of a NullPointerException later.\n\n    public WebElement requireElement(By locator) {\n        WebElement element = safeFindElement(locator);\n        if (element == null) {\n            throw new ElementNotFoundException(\"Required element not found (not visible or not clickable) after \"\n                    + attemptsFor(\"findElement\", 2) + \" attempts: \" + locator);\n        }\n        return element;\n    }\n\n    public List<WebElement> requireElements(By locator) {\n        List<WebElement> elements = safeFindElements(locator);\n        if (elements == null) {\n            throw new ElementNotFoundException(\"Required elements not found after \" + attemptsFor(\"findElements\", 2) + \" attempts: \" + locator);\n        }\n        return elements;\n    }\n\n    public void requireClick(By locator) {\n        if (!clickWithRetries(locator, attemptsFor(\"click\", 2), true)) {\n            throw new ElementNotFoundException(\"Required element could not be clicked after \" + attemptsFor(\"click\", 2) + \" attempts: \" + locator);\n        }\n    }\n\n    // ---- Optional actions: ONE short try, no page refresh, and false / null when the element is not there. ----\n    // Use these for things that exist only on some pages (a \"See more\" button, a seller section). A missing element costs",
      },
      {
        id: 'run',
        label: 'Run',
        lang: 'bash',
        caption: 'The Maven project is in the eclipse-workspace/Intro folder of the repository.',
        code: `cd eclipse-workspace/Intro
# quick smoke run
mvn clean test -DrunForAllFilterOptions=false -DoverideFilteOptionsCount=2
# full regression
mvn clean test -DrunForAllFilterOptions=true -DrunForAllProductsUnderListing=true
# one group only
mvn clean test -Dgroups=DeliveryPriceOs
# card checks suite
mvn test "-Dsurefire.suiteXmlFiles=src/test/runners/CardFilterChecks.xml"`,
      },
    ],
    limits:
      'Amazon may show a captcha or a “Continue shopping” page during automated runs. The framework only detects it, clicks through the simple “Continue shopping” page and retries; it does not try to solve or bypass any captcha. This is a personal, educational project and is not meant to break or get around Amazon’s protections. Reports need GitHub Pages to finish deploying before their links work. For learning and portfolio use only, not affiliated with or endorsed by Amazon, whose terms may restrict automated access.',
  },
  {
    slug: 'amazon-playwright',
    family: 'amazon',
    framework: 'Playwright',
    language: 'TypeScript',
    name: 'Amazon Filter Automation',
    stack: 'Playwright + TypeScript',
    cardTitle: 'Amazon Automation Framework · Playwright + TypeScript',
    summary:
      'The same Amazon filter validation rebuilt from scratch with Playwright and TypeScript. Page objects and reusable multi-step flows keep tests readable, and the CI pipeline runs sharded in parallel, then merges the results into a single HTML report.',
    lead: 'The same Amazon filter checks as my Java project, rebuilt from scratch with Playwright and TypeScript. Building it twice let me compare the two stacks on the same problem, and see what each one does better.',
    badges: ['TypeScript', 'Playwright', 'Node.js 22', 'ESLint', 'GitHub Actions', 'Allure'],
    tools: [
      'TypeScript', 'Playwright Test', 'Page Object Model', 'Reusable Multi-Step Flows', 'End-to-End UI Automation', 'Soft Assertions',
      'Parallel Sharded Execution', 'GitHub Actions (CI/CD)', 'Retries & Failure Screenshots', 'Node.js', 'Chromium',
      'Configurable Run Size (RunConfig)', 'HTML Reporter (Merged Shards)', 'Allure', 'ESLint & TypeScript Type-Check',
      'Scheduled Daily Runs', 'Git & GitHub',
    ],
    specs: [
      { label: 'Language', value: 'TypeScript' },
      { label: 'Runner', value: 'Playwright Test' },
      { label: 'Browser', value: 'Chromium' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
    repo: 'https://github.com/sagarjhathi/amazon-e2e-filter-automation-playwright-ts',
    repoSlug: 'sagarjhathi/amazon-e2e-filter-automation-playwright-ts',
    ciWorkflow: 'main-suite.yml',
    ciReportUrl: 'https://sagarjhathi.github.io/amazon-e2e-filter-automation-playwright-ts/',
    thumb: 'assets/thumb-amazon-playwright.svg',
    thumbAlt: 'Amazon filter automation with Playwright and TypeScript',
    overview: [
      'The main suite searches amazon.in for each search term listed in a JSON file (for example “Mobile” or “Laptop”), applies each filter option in the left navigation, then checks that the products shown match the filter. It runs against the live site, either locally or on GitHub Actions. There are 8 kinds of test:',
    ],
    overviewList: [
      'Brand filter. For each brand, every product title must contain the brand name or a known alias, for example “Moto” for Motorola.',
      'Specification filters. For storage, battery, discount, display size, display type, camera resolution and processor speed, the test opens the first products in separate tabs and checks the title, key features and technical details against the filter value.',
      'A second suite, the card checks, is newer and still being extended. It is described in the next section.',
    ],
    metrics: {
      tests: { value: '8', label: 'kinds of test: brand and seven specification filters' },
      facts: [
        { value: '4 × 2', label: 'CI shards times workers, so several tests run side by side' },
        { value: '1', label: 'automatic retry before a test is reported as failed' },
        { value: '3', label: 'CI jobs: type-check, sharded tests, merged reports' },
      ],
    },
    highlights: [
      { tag: 'Assertions', title: 'Every mismatch in one run', body: 'Tests use expect.soft, so a run reports all the mismatches it finds instead of stopping at the first one.' },
      { tag: 'Readability', title: 'Tests read like a checklist', body: 'Flows handle the multi-step work across pages and tabs and hand back plain results. The test itself is a few readable lines that loop and assert.' },
      { tag: 'Resilience', title: 'Built for a live, unreliable site', body: 'It moves past Amazon’s “Continue shopping” page, reloads on a “Service Unavailable” page, and logs the URL and title when a page does not load. It does not try to solve any captcha.' },
      { tag: 'Honesty', title: 'Skips instead of guessing', body: 'If a filter is missing from the navigation, the test is skipped with a reason, so a run of skips points at the site rather than silently passing.' },
      { tag: 'CI', title: 'Sharded and merged', body: 'CI splits the tests into 4 parallel shards with 2 workers each, then merges the shard results into one Playwright report and one Allure report.' },
      { tag: 'Config', title: 'Configurable run size', body: 'How many filter options and products a run covers is a setting, not code. A quick run and a thorough daily run use different defaults, and environment variables can change either one.' },
      { tag: 'Second suite', title: 'Card checks (in progress)', body: 'Some filters show an exact result on the page: a rating, a price, a printed discount, a delivery label. The card checks compare these with the product cards in the results list, or with the product page. Each item is judged as fits, does not fit or no value, and a check passes when enough judged items fit. If nothing can be judged, the check is inconclusive instead of failed. It has its own config and workflow.' },
      { tag: 'Quality gate', title: 'Type-check before tests', body: 'A separate job runs lint and the TypeScript compiler first, so type errors fail fast before any browser starts.' },
      { tag: 'Comparison', title: 'A fair side-by-side', body: 'Same scenarios, same site, different stack. It shows how Playwright’s auto-waiting and built-in parallel runner change the amount of code needed.' },
    ],
    architectureIntro: 'Each layer calls only the layer below it.',
    architecture: [
      { name: 'tests', body: 'What is verified, in a few readable lines (AmazonAll.spec.ts).' },
      { name: 'flows', body: 'Multi-step journeys across pages and tabs. They return plain results.' },
      { name: 'pages', body: 'Locators and single-page actions: AmazonLandingPage and ProductListingPage.' },
      { name: 'utils', body: 'Run sizing (RunConfig), screenshots, 503 recovery and the “Continue shopping” handler.' },
    ],
    pipelineIntro: 'Older push and pull request runs on the same branch are cancelled, while scheduled and manual runs are never cancelled.',
    pipelineNote:
      'CI keeps no traces or videos, because they made reports very large. A failed test keeps a failure screenshot. Locally, failures also keep a full trace and a video.',
    pipeline: [
      { title: 'Trigger', body: 'Push or pull request to master, daily at 20:00 UTC, or a manual run.' },
      { title: 'Typecheck', body: 'Lint and the TypeScript compiler run once, before any browser starts.' },
      { title: 'Test', body: '4 parallel shards, 2 workers each, one retry. Each shard uploads a blob report and Allure results.', fan: ['shard 1/4', 'shard 2/4', 'shard 3/4', 'shard 4/4'] },
      { title: 'Merge reports', body: 'Shard results become one Playwright HTML report and one Allure report.' },
      { title: 'Publish', body: 'Pushes to master, scheduled and manual runs deploy to GitHub Pages. Pull requests only build.' },
    ],
    flows: [
      {id:'ci',section:'pipeline',title:'How an Amazon (Playwright) test run flows through CI',desc:'A push or pull request to master, a daily run at 20:00 UTC or a manual run starts the workflow. Lint and the TypeScript compiler run once. Four parallel shards with two workers each and one retry run the tests, flows and pages. Shard results are merged into one Playwright HTML report and one Allure report, which are published to GitHub Pages. Pull requests only build.',caption:'ci-pipeline.diagram',range:'trigger..publish',nodes:[{id:'trig',label:'Trigger',col:0,row:1.5,sub:'push, PR, daily 20:00 UTC, manual',w:210},{id:'tc',label:'Typecheck',col:1,row:1.5,sub:'lint + tsc, once'},{id:'s1',label:'shard 1/4',col:2,row:0,sub:'2 workers, 1 retry'},{id:'s2',label:'shard 2/4',col:2,row:1,sub:'2 workers, 1 retry'},{id:'s3',label:'shard 3/4',col:2,row:2,sub:'2 workers, 1 retry'},{id:'s4',label:'shard 4/4',col:2,row:3,sub:'2 workers, 1 retry'},{id:'merge',label:'Merge reports',col:3,row:1.5,sub:'Playwright HTML + Allure',w:170},{id:'pub',label:'GitHub Pages',col:4,row:1.5,sub:'PRs only build'}],edges:[{from:'trig',to:'tc'},{from:'tc',to:'s1'},{from:'tc',to:'s2'},{from:'tc',to:'s3'},{from:'tc',to:'s4'},{from:'s1',to:'merge'},{from:'s2',to:'merge'},{from:'s3',to:'merge'},{from:'s4',to:'merge'},{from:'merge',to:'pub'}],groups:[{label:'each shard: tests → flows → pages',nodes:['s1','s2','s3','s4']}]},
    ],
    tiers: [
      { label: 'Core', tools: [
        { name: 'TypeScript', role: 'Language', body: 'Static types catch broken selectors and result shapes before a test ever runs.' },
        { name: 'Playwright Test', role: 'Runner + browser automation', body: 'Auto-waiting, a built-in parallel runner, retries, sharding and reporters in one package, driving Chromium.' },
        { name: 'Node.js', role: 'Runtime', body: 'Current LTS locally, and Node 22 on CI.' },
      ] },
      { label: 'Framework design', tools: [
        { name: 'Page objects + flows', role: 'Structure', body: 'Locators stay in pages, journeys stay in flows, and the tests stay short.' },
        { name: 'expect.soft', role: 'Assertions', body: 'Collects every mismatch in a run rather than failing on the first one.' },
        { name: 'RunConfig', role: 'Run sizing', body: 'Standard and cron modes, with FILTER_OPTIONS and PRODUCTS overrides that accept a number or all.' },
      ] },
      { label: 'Quality & reporting', tools: [
        { name: 'ESLint + typescript-eslint', role: 'Lint', body: 'A lint and type-check gate that runs as its own CI job.' },
        { name: 'Playwright HTML report', role: 'Debugging', body: 'Steps and screenshots, merged from all shards into one report.' },
        { name: 'Allure', role: 'Trends', body: 'Overview, suites and trend graphs that carry history across published runs.' },
      ] },
      { label: 'Delivery', tools: [
        { name: 'GitHub Actions', role: 'CI/CD', body: 'Matrix sharding, cancel-in-progress for stale runs and a report-merging job.' },
        { name: 'GitHub Pages', role: 'Hosting', body: 'A landing page with the Playwright and Allure reports, replaced on every publish.' },
        { name: 'Failure evidence', role: 'Screenshots, videos and traces', body: 'Failure screenshots on CI to save space, with videos and full traces locally.' },
      ] },
    ],
    snippets: [
      {
        id: "retry-rules",
        label: "AmazonAll.spec.ts",
        lang: 'typescript',
        caption: "Excerpt from the repository: tests/AmazonAll.spec.ts (how assertion failures are told apart from timeouts)",
        code: "// Product-data assertion failures are not retried: the retry fails at once, so the test is reported as failed. Filter-application assertions can retry once when the flow marks them.\n// A retry runs in a new worker, so the marker file carries assertion-only failures across workers.\nconst noRetryMarker = (testInfo: TestInfo): string => path.join(os.tmpdir(), \"pw-no-retry\", testInfo.testId);\n\n// A failed expect(...) that is Amazon's answer, and not a timeout inside expect (such as a locator never appearing).\n// (A failed expect with a message reads \"Error: <message>\", then a line \"expect(received)...\"; soft and hard look the same.)\nconst isAssertionError = (message: string): boolean =>\n  /(^|\\n)(Error: )?expect\\(/.test(message) && !/[Tt]imeout:? \\d+ms|Timed out/.test(message);\n\n// For \"at least one product was read / compared\": it throws instead of using expect, so the failure is retried. Nothing read\n// or compared can be a blocked page and not a filter defect, which an expect failure (never retried) would wrongly call one.\nconst requireSome = (count: number, message: string): void => {\n  if (count <= 0) {\n    throw new Error(message);\n  }\n};\n",
      },
      {
        id: 'run',
        label: 'Run',
        lang: 'bash',
        code: `npm ci
npx playwright install chromium
npx playwright test            # all tests
npx playwright test --headed   # watch the browser
npx playwright show-report     # open the last report`,
      },
    ],
    limits:
      'Amazon can block automation or show an unavailable page, especially from CI servers, so a run of skips may reflect the site and not a defect. The specification check is literal, so range filters such as “Up to 2,999 mAh” are reported as mismatches until a numeric comparison is added. The “Continue shopping” handler only detects that page and clicks through it; it does not solve or bypass captchas. This is a personal, educational project, not meant to break or get around any protection. It is unofficial and not affiliated with Amazon, whose terms may restrict automated access.',
  },
  {
    slug: 'youtube-java',
    family: 'youtube',
    framework: 'Selenium',
    language: 'Java',
    name: 'YouTube Language Validator',
    stack: 'Java + Selenium',
    cardTitle: 'YouTube Language Validator · Java + Selenium',
    summary:
      'A Selenium-based automation framework designed to perform localization testing on YouTube’s UI across multiple languages and regions. The system applies language settings, validates translated UI elements using Excel-driven test data, and cross-verifies results using language detection and HTML attributes. Built with a scalable architecture, detailed reporting, and CI/CD support for reliable regression validation.',
    lead: 'A framework that checks whether YouTube really shows the right language and region settings across 50+ locales. It does not just compare text. It detects the language of what is on screen, and checks that the page’s language tag agrees.',
    badges: ['Java 21', 'Selenium 4', 'TestNG', 'Lingua', 'Apache POI', 'GitHub Actions'],
    tools: [
      'Java 21', 'Selenium 4', 'TestNG', 'Lingua (Language Detection)', 'Page Object Model', 'Data-Driven Testing',
      'Excel + Apache POI', 'Parallel Test Execution', 'Cross-Browser Testing (Chrome, Firefox, Edge)',
      'Retry Analyzers & Custom Listeners', 'Maven', 'GitHub Actions (CI/CD)', 'Extent Reports (Spark)', 'Log4j2',
      'WebDriverManager', 'GitHub Pages', 'Discord Webhooks', 'Git & GitHub',
    ],
    specs: [
      { label: 'Coverage', value: '50+ locales' },
      { label: 'Language', value: 'Java 21' },
      { label: 'Detection', value: 'Lingua' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
    repo: 'https://github.com/sagarjhathi/youtube-multilang-ui-automation-selenium-java',
    repoSlug: 'sagarjhathi/youtube-multilang-ui-automation-selenium-java',
    ciWorkflow: 'master.yml',
    ciReportUrl: 'https://sagarjhathi.github.io/youtube-multilang-ui-automation-selenium-java/',
    demoVideoId: 'MGFTmvkpb5U',
    thumb: 'assets/thumb-youtube-java.svg',
    thumbAlt: 'YouTube language validator with Java and Selenium',
    overview: [
      'For each language and region, the framework applies the setting in a real browser, reads the text that YouTube renders, and verifies:',
    ],
    overviewList: [
      'The side menu language, both expanded and collapsed, against the settings',
      'The settings menu localization',
      'Filter labels on the search results page',
      'The <html lang> attribute',
      'The country code shown on the YouTube logo for each region',
    ],
    metrics: {
      tests: { value: '9', label: 'tests: 3 with language detection, 6 without' },
      coverage: { value: '50+', label: 'languages and regions validated' },
      facts: [
        { value: '3', label: 'signals cross-checked: text, detected language, html lang' },
        { value: '4', label: 'parallel CI shards, one per test group, then one publish job' },
      ],
    },
    highlights: [
      { tag: 'Intelligence', title: 'Detects the real language', body: 'The Lingua library identifies the language of the text on screen. This catches mixed languages and half-translated pages that a plain string match would miss.' },
      { tag: 'Validation', title: 'Cross-checks three sources', body: 'The visible text, the detected language and the page’s html lang tag must all agree, so one wrong signal cannot hide a localization bug.' },
      { tag: 'Data', title: 'Expectation matrices in Excel', body: 'Expected values per language and per country-to-locale change live in Excel files. New languages are added by editing data, not code.' },
      { tag: 'CI', title: 'Coverage that follows the trigger', body: 'How many languages and regions a run covers is configurable, so pushes can use a smaller set for fast feedback and the nightly run can cover them all.' },
      { tag: 'Reliability', title: 'Built for a dynamic app', body: 'YouTube is a single-page app that changes constantly. SafeActions adds retries, a JavaScript click fallback and page-refresh recovery to keep runs stable.' },
      { tag: 'Structure', title: 'Split by intent', body: 'Tests are tagged by area (side menu expanded, side menu collapsed, settings and region, search filter) and these groups run as separate parallel CI shards. They are also tagged lingua or non-lingua, so the detection-heavy tests can be run on their own.' },
      { tag: 'Locale', title: 'Region and country checks', body: 'A dedicated test maps each region to the country code shown on the YouTube logo, so location settings are verified as well as language.' },
      { tag: 'Evidence', title: 'Easy to debug', body: 'Each run has its own folder, each test its own log, and screenshots are embedded in the Extent report published to GitHub Pages.' },
    ],
    architectureIntro: 'Each layer builds on the one below it.',
    architecture: [
      { name: 'Tests', body: 'TestNG tests (YtMasterTests) with retry analyzers and suite-based runs.' },
      { name: 'BaseTest', body: 'Shared setup, driver lifecycle and the reporting listener.' },
      { name: 'Page objects', body: 'YtLandingPage and YtInnerPage describe the YouTube surfaces.' },
      { name: 'SafeActions', body: 'The resilience layer: retries, waits, JavaScript click fallback and refresh recovery.' },
      { name: 'Driver & utilities', body: 'DriverManager, ConfigManager, WaitUtility, GenericUtility and ScreenshotUtil.' },
      { name: 'Lingua', body: 'Language detection on the extracted UI text.' },
      { name: 'Logging & reporting', body: 'Log4j2 routing logs, Extent Spark reports and Allure results.' },
    ],
    pipelineIntro: 'One workflow runs the four test groups in parallel and publishes a single report hub.',
    pipeline: [
      { title: 'Trigger', body: 'Push, pull request, manual run or nightly CRON.' },
      { title: 'Choose coverage', body: 'How many languages and regions a run covers is a setting, so pushes and the nightly run can use different sizes.' },
      { title: 'Parallel shards', body: 'Each shard runs a tagged group and stores its Extent run folder and Allure results.', fan: ['side-menu-expanded', 'side-menu-collapsed', 'settings-region', 'global-filter'] },
      { title: 'Publish', body: 'Merges Allure into one dashboard and deploys the hub with the Extent reports.' },
      { title: 'Notify', body: 'Discord messages at start and finish, with report links.' },
    ],
    flows: [
      {id:'verdict',section:'architecture',title:'How a YouTube (Java) locale gets its verdict',desc:'For each language and region the framework applies the setting in a real browser, then cross-checks three signals: the visible text against the Excel expectation, the language Lingua detects in that text and the html lang attribute. All three must agree for one verdict per locale.',caption:'locale-verdict.diagram',range:'signals..verdict',nodes:[{id:'loc',label:'Locale',col:0,row:1,sub:'row from Excel matrix'},{id:'set',label:'Apply setting',col:1,row:1,sub:'in a real browser'},{id:'t',label:'Visible text',col:2,row:0,sub:'vs Excel expectation',w:190},{id:'l',label:'Detected language',col:2,row:1,sub:'Lingua on the UI text',w:190},{id:'h',label:'html lang tag',col:2,row:2,sub:'<html lang> attribute',w:190},{id:'v',label:'Verdict per locale',col:3,row:1,sub:'all three must agree',w:170,emphasis:true}],edges:[{from:'loc',to:'set'},{from:'set',to:'t'},{from:'set',to:'l'},{from:'set',to:'h'},{from:'t',to:'v'},{from:'l',to:'v'},{from:'h',to:'v'}]},
      {id:'layers',section:'architecture',title:'Layers of the YouTube (Java) framework',desc:'Each layer builds on the one below it: YtMasterTests, BaseTest, page objects, SafeActions, then driver and utilities.',caption:'layers.diagram',range:'tests..driver',gap:40,nodes:[{id:'l0',label:'YtMasterTests',col:0,row:0,sub:'retry analyzers, suites',w:190},{id:'l1',label:'BaseTest',col:1,row:0,sub:'setup, driver, listener',w:190},{id:'l2',label:'Page objects',col:2,row:0,sub:'YtLandingPage, YtInnerPage',w:190},{id:'l3',label:'SafeActions',col:3,row:0,sub:'retries, JS click, refresh',w:190},{id:'l4',label:'Driver & utilities',col:4,row:0,sub:'DriverManager, ConfigManager',w:190}],edges:[{from:'l0',to:'l1'},{from:'l1',to:'l2'},{from:'l2',to:'l3'},{from:'l3',to:'l4'}]},
      {id:'ci',section:'pipeline',title:'How a YouTube (Java) test run flows through CI',desc:'A push, pull request, manual run or nightly CRON starts the workflow. How many languages and regions a run covers is a setting. Four parallel shards each run a tagged test group. A publish job merges Allure into one dashboard and deploys the hub with the Extent reports to GitHub Pages, and Discord messages announce the start and finish.',caption:'ci-pipeline.diagram',range:'trigger..publish',nodes:[{id:'trig',label:'Trigger',col:0,row:1.5,sub:'push · PR · manual · CRON',w:190},{id:'cov',label:'Choose coverage',col:1,row:1.5,sub:'languages per run'},{id:'s1',label:'side-menu-expanded',col:2,row:0,sub:'tagged test group',w:210},{id:'s2',label:'side-menu-collapsed',col:2,row:1,sub:'tagged test group',w:210},{id:'s3',label:'settings-region',col:2,row:2,sub:'tagged test group',w:210},{id:'s4',label:'global-filter',col:2,row:3,sub:'tagged test group',w:210},{id:'pub',label:'Publish',col:3,row:1.5,sub:'merge Allure, Extent hub',w:170},{id:'pages',label:'GitHub Pages',col:4,row:1},{id:'dc',label:'Discord',col:4,row:2,sub:'start + finish'}],edges:[{from:'trig',to:'cov'},{from:'cov',to:'s1'},{from:'cov',to:'s2'},{from:'cov',to:'s3'},{from:'cov',to:'s4'},{from:'s1',to:'pub'},{from:'s2',to:'pub'},{from:'s3',to:'pub'},{from:'s4',to:'pub'},{from:'pub',to:'pages'},{from:'pub',to:'dc'}],groups:[{label:'one shard per tagged test group',nodes:['s1','s2','s3','s4']}]},
    ],
    tiers: [
      { label: 'Core', tools: [
        { name: 'Java 21', role: 'Language', body: 'Typed, mature and well supported by every library in the stack.' },
        { name: 'Selenium 4.27', role: 'Browser automation', body: 'Drives Chrome, Firefox and Edge, with configurable headless, GPU and sandbox options.' },
        { name: 'TestNG 7.10', role: 'Test engine', body: 'Parallel execution, groups, retry analyzers, custom listeners and suite files.' },
      ] },
      { label: 'What makes it smart', tools: [
        { name: 'Lingua', role: 'Language detection', body: 'Detects the language actually rendered in the UI text and compares it with the expected mapping.' },
        { name: 'SafeActions', role: 'Resilience layer', body: 'Retries, centralized waits, a JavaScript click fallback and page-refresh recovery for a constantly changing app.' },
        { name: 'Apache POI + properties', role: 'Data and configuration', body: 'Excel expectation matrices, masterdata.properties and environment variable overrides.' },
      ] },
      { label: 'Reporting & observability', tools: [
        { name: 'ExtentReports (Spark)', role: 'HTML report', body: 'Self-contained report per shard with embedded screenshots, linked logs and failure stack traces.' },
        { name: 'Allure', role: 'Merged dashboard', body: 'Raw results from each shard combined into one dashboard in CI.' },
        { name: 'Log4j2', role: 'Logging', body: 'A routing appender gives every test its own log file inside the run folder.' },
      ] },
      { label: 'Build & delivery', tools: [
        { name: 'Maven + WebDriverManager', role: 'Build and drivers', body: 'One command runs the suite and the right browser driver is resolved automatically.' },
        { name: 'GitHub Actions', role: 'CI/CD', body: 'Push, pull request, manual and nightly CRON triggers, with parallel shards and a publish job.' },
        { name: 'GitHub Pages + Discord', role: 'Sharing results', body: 'Reports are hosted publicly and webhooks post run start and finish with links.' },
      ] },
    ],
    snippets: [
      {
        id: "canary-test",
        label: "CanaryTest.java",
        lang: 'java',
        caption: "Excerpt from the repository: yt_multi_language_ui_validator/src/main/test/java/tests/CanaryTest.java",
        code: "/**\n * Offline checks (no browser) of {@link Canary}. The mode is passed in, so the environment is not touched.\n * Run with {@code mvn test -Dsurefire.suiteXmlFiles=src/main/test/java/runners/offline.xml}.\n */\npublic class CanaryTest {\n\n    private final List<String> logged = new ArrayList<>();\n    private Logger canaryLogger;\n    private AbstractAppender collector;\n\n    @BeforeClass\n    public void collectCanaryLog() {\n        canaryLogger = (Logger) LogManager.getLogger(Canary.class);\n        canaryLogger.setLevel(Level.INFO);\n        collector = new AbstractAppender(\"canary-test\", null, null, true, Property.EMPTY_ARRAY) {\n            @Override\n            public void append(LogEvent event) {\n                logged.add(event.getMessage().getFormattedMessage());\n            }\n        };\n        collector.start();\n        canaryLogger.addAppender(collector);\n    }\n\n    @AfterClass(alwaysRun = true)\n    public void stopCollecting() {\n        canaryLogger.removeAppender(collector);\n        collector.stop();\n    }\n\n    @Test\n    public void canaryOffReturnsTheValueAndLogsNothing() {\n        logged.clear();\n        Assert.assertEquals(Canary.canary(\"abc\", 3, 3, null, false), \"abc\");\n        Assert.assertTrue(logged.isEmpty(), \"nothing should be logged when canary is off: \" + logged);\n    }\n\n    @Test\n    public void canaryOnSpoilsTheSpoiledRow() {\n        logged.clear();\n        Assert.assertEquals(Canary.canary(\"abc\", 3, 3, null, true), \"abc CANARY\");\n        Assert.assertEquals(logged.size(), 1, \"one line should be logged: \" + logged);\n        Assert.assertTrue(logged.get(0).contains(\"CANARY | row 3 | 'abc' spoiled on purpose to 'abc CANARY', this check has to fail\"), logged.get(0));\n    }\n\n    @Test",
      },
      {
        id: 'run',
        label: 'Run',
        lang: 'bash',
        code: `mvn clean test                               # smoke run
mvn clean test -DrunForAllLanguages=false    # reduced coverage
mvn clean test -DrunForAllLanguages=true     # full regression
mvn clean test -Dgroups=lingua               # detection tests only`,
      },
    ],
    limits:
      'YouTube changes its UI without notice, so a failure can be a layout change, an experiment or a CAPTCHA rather than a localization bug. Detection is probabilistic, and results vary by IP region, cookies and consent dialogs. For learning and QA research only, not affiliated with YouTube or Google.',
  },
  {
    slug: 'youtube-playwright',
    family: 'youtube',
    framework: 'Playwright',
    language: 'TypeScript',
    name: 'YouTube Language Validator',
    stack: 'Playwright + TypeScript',
    cardTitle: 'YouTube Language Validator · Playwright + TypeScript',
    summary:
      'The YouTube multi-language UI checks ported to Playwright and TypeScript. It switches language and region, then verifies the UI with exact JSON-driven data and language detection. CI runs in 4 shards nightly and publishes Allure and Playwright reports to GitHub Pages.',
    lead: 'The YouTube multi-language checks from my Java project, ported to Playwright and TypeScript. It switches YouTube’s language and region again and again, then checks that the interface really shows the expected language.',
    badges: ['TypeScript', 'Playwright', 'eld', 'Node.js 24', 'GitHub Actions', 'Allure'],
    tools: [
      'TypeScript', 'Playwright Test', 'eld (Language Detection)', 'Page Object Model', 'Data-Driven Testing (JSON)',
      'Soft Assertions', 'SafeActions (Retry & Fallback Helper)', 'Parallel Sharded Execution', 'GitHub Actions (CI/CD)',
      'Node.js', 'Chromium', 'Configurable Run Config', 'HTML Reporter (Merged Shards)', 'Allure', 'Scheduled Nightly Runs',
      'GitHub Pages', 'Git & GitHub',
    ],
    specs: [
      { label: 'Checks', value: '9 tests' },
      { label: 'Language', value: 'TypeScript' },
      { label: 'Detection', value: 'eld' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
    repo: 'https://github.com/sagarjhathi/youtube-multilang-ui-automation-playwright-ts',
    repoSlug: 'sagarjhathi/youtube-multilang-ui-automation-playwright-ts',
    ciWorkflow: 'playwright.yml',
    ciReportUrl: 'https://sagarjhathi.github.io/youtube-multilang-ui-automation-playwright-ts/',
    thumb: 'assets/thumb-youtube-playwright.svg',
    thumbAlt: 'YouTube language validator with Playwright and TypeScript',
    overview: [
      'The tests run against the live youtube.com, signed out, in a real browser. Nothing is mocked. For each language row they select the language, wait for the reload, read the UI element under test, and compare it with expected data or detect its language. The 9 checks cover:',
    ],
    overviewList: [
      'The side menu, both expanded and collapsed',
      'The settings menu',
      'The country code on the YouTube logo for each region',
      'The search-filter popup',
    ],
    metrics: {
      tests: { value: '9', label: 'checks across the menus, settings, logo and filter popup' },
      facts: [
        { value: '4', label: 'parallel CI shards with merged reports' },
        { value: '2', label: 'verification styles: exact text and language detection' },
        { value: '3', label: 'published outputs: landing page, Playwright report and Allure' },
      ],
    },
    highlights: [
      { tag: 'Intelligence', title: 'Two ways to verify', body: 'Exact text matching against expected data, plus language detection with the eld library. The tests with “Language” in their name use detection.' },
      { tag: 'Assertions', title: 'All wrong languages in one run', body: 'Soft assertions report a wrong language at the end of the run and let the loop keep going through the remaining languages.' },
      { tag: 'Reliability', title: 'SafeActions helper', body: 'Waits until an element is visible and enabled, retries up to three times, refreshes the page between later attempts, and falls back to a DOM click before it fails with a clear error.' },
      { tag: 'Data', title: 'JSON-driven expectations', body: 'Expected values live in one JSON file per check, and run size is set in runconfig.json. Environment variables override the file.' },
      { tag: 'CI', title: 'Sharded nightly runs', body: 'CI splits the tests into 4 shards, merges the blob reports into one HTML report, and combines the Allure results. A nightly run sets IS_CRON to switch to the wider config.' },
      { tag: 'Reporting', title: 'Reports on GitHub Pages', body: 'Each run publishes a landing page with the run number and commit, the merged Playwright report, and an Allure report that keeps its history for trend graphs.' },
      { tag: 'Navigation', title: 'Handles the page reload', body: 'Language clicks use a DOM click so Playwright does not wait on the navigation the click itself starts, which keeps language loops from stalling.' },
      { tag: 'Honesty', title: 'Knows detection’s limits', body: 'The spec skips full detection for the few languages eld cannot handle and checks the html lang value instead.' },
    ],
    architectureIntro: 'Each layer builds on the one below it.',
    architecture: [
      { name: 'tests', body: 'YtMasterSafeActions.spec.ts holds the browser checks. FallbackMechanisms.spec.ts runs offline and tests the SafeActions and loop-recovery helpers themselves.' },
      { name: 'pages', body: 'YtLandingPage holds the locators and page methods.' },
      { name: 'utils', body: 'SafeActions, GenericUtility (html lang checks, screenshots, iteration counts) and ReadJSON.' },
      { name: 'detection', body: 'languageDetector built on eld, used by the language-detection tests.' },
      { name: 'configs & data', body: 'runconfig.json plus one JSON file of expected results per check.' },
    ],
    pipelineIntro: 'Keys in the run config that end in CI apply to scheduled runs, so the same code covers a quick push and a thorough night.',
    pipeline: [
      { title: 'Trigger', body: 'Push or pull request to main or master, a manual run, or nightly at 20:00 UTC (01:30 IST).' },
      { title: 'Configure', body: 'The nightly run sets IS_CRON=true so the tests read the scheduled config.' },
      { title: 'Test', body: '4 shards, each uploading a blob report and Allure results. One retry on CI.', fan: ['shard 1/4', 'shard 2/4', 'shard 3/4', 'shard 4/4'] },
      { title: 'Merge', body: 'One Playwright HTML report, and one Allure report built from every shard.' },
      { title: 'Publish', body: 'Pushes, manual and nightly runs deploy to GitHub Pages. Pull requests only build.' },
    ],
    flows: [
      {id:'verdict',section:'architecture',title:'How a YouTube (Playwright) language gets its result',desc:'For each language row from the JSON data the test selects the language and waits for the reload, then checks the visible text against the expected JSON, the language eld detects in that text and the html lang value. Soft assertions record every wrong language and the loop continues.',caption:'locale-verdict.diagram',range:'signals..verdict',nodes:[{id:'loc',label:'Language row',col:0,row:1,sub:'from JSON data'},{id:'set',label:'Select language',col:1,row:1,sub:'wait for the reload'},{id:'t',label:'Visible text',col:2,row:0,sub:'vs expected JSON',w:190},{id:'l',label:'Detected language',col:2,row:1,sub:'eld on the UI text',w:190},{id:'h',label:'html lang value',col:2,row:2,sub:'the page lang tag',w:190},{id:'v',label:'Result per language',col:3,row:1,sub:'soft: loop continues',w:170,emphasis:true}],edges:[{from:'loc',to:'set'},{from:'set',to:'t'},{from:'set',to:'l'},{from:'set',to:'h'},{from:'t',to:'v'},{from:'l',to:'v'},{from:'h',to:'v'}]},
      {id:'ci',section:'pipeline',title:'How a YouTube (Playwright) test run flows through CI',desc:'A push or pull request to main or master, a manual run, or the nightly run at 20:00 UTC starts the workflow. The nightly run sets IS_CRON so the tests read the scheduled config. Four shards run with one retry on CI, each uploading a blob report and Allure results. Shards are merged into one Playwright HTML report and one Allure report, published to GitHub Pages. Pull requests only build.',caption:'ci-pipeline.diagram',range:'trigger..publish',nodes:[{id:'trig',label:'Trigger',col:0,row:1.5,sub:'push / PR, manual, nightly 20:00 UTC',w:230},{id:'cfg',label:'Configure',col:1,row:1.5,sub:'nightly sets IS_CRON',w:170},{id:'s1',label:'shard 1/4',col:2,row:0,sub:'1 retry on CI'},{id:'s2',label:'shard 2/4',col:2,row:1,sub:'1 retry on CI'},{id:'s3',label:'shard 3/4',col:2,row:2,sub:'1 retry on CI'},{id:'s4',label:'shard 4/4',col:2,row:3,sub:'1 retry on CI'},{id:'merge',label:'Merge',col:3,row:1.5,sub:'one HTML + one Allure',w:170},{id:'pub',label:'GitHub Pages',col:4,row:1.5,sub:'PRs only build'}],edges:[{from:'trig',to:'cfg'},{from:'cfg',to:'s1'},{from:'cfg',to:'s2'},{from:'cfg',to:'s3'},{from:'cfg',to:'s4'},{from:'s1',to:'merge'},{from:'s2',to:'merge'},{from:'s3',to:'merge'},{from:'s4',to:'merge'},{from:'merge',to:'pub'}],groups:[{label:'each shard: blob report + Allure',nodes:['s1','s2','s3','s4']}]},
    ],
    tiers: [
      { label: 'Core', tools: [
        { name: 'TypeScript', role: 'Language', body: 'Typed page objects, config and data readers keep a long data-driven loop easy to maintain.' },
        { name: 'Playwright Test', role: 'Runner + browser automation', body: 'Drives Chromium at 1920×1080 with 2 workers, a 30-second action timeout and trace kept on failure.' },
        { name: 'Node.js 24', role: 'Runtime', body: 'Runs the tests, the language-detection module and the report scripts.' },
      ] },
      { label: 'What makes it smart', tools: [
        { name: 'eld', role: 'Language detection', body: 'Detects the language of the UI text that was actually rendered, instead of trusting the setting that was clicked.' },
        { name: 'SafeActions', role: 'Resilience helper', body: 'Visible-and-enabled waits, three attempts, page refreshes and a DOM-click fallback for flaky interactions.' },
        { name: 'JSON data + RunConfig', role: 'Data and configuration', body: 'Expected results per check, run-size switches, and environment variable overrides.' },
      ] },
      { label: 'Reporting', tools: [
        { name: 'Playwright HTML report', role: 'Debugging', body: 'Merged from all four shards into one report you can open with show-report.' },
        { name: 'Allure', role: 'Trends', body: 'Results from every shard combined, with the previous history copied in so trend graphs continue.' },
        { name: 'Soft assertions', role: 'Result quality', body: 'A wrong language is recorded and the loop continues, so one run lists every problem.' },
      ] },
      { label: 'Delivery', tools: [
        { name: 'GitHub Actions', role: 'CI/CD', body: 'Four-shard matrix, a nightly cron and a merge job that needs write permission to publish.' },
        { name: 'GitHub Pages', role: 'Hosting', body: 'A gh-pages branch with the landing page, Allure and Playwright reports, replaced by a single commit each time.' },
        { name: 'Environment overrides', role: 'Run control', body: 'IS_CRON and other variables switch the config without editing a file.' },
      ] },
    ],
    snippets: [
      {
        id: "fallback-tests",
        label: "FallbackMechanisms.spec.ts",
        lang: 'typescript',
        caption: "Excerpt from the repository: tests/FallbackMechanisms.spec.ts",
        code: "// ---------------------------------------------------------------- helpers\n\nlet logs: string[] = [];\nconst originalLog = console.log;\n\ntest.beforeEach(() => {\n    logs = [];\n    console.log = (...args: unknown[]) => {\n        logs.push(args.join(\" \"));\n        originalLog(...args);\n    };\n});\n\ntest.afterEach(() => {\n    console.log = originalLog;\n    stopCollecting();\n});\n\nconst logged = (text: string) => logs.some(line => line.includes(text));\nconst strip = (text: string) => text.replace(/\\u001b\\[[0-9;]*m/g, \"\");",
      },
      {
        id: 'run',
        label: 'Run',
        lang: 'bash',
        code: `npm ci
npx playwright install chromium
npx playwright test            # all tests
npx playwright show-report     # open the last report`,
      },
    ],
    limits:
      'YouTube changes menus without notice, and the expected text was captured from India, so US-based CI runners can show different wording or country codes. Language switches reload the full page and can occasionally run slowly. For learning and QA research only, not affiliated with YouTube or Google.',
  },
]

/** "Same problem, two stacks" rows, per family. */
export const comparisons: Record<Family, { label: string; selenium: string; playwright: string }[]> = {
  amazon: [
    { label: 'Runner', selenium: 'TestNG 7.10', playwright: 'Playwright Test' },
    { label: 'Waiting', selenium: 'Explicit waits and retries in SafeActions', playwright: 'Built-in auto-waiting' },
    { label: 'Test data', selenium: 'JSON files (Excel also supported)', playwright: 'JSON files + run-size config in RunConfig.ts' },
    { label: 'CI shards', selenium: '3, one per TestNG group', playwright: '4, split by test count' },
    { label: 'Reports', selenium: 'Extent (per shard) + merged Allure', playwright: 'Merged HTML + Allure' },
    { label: 'Browsers', selenium: 'Chrome, Firefox, Edge', playwright: 'Chromium' },
  ],
  youtube: [
    { label: 'Runner', selenium: 'TestNG 7.10', playwright: 'Playwright Test' },
    { label: 'Language detection', selenium: 'Lingua', playwright: 'eld' },
    { label: 'Expected data', selenium: 'Excel matrices', playwright: 'JSON files' },
    { label: 'CI shards', selenium: '4, one per test group', playwright: '4, split by test count' },
    { label: 'Reports', selenium: 'Extent per shard + merged Allure', playwright: 'Merged HTML + Allure' },
    { label: 'Browsers', selenium: 'Chrome, Firefox, Edge', playwright: 'Chromium' },
  ],
}

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  }
}

export const counterpart = (p: Project) => projects.find((o) => o.family === p.family && o.slug !== p.slug)

export const frameworks: Framework[] = ['Selenium', 'Playwright']
export const languages: Language[] = ['Java', 'TypeScript']
