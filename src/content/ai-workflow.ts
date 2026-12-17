/**
 * The "Working with AI" section. Kept apart from site.ts so only the home page
 * loads it (site.ts is also bundled into the layout, on every route).
 *
 * The demo is an illustration: the studio, its request and the AI draft were
 * written for this page, so keep `demo.label` visible and never swap in client
 * material.
 */
export const aiWorkflow = {
  eyebrow: "Working with AI",
  title: "I delegate the drafts,",
  titleAccent: "not the decisions.",
  description:
    "Claude and ChatGPT are part of my discovery, analysis, writing and testing. They're fast and often right. I bring the context and catch what they miss. Here's one review of a made-up request, with my edits left in.",
  demo: {
    eyebrow: "Sample review",
    label:
      "Illustration: a made-up studio, request and AI draft, written to show how I review. Not a real client, and not a live AI.",
    ask: {
      label: "The ask",
      from: "Studio owner (fictional)",
      text: "Our 6pm classes fill up in minutes and people keep emailing me for spots. Can we add a waitlist? If someone cancels, the next person should just get the spot automatically. Texts would be great too. We need this before the January rush!",
    },
    prompt: {
      label: "My prompt",
      note: "No personal data",
      lines: [
        {
          k: "Context",
          v: "The owner's note is above. Members book in the studio's app and get updates there. They cancel free until 12 hours before class; later cancels pay a fee.",
        },
        { k: "Task", v: "Write one user story for a waitlist, live before the January rush." },
        {
          k: "Rules",
          v: "Use only these facts. Label anything else as an assumption. Flag rule conflicts. Don't set policy.",
        },
        {
          k: "Format",
          v: "Story, Given/When/Then criteria, edge cases, assumptions, conflicts, questions for the owner.",
        },
      ],
    },
    draft: {
      label: "AI draft",
      badge: "Not reviewed",
      caption: "Looks finished. It isn't.",
    },
    review: {
      label: "My review",
      /** Heading over the review: it shows the AI draft and my edits together. */
      stepLabel: "AI draft + my review",
      running: "In review",
      status: "Ready for refinement",
      statusNote:
        "Not sprint-ready yet: the owner has to answer the questions above, then the team sizes the story.",
      nextPrompt:
        "Draft test cases for these criteria, including a spot that opens exactly 12 hours before class.",
      finished: "Review finished: 3 changes. Ready for refinement.",
    },
    /** In document order; `change` indexes into this list. */
    changes: [
      {
        tag: "Rule clash",
        note: "The AI caught the clash with the late-cancel fee, then waived the fee to fix it. That's policy, so it's the owner's call. My split at 12 hours keeps the fee. It stays a proposal until the owner answers my two questions below.",
      },
      {
        tag: "Scope cut",
        note: "A fair ask, wrong release. I'll tell the owner why, and it's written down so it isn't quietly dropped.",
      },
      {
        tag: "Missing edge case",
        note: "Otherwise one member can hold two 6pm spots on the same day while others wait.",
      },
    ],
    /**
     * The AI draft and my review as one document. `ai` lines are the AI's and
     * stay. A `change` line shows what the AI wrote (`del`, struck through) and
     * what I wrote (`ins`). The AI draft view shows `ai` and `del` lines only.
     */
    sections: [
      {
        label: "Story",
        lines: [
          {
            ai: "As a member, I want to join a waitlist for a full class, so that I can get a spot if someone cancels.",
          },
        ],
      },
      {
        label: "Acceptance criteria",
        lines: [
          { ai: "Given a class is full, when I join the waitlist, then I'm added to the end of the line." },
          {
            change: 0,
            note: true,
            del: "Given I'm first in line, when someone cancels, then I'm booked automatically and told in the app.",
            ins: [
              "Given I'm first in line, when a spot opens more than 12 hours before class, then I'm booked and told in the app.",
              "Given I'm anywhere in line, when a spot opens 12 hours or less before class, then I'm offered it in the app, and the first to accept gets it.",
            ],
          },
          {
            change: 1,
            note: true,
            del: "When I'm booked from the waitlist, then I also get a text message.",
            ins: [
              "Out of scope for this release: texts. They need an SMS provider and member opt-in, so they get their own story.",
            ],
          },
        ],
      },
      {
        label: "Edge cases",
        lines: [
          { ai: "The studio cancels the class: everyone in line is told." },
          {
            change: 2,
            note: true,
            ins: ["I'm in line for two classes that start at the same time: once I get one, I'm taken out of the other line."],
          },
        ],
      },
      { label: "Assumptions", lines: [{ ai: "First come, first served." }] },
      {
        label: "Conflicts",
        lines: [
          {
            change: 0,
            del: "One: auto-booking inside 12 hours clashes with the late-cancel fee. Fix: waive the fee for waitlist bookings.",
            ins: ["One: auto-booking inside 12 hours clashes with the late-cancel fee. Whether to waive the fee is the owner's call."],
          },
        ],
      },
      {
        label: "Questions for the owner",
        lines: [
          { ai: "Should the waitlist have a size limit?" },
          {
            change: 0,
            ins: [
              "OK to offer late spots instead of auto-booking them?",
              "Should someone booked from the waitlist just before the 12-hour mark get extra time to cancel free?",
            ],
          },
        ],
      },
    ],
  },
  shippedAi: {
    eyebrow: "Shipped AI",
    title: "Using AI is one skill. Shipping it is another.",
    body: "PackageX reads parcel labels with Vision AI, and I owned the product end to end. I set scan-quality requirements with the AI team, and our sprint reviews judged quality on real, messy labels. The key product calls were for when the model is unsure or can't read a label: staff pick the recipient from suggested matches, or add the item by hand.",
    takeaway: "AI accuracy is a product decision as much as a model metric.",
    href: "/work/packagex",
    linkLabel: "Read the PackageX case study",
  },
  guardrailsTitle: "Rules I keep with AI",
  guardrails: [
    {
      title: "Client data stays in approved tools",
      body: "No personal data, credentials or confidential client material goes into an AI tool the client hasn't approved. I strip names and numbers, or use made-up examples.",
    },
    {
      title: "Guesses become questions",
      body: "When AI fills a gap with a confident guess, I take it out and ask the person who owns the rule. Then I write down who decided and why.",
    },
    {
      title: "Faster doesn't mean more",
      body: "Cheap drafts are no reason to write more. I keep each document to what the next decision needs, and spend the time saved with clients and users.",
    },
    {
      title: "I say when AI helped",
      body: "When a draft started with AI, I say so. I've still checked every line, and I answer for it.",
    },
  ],
} as const;
