/**
 * Site-wide content. Edit this file to update copy, links and lists.
 * Everything here is rendered as plain text — no HTML.
 */

export const site = {
  name: "Umer Shahid",
  initials: "US",
  domain: "umersh.com",
  url: "https://www.umersh.com",
  /**
   * A discipline, not a job title. The current job titles are Product Owner
   * and Business Analyst; Product Manager is a target role.
   */
  role: "Product Management & Business Analysis",
  availability: "Open to Product Manager, PO & BA roles",
  /** Used for <title>, meta description and social cards. */
  title: "Umer Shahid — Product Management & Business Analysis",
  description:
    "Product Owner and Business Analyst, open to Product Manager roles. Ex-developer and QA automation engineer. Six live products. Uses Claude and ChatGPT daily.",
  linkedin: "https://www.linkedin.com/in/umer-s-164705102/",
  /** Shown in Contact, with a copy button, and in the footer. */
  email: "umershahid71@gmail.com",
  keywords: [
    "Umer Shahid",
    "Umer Shahid Product Owner",
    "Umer Shahid Business Analyst",
    "Product Owner portfolio",
    "Business Analyst portfolio",
    "Technical Product Owner",
    "Technical Business Analyst",
    "Agile Scrum Product Owner",
    "Product Owner case studies",
    "B2B SaaS Product Owner",
    "Mobile app Product Owner",
    "Requirements gathering and analysis",
    "User stories and acceptance criteria",
    "Backlog prioritization",
    "Stakeholder management",
    "Client demos",
    "Business process mapping",
    "UAT",
    "Former developer turned Product Owner",
    "Product Manager",
    "Product management",
    "Open to Product Manager roles",
    "Product Manager portfolio",
    "Product discovery",
    "AI-assisted business analysis",
    "AI-assisted user stories",
    "AI-assisted acceptance criteria",
    "Claude",
    "ChatGPT",
    "Human review of AI output",
    "Vision AI product",
  ],
} as const;

