export const EMAIL = 'kamraanmulani8284@gmail.com';
export const RESUME_URL = '/Kamraan_Mulani_Resume.pdf';

// Web3Forms access key for the contact form. Web3Forms keys are meant to be public (they only
// let people send messages to the inbox they were created for), so it lives in the code.
// VITE_WEB3FORMS_KEY can override it, e.g. to point a test build at a different inbox.
export const CONTACT_FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'e1a4b7c0-3653-4c63-90f7-51de0f0470f9';

export const LINKS = {
  github: 'https://github.com/Kamraanmulani',
  linkedin: 'https://www.linkedin.com/in/kamraan-mulani-944166223/',
  leetcode: 'https://leetcode.com/u/KamraanMulani/',
  hashnode: 'https://hashnode.com/@kamraanmulani',
};

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

export const PROJECTS = [
  {
    meta: 'Nov 2026 · Voice AI · Security',
    title: 'Kavach',
    tagline: 'An AI security guard that answers phone calls for elders',
    body: 'A voice AI built on Gnani Prisma v3.0 (speech-to-text) and Timbre v3.0 (text-to-speech) that picks up unknown calls, connects genuine callers through a private warm transfer and keeps scammers busy with a decoy persona. Every call gets an explainable 0-100 scam risk score; UPI IDs and bank details are extracted across calls, the family is alerted live, and a ready-to-file 1930 cybercrime complaint is drafted. Ships with a FastAPI + MongoDB backend, a React family dashboard and a native Kotlin (Jetpack Compose) Android app.',
    highlight: 'Shortlisted, Gnani AI Challenge.',
    tags: ['LiveKit Agents', 'Gnani Prisma & Timbre', 'FastAPI', 'MongoDB', 'React', 'Kotlin', 'Jetpack Compose'],
    links: [
      { label: 'View code →', href: 'https://github.com/Kamraanmulani/Kavach' },
      { label: 'Live site →', href: 'https://kavach-one-black.vercel.app/' },
      { label: 'Demo video →', href: 'https://drive.google.com/file/d/1V0KdG2u4lvbB9lnM9rhn9Yrv20AwHgxu/view?usp=sharing' },
    ],
    media: [
      {
        kind: 'browser',
        label: 'kavach-one-black.vercel.app',
        href: 'https://kavach-one-black.vercel.app/',
        light: '/projects/kavach-hero-light.webp',
        dark: '/projects/kavach-hero-dark.webp',
        w: 1000, h: 625,
        alt: 'Kavach website: “The scammer calls. Kavach answers.” beside a live simulated call where a fake CBI officer is scored 65, suspicious',
        caption: 'The live site replays a fake “CBI officer” call and scores the scam risk as it happens.',
      },
      {
        kind: 'phone',
        label: 'Elder’s phone',
        href: 'https://kavach-one-black.vercel.app/#/elder',
        light: '/projects/kavach-elder-light.webp',
        dark: '/projects/kavach-elder-dark.webp',
        w: 320, h: 593,
        alt: 'Kavach elder app: “Kavach is answering for you” in English and Hindi, with a large Talk to Kavach button',
        caption: 'The elder’s view, in English and Hindi.',
      },
    ],
  },
  {
    meta: 'Oct 2026 · Insurance · Vision',
    title: 'InsureAuto AI',
    tagline: 'Vision-language damage assessment for insurance claims and fraud analytics',
    body: 'A full-stack claims platform for photos and video. OpenCV filters out blurry frames, YOLOv10 localizes vehicle damage and LLaVA 13B classifies its severity. Multi-layer fraud checks in FastAPI (perceptual hashing, EXIF metadata validation and Qdrant similarity search) flag duplicate or tampered evidence and drive an approve, review or reject decision.',
    tags: ['YOLOv10', 'LLaVA 13B', 'OpenCV', 'Qdrant', 'FastAPI', 'React', 'MongoDB', 'Docker'],
    links: [{ label: 'View code →', href: 'https://github.com/Kamraanmulani/InsureAutoAI' }],
  },
  {
    meta: 'Oct 2025 · Open source · npm',
    title: 'ragforge',
    tagline: 'Advanced RAG techniques, made simple',
    body: 'An open-source npm toolkit that finds the best RAG setup for your own documents. It benchmarks and tunes retrieval (chunking, HyDE, hybrid search, reranking), then routes each query automatically to return accurate, cited answers.',
    highlight: '2,200+ downloads on npm.',
    tags: ['JavaScript', 'Node.js', 'LangChain', 'OpenAI', 'Qdrant', 'Docker'],
    links: [
      { label: 'View code →', href: 'https://github.com/Kamraanmulani/ragforge' },
      { label: 'Live site →', href: 'https://ragforge-wheat.vercel.app/' },
      { label: 'npm →', href: 'https://www.npmjs.com/package/ragforge' },
    ],
    media: [
      {
        kind: 'browser',
        label: 'ragforge-wheat.vercel.app',
        href: 'https://ragforge-wheat.vercel.app/',
        src: '/projects/ragforge-hero.webp',
        w: 1000, h: 625,
        alt: 'ragforge website: “Find the RAG setup that works on your docs. Then ship it.” beside an eval scoreboard where plain search is recommended',
        caption: 'A real eval scoreboard: plain search wins, and HyDE costs 350× more per query.',
      },
      {
        kind: 'browser',
        label: 'Live router demo',
        href: 'https://ragforge-wheat.vercel.app/',
        src: '/projects/ragforge-router.webp',
        w: 1000, h: 537,
        alt: 'ragforge live router: the query “PostgreSQL vs MySQL for analytics” is classified as a comparison and routed to the fanout technique',
        caption: 'Type a query and watch rf.route() pick the technique.',
      },
    ],
  },
];

