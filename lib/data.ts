export const experience = [
  {
    role: "Software Development Intern",
    org: "Lizard Global",
    place: "Kuala Lumpur, Malaysia",
    date: "Dec 2025 — Feb 2026",
    points: [
      "Developed a to-do application feature end to end, front-end and API, for TrackYard, a production project-management platform.",
      "Wrote and maintained Cypress end-to-end test suites covering authentication, task management, and dashboard workflows.",
      "Automated regression testing, cutting manual QA effort and surfacing UI/API integration bugs before release.",
      "Partnered with developers to debug failing suites and verify fixes, maintaining stability across releases.",
    ],
  },
  {
    role: "OTT Product Engineer",
    org: "Astro",
    place: "Kuala Lumpur, Malaysia",
    date: "Dec 2024 — Feb 2025",
    points: [
      "Engineered and maintained core OTT product features across devices and platforms.",
      "Collaborated with design, QA, and product teams to incorporate feedback and uphold performance standards.",
      "Analyzed user behaviour and engagement data to drive feature enhancements and technology adoption.",
    ],
  },
  {
    role: "UI/UX Design",
    org: "CodSoft",
    place: "Remote",
    date: "Jun 2024 — Jul 2024",
    points: [
      "Designed and prototyped a restaurant ordering interface and an e-commerce site in Figma, focused on simplifying navigation and checkout flow.",
    ],
  },
];

export const research = {
  title: "Secure ITS for Future Cities",
  award: "2nd Runner-Up, Best FYP Award — Software Engineering",
  repo: "https://github.com/hansikaa18/vanet_privacy",
  summary:
    "A Digital Twin-enhanced federated learning framework for VANET fraud detection — the first model to jointly address predictive per-vehicle privacy-budget scheduling with multi-signal anomaly detection in a VANET-FL setting.",
  problem:
    "VANET federated learning has two problems that are usually solved separately: malicious vehicles poisoning the shared model, and privacy budgets that are either fixed too loose (leaky) or too tight (useless gradients) for every vehicle regardless of behavior.",
  approach:
    "Every vehicle gets a per-round trust score — α = 0.5·trust + 0.3·gradient stability + 0.2·remaining privacy budget — which drives two things at once: its differential-privacy noise level (εᵥ = εmin + α·(εmax−εmin)) and its weight in the aggregation (weight = trust × dataset size). Anomaly detection runs a 3σ gradient-norm check and a cosine-similarity check (<0.70) to catch both obvious and slow-drift attacks. Flagged vehicles get down-weighted 70–90% in FedAvg and lose trust (−0.10/flag); clean rounds rebuild it (+0.05/round). Built in Python, benchmarked across three real datasets — VeReMi Extension, VeReMi Original, and Kaggle VANET-MaliciousNode.",
  outcome:
    "On VeReMi Original the model hit 98.4% accuracy and 99.2% F1 while spending only ~10.7 cumulative ε over 20 rounds. Average trust climbed from 0.59 to 0.84 as the system learned who to trust, and the flagged-vehicle count dropped from a mid-run peak down to 24 by the final round — visible evidence the down-weighting was doing its job. Performance was noticeably harder on the more class-imbalanced VeReMi Extension and Kaggle sets, which is an honest limitation I'd tackle next with better imbalance handling rather than a result I'd paper over.",
  stats: [
    { label: "Accuracy (VeReMi Original)", value: "98.4%" },
    { label: "F1 Score", value: "99.2%" },
    { label: "Cumulative ε / 20 rounds", value: "10.7" },
    { label: "Avg trust, round 1 → 20", value: "0.59 → 0.84" },
  ],
  tags: ["Federated Learning", "Differential Privacy", "Digital Twin", "RBAC"],
};

