// Replace the sample biography and records here. Keep project IDs unique for deep links.
const portfolio = {
  name: "Adrian Vale",
  role: "Software engineer",
  intro:
    "I build developer tools and data systems, with a soft spot for interfaces that make complex work feel simple.",
  profileTitle: "Behind the work",
  bio: "I like working at the boundary between infrastructure and interface. My favorite part of a build is sitting beside someone as they try it for the first time.",
  greeting: "Let’s talk",
  invitation:
    "Have a role in mind or a technical problem worth exploring? Send a short note about the team and what you’re building.",
  email: "adrian@example.com",
  records: [
    {
      title: "Education",
      entries: [
        [
          "BSc, Computer Science",
          "Westmere Institute of Technology",
          "Distributed systems and human–computer interaction",
        ],
      ],
    },
    {
      title: "Experience",
      entries: [
        [
          "Software engineer",
          "Relay House · 2024 – Present",
          "Building event delivery tools for platform teams.",
        ],
        [
          "Engineering intern",
          "Field Office · 2023",
          "Prototyped ways to explore large spatial datasets.",
        ],
      ],
    },
    {
      title: "Skills",
      entries: [
        ["Interfaces", "TypeScript, React, WebGL, accessibility"],
        ["Systems", "Go, Python, PostgreSQL, Redis, Docker"],
      ],
    },
    {
      title: "Certifications",
      entries: [
        ["Cloud architecture", "Westmere Extension · 2025"],
        ["Data engineering", "Field Academy · 2024"],
      ],
    },
  ],
  projects: [
    {
      id: "relay",
      title: "Relay",
      area: "Event infrastructure",
      color: "#ff5725",
      ink: "#1a1916",
      pattern: "fan",
      summary:
        "A delivery console for tracing a webhook from its first attempt to its final response.",
      problem:
        "A failed delivery can leave three separate records in a queue, an application log and a customer dashboard. Support engineers need to see them together before deciding whether to retry.",
      decision:
        "Give each event a permanent identifier and append each attempt to its timeline. The worker records the response before scheduling the next attempt, so the interface can show exactly why it is waiting.",
      tradeoff:
        "A replay can repeat a side effect. Relay separates inspecting the original request from authorizing a new delivery and carries the same idempotency key across attempts.",
      stack: "Go / PostgreSQL / Redis / React",
    },
    {
      id: "strata",
      title: "Strata",
      area: "Spatial analytics",
      color: "#adc9f3",
      ink: "#122748",
      pattern: "layers",
      summary: "A map workspace for comparing changes in city blocks across two points in time.",
      problem:
        "When maps load at different speeds, it’s easy to mistake a missing tile for an empty neighborhood.",
      decision:
        "Both views share a camera and request tiles in pairs. The comparison layer becomes visible only when each side of a tile has arrived.",
      tradeoff:
        "Waiting for pairs adds latency. A lightweight outline appears immediately so the user can still navigate while detailed geometry arrives.",
      stack: "TypeScript / WebGL / PostGIS",
    },
    {
      id: "tempo",
      title: "Tempo",
      area: "Performance tooling",
      color: "#d2dc85",
      ink: "#263124",
      pattern: "pulse",
      summary: "A profiler that places user interactions and browser tasks on a single timeline.",
      problem:
        "A slow click can involve several small tasks. Looking only at the longest function hides the time spent waiting between them.",
      decision:
        "Align input timestamps with rendering milestones and draw the gaps as intervals. Selecting an interval reveals the tasks that competed with the next paint.",
      tradeoff:
        "Recording every interaction has a cost. Tempo keeps a rolling buffer in memory and saves only the window a developer selects.",
      stack: "JavaScript / Performance API / Canvas",
    },
  ],
};