export const EXPERIENCE = [
  {
    when: 'Mar 2026 - Present',
    org: 'IIT Bombay (TIH)',
    role: 'AI/ML Intern · BFSI / Fintech',
    points: [
      'Led a team of 3 to build StatementInsight, an automated bank-statement analysis platform. It parses 9 bank formats with bank-specific parsers and layout-aware table extraction, processing a 300-page statement in about 40 seconds with running-balance validation.',
      'Built FastAPI services for 6 analytics modules: income stability, FOIR/DTI and EMI detection with a what-if loan simulator, EOD balance and AMB liquidity trends, semantic spend categorization (all-MiniLM-L6-v2), fraud and tamper risk signals, and an explainable 0-100 financial health score.',
    ],
    post: {
      label: 'On site · TIH IIT Bombay',
      img: '/projects/tih-office.webp',
      w: 591, h: 748,
      alt: 'Kamraan Mulani at the TIH IIT Bombay office reception, in front of the illuminated TIH logo',
      quote: 'Building StatementInsight with a team of 3, turning 300-page bank statements into lending decisions in about 40 seconds.',
      meta: 'Technology Innovation Hub · IIT Bombay',
    },
  },
  {
    when: 'Dec 2025 - Jan 2026',
    org: 'National Informatics Centre',
    role: 'AI/ML Intern · Government of India',
    points: [
      'Built a multi-stage validation pipeline combining YOLO object detection and LLaVA vision-language models to structure, validate and flag anomalies across large volumes of employee image data.',
      'Implemented rule-based data-quality and verification logic with structured reporting in Python, optimized for offline, privacy-sensitive, government-grade deployment.',
    ],
    post: {
      label: 'LinkedIn post',
      cta: 'View post on LinkedIn →',
      href: 'https://www.linkedin.com/posts/kamraan-mulani-944166223_nationalinformaticscentre-nic-digitalindia-ugcPost-7412190062936834049-qx6e/',
      img: '/projects/nic-linkedin.webp',
      w: 720, h: 910,
      alt: 'Kamraan Mulani standing beside the NIC Maharashtra sign at the National Informatics Centre office',
      quote: 'From studying AI concepts in classrooms to seeing how technology runs national-scale systems, the transition has been eye-opening.',
      meta: 'Digital India Internship Programme · NIC Mumbai',
    },
  },
  {
    when: 'Jun 2025 - Oct 2025',
    org: 'Kloudineer Technologies',
    role: 'AI Research Intern · KloudStac',
    points: [
      'Researched generative AI and documented the Model Context Protocol (MCP) to improve AI agent interoperability and context-retrieval patterns in LLM apps and RAG pipelines.',
    ],
  },
];

export const SKILLS = [
  { label: 'AI / ML', items: 'Generative AI, NLP, AI agents, Voice agents, LLM tool calling, LangChain, LangGraph, RAG, Embeddings, YOLO, LLaVA' },
  { label: 'Languages', items: 'Python, Java, JavaScript' },
  { label: 'Frontend & backend', items: 'React, Tailwind CSS, Node.js, Express, FastAPI, REST APIs' },
  { label: 'Databases', items: 'SQL, MongoDB, Neo4j, Qdrant, FAISS' },
  { label: 'Tools', items: 'Git, GitHub, Docker, Pytest, Postman, Vercel, Netlify, Render' },
  { label: 'Coursework', items: 'Data structures & algorithms, DBMS, Operating systems, Cloud computing, OOP, Computer networks' },
];

export const ACHIEVEMENTS = [
  { big: '3rd', text: 'Smart India Hackathon 2024 (Ministry of Defence, BEL): Finalist and 3rd Runner-up with Abhayam, an AI women-safety surveillance system with real-time violence detection and SOS gestures.' },
  { big: 'Top 14', text: 'BharatGen GenAI Hackathon (DST, Govt. of India): Finalist with Parenthood AI, for parents of children with ADHD & autism.' },
  { big: 'Winner', text: 'CodeAthon 2025 Hackathon.', accent: true },
  { big: '10+', text: 'National hackathon finals.' },
  { big: '#651', text: 'TCS CodeVita Season 13: Round 2 finalist, global rank.' },
  { big: 'Topper', text: 'Class topper in semesters 1, 2 and 5.' },
];

export const WRITING_TOPICS = ['RAG', 'HyDE', 'Reciprocal Rank Fusion', 'Parallel query retrieval', 'Chain-of-Thought', 'Step-Back prompting'];