export const projects = [
  {
    name: "MARIA",
    tag: "Web / AI",
    repo: "https://github.com/hansikaa18/MARIA",
    description:
      "A RAG-based medical assistant aligned to Malaysia's Heart Failure Clinical Practice Guidelines, built with a team.",
    problem:
      "Hospital staff need instant, guideline-accurate answers to heart-failure questions — but generic chatbots either hallucinate or leave staff digging through dense PDF guidelines by hand.",
    approach:
      "Contributed to MARIA's retrieval-augmented pipeline: Gemini 2.0 Flash for generation, Gemini's embedding model for 768-dimension chunk embeddings stored in Pinecone, retrieving the top-3 most relevant guideline passages per query so answers stay grounded in the actual CPG. Also worked on the document-intelligence side — a Pydantic-schema-driven extractor that pulls structured discharge summaries (patient info, diagnoses, investigation tables) straight out of uploaded PDFs, plus a quiz generator for staff training. Backend on FastAPI + Supabase.",
    outcome:
      "A working assistant that answers from the guideline itself rather than the model's general training data — closing the gap between 'sounds right' and 'is right' that matters a lot in a clinical setting.",
    stack: ["Gemini 2.0 Flash", "Pinecone (RAG)", "FastAPI", "Supabase"],
  },
  {
    name: "Project Management Software",
    tag: "Full-stack",
    description:
      "An agile-based project management tool where I led both front-end and back-end work, including the database layer.",
    problem:
      "Most student PM-tool clones are CRUD demos with no real workflow logic — they don't reflect how sprints, boards, and task ownership actually work.",
    approach:
      "Built around real agile ceremonies: sprint boards, task assignment with owners, and status transitions, backed by a relational schema that could enforce those rules rather than trusting the front-end.",
    outcome:
      "A working tool that models an actual team's sprint cycle end-to-end, from backlog to done — not just a task list with a nicer UI.",
    stack: ["React", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    name: "EcoStyle",
    tag: "E-commerce",
    repo: "https://github.com/hansikaa18/Ecostyle-ecommerce",
    description:
      "A sustainable-fashion storefront built with a team as part of a Monash unit project — full catalog, cart, and checkout on Firebase.",
    problem:
      "Most student e-commerce builds stop at 'browse and checkout.' A real store also needs role-gated admin access, stock counts that don't break under concurrent orders, and payments that actually clear.",
    approach:
      "Contributed to a Firebase-backed storefront: role-based admin access via Firebase custom auth claims, Firestore transactions to keep SKU-level stock counts consistent when multiple orders land at once, a product catalog with category/collection/color faceting validated through Joi schemas, and Stripe integration for real payment processing with per-user customer records.",
    outcome:
      "A store that handles the parts that actually break in production — stock races, admin permissions, payment failures — not just a product grid with an add-to-cart button.",
    stack: ["React", "Node.js", "Firebase/Firestore", "Stripe"],
  },
  {
    name: "Task Manager App",
    tag: "Microservices",
    repo: "https://github.com/hansikaa18/task-manager-app",
    demo: "https://task-manager-app-lac-two.vercel.app",
    description:
      "A task/board manager built on GraphQL microservices — an Apollo Federation gateway routing to independent user and task subgraphs.",
    problem:
      "Most student full-stack projects are a single monolith talking to one database. I wanted to actually learn how multi-service systems coordinate — auth, data ownership, and request routing across service boundaries.",
    approach:
      "Split the backend into two independent Apollo subgraphs — a user service and a task/board service, each with its own Postgres database and Sequelize models — composed behind an Apollo Gateway using schema federation. Auth runs through SuperTokens at the gateway, which forwards user ID, roles, and permissions to each subgraph via headers so services stay stateless and don't share a session store. Next.js frontend talks to the gateway over a single GraphQL endpoint. Covered the core flows — login, board creation, task creation — with Cypress e2e tests.",
    outcome:
      "A working federated system, deployed for real: frontend on Vercel, each service containerized and running on Render. It's a small system, but it's built the way a larger one would be — services own their data, auth is centralized but propagated statelessly, and the gateway is the only thing the frontend needs to know about.",
    stack: ["GraphQL", "Apollo Federation", "PostgreSQL", "SuperTokens", "Docker"],
  },
];

export const skills = {
  Languages: [
    "Python",
    "Java",
    "C",
    "C++",
    "HTML/CSS",
    "JavaScript (React)",
    "TypeScript",
    "Node.js",
    "Next.js",
    "Bootstrap",
    "R",
    "Matlab",
    "SQL",
    "Kotlin",
    "PHP",
    "Assembly",
  ],
  "Tools & Platforms": [
    "GitLab",
    "GitHub",
    "Linux",
    "Unix",
    "Pandas",
    "NumPy",
    "Firebase",
    "MongoDB",
    "MySQL",
    "Figma",
    "VS Code",
    "Android Studio",
  ],
};

export const leadership = [
  {
    role: "Head of Student Career Development",
    org: "MUSA, School of Engineering",
    date: "Jan 2023 — Jan 2024",
    description:
      "Initiated contact with companies seeking interns and fresh graduates, establishing partnerships with organisations including Intel, Schneider Electric, and Gamuda.",
  },
  {
    role: "Events & Logistics Officer",
    org: "Monash Women Engineering Committee",
    date: "Jan 2024 — Jan 2025",
    description:
      "Coordinated logistics for workshops, networking sessions, and outreach events, liaising with vendors and stakeholders to support diversity and inclusion in engineering.",
  },
];

export const education = {
  degree: "Bachelor of Software Engineering (Honours)",
  school: "Monash University Malaysia",
  date: "Graduating Jul 2026",
  description:
    "Coursework spanning software architecture, algorithms, data structures, databases, data analytics, mobile development, and operating systems, complemented by a full-year industry experience project and research in IT innovation methods.",
};

export const contact = {
  email: "hansikaaaggarwal@gmail.com",
  phone: "+6011 35485095",
  linkedin: "https://www.linkedin.com/in/hansikaa-aggarwal/",
  github: "https://github.com/hansikaa18",
};
