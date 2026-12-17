import type { CaseStudy } from "./types";

/**
 * Case studies, in display order.
 * Public product facts are sourced from the products' own sites and app-store
 * listings (checked December 2026).
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "zabihah",
    index: "01",
    name: "Zabihah",
    company: "Zabihah",
    url: "https://www.zabihah.com/",
    urlLabel: "zabihah.com",
    tagline: "The original halal food guide, rebuilt from scratch for web, phone and tablet",
    summary:
      "I owned Zabihah's ground-up rebuild across web, iOS and Android: one shared spec, halal labeling rules the product enforces, and keep, fix or drop calls on the legacy product.",
    domain: "Food-tech · Halal discovery",
    scope: "Built from scratch · End to end",
    role: "Product Owner & Business Analyst",
    platforms: ["Web", "iOS", "Android", "Tablet"],
    accent: "#34d399",
    accent2: "#a3e635",
    tags: ["Product ownership", "Ground-up rebuild", "Cross-platform", "Scope & prioritization", "Acceptance criteria", "Food-tech"],
    overview:
      "Zabihah is the original halal food guide — 53,000+ halal restaurants, grocers and mosques in 100+ countries, serving diners since 1998. I owned the product end to end as it was rebuilt from scratch: the web app, the iOS and Android apps, and tablet support.",
    challenge:
      "Halal has no single global standard. Before choosing where to eat, diners want to know who certified the meat, whether it was hand- or machine-slaughtered, whether alcohol is served, and where they can pray nearby. The rebuild had to keep years of listings and reviews intact, protect that trust, and work as one product on the web, iPhone, Android and tablets — not four apps drifting apart.",
    myRole:
      "I was the Product Owner and Business Analyst for the rebuild. I ran discovery, shaped scope and wrote the requirements for every surface — web, iOS, Android and tablet. I owned the backlog, worked daily with design, engineering and QA, ran UAT and demoed progress to stakeholders. Because I'd been a developer and automation engineer, my specs were ones engineers could build and QA could test.",
    responsibilities: [
      "Audited the legacy product, app-store reviews and user feedback to set rebuild priorities",
      "Wrote user stories with Given / When / Then criteria for search, listings and halal labels",
      "Kept one feature spec across web, iOS and Android, with tablets in the acceptance criteria",
      "Owned the backlog and the release plan for the rebuild",
      "Specified community flows: adding a place, team review before publishing, reviews and photos",
      "Built a device and OS test matrix with QA covering phones, tablets and browsers",
      "Ran UAT and stakeholder demos, turning feedback into clear, prioritized backlog changes",
    ],
    approach: [
      {
        step: "01",
        title: "Discover how people choose where to eat",
        body: "I mapped how diners, travelers, contributors and restaurant owners used Zabihah, audited the legacy web and apps, and ran stakeholder workshops to agree what the rebuild must keep, fix and drop.",
      },
      {
        step: "02",
        title: "Define halal rules as testable stories",
        body: "I translated Zabihah's published halal labeling rules into user stories with Given / When / Then criteria — for example, show a slaughter-method label only when it's confirmed. One spec covered web, iOS, Android and tablet.",
      },
      {
        step: "03",
        title: "Deliver one product on every screen",
        body: "I sliced the backlog around the core job — find a place, check its halal status, find somewhere to pray — and worked edge cases through with engineers, with a device matrix for QA.",
      },
      {
        step: "04",
        title: "Launch, listen and iterate",
        body: "Working builds went through UAT and stakeholder demos before each release across the web, App Store and Google Play. After launch, store reviews and user reports set the next priorities.",
      },
    ],
    features: [
      {
        title: "Halal-first search",
        body: "Search by city, cuisine or neighborhood. Sort by distance, price or rating, and filter by opening hours.",
      },
      {
        title: "Transparent halal details",
        body: "Listings name the certifying authority where there is one, flag alcohol and partial-halal menus, and show hand- or machine-slaughtered labels only when confirmed.",
      },
      {
        title: "Prayer spaces nearby",
        body: "Find mosques, musallahs and restaurants with a designated prayer area — built with travelers in mind.",
      },
      {
        title: "Reviews, photos and saved places",
        body: "Free accounts to rate and review places, upload photos and save favorites, on the web and in the apps.",
      },
      {
        title: "Add a place",
        body: "Anyone can submit a new halal place. The Zabihah team reviews each submission before it goes live, protecting listing quality.",
      },
      {
        title: "Phones and tablets",
        body: "Apps for iPhone, iPad and Android phones and tablets, with tablets covered in the acceptance criteria and the QA device matrix.",
      },
    ],
    decisions: [
      {
        title: "Enforce the halal rules in the product itself",
        options: "Leave accuracy to moderators after the fact — or build Zabihah's labeling rules into how the product behaves.",
        decision: "A label appears only when the listing data confirms it, and new places wait for team review before they go live.",
        why: "Diners decide where to eat on these details. Rules the system enforces don't depend on someone remembering them.",
      },
      {
        title: "One spec for every platform",
        options: "Write separate requirements for web, iOS and Android — or keep one shared spec with explicit rules where platforms differ.",
        decision: "One feature spec covered every surface, with platform-specific acceptance criteria only where behavior had to differ.",
        why: "Four apps drifting apart is how a rebuild loses trust. One spec kept behavior, and testing, consistent.",
      },
      {
        title: "Keep, fix or drop",
        options: "Rebuild the old product feature for feature — or decide, one feature at a time, what the new product keeps, fixes and drops.",
        decision: "Legacy features got a keep, fix or drop call with stakeholders, based on the audit of the old product and its store reviews.",
        why: "A rebuild that copies everything inherits every old problem, and scope that isn't cut early gets cut late, under deadline.",
      },
    ],
    highlights: [
      { label: "Platforms", value: "Web · iOS · Android · Tablet" },
      { label: "Scope", value: "Built from scratch, end to end" },
      { label: "Halal places listed", value: "53,000+ in 100+ countries", note: "Per zabihah.com, December 2026." },
      { label: "Serving diners since", value: "1998", note: "Zabihah launched in 1998 — one of the oldest products in its space." },
    ],
    outcomes: [
      "The rebuilt web, iOS and Android apps replaced the legacy product, with its listings carried over.",
      "A diner sees the same halal details — certifier, slaughter method, alcohol — on the web, a phone or a tablet.",
      "Contributors still add places, reviews and photos, and every new place is checked by the Zabihah team before it goes live.",
    ],
    learnings: [
      "\"Not confirmed\" is a valid answer. When people choose where to eat based on a label, an honest unknown beats a confident guess.",
      "Tablet support is a product decision. Running on a tablet and being designed for one are different scopes, and the roadmap should say which one you're building.",
      "Acceptance criteria written like test cases remove ambiguity — engineers, QA and stakeholders read the same sentence the same way.",
    ],
  },
  {
    slug: "cloudpager",
    index: "02",
    name: "Cloudpager",
    company: "Numecent",
    url: "https://www.numecent.com/products/cloudpager/",
    urlLabel: "numecent.com",
    tagline: "One cloud console to deliver, update and govern Windows apps on any desktop",
    summary:
      "I owned Numecent's Windows app delivery platform from discovery to release, and set two rules it shipped by: every app update can be rolled back, and no capability ships without its license, audit and permission behavior.",
    domain: "Enterprise SaaS · End-user computing",
    scope: "End-to-end ownership",
    role: "Product Owner & Business Analyst",
    platforms: ["SaaS console", "Storefront", "Windows client"],
    accent: "#60a5fa",
    accent2: "#22d3ee",
    tags: ["Enterprise SaaS", "End-user computing", "Requirements engineering", "Backlog prioritization", "UAT", "Client demos"],
    overview:
      "Cloudpager is Numecent's cloud-native platform for delivering and managing Windows desktop applications as containers. IT teams use one web console to provision, update, roll back, recall and meter apps across physical PCs and virtual desktops like Azure Virtual Desktop, Windows 365 and Citrix. I owned it end to end — from discovery and requirements through delivery, UAT and release.",
    challenge:
      "Applications are the hardest part of modernizing Windows desktops. Old or conflicting apps stop IT from putting many users on one shared virtual machine, every app change can mean rebuilding the master desktop image, and installs often need a reboot. App-V, the older Microsoft app format many teams relied on, was no longer in active development, and Microsoft was steering customers toward MSIX, its newer packaging format. IT needed to deliver any app to any Windows desktop without downtime — while keeping license compliance and change control intact, from one console they could trust.",
    myRole:
      "I was the Product Owner and Business Analyst for Cloudpager, accountable for it from discovery to release. I turned customer and stakeholder needs into a prioritized backlog, wrote user stories with testable acceptance criteria and ran the sprint ceremonies. I led UAT, planned releases and demoed new capabilities to stakeholders. My developer and automation background let me go deep on the technical detail that infrastructure products live or die by.",
    responsibilities: [
      "Ran discovery to map how IT teams package, assign, update and retire Windows apps",
      "Owned and prioritized the backlog, balancing customer requests, technical debt and delivery risk",
      "Wrote Given / When / Then acceptance criteria for provisioning, rollback and policy scenarios",
      "Mapped edge cases up front: active sessions, multi-session hosts, offline use and license limits",
      "Defined every app state, from entitled to recalled, with engineering and QA",
      "Led UAT and release planning, with clear release notes for admins and customer-facing teams",
      "Demoed new capabilities to stakeholders and customers, and turned feedback into backlog items",
    ],
    approach: [
      {
        step: "01",
        title: "Map the app lifecycle",
        body: "Discovery with stakeholders and customer-facing teams mapped the full lifecycle — package, upload, assign, update, roll back, retire — and showed where IT lost time: image rebuilds, reboots, app conflicts and App-V migrations.",
      },
      {
        step: "02",
        title: "Make it buildable and testable",
        body: "Workflows became stories with Given / When / Then criteria for every app state: entitled, provisioned, updated, rolled back, recalled. Each criterion was something QA could automate, with edge cases settled before the sprint.",
      },
      {
        step: "03",
        title: "Prioritize in the open",
        body: "I ordered the backlog by customer impact and delivery risk. When a customer request competed with technical debt or platform work, I set out what each would cost and unlock, and made the call with stakeholders rather than around them.",
      },
      {
        step: "04",
        title: "Release, explain, reprioritize",
        body: "UAT ran against the acceptance criteria, rollback included. I wrote release notes for admins and customer-facing teams, demoed each release in terms of fewer images and reboots, and used support themes to choose what came next.",
      },
    ],
    featuresLabel: "Capabilities I owned",
    features: [
      {
        title: "Workpods",
        body: "Group apps and assign them to Entra ID users or groups. Cloudpager provisions them automatically to any Windows desktop, physical or virtual, without a reboot.",
      },
      {
        title: "Self-service Storefronts",
        body: "A curated web catalog where employees pick the apps they need — including a specific version, like the release a project requires.",
      },
      {
        title: "Multi-format app repository",
        body: "Drag-and-drop upload of Cloudpaging, App-V and MSIX packages into one repository. App-V packages are optimized on upload, so teams can keep using them while they move off App-V infrastructure.",
      },
      {
        title: "Versioning and rollback",
        body: "Update apps on desktops — even in active sessions — with built-in versioning, then roll back to a prior version or recall a release.",
      },
      {
        title: "License and access policies",
        body: "Concurrent-usage caps, per-user desktop limits, offline access and scheduled revocation, so license terms are enforced, not just tracked.",
      },
      {
        title: "Reports and audit trail",
        body: "Reports on app usage and sessions that can be exported to other tools. Every admin action is logged, with change-request comments, under role-based access.",
      },
    ],
    decisions: [
      {
        title: "Reversible by definition of done",
        options: "Ship app updates as one-way pushes and handle failures in support — or require every change to be reversible.",
        decision: "An app update wasn't done until it was versioned and could be rolled back or recalled.",
        why: "IT teams won't push changes to live desktops, some in active sessions, without a safe way back.",
      },
      {
        title: "Governance in the acceptance criteria",
        options: "Ship features first and bolt on licensing, audit and permissions later — or treat governance as part of every feature.",
        decision: "A new capability shipped only with its license, audit-log and permission behavior specified and tested. Without them, it waited for the next release.",
        why: "Enterprise IT buys control. A capability that can't be governed doesn't get rolled out, so shipping it early only looks faster.",
      },
    ],
    highlights: [
      { label: "Ownership", value: "End to end, discovery to release" },
      { label: "Container formats", value: "Cloudpaging · App-V · MSIX" },
      { label: "Delivery targets", value: "Physical PCs · Azure Virtual Desktop · Windows 365 · Citrix", note: "Per Numecent's public product pages." },
      { label: "Delivery model", value: "Fully managed SaaS" },
    ],
    outcomes: [
      "IT teams provision, update, roll back and recall Windows apps from one cloud console, across physical PCs and virtual desktops.",
      "Employees pick the apps they need, even a specific version, from a self-service Storefront.",
      "Admins can push an update to a live desktop knowing they can roll it back or recall it.",
      "Teams moving off App-V got a path forward — upload existing packages and manage them alongside Cloudpaging and MSIX.",
    ],
    learnings: [
      "Enterprise buyers weigh control as heavily as speed. Rollback, audit trails and clear permissions are what let admins use the speed at all.",
      "Write acceptance criteria for the unhappy paths first — active sessions, offline devices, license limits. That's where infrastructure products break.",
      "Show the outcome, not the mechanism. IT leaders want no new images and no reboots; container internals can wait for the technical deep dive.",
    ],
  },
  {
    slug: "biomedtracker",
    index: "03",
    name: "Biomedtracker",
    company: "Evaluate (Norstella)",
    url: "https://www.biomedtracker.com/",
    urlLabel: "biomedtracker.com",
    tagline: "Pharma intelligence that shows what changed, what's next and how it moves a drug's odds",
    summary:
      "I built two of Biomedtracker's core modules from scratch — Events & Catalysts and Regulatory Insights — the views pharma, biotech and finance teams use to track what changed and what's next.",
    domain: "Life sciences · B2B intelligence",
    scope: "Two modules, built from scratch",
    role: "Product Owner & Business Analyst",
    platforms: ["Web"],
    accent: "#a78bfa",
    accent2: "#f472b6",
    tags: ["Life sciences", "B2B SaaS", "Data products", "Acceptance criteria", "UAT", "Client demos"],
    overview:
      "Biomedtracker is a subscription intelligence platform from Evaluate, a Norstella company, covering more than 35,000 drugs. Pharma, biotech, finance and consulting teams use it to follow market-moving events, upcoming catalysts and each drug's likelihood of approval (LOA) — an analyst-backed estimate of its odds of reaching the market. I owned two of its modules, built from scratch: Events & Catalysts and Regulatory Insights.",
    challenge:
      "A trial readout, a regulatory filing or an FDA advisory committee vote can change a drug's odds overnight. Subscribers need to know which events matter, which milestones — catalysts — are coming next, and where each drug stands with regulators. The modules had to turn analyst-curated records into views people can scan, search and trust. That meant one taxonomy for event and catalyst types, honest handling of dates known only as ranges, a visible link from each event to likelihood of approval, and clear subscriber-only access.",
    myRole:
      "I was the Product Owner and Business Analyst for both modules, from discovery to release. I turned analyst and client needs into a data model, user stories and acceptance criteria, and owned the backlog. I also ran client demos and kept analysts, engineering and commercial stakeholders aligned through every release.",
    responsibilities: [
      "Ran discovery with analysts and client-facing teams to map how subscribers track events, catalysts and regulatory milestones",
      "Worked with the analyst team and engineering to model the event and catalyst taxonomy — trial, regulatory and company milestones — in the modules' data model",
      "Wrote user stories with testable acceptance criteria, covering edge cases like date ranges, slipped milestones and access rules",
      "Owned and prioritized the backlog; led refinement, sprint planning and reviews with design, engineering and QA",
      "Specified search, filter and display rules for events, catalysts and regulatory records",
      "Planned UAT with domain experts and coordinated release planning and sign-off",
      "Ran client demos and turned subscriber feedback into clear, prioritized backlog items",
    ],
    approach: [
      {
        step: "01",
        title: "Discover the decisions behind the data",
        body: "I started with the analysts who curate the data and the client-facing teams who work with its subscribers — business development, competitive intelligence and investment teams. Their questions were consistent: what just happened, what's coming next, and how does it change this drug's odds of approval?",
      },
      {
        step: "02",
        title: "Codify one model for events and catalysts",
        body: "With the analysts, I codified one model for event, catalyst and regulatory records: the type taxonomy, the fields every record needs, and rules for expected date ranges and slips. Each story carried acceptance criteria written as testable scenarios, so engineering and QA shared one definition of done.",
      },
      {
        step: "03",
        title: "Deliver in thin, testable slices",
        body: "I sliced the work into small, demoable increments, starting with the core views: impact events and upcoming catalysts. My automation background helped me agree test data and coverage with QA early, and answer domain questions before they blocked a sprint.",
      },
      {
        step: "04",
        title: "Launch with experts, then learn",
        body: "UAT ran with domain experts, because they spot a misclassified event faster than any script. I planned releases, demoed new capabilities to clients, and used their questions to set the next increment's priorities.",
      },
    ],
    features: [
      {
        title: "Impact Events",
        body: "A feed of market-moving events with date, lead company, event, type, approval change and approval likelihood — what happened, and how it moved the odds.",
      },
      {
        title: "Upcoming Catalysts",
        body: "A forward view of expected milestones by date range, lead company, drug and catalyst type, from regulatory filings to trial starts and company R&D updates.",
      },
      {
        title: "Event and catalyst search",
        body: "Advanced Event Search and Advanced Catalyst Search, so users can find past events and upcoming milestones across the whole pipeline.",
      },
      {
        title: "Analyst context on high-impact events",
        body: "High-impact events carry analyst commentary — what happened, what comes next and why it matters — alongside the likelihood-of-approval view.",
      },
      {
        title: "Regulatory Insights",
        body: "A dedicated, subscriber-only section in the main navigation that gives regulatory context its own home, next to events, catalysts and approval odds.",
      },
      {
        title: "Subscriber-aware views",
        body: "Recent impact events and upcoming catalysts preview publicly, while event types and approval odds stay subscriber-only — one view, two audiences.",
      },
    ],
    decisions: [
      {
        title: "Expected date ranges, not false precision",
        options: "Force every catalyst into a single date for simpler sorting and alerts — or model the window companies actually disclose.",
        decision: "Catalysts carry an expected date range, with rules for what happens when a milestone slips.",
        why: "Companies often guide to a quarter or a half-year. A precise-looking wrong date misleads the teams who plan around it.",
      },
      {
        title: "Put the impact in the row",
        options: "List events and make users open each one to see what changed — or show the impact at a glance.",
        decision: "Every event row shows its type, approval change and approval likelihood.",
        why: "Subscribers scan for what moved a drug's odds. The answer belongs where they're already looking.",
      },
      {
        title: "Analyst sign-off as a release gate",
        options: "Release once automated tests pass — or also have analysts check how real events and catalysts are classified.",
        decision: "Each release needed analyst sign-off on real records, on top of QA's automated checks.",
        why: "Subscribers plan deals and forecasts around these records. An event filed under the wrong type passes every automated check and still misleads them, so the people who know the science had the last word.",
      },
    ],
    highlights: [
      { label: "Scope", value: "Two modules, built from scratch" },
      { label: "Modules", value: "Events & Catalysts · Regulatory Insights" },
      {
        label: "Drugs on the platform",
        value: "35,000+",
        note: "Platform-wide coverage, per Evaluate's Biomedtracker product page, December 2026.",
      },
      { label: "Used by", value: "Pharma, biotech, CROs, finance and consulting" },
    ],
    outcomes: [
      "Both modules went from a blank page to production as ground-up builds.",
      "Subscribers can see what moved a drug's odds from the event list itself, without opening each record.",
      "Catalysts carry expected date ranges, so uncertain timing is shown honestly instead of as false precision.",
      "Subscribers can search past events and upcoming catalysts across the whole pipeline, with analyst context on the events that matter most.",
    ],
    learnings: [
      "Agree the taxonomy before the screens. Search, filters and reporting all inherit the event and catalyst types, so changing one late means reworking all three.",
      "Pharma dates are rarely exact. Model ranges, slips and extensions from day one instead of forcing a single date into the schema.",
      "Testable acceptance criteria are a communication tool. When analysts, engineers and QA read the same scenarios, debates move from opinions to examples.",
    ],
  },
  {
    slug: "packagex",
    index: "04",
    name: "PackageX",
    company: "PackageX",
    url: "https://packagex.io/",
    urlLabel: "packagex.io",
    tagline: "Vision AI label scanning for mailrooms and front desks, from the first scan to a recorded hand-off",
    summary:
      "I owned PackageX end to end across iOS, Android, the web dashboard and the API, and set the rules for the moments the AI isn't sure: uncertain matches wait for staff to confirm, and labels it can't read can be added by hand and checked in like any other item.",
    domain: "Logistics · Vision AI",
    scope: "End to end · Mobile, web and API",
    role: "Product Owner & Business Analyst",
    platforms: ["iOS", "Android", "Web", "API"],
    accent: "#fbbf24",
    accent2: "#fb923c",
    tags: ["Logistics SaaS", "Vision AI / OCR", "Mobile & web", "APIs & webhooks", "Requirements & UAT", "Client demos"],
    overview:
      "PackageX is a New York-based Vision AI logistics platform that turns any phone or tablet camera into a scanner. It began in 2018 as a package receiving app for campuses and buildings, and it runs the workflow around every scan: match, notify, store and hand off. I owned the product end to end, across the mobile apps, the web dashboard and the API.",
    challenge:
      "Mailrooms, front desks and loading docks ran on manual entry. Staff typed label details into spreadsheets, notified recipients one by one and lost track of hand-offs — and barcode-only tools created duplicate records when one package carried several couriers' barcodes. PackageX had to read handwritten and damaged labels reliably, then turn each scan into a matched recipient, a notification and a verified pickup. The flow had to fit universities, offices, co-working spaces and residential buildings, each with its own rules, on the phones and tablets they already had.",
    myRole:
      "I was PackageX's Product Owner and Business Analyst, from discovery to release. I turned client workflows into user stories with testable acceptance criteria, owned the backlog, and worked daily with design, engineering, QA and the AI team. Having been a developer and automation engineer, I went deep on scan edge cases, status logic and API contracts. I also led client demos and UAT.",
    responsibilities: [
      "Ran discovery workshops with mailroom staff and facility admins to map intake, storage, notification and pickup",
      "Wrote user stories with acceptance criteria for scanning, recipient matching and every exception state",
      "Owned and prioritized one backlog across the iPhone, iPad and Android apps, the web dashboard and the API",
      "Specified item statuses, notification rules and webhook events so mobile, web and API behaved consistently",
      "Set scan-quality requirements with the AI team: label types, low-confidence handling and fallback to manual entry",
      "Ran sprint planning, refinement and reviews, and worked with QA to turn acceptance criteria into automated checks",
      "Led client demos, onboarding walkthroughs and UAT, and planned releases across the App Store, Google Play and web",
    ],
    approach: [
      {
        step: "01",
        title: "Discover the receiving floor",
        body: "I ran workshops with mailroom teams and facility admins, and traced every hand-off from carrier drop-off to the moment a recipient collects. I flagged each step where data was typed, duplicated or lost — and that map set the order of the backlog.",
      },
      {
        step: "02",
        title: "Define rules you can test",
        body: "Stories carried acceptance criteria for each label type and each exception: partial matches, duplicates, unknown recipients, misdirected notifications. Every criterion mapped to a test case, and API and webhook contracts were agreed before the build.",
      },
      {
        step: "03",
        title: "Deliver the daily loop",
        body: "I sliced work into thin increments around the daily loop — scan, match, notify, pick up. Holds, forwarding and routing were first-class flows, not edge cases, and sprint reviews used real, messy labels so scan quality was judged on actual inputs.",
      },
      {
        step: "04",
        title: "Launch, demo and learn",
        body: "I ran client demos and UAT on each customer's own workflow, then supported rollout across their locations. Support tickets, app reviews and usage analytics then set the priorities for refinement, so each release targeted what slowed staff down.",
      },
    ],
    featuresLabel: "Capabilities I owned",
    features: [
      {
        title: "AI label scanning",
        body: "One photo captures text, barcodes and QR codes — even from handwritten or damaged labels — with manual entry as a fallback for labels it can't read.",
      },
      {
        title: "Recipient matching",
        body: "Each scan is matched against the recipient directory. Partial and multiple matches surface as explicit choices for staff, never as silent guesses.",
      },
      {
        title: "Notifications and reminders",
        body: "Recipients hear by email, SMS or WhatsApp from editable templates, and automated reminders chase anything still waiting for pickup.",
      },
      {
        title: "Self-service pickup with proof",
        body: "Recipients collect with a QR code, and every check-out records proof of the hand-off — so disputes end with a record, not a debate.",
      },
      {
        title: "Hold, forward and multi-hop tracking",
        body: "Recipients can ask to hold, forward or dispose of items, and staff track packages across every hop between locations.",
      },
      {
        title: "Dashboard, history and APIs",
        body: "A web dashboard with the full activity history, plus a label-scanning API and webhook events on delivery status updates for teams that integrate.",
      },
    ],
    decisions: [
      {
        title: "Never auto-assign an uncertain match",
        options: "Auto-pick the most likely recipient to keep scanning fast — or stop and ask when the match is unclear.",
        decision: "Partial and multiple matches are held for review, and staff pick the right recipient from suggested matches. No silent guesses.",
        why: "A misdelivered package costs far more than a quick check: a lost item, a complaint, sometimes a reimbursement.",
      },
      {
        title: "Design the manual path, not just the AI",
        options: "Optimize only for the AI scan — or treat manual entry as a first-class fallback.",
        decision: "Any item can be added by hand, with a photo and its details, and it checks in and notifies the recipient just like a scanned one.",
        why: "Handwritten and damaged labels arrive every day. The workflow has to finish even when the model can't.",
      },
      {
        title: "One status model for every surface",
        options: "Let each app track its own states — or define one shared set of statuses and events.",
        decision: "Mobile, web and API share one status model, and status updates fire webhook events.",
        why: "Staff, recipients and integrators see the same truth, so an integration built on the API sees what the apps see.",
      },
    ],
    highlights: [
      { label: "Ownership", value: "End to end, discovery to release" },
      { label: "Product surfaces", value: "iPhone · iPad · Android · Web · API" },
      { label: "Core loop", value: "Scan → match → notify → hand off" },
      {
        label: "Company-reported footprint",
        value: "200+ enterprises · 1,500+ facilities",
        note: "Across today's wider PackageX platform, per packagex.io, December 2026.",
      },
    ],
    outcomes: [
      "The photo-first receiving flow stayed consistent across iPhone, iPad, Android and web, so clients ran it on devices they already had instead of dedicated scanners.",
      "Facility teams got a digital chain of custody for every item, from dock scan to recorded pickup.",
      "Mobile, web and the API share one set of statuses, so integrators see exactly what staff see.",
      "Recipients hear about a package as soon as it's checked in, by email, SMS or WhatsApp, and collect it with a QR code.",
    ],
    learnings: [
      "AI accuracy is a product decision as much as a model metric. What happens on a partial or low-confidence match matters most.",
      "Mailrooms run on exceptions. Holds, reroutes and mismatches deserve the same design and test depth as the happy path.",
      "Demos land when they run on the client's own labels and workflow, not a polished script.",
    ],
  },
  {
    slug: "saudi-energy",
    index: "05",
    name: "Saudi Energy",
    company: "Saudi Energy (formerly SEC)",
    url: "https://play.google.com/store/apps/details?id=sa.com.se.alkahraba&hl=en",
    urlLabel: "Google Play",
    tagline: "Saudi Arabia's national electricity app: bills, payments, usage and service requests, in Arabic and English",
    summary:
      "I owned the app end to end on iOS and Android. I sequenced work around the billing and payment systems behind it, and made Arabic right-to-left part of every story's definition of done. It has 5M+ downloads on Google Play.",
    domain: "Utilities · Consumer mobile",
    scope: "End to end · iOS and Android",
    role: "Product Owner & Business Analyst",
    platforms: ["iOS", "Android"],
    accent: "#2dd4bf",
    accent2: "#a3e635",
    tags: ["Utilities", "Consumer mobile", "Payments", "Arabic right-to-left", "Stakeholder management", "UAT"],
    overview:
      "The Saudi Energy app — formerly Al Kahraba — is the official consumer app of Saudi Arabia's national electricity utility, which renamed itself from Saudi Electricity Company (SEC) to Saudi Energy in 2026. It brings about 60 services into one place: accounts and meters, usage tracking, bills and payments, connection requests and live chat, in Arabic and English. I owned it end to end as Product Owner and Business Analyst.",
    challenge:
      "Saudi Energy serves about 11.7 million customers across Saudi Arabia, and the app has to work for all of them: a family with one meter, a landlord with several properties, a business waiting on a new connection. Money is involved, so payment status must be exact and instant. Usage data has to make sense to people who never read a meter. Core journeys cross billing, metering and payment systems — and every screen must work in Arabic and English, right to left and left to right, on iOS and Android.",
    myRole:
      "I was the Product Owner and Business Analyst for the consumer app. I turned business goals into a prioritized backlog and wrote the requirements and acceptance criteria. I connected SEC's business stakeholders with design, mobile and backend engineering, and QA, ran demos and UAT, and planned releases.",
    responsibilities: [
      "Owned the product backlog for the iOS and Android apps, from discovery through release",
      "Ran workshops with SEC's business stakeholders to map journeys and rank pain points",
      "Wrote user stories with Given / When / Then acceptance criteria, including Arabic and English right-to-left behavior",
      "Specified API and data requirements with backend teams for bills, payments, usage and service requests",
      "Prioritized by customer value and integration risk, keeping iOS and Android at feature parity",
      "Planned UAT and releases, demoed every increment to stakeholders and secured sign-off",
      "Turned app reviews and support feedback into backlog items with clear acceptance tests",
    ],
    approach: [
      {
        step: "01",
        title: "Discover the jobs customers come to do",
        body: "I started from what customers open the app to do: check a bill, pay it, understand their usage, request a connection, get help. Workshops with business owners and a review of app ratings and support themes showed where journeys broke and which mattered most.",
      },
      {
        step: "02",
        title: "Define requirements QA can test",
        body: "Stories carried acceptance criteria that engineers and QA could use as written. Edge cases were spelled out up front: several accounts per user, paying with qitaf or mokafaa loyalty points, pending or failed payments, and right-to-left layouts on every screen.",
      },
      {
        step: "03",
        title: "Deliver in order of integration risk",
        body: "Almost every journey depends on back-office systems — billing, metering, payments, field service. I ordered the backlog by customer value and integration risk, settled API questions early with backend teams, and kept iOS and Android at parity.",
      },
      {
        step: "04",
        title: "Demo, test and iterate",
        body: "Every increment went through a stakeholder demo and UAT before release. After launch, ratings, reviews and support themes shaped what came next. I favored small, frequent releases, with payment flows regression-tested every time.",
      },
    ],
    features: [
      {
        title: "All accounts in one place",
        body: "Every account and meter under one login: add or remove accounts, declare a meter, add beneficiaries and transfer ownership to a new owner.",
      },
      {
        title: "Usage tracking and comparison",
        body: "Daily, weekly and monthly consumption charts, comparison with similar customers, and alerts when usage passes a limit you set.",
      },
      {
        title: "Bills and payments",
        body: "This month's bill, billing cycle and due date — then pay with Apple Pay or other channels, or with qitaf and mokafaa points, and see the payment status instantly.",
      },
      {
        title: "Service connection requests",
        body: "Request a permanent or temporary electricity connection for a property, then track it to completion under My requests.",
      },
      {
        title: "Help and quick services",
        body: "24/7 live chat, plus quick services such as bill lookup by account number and outage reporting.",
      },
      {
        title: "Arabic and English, mirrored",
        body: "An in-app language setting switches between Arabic and English. Arabic screens mirror right to left, from navigation and lists to forms, with localized units — while usage charts keep a familiar left-to-right timeline.",
      },
    ],
    featuresLabel: "Capabilities I owned",
    decisions: [
      {
        title: "Right-to-left in the definition of done",
        options: "Build in English and localize afterwards — or treat Arabic right-to-left as part of every story from the start.",
        decision: "Every story's acceptance criteria covered both languages: mirrored layouts, localized units, and an explicit call on what stays left to right, like usage charts.",
        why: "Retrofitting right-to-left breaks layouts late and expensively. Arabic-speaking customers deserve the same product, not a translation of it.",
      },
      {
        title: "Sequence by integration risk",
        options: "Order the backlog by demand alone — or pull forward the work whose billing, metering or payment integrations were least certain.",
        decision: "Among stories of similar customer value, the ones with uncertain back-office dependencies went first, so gaps in billing or payment APIs surfaced while there was still time to plan around them.",
        why: "A feature is only as ready as the system behind it. An integration gap found in the first sprint moves one story; found in the last, it moves the release.",
      },
      {
        title: "Payment status customers can trust",
        options: "Show payments as pending until back-office reconciliation — or confirm the outcome in the app the moment it's known.",
        decision: "Payment status shows instantly, with pending and failed states written into the acceptance criteria.",
        why: "An unclear payment status turns straight into a support call.",
      },
    ],
    highlights: [
      { label: "Google Play downloads", value: "5M+", note: "Per Google Play, December 2026." },
      { label: "Saudi App Store rating", value: "4.7 ★", note: "From about 200K ratings, December 2026." },
      { label: "Services in one app", value: "About 60", note: "Per Saudipedia and press coverage of the 2024 relaunch." },
      { label: "Languages", value: "Arabic · English, right to left" },
    ],
    outcomes: [
      "One app for accounts, usage, bills, payments, service requests and support, on iOS and Android.",
      "Customers can check a bill, pay it in the app, including with Apple Pay or loyalty points, and see straight away whether the payment went through.",
      "A business waiting on a new connection can request it in the app and follow it to completion.",
      "People who never read a meter can follow their usage day by day, compare it with similar customers and get an alert when it passes their limit.",
    ],
    learnings: [
      "Customers forgive a missing feature faster than an unclear payment status, so the payment screens got the deepest testing in every release.",
      "Bilingual is not translation. Right-to-left changes layouts, navigation, icons and units — and forces explicit calls, like keeping usage charts and digits left to right. It belongs in the acceptance criteria of every story.",
      "Keep the platforms in step. When iOS and Android drift apart, customers and support end up dealing with two different apps.",
    ],
  },
  {
    slug: "meal-dynamics",
    index: "06",
    name: "Meal Dynamics",
    company: "Meal Dynamics",
    url: "https://mealdynamics.com/",
    urlLabel: "mealdynamics.com",
    tagline: "From paper trails to one platform for restaurant repairs, expenses and payables",
    summary:
      "For 1.5 years I owned Meal Dynamics from a blank page to a live product: one back office for multi-unit restaurant groups, with approval chains modeled on the franchise org chart, across repairs, expenses, payables and vendors on web, iOS and Android.",
    domain: "Restaurant tech · B2B SaaS",
    scope: "Built from scratch · End to end",
    role: "Product Owner & Business Analyst",
    platforms: ["Web", "iOS", "Android"],
    duration: "1.5 years",
    accent: "#fb7185",
    accent2: "#fdba74",
    tags: ["Built from scratch", "B2B SaaS", "Restaurant operations", "Approval workflows", "Payables & expenses", "Web + mobile"],
    overview:
      "Meal Dynamics is a back-office platform for multi-unit restaurant operators. It was born inside a large restaurant franchise group and runs repairs and maintenance, expenses, accounts payable and vendors through one approval-driven workflow — a web app plus iOS and Android apps for store teams, approvers and vendors. I owned it end to end for 1.5 years, from a blank page to a live product.",
    challenge:
      "Multi-unit restaurant groups run repairs, expenses, approvals and vendor payments across hundreds of stores. That work ran on paper trails, phone calls and disconnected tools, so requests stalled and accountability was thin, and corporate teams had little view of store-level spend or vendor performance. The product had to fit real franchise hierarchies, from store GM to VP, work for independent operators and large quick-service restaurant groups alike — and stay simple for a store employee reporting a broken oven mid-shift.",
    myRole:
      "I was the Product Owner and Business Analyst for a year and a half, from the first workshop to a live product. I turned the founders' vision into a roadmap, owned the backlog and requirements across web, iOS and Android, and was the bridge between operators, finance teams and engineering.",
    responsibilities: [
      "Led discovery with store, operations and finance teams to map how repairs, expenses and invoices really moved",
      "Translated the franchise hierarchy, from store GM to VP, into roles, permissions and approval rules",
      "Defined every status a repair, expense or bill can pass through, and which role can move it on",
      "Owned and prioritized one backlog across repairs, expenses, accounts payable and vendors, on web and mobile",
      "Used the process map to set release scope, deciding which flows and roles went live first",
      "Specified data and integration rules so stores, companies and bills mapped cleanly to accounting",
      "Led UAT and client demos, turning operator feedback into ranked backlog items",
    ],
    approach: [
      {
        step: "01",
        title: "Map the real back office",
        body: "I ran workshops and process walkthroughs with operations, finance and maintenance stakeholders. I traced every hand-off — from a store logging a repair to a vendor getting paid — and marked where requests stalled. That map set the scope of the first release.",
      },
      {
        step: "02",
        title: "Turn the org chart into rules",
        body: "Approvals were the hard part: speed versus control. I modeled approval chains per company, location and category, so every request followed the right chain of command from store GM to VP. Each routing rule and exception became a Given / When / Then story that engineering and QA shared.",
      },
      {
        step: "03",
        title: "Ship thin, testable slices",
        body: "I sliced each module into end-to-end flows — request, approve, quote, invoice, pay. Statuses, permissions and edge cases such as returns, rejections and duplicate invoices were specified before sprint planning, and my automation background helped me catch untestable stories early.",
      },
      {
        step: "04",
        title: "Launch with operators, then iterate",
        body: "UAT ran on real store, finance and vendor scenarios before each release, and new work was demoed to stakeholders. Feedback from live use went straight into the backlog, ranked by how much friction it removed for store teams and approvers.",
      },
    ],
    features: [
      {
        title: "Repair requests from the store floor",
        body: "Store staff log a repair on web or mobile with photos, a category and a priority, and each request is matched to the right approval chain automatically.",
      },
      {
        title: "Approval chains that match the org chart",
        body: "Chains are set per company, location and repair category, with approvers from store GM up to VP — and every approval, return or rejection stays in the history.",
      },
      {
        title: "Web and mobile for every role",
        body: "Store staff, approvers, finance teams and vendors work in the same system — on the web, or on iOS and Android apps built for people on the move.",
      },
      {
        title: "A workspace for vendors",
        body: "Vendors log in on web or mobile to submit quotes, mark work started and completed, and send invoices. Teams can invite several vendors to quote on one repair.",
      },
      {
        title: "Expense claims with layered review",
        body: "Employees submit expenses with receipts from web or mobile. Auditors and a company admin review each claim in sequence, and approved unpaid items move into accounts payable.",
      },
      {
        title: "Accounts payable that closes the loop",
        body: "Bills arrive manually or straight from approved repairs and expenses. Teams split costs across locations, route approvals, track payments and sync approved bills to accounting.",
      },
    ],
    decisions: [
      {
        title: "Approved work flows straight into payables",
        options: "Have finance re-key approved repairs and expenses into accounting — or let the approval itself create the payable.",
        decision: "Approved repair invoices and expense claims land in accounts payable as drafts, linked to the request they came from.",
        why: "Re-keying is where errors and duplicate payments creep in. One record from request to payment keeps the audit trail intact.",
      },
      {
        title: "No request without an approval path",
        options: "Let stores submit anything and sort out routing later — or require a matching approval process first.",
        decision: "A request can only be created when an approval process exists for its company, location and category.",
        why: "Orphaned requests are how repairs fall through the cracks. Catching a setup gap at submission is cheaper than chasing a stalled repair.",
      },
      {
        title: "Vendors inside the system, not around it",
        options: "Keep vendors on email and phone — or give them their own logins.",
        decision: "Vendors quote, update job status and invoice on web or mobile, inside the same workflow as the store.",
        why: "Every hand-off by email is a place for a repair to stall and an invoice to go missing.",
      },
    ],
    highlights: [
      { label: "Time on the product", value: "1.5 years" },
      { label: "Scope", value: "Built from scratch, end to end" },
      { label: "Platforms", value: "Web · iOS · Android" },
      { label: "Stores deployed", value: "275+", note: "Company-reported: stores live across franchise networks, per mealdynamics.com, December 2026." },
    ],
    outcomes: [
      "Meal Dynamics went from a blank page to a live product on web, iOS and Android.",
      "Store teams, approvers and finance got one tracked workflow in place of paper trails and phone calls.",
      "Vendors joined the same system, with web and mobile access for quotes, job updates and invoices.",
      "Repairs, expenses and bills shared one trail from request to payment, so finance no longer re-keyed approved work.",
    ],
    learnings: [
      "Get the approval matrix right and the screens follow: roles, approval rules and exceptions mattered more than any single screen.",
      "Design for the store employee first. If logging a repair takes more than a photo and a few taps, adoption stalls.",
      "Building inside a live operator gives fast, honest feedback. The discipline is designing for the next franchise group, not just the first.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/** Estimated reading time in minutes (≈ 220 words per minute). */
export function readingTime(study: CaseStudy) {
  const text = [
    study.tagline,
    study.overview,
    study.challenge,
    study.myRole,
    ...study.responsibilities,
    ...study.approach.flatMap((a) => [a.title, a.body]),
    ...study.features.flatMap((f) => [f.title, f.body]),
    ...study.highlights.flatMap((h) => [h.label, h.value, h.note ?? ""]),
    ...study.outcomes,
    ...study.learnings,
    ...(study.decisions ?? []).flatMap((d) => [d.title, d.options, d.decision, d.why]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}

export function getNextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
