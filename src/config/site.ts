// ============================================================
// SITE CONFIGURATION — Edit this file to update all content
// ============================================================

export const siteConfig = {
  // ---- Personal Info ----
  name: "Kousthub PC Shetty",
  shortName: "Kousthub",
  title: "Full Stack Engineer",
  tagline: "Building scalable web & mobile applications",
  description:
    "Full Stack Engineer with 2+ years of experience building scalable web and mobile applications using Flutter, Node.js, and AWS. Delivered a ~60% reduction in load times through end-to-end performance optimization.",
  location: "Bengaluru, India",
  status: "Open to opportunities",
  terminalPath: "~/kousthub",
  terminalCommand: "ship --public",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Kousthub-PC-Shetty-Resume.pdf",

  // ---- Contact & Social ----
  email: "kousthubshetty@gmail.com",
  phone: "+91-9972289349",
  socials: {
    github: "https://github.com/Kousthubshetty",
    linkedin: "https://www.linkedin.com/in/kousthub-shetty",
    portfolio: "https://kousthubshetty.github.io",
  },

  // ---- Navigation ----
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Achievements", href: "/achievements" },
    { label: "Contact", href: "/contact" },
  ],

  // ---- Focus Areas / Tags ----
  focusTags: [
    "Full Stack",
    "Flutter",
    "Node.js",
    "React",
    "AWS",
    "System Design",
    "Real-time Systems",
  ],

  // ---- Skills ----
  skills: {
    "Languages & Core": [
      "JavaScript",
      "Python",
      "Dart",
      "Java",
      "C/C++",
      "TypeScript",
      "Data Structures & Algorithms",
      "System Design",
    ],
    "Frontend & Mobile": [
      "Flutter",
      "React",
      "Next.js",
      "HTML/CSS",
      "GetX",
      "Patrol",
      "Axios",
      "React Native",
      "Tailwind CSS",
      "Chakra UI",
      "Vite",
      "Chrome Extensions",
    ],
    "Backend & APIs": [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "WebSockets",
      "BullMQ",
      "PHP",
      "FastAPI",
      "Firebase",
      "Microservices",
      "Razorpay",
      "Google Places API",
      "Sendinblue (Brevo)",
      "Mocha & Chai",
      "Pytest",
    ],
    "Databases & DevOps": [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "SQLite",
      "Oracle Database",
      "Docker",
      "AWS (EC2, S3, Lambda)",
      "Git/GitHub",
      "Neo4j",
      "Linux",
      "Postman",
      "Jira",
    ],
    "AI & ML": [
      "LangChain",
      "ChromaDB",
      "Claude AI",
      "Deep Learning (VGG, Inception)",
      "Streamlit",
      "Keras",
      "RAG Pipelines",
      "Sentence Transformers",
      "OpenAI API",
    ],
  },

  // ---- Work Experience ----
  experience: [
    {
      company: "Numocity Technologies",
      location: "Bengaluru, India",
      role: "Software Engineer (Full Stack)",
      period: "Nov 2023 – Present",
      tags: ["Flutter", "Node.js", "MongoDB", "Redis", "BullMQ", "Razorpay", "AWS"],
      highlights: [
        "Built end-to-end Flutter mobile & web app for EV trip route management with Google Places integration, serving 15,000+ users.",
        "Led performance improvements achieving ~60% faster load and interaction times by re-architecting asset delivery and optimizing search workflows.",
        "Built automated Jira ticket creation for critical alarms with Redis-based async worker for reliable, scalable processing.",
        "Implemented end-to-end Razorpay payment workflow with webhook handling, failure handling, and race condition resolution.",
        "Delivered features across 5 white-label mobile apps serving 30,000+ users, including multi-language support (5–6 languages, RTL).",
        "Designed microservices architecture for report generation with a dedicated Python service, BullMQ Redis queue, and MongoDB status tracking.",
      ],
    },
    {
      company: "Exposys Data Labs",
      location: "Remote",
      role: "Web Developer Intern",
      period: "Mar 2023 – Apr 2023",
      tags: ["Node.js", "Express.js", "Sendinblue", "JavaScript"],
      highlights: [
        "Built a bulk email dispatch solution using Sendinblue, enabling scalable campaign delivery and improved reliability.",
      ],
    },
  ],

  // ---- Education ----
  education: [
    {
      institution: "NMAM Institute of Technology, Nitte",
      degree: "Master of Computer Applications",
      period: "Sep 2021 – Oct 2023",
      grade: "CGPA: 8.96",
    },
    {
      institution: "SDM Degree College, Ujire",
      degree: "Bachelor of Computer Applications",
      period: "2018 – 2021",
      grade: "69.84%",
    },
  ],

  // ---- Projects ----
  projects: [
    {
      title: "Global Tribe",
      meta: "Graph family tree · AI FAQ with RAG",
      description:
        "Neo4j-based family network platform with scalable graph modeling, custom WebSocket chat, Firebase auth, and AI-driven RAG FAQ pipeline using LangChain, ChromaDB, and Claude.",
      tags: ["Neo4j", "WebSocket", "LangChain", "Claude AI", "Firebase"],
      link: "https://github.com/Kousthubshetty",
      featured: true,
    },
    {
      title: "RAG Engine",
      meta: "Ask questions over your own documents",
      description:
        "Retrieval-augmented generation API built with FastAPI, LangChain, ChromaDB and Claude. Each folder of text, Markdown or PDF files becomes its own searchable knowledge base, answers can stream live over Server-Sent Events, and it ships with rate limiting, a health check and a Docker Compose setup.",
      tags: ["FastAPI", "LangChain", "ChromaDB", "Claude AI", "Sentence Transformers", "Docker", "Python"],
      link: "https://github.com/Kousthubshetty/RAGEngine",
      featured: true,
    },
    {
      title: "Ghostwriter",
      meta: "Chrome extension with a phone companion",
      description:
        "Manifest V3 Chrome extension for coding practice: it reads the problem from sites like LeetCode and HackerRank, gets a solution from Claude or OpenAI, and types it into the page's code editor (Monaco, CodeMirror or Ace), with keyboard shortcuts, an editable preview and a cost tracker. A companion Node.js relay, Ghostbridge, pairs your phone over the local network with a QR code, so you can read the problem and write the answer on your phone instead.",
      tags: ["Chrome Extension", "JavaScript", "Claude AI", "OpenAI API", "Node.js", "Express", "WebSockets"],
      link: "",
      featured: false,
    },
    {
      title: "EV Trip Planner",
      meta: "15,000+ users · live EV station status",
      description:
        "Full-stack Flutter app for EV trip route management with Google Places integration and live EV station status, serving 15,000+ users.",
      tags: ["Flutter", "Google Places", "Node.js", "MongoDB"],
      link: "",
      featured: true,
    },
    {
      title: "Cashew Kernel Classification",
      meta: "4 CNN architectures compared · Streamlit UI",
      description:
        "Deep learning classification system using VGG16, VGG19, Xception, and InceptionV3 with a Streamlit interface for prediction and evaluation.",
      tags: ["Deep Learning", "Python", "Streamlit", "CNN"],
      link: "https://github.com/Kousthubshetty",
      featured: true,
    },
    {
      title: "Lawsuits App",
      meta: "Legal section finder for lawyers",
      description:
        "Mobile app helping lawyers find appropriate legal sections for cases, built as a standalone React Native application.",
      tags: ["React Native", "Mobile", "Legal Tech"],
      link: "https://github.com/Kousthubshetty",
      featured: false,
    },
    {
      title: "Semaphore '23 Portal",
      meta: "Fest registrations · hosted on AWS EC2",
      description:
        "MCA Fest registration portal hosted on AWS EC2: a React (Vite) front end with full-page scrolling sections and animated backgrounds, and a Node.js/Express back end with SQLite, file uploads and Sendinblue confirmation emails.",
      tags: ["Node.js", "AWS EC2", "Express", "SQLite", "React", "Vite", "Sendinblue"],
      link: "https://github.com/Kousthubshetty/semaphore23",
      featured: false,
    },
    {
      title: "Report Generation Microservice",
      meta: "Queue-driven PDF service with retries",
      description:
        "Decoupled PDF creation into a dedicated Python service invoked via BullMQ Redis queue, with retry mechanisms and MongoDB-based status tracking.",
      tags: ["Python", "BullMQ", "Redis", "MongoDB", "Microservices"],
      link: "",
      featured: false,
    },
    {
      title: "Dental Classification using CNN",
      meta: "5 dental conditions · Streamlit image upload",
      description:
        "Machine learning model that classifies dental conditions (cavity, dead tooth, gingivitis, cold sores and healthy teeth) from photos, with a Streamlit interface for uploading an image and getting a quick analysis.",
      tags: ["CNN", "Keras", "Python", "Streamlit"],
      link: "https://github.com/Kousthubshetty/Dental-Classification",
      featured: false,
    },
    {
      title: "Seminar Hall Booking System",
      meta: "Real-time availability · admin dashboard",
      description:
        "PHP website with a booking plugin for reserving the seminar hall by date and time, with real-time availability, automatic booking confirmations and an admin dashboard for managing bookings.",
      tags: ["PHP", "CSS", "MySQL", "JavaScript", "PHPMailer"],
      link: "https://github.com/Kousthubshetty/SeminarHall-Booking-System",
      featured: false,
    },
    {
      title: "Serverless Image Resizer",
      meta: "Thumbnails made automatically on upload",
      description:
        "AWS Lambda function that runs whenever an image is uploaded to S3, resizes it into a thumbnail with Pillow and saves it back with caching headers. Size, quality and format come from a config file, and a shell script deploys new versions with the AWS CLI.",
      tags: ["AWS Lambda", "S3", "Python", "Pillow", "boto3"],
      link: "https://github.com/Kousthubshetty/profile-image-resizer",
      featured: false,
    },
    {
      title: "Kousty.pe",
      meta: "Typing game with a high-score table",
      description:
        "Browser typing game (kous.type) where you clear words by typing them, with sound effects for cleared words, missed words and wrong keys. An Express server saves each player's best score in SQLite and the page shows a live scoreboard.",
      tags: ["JavaScript", "HTML/CSS", "Express", "SQLite"],
      link: "https://github.com/Kousthubshetty/kousty.pe",
      featured: false,
    },
  ],

  // ---- Achievements ----
  // category: career | education | recognition | community
  achievements: [
    {
      title: "Joined Numocity Technologies as a Software Engineer (Full Stack)",
      event: "Numocity Technologies",
      year: "2023",
      category: "career",
    },
    {
      title: "Completed Master of Computer Applications with a CGPA of 8.96",
      event: "NMAM Institute of Technology, Nitte",
      year: "2023",
      category: "education",
    },
    {
      title: "Web Developer Intern at Exposys Data Labs",
      event: "Exposys Data Labs",
      year: "2023",
      category: "career",
    },
    {
      title: "Winner – Coding Competition",
      event: "MCA T-FEST, NMAMIT Nitte",
      year: "2022",
      category: "recognition",
    },
    {
      title: "Runner-Up – Coding Competition",
      event: "MEDHA FEST, Shri Devi College, Mangalore",
      year: "2022",
      category: "recognition",
    },
    {
      title: "SAMCA Social Media Coordinator",
      event: "NMAMIT Nitte",
      year: "2022",
      category: "community",
    },
  ],

  // ---- Certifications (from LinkedIn) ----
  certifications: [
    { title: "SQL (Intermediate)", issuer: "HackerRank", date: "Aug 2022" },
    { title: "Python (Basic)", issuer: "HackerRank", date: "Aug 2022" },
    { title: "Front-End Web Development with React", issuer: "Coursera", date: "Apr 2022" },
    { title: "Introduction to Machine Learning", issuer: "Coursera", date: "May 2021" },
    { title: "The Complete JavaScript Course: From Zero to Expert!", issuer: "Udemy", date: "May 2020" },
    { title: "Learn Ethical Hacking From Scratch", issuer: "Udemy", date: "Oct 2019" },
    { title: "The Complete Python Bootcamp: From Zero to Hero", issuer: "Udemy", date: "Mar 2019" },
  ],

  // ---- Languages ----
  languages: ["English", "Hindi", "Kannada", "Tulu"],

  // ---- Home page ----
  // Put a square photo at public/profile.jpg and set avatarUrl to "/profile.jpg".
  // While it's empty, the hero shows your initials.
  avatarUrl: "",
  footerMark: "ks",
  copyrightYear: 2026,
  home: {
    leadLine: "Building web & mobile apps",
    headline: "that ship to",
    headlineAccent: "real users",
    // Bio segments: bold ones are highlighted.
    bio: [
      { text: "I'm " },
      { text: "Kousthub PC Shetty", bold: true },
      { text: ", a Full Stack Engineer at " },
      { text: "Numocity Technologies", bold: true },
      {
        text: ", where I build Flutter apps and Node.js services for EV charging used by 15,000+ people. I focus on ",
      },
      { text: "performance", bold: true },
      { text: ", " },
      { text: "real-time systems", bold: true },
      { text: ", and " },
      { text: "clean architecture", bold: true },
      { text: "." },
    ],
    focusChips: [
      { title: "Full Stack", subtitle: "Current Role" },
      { title: "Flutter", subtitle: "Mobile & Web" },
      { title: "Node.js", subtitle: "APIs & Queues" },
      { title: "AWS", subtitle: "Cloud & DevOps" },
    ],
    // UI only for now: the assistant isn't connected yet.
    assistant: {
      title: "Ask Kousthub's AI",
      // Set online to true (and status to "Live") once the assistant is connected.
      online: false,
      status: "Offline",
      greeting:
        "Hi! I'm Kousthub's AI assistant. Ask me about Kousthub's work at Numocity, past projects, or the tech stack behind them.",
      suggestions: [
        "What is Kousthub working on right now?",
        "Which projects is Kousthub proudest of?",
        "Is Kousthub open to new roles?",
        "What's in Kousthub's tech stack?",
      ],
      placeholder: "Ask me anything about Kousthub...",
      // Shown as the bot's reply while the assistant isn't connected.
      offlineReply:
        "Sorry, I'm temporarily offline right now. Please try again later, or reach Kousthub directly from the Contact page.",
    },
    featured: {
      title: "Featured Updates & Work",
      items: [
        {
          text: "Global Tribe — family network platform with an AI-powered FAQ (Neo4j, LangChain, Claude)",
          href: "/projects",
          isNew: true,
        },
        {
          text: "EV Trip Planner: Flutter route planning used by 15,000+ drivers",
          href: "/projects",
        },
        {
          text: "Explore my projects: mobile apps, web platforms, microservices, and ML systems",
          href: "/projects",
        },
        {
          text: "Check out my technical skills, from Flutter and Node.js to AWS and LangChain",
          href: "/skills",
        },
        {
          text: "View my open-source work on GitHub",
          href: "https://github.com/Kousthubshetty",
        },
      ],
    },
    recent: {
      title: "Recent Work",
      subtitle: "what I've been shipping",
      items: [
        {
          label: "Personal project",
          title: "Global Tribe: a family network with an AI FAQ",
          description:
            "Graph-modelled family tree on Neo4j with custom WebSocket chat and a RAG pipeline built on LangChain, ChromaDB and Claude.",
          tags: ["Neo4j", "LangChain", "WebSocket"],
          href: "/projects",
        },
        {
          label: "At Numocity",
          title: "Making the EV app ~60% faster",
          description:
            "Re-architected asset delivery and search workflows in the Flutter app, cutting load and interaction times by about 60%.",
          tags: ["Flutter", "Performance", "Node.js"],
          href: "/projects",
        },
      ],
    },
    timeline: {
      title: "Milestones",
      subtitle: "Roles, wins and launches, newest first.",
      linkLabel: "Full story",
      href: "/about",
      items: [
        { date: "Nov 2023", title: "Joined Numocity Technologies as a Full Stack Engineer" },
        { date: "Mar 2023", title: "Web Developer Intern at Exposys Data Labs" },
        { date: "2022", title: "Won the coding competition at MCA T-FEST, NMAMIT" },
      ],
    },
  },

  // ---- Inner page intros ----
  pages: {
    projects: {
      title: "Projects",
      intro: "Apps, platforms and experiments across mobile, full-stack and machine learning.",
      featuredHeading: "Selected work",
      moreHeading: "More projects & experiments",
    },
    skills: {
      title: "Tech Stack",
      intro: "Tools and technologies I use to build and ship.",
    },
    contact: {
      eyebrow: "Let's connect",
      headline: "Let's ship",
      headlineAccent: "something real.",
      lead: ["Have an idea or a role in mind?", "I'd love to hear what you're working on."],
      availabilityTitle: "Open to the right opportunity",
      availabilityText: "Full-time engineering roles and freelance work in web, mobile and backend.",
      formEyebrow: "Start a conversation",
      formTitle: "A quick hello is a great start.",
      formNote: "Opens your email app with your message filled in.",
    },
  },

  // ---- Theme Colors (used in Chakra theme) ----
  colors: {
    accent: "#E8930C",       // amber accent
    accentHover: "#F6A623",
    // Follows the accent switcher in the navbar (see AccentPicker).
    highlight: "var(--accent)",
    bgDark: "var(--bg)",
    bgCard: "rgb(var(--fg) / 0.04)",
    bgCardHover: "rgb(var(--fg) / 0.07)",
    borderColor: "var(--border)",
    textPrimary: "var(--text)",
    textSecondary: "var(--text-2)",
    textFaint: "rgb(var(--fg) / 0.48)",
  },
};

export type SiteConfig = typeof siteConfig;