export const nav = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "AI", href: "/#ai", id: "ai" },
  { label: "Approach", href: "/#approach", id: "approach" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export const heroStats = [
  { value: "6+", label: "Years building products" },
  { value: "6", label: "Live products, from pharma to energy" },
  { value: "3", label: "Ground-up builds, taken to launch" },
  { value: "5M+", label: "Downloads on the Saudi Energy app I owned" },
] as const;

/**
 * Optional. Paste real recommendations (e.g. from LinkedIn) with permission.
 * The section only appears when this list has entries.
 */
export const testimonials: {
  quote: string;
  name: string;
  title: string;
  company?: string;
}[] = [];

/** Illustrative stories for the animated hero card. */
export const heroStories = [
  {
    product: "Zabihah",
    color: "#34d399",
    persona: "a diner looking for halal food nearby",
    want: "to filter restaurants by distance, cuisine and halal details",
    soThat: "I can choose where to eat with confidence",
    criteria: [
      "Given location access, results are sorted nearest first",
      "When I apply filters, results and map update together",
      "A slaughter-method label shows only when confirmed",
    ],
    points: 5,
  },
  {
    product: "Saudi Energy",
    color: "#2dd4bf",
    persona: "a residential customer",
    want: "to see and pay my latest bill in a few taps",
    soThat: "I never miss a due date",
    criteria: [
      "Given an unpaid bill, amount and due date show at the top",
      "When payment succeeds, the bill shows Paid without a refresh",
      "In Arabic, the layout mirrors and amounts keep left-to-right digits",
    ],
    points: 8,
  },
  {
    product: "PackageX",
    color: "#fbbf24",
    persona: "a mailroom operator",
    want: "to scan a parcel label and match the recipient",
    soThat: "packages are logged without manual typing",
    criteria: [
      "Given a readable label, recipient details are extracted",
      "When the match is uncertain, I can confirm it manually",
      "Then the recipient is notified to collect the parcel",
    ],
    points: 5,
  },
] as const;

export const approach = [
  {
    step: "01",
    title: "Discover",
    body: "I start with the people. Stakeholder interviews, user conversations and the data we already have — until the real problem is obvious and written down.",
    outputs: ["Stakeholder map", "User interviews", "Problem statement", "Success metrics"],
    withAi: {
      title: "AI helps me prep. I do the listening.",
    },
  },
  {
    step: "02",
    title: "Define",
    body: "I turn insight into scope: journeys, process maps and a prioritized backlog of user stories with acceptance criteria engineers can build and QA can test.",
    outputs: ["User journeys", "Process flows", "User stories + AC", "Prioritized backlog"],
    withAi: {
      title: "AI drafts the stories. I take them apart.",
    },
  },
  {
    step: "03",
    title: "Deliver",
    body: "I run the cadence with the team — refinement, sprint planning, reviews — and keep clients close with regular demos and user acceptance testing (UAT), so there are no surprises at the end.",
    outputs: ["Sprint planning", "Refinement", "Client demos", "UAT sign-off"],
    withAi: {
      title: "AI drafts test cases. I check the coverage.",
    },
  },
  {
    step: "04",
    title: "Launch & learn",
    body: "I plan releases across web and mobile, watch how people actually use the product, and feed what we learn straight back into the roadmap.",
    outputs: ["Release plan", "Store launches", "Feedback loops", "Roadmap updates"],
    withAi: {
      title: "AI sorts the feedback. I read the source.",
    },
  },
] as const;

export const capabilities = [
  {
    title: "Product management & ownership",
    body: "Vision, outcomes, roadmap and a backlog that reflects real priorities. I make trade-offs explicit and say no with reasons.",
    tags: ["Discovery", "Roadmapping", "Prioritization", "Release planning"],
  },
  {
    title: "Business analysis",
    body: "Elicitation, process mapping and requirements that leave nothing to guesswork — written for the people who build and test.",
    tags: ["Elicitation", "Process mapping", "User stories", "Gap analysis"],
  },
  {
    title: "Agile delivery",
    body: "Scrum and Kanban done pragmatically: tight refinement, honest sprint goals and demos that build trust.",
    tags: ["Scrum", "Kanban", "Sprint planning", "UAT"],
  },
  {
    title: "Client & stakeholder communication",
    body: "Workshops, demos and status updates that keep executives, clients and engineers aligned on the same picture.",
    tags: ["Workshops", "Client demos", "Expectation setting"],
  },
] as const;

export const engineerEdge = {
  title: "I've written the code and the tests.",
  body: [
    "Before product, I worked as a software developer and as a QA automation engineer. I know what makes a requirement hard to build, and what makes it impossible to test.",
    "So my stories arrive with clear acceptance criteria, edge cases thought through and API behavior spelled out. Engineers spend less time guessing and more time shipping.",
  ],
  points: [
    "Acceptance criteria written as testable Given / When / Then",
    "Comfortable with APIs, data models and reading code",
    "Edge cases and failure states defined before the sprint",
    "Credible technical partner in architecture conversations",
  ],
  gherkin: [
    { k: "Feature:", v: "Find halal restaurants nearby" },
    { k: "Scenario:", v: "Diner filters results by cuisine" },
    { k: "Given", v: "I have shared my location" },
    { k: "And", v: "there are 40 places within 5 km" },
    { k: "When", v: 'I select the "Pakistani" cuisine filter' },
    { k: "Then", v: "only matching places are listed" },
    { k: "And", v: "the map shows the same results" },
  ],
} as const;

export const journey = [
  {
    title: "Software Developer",
    body: "Built product features end to end and learned how software really gets made.",
  },
  {
    title: "QA Automation Engineer",
    body: "Automated regression suites and learned to think in edge cases and acceptance criteria.",
  },
  {
    title: "Product Owner & Business Analyst",
    body: "Own the backlog and the analysis behind it, from first workshop to launch: deciding what to build, then defining it precisely.",
  },
] as const;

export const toolkit = {
  /**
   * Tools are listed by category, not brand; the AI tools are named.
   */
  tools: [
    "Backlog & sprint boards",
    "Specs & documentation",
    "Process & flow diagrams",
    "API testing & docs",
    "Test automation",
    "Version control",
  ],
  ai: {
    named: ["Claude", "ChatGPT"],
    practices: [
      "Context-first prompts",
      "Facts vs. assumptions",
      "Line-by-line review",
      "Edge-case sweeps",
      "Source-checked summaries",
      "Anonymized inputs",
    ],
  },
  methods: [
    "Scrum",
    "Kanban",
    "User story mapping",
    "BDD / Gherkin",
    "Process mapping",
    "MoSCoW",
    "UAT",
    "Release management",
  ],
} as const;
