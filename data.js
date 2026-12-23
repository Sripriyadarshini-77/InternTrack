/**
 * InternTrack - Demo Internship Dataset
 * -------------------------------------
 * DISCLAIMER: Every company name, role, stipend, and deadline in this file
 * is fictional DEMO DATA created strictly for portfolio and educational use.
 * None of these records represent real or verified job vacancies.
 */

const INTERNTRACK_DOMAINS = [
  "Data Analytics",
  "Web Development",
  "Python Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Cloud Computing",
  "Digital Marketing",
  "UI/UX Design",
  "Electrical Engineering",
  "Embedded Systems"
];

const DEMO_INTERNSHIPS = [
  // 1. Data Analytics (3)
  {
    id: "int-001",
    title: "Data Analytics Intern",
    company: "Northstar Metrics Lab (Demo)",
    logoCode: "NM",
    logoBg: "#0f294a",
    domain: "Data Analytics",
    location: "Bengaluru",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 18000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["SQL", "Excel", "Power BI", "Python", "Data Visualization"],
    postedDate: "2026-12-19",
    deadline: "2027-01-18",
    isDemo: true,
    description:
      "Join a simulated product analytics team to clean business datasets, build weekly KPI dashboards, and present actionable insights to mentors.",
    responsibilities: [
      "Write SQL queries to extract and aggregate cohort and funnel metrics.",
      "Clean and validate CSV/spreadsheet exports using Excel and Python.",
      "Build interactive Power BI dashboards for retention and sales tracking.",
      "Summarize weekly trend findings in concise slide decks."
    ],
    eligibility: [
      "Pursuing or recently completed B.Tech, B.Sc, BCA, or related degree.",
      "Foundational knowledge of SQL joins, Excel formulas, and charts.",
      "Comfort interpreting basic statistical metrics (mean, median, variance)."
    ]
  },
  {
    id: "int-002",
    title: "Business Intelligence Analyst Intern",
    company: "BluePeak Retail Analytics (Demo)",
    logoCode: "BP",
    logoBg: "#1d4ed8",
    domain: "Data Analytics",
    location: "Mumbai",
    workMode: "Remote",
    isPaid: true,
    stipend: 14000,
    durationMonths: 4,
    durationLabel: "4 Months",
    skills: ["Tableau", "SQL", "Google Sheets", "Statistics"],
    postedDate: "2026-12-14",
    deadline: "2027-01-12",
    isDemo: true,
    description:
      "Assist demo e-commerce analysts in tracking inventory turnover, customer repeat rates, and regional campaign performance.",
    responsibilities: [
      "Maintain automated Google Sheets and Tableau scorecards.",
      "Audit metric definitions across marketing and operations reports.",
      "Support ad-hoc slicing of customer feedback and return datasets."
    ],
    eligibility: [
      "Open to final-year undergraduates and recent graduates from any stream.",
      "Familiarity with spreadsheet pivot tables and basic SQL SELECT queries.",
      "Strong written communication and attention to data accuracy."
    ]
  },
  {
    id: "int-003",
    title: "Data Reporting Trainee",
    company: "ClearLine Civic Data (Demo)",
    logoCode: "CL",
    logoBg: "#0e7490",
    domain: "Data Analytics",
    location: "Chennai",
    workMode: "On-site",
    isPaid: false,
    stipend: 0,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Excel", "Data Cleaning", "Looker Studio", "Documentation"],
    postedDate: "2026-12-08",
    deadline: "2027-01-09",
    isDemo: true,
    description:
      "An unpaid learning-focused demo internship centered on transforming public survey spreadsheets into clean visual reports.",
    responsibilities: [
      "Standardize column names, dates, and missing values in survey files.",
      "Publish accessible Looker Studio overview boards.",
      "Document methodology notes for reproducible quarterly updates."
    ],
    eligibility: [
      "2nd, 3rd, or final-year college students interested in data literacy.",
      "Basic Excel knowledge; portfolio coursework is a plus.",
      "Ability to attend on-site mentoring sessions three times per week."
    ]
  },

  // 2. Web Development (3)
  {
    id: "int-004",
    title: "Frontend Web Developer Intern",
    company: "PixelForge Studio (Demo)",
    logoCode: "PF",
    logoBg: "#0f294a",
    domain: "Web Development",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 20000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Git"],
    postedDate: "2026-12-20",
    deadline: "2027-01-22",
    isDemo: true,
    description:
      "Build responsive web interfaces, accessible forms, and reusable UI components alongside frontend mentors in a simulated agile sprint cycle.",
    responsibilities: [
      "Translate layout specifications into semantic HTML5 and CSS3 pages.",
      "Implement client-side state, filtering, and validation in Vanilla JavaScript.",
      "Fix cross-browser layout bugs and test mobile breakpoints.",
      "Collaborate using Git branches and clean pull request descriptions."
    ],
    eligibility: [
      "Students or freshers with at least two sample web projects or GitHub repos.",
      "Understanding of CSS Flexbox, Grid, and DOM manipulation.",
      "Commitment of 25–30 hours per week during the internship period."
    ]
  },
  {
    id: "int-005",
    title: "Full-Stack Web Intern",
    company: "HarborTech Systems (Demo)",
    logoCode: "HT",
    logoBg: "#1e40af",
    domain: "Web Development",
    location: "Hyderabad",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 25000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["React", "Node.js", "REST API", "PostgreSQL", "Git"],
    postedDate: "2026-12-17",
    deadline: "2027-01-25",
    isDemo: true,
    description:
      "Contribute to a sample SaaS task manager by creating REST API endpoints, database migrations, and interactive frontend screens.",
    responsibilities: [
      "Build and consume JSON REST APIs using Node.js and Express.",
      "Create responsive views with reusable React components.",
      "Write basic unit tests and verify form validation edge cases."
    ],
    eligibility: [
      "Final-year CS/IT/ECE students or 2025–2026 freshers.",
      "Working knowledge of JavaScript ES6+, HTTP basics, and SQL.",
      "Availability for a 6-month structured project track."
    ]
  },
  {
    id: "int-006",
    title: "Junior Web Designer & Developer Intern",
    company: "BrightLeaf Digital Co. (Demo)",
    logoCode: "BL",
    logoBg: "#0369a1",
    domain: "Web Development",
    location: "Pune",
    workMode: "On-site",
    isPaid: true,
    stipend: 9000,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["HTML5", "CSS3", "JavaScript", "SEO Basics"],
    postedDate: "2026-12-10",
    deadline: "2027-01-11",
    isDemo: true,
    description:
      "Update landing pages, optimize page load sizes, and improve mobile accessibility for small-business website templates.",
    responsibilities: [
      "Build clean landing pages from wireframes with mobile-first CSS.",
      "Audit image sizes, heading hierarchy, and alt text for accessibility.",
      "Verify links, contact forms, and layout consistency across devices."
    ],
    eligibility: [
      "Open to college students with basic HTML/CSS proficiency.",
      "Interest in semantic markup and web performance fundamentals."
    ]
  },

  // 3. Python Development (3)
  {
    id: "int-007",
    title: "Python Backend Developer Intern",
    company: "CodeRiver Labs (Demo)",
    logoCode: "CR",
    logoBg: "#1e3a5f",
    domain: "Python Development",
    location: "Bengaluru",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 22000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["Python", "Django", "REST API", "SQL", "Git"],
    postedDate: "2026-12-18",
    deadline: "2027-01-20",
    isDemo: true,
    description:
      "Develop clean backend APIs, scheduled automation scripts, and database models in Python within a collaborative demo engineering group.",
    responsibilities: [
      "Implement CRUD endpoints and validation rules with Django REST Framework.",
      "Write pytest test cases for service logic and error handling.",
      "Automate CSV parsing and report generation scripts."
    ],
    eligibility: [
      "Solid grasp of Python data structures, OOP, and virtual environments.",
      "Basic familiarity with relational databases and Git workflows.",
      "Pursuing B.E/B.Tech, MCA, M.Sc, or equivalent."
    ]
  },
  {
    id: "int-008",
    title: "Python Automation Intern",
    company: "SwiftOps Workflows (Demo)",
    logoCode: "SO",
    logoBg: "#2563eb",
    domain: "Python Development",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 12000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["Python", "Scripting", "JSON", "APIs", "Pandas"],
    postedDate: "2026-12-13",
    deadline: "2027-01-16",
    isDemo: true,
    description:
      "Create reliable Python scripts that reconcile mock invoices, clean JSON payloads, and generate daily summary logs.",
    responsibilities: [
      "Build modular CLI utilities using standard library modules and Pandas.",
      "Add input validation, structured logging, and exception handling.",
      "Write concise README documentation for each script."
    ],
    eligibility: [
      "College students who can write clean functions and loops in Python.",
      "Experience reading REST API docs and working with JSON files."
    ]
  },
  {
    id: "int-009",
    title: "Flask Web & API Intern",
    company: "CloudMint Software (Demo)",
    logoCode: "CM",
    logoBg: "#0f766e",
    domain: "Python Development",
    location: "Delhi NCR",
    workMode: "On-site",
    isPaid: false,
    stipend: 0,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Python", "Flask", "SQLite", "HTML5"],
    postedDate: "2026-12-06",
    deadline: "2027-01-08",
    isDemo: true,
    description:
      "Unpaid training-oriented internship building lightweight Flask web tools and internal tracker dashboards with mentor code reviews.",
    responsibilities: [
      "Build Flask routes, Jinja templates, and SQLite persistence helpers.",
      "Handle server-side form validation and clear error messages.",
      "Present a working mini-project at the end of month two."
    ],
    eligibility: [
      "Beginners comfortable with core Python syntax and basic web concepts.",
      "Eagerness to learn testing and clean code practices."
    ]
  },

  // 4. Artificial Intelligence (3)
  {
    id: "int-010",
    title: "Applied AI Research Intern",
    company: "SynapseGrid AI (Demo)",
    logoCode: "SG",
    logoBg: "#0f294a",
    domain: "Artificial Intelligence",
    location: "Bengaluru",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 28000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["Python", "NLP", "Prompt Engineering", "Evaluation", "PyTorch"],
    postedDate: "2026-12-21",
    deadline: "2027-01-24",
    isDemo: true,
    description:
      "Prototype document Q&A workflows, build benchmark evaluation sets, and compare lightweight NLP models on accuracy and latency.",
    responsibilities: [
      "Prepare curated test datasets for evaluating AI assistant outputs.",
      "Build reproducible Python notebooks measuring precision and recall.",
      "Document failure cases, prompt strategies, and safety checks."
    ],
    eligibility: [
      "Strong Python skills and coursework in AI, NLP, or linear algebra.",
      "Familiarity with embeddings, transformers, or evaluation metrics."
    ]
  },
  {
    id: "int-011",
    title: "Conversational AI Intern",
    company: "LingoSpark Tech (Demo)",
    logoCode: "LS",
    logoBg: "#1d4ed8",
    domain: "Artificial Intelligence",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 16000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["Python", "NLP", "REST API", "JSON", "UX Writing"],
    postedDate: "2026-12-15",
    deadline: "2027-01-19",
    isDemo: true,
    description:
      "Design structured intent taxonomies, fallback flows, and automated test cases for a fictional student helpdesk assistant.",
    responsibilities: [
      "Draft sample dialogue paths and edge-case test utterances.",
      "Evaluate response relevance and tone consistency.",
      "Collaborate with developers to integrate mock API lookups."
    ],
    eligibility: [
      "Students in CS, Data Science, Linguistics, or allied fields.",
      "Basic Python scripting ability and sharp analytical thinking."
    ]
  },
  {
    id: "int-012",
    title: "AI Ethics & Testing Intern",
    company: "CivicTrust AI Lab (Demo)",
    logoCode: "CT",
    logoBg: "#334155",
    domain: "Artificial Intelligence",
    location: "Hyderabad",
    workMode: "Hybrid",
    isPaid: false,
    stipend: 0,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["AI Evaluation", "Data Analysis", "Python", "Technical Writing"],
    postedDate: "2026-12-09",
    deadline: "2027-01-14",
    isDemo: true,
    description:
      "Unpaid academic-style demo internship focused on auditing bias, hallucination rates, and readability in open-source AI prototypes.",
    responsibilities: [
      "Design structured rubrics to assess model fairness and transparency.",
      "Log edge-case prompts and summarize benchmark trends.",
      "Co-author concise evaluation reports for peer review."
    ],
    eligibility: [
      "Open to undergraduate or postgraduate students passionate about responsible AI.",
      "Strong writing and critical evaluation skills."
    ]
  },

  // 5. Machine Learning (3)
  {
    id: "int-013",
    title: "Machine Learning Engineer Intern",
    company: "VectorPath Labs (Demo)",
    logoCode: "VP",
    logoBg: "#0f294a",
    domain: "Machine Learning",
    location: "Pune",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 24000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["Python", "Scikit-learn", "Pandas", "Feature Engineering", "SQL"],
    postedDate: "2026-12-19",
    deadline: "2027-01-23",
    isDemo: true,
    description:
      "Work on tabular classification and forecasting demos, focusing on clean preprocessing pipelines, cross-validation, and clear metric reporting.",
    responsibilities: [
      "Perform exploratory data analysis and handle imbalanced classes.",
      "Train and tune baseline models using Scikit-learn pipelines.",
      "Compare model versions using precision, recall, F1, and ROC-AUC."
    ],
    eligibility: [
      "Coursework or projects in supervised and unsupervised ML.",
      "Comfortable with NumPy, Pandas, and Scikit-learn.",
      "Understanding of overfitting, regularization, and train/val/test splits."
    ]
  },
  {
    id: "int-014",
    title: "Computer Vision Intern",
    company: "OptiScan Robotics (Demo)",
    logoCode: "OR",
    logoBg: "#0284c7",
    domain: "Machine Learning",
    location: "Chennai",
    workMode: "On-site",
    isPaid: true,
    stipend: 19000,
    durationMonths: 4,
    durationLabel: "4 Months",
    skills: ["Python", "OpenCV", "Deep Learning", "Image Processing"],
    postedDate: "2026-12-12",
    deadline: "2027-01-17",
    isDemo: true,
    description:
      "Build image preprocessing routines and prototype defect-detection models using curated demo manufacturing photographs.",
    responsibilities: [
      "Annotate, augment, and normalize sample image datasets.",
      "Prototype contour and object-detection scripts using OpenCV.",
      "Measure inference speed and summarize confusion matrices."
    ],
    eligibility: [
      "B.Tech/M.Tech students in CS, AI, ECE, or Mechatronics.",
      "Hands-on exposure to OpenCV or PyTorch image classifiers."
    ]
  },
  {
    id: "int-015",
    title: "ML Data Preparation Intern",
    company: "MetricFoundry Studio (Demo)",
    logoCode: "MF",
    logoBg: "#475569",
    domain: "Machine Learning",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 10000,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Python", "Pandas", "Data Labeling", "Statistics"],
    postedDate: "2026-12-07",
    deadline: "2027-01-10",
    isDemo: true,
    description:
      "Support machine learning workflows by auditing dataset quality, removing duplicate entries, and authoring clear feature dictionaries.",
    responsibilities: [
      "Profile raw CSV datasets for outliers, drift, and null ratios.",
      "Write repeatable Python scripts to validate label consistency.",
      "Collaborate with ML mentors to document feature distributions."
    ],
    eligibility: [
      "Entry-level students eager to learn ML engineering foundations.",
      "Basic Python and Pandas familiarity."
    ]
  },

  // 6. Cloud Computing (3)
  {
    id: "int-016",
    title: "Cloud Infrastructure Intern",
    company: "SkyLedger Cloud (Demo)",
    logoCode: "SL",
    logoBg: "#1e3a8a",
    domain: "Cloud Computing",
    location: "Hyderabad",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 21000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["AWS", "Linux", "Docker", "Networking", "Git"],
    postedDate: "2026-12-18",
    deadline: "2027-01-21",
    isDemo: true,
    description:
      "Learn cloud architecture hands-on in sandbox environments by containerizing sample web apps, configuring IAM least-privilege policies, and monitoring uptime.",
    responsibilities: [
      "Containerize demo microservices with clean Dockerfiles.",
      "Review VPC subnets, security groups, and basic load balancing.",
      "Write shell scripts for automated backup verification."
    ],
    eligibility: [
      "Basic command-line familiarity with Linux and networking concepts (HTTP, DNS, TCP/IP).",
      "Interest in AWS, Azure, or Google Cloud fundamentals."
    ]
  },
  {
    id: "int-017",
    title: "DevOps & CI/CD Intern",
    company: "ShipFast Platforms (Demo)",
    logoCode: "SF",
    logoBg: "#0f294a",
    domain: "Cloud Computing",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 17000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["GitHub Actions", "Docker", "Linux", "YAML", "Bash"],
    postedDate: "2026-12-11",
    deadline: "2027-01-15",
    isDemo: true,
    description:
      "Help automate build, lint, and static-site deployment workflows using GitHub Actions and Docker inside a mentor-led sandbox.",
    responsibilities: [
      "Create CI workflow pipelines for automated tests and linting.",
      "Document deployment runbooks and rollback steps.",
      "Monitor mock service logs and flag recurring warnings."
    ],
    eligibility: [
      "Hands-on familiarity with Git, pull requests, and Linux shell commands.",
      "Basic understanding of YAML configuration files."
    ]
  },
  {
    id: "int-018",
    title: "Cloud Support Associate Intern",
    company: "NimbusEdge Hosting (Demo)",
    logoCode: "NE",
    logoBg: "#0369a1",
    domain: "Cloud Computing",
    location: "Ahmedabad",
    workMode: "On-site",
    isPaid: true,
    stipend: 8500,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["Linux", "DNS", "Cloud Basics", "Troubleshooting"],
    postedDate: "2026-12-05",
    deadline: "2027-01-07",
    isDemo: true,
    description:
      "Practice resolving simulated ticket scenarios involving SSL certificates, DNS routing, static hosting, and server resource limits.",
    responsibilities: [
      "Categorize and replicate simulated deployment support tickets.",
      "Verify DNS records, HTTP status codes, and basic firewall rules.",
      "Expand the internal troubleshooting knowledge base."
    ],
    eligibility: [
      "Open to BCA, B.Sc IT, B.Tech, and diploma students.",
      "Good logical troubleshooting habits and clear written communication."
    ]
  },

  // 7. Digital Marketing (3)
  {
    id: "int-019",
    title: "Digital Marketing & SEO Intern",
    company: "PulseReach Media (Demo)",
    logoCode: "PR",
    logoBg: "#1d4ed8",
    domain: "Digital Marketing",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 10000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["SEO", "Content Strategy", "Google Analytics", "Copywriting"],
    postedDate: "2026-12-16",
    deadline: "2027-01-19",
    isDemo: true,
    description:
      "Plan keyword clusters, optimize mock blog metadata, and track organic traffic funnels in a collaborative demo marketing team.",
    responsibilities: [
      "Perform keyword research and map search intent to content briefs.",
      "Draft SEO-friendly headlines, meta descriptions, and internal links.",
      "Compile bi-weekly engagement and traffic summaries."
    ],
    eligibility: [
      "Strong English writing and research skills.",
      "Curiosity about search engines, analytics, and audience behavior."
    ]
  },
  {
    id: "int-020",
    title: "Social Media & Campaign Intern",
    company: "BrightWave Brand Studio (Demo)",
    logoCode: "BW",
    logoBg: "#0f294a",
    domain: "Digital Marketing",
    location: "Mumbai",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 13000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["Social Media", "Canva", "Analytics", "Copywriting"],
    postedDate: "2026-12-11",
    deadline: "2027-01-13",
    isDemo: true,
    description:
      "Develop content calendars, draft short-form campaign copy, and analyze mock engagement rates across social platforms.",
    responsibilities: [
      "Build monthly content calendars tailored to student audiences.",
      "Coordinate visual templates using Canva with consistent branding.",
      "Track reach, CTR, and saves to propose copy experiments."
    ],
    eligibility: [
      "Open to students from marketing, media, commerce, or any discipline.",
      "Sample posts, newsletters, or college club campaigns are a bonus."
    ]
  },
  {
    id: "int-021",
    title: "Email & Growth Marketing Intern",
    company: "GrowthHarbor Academy (Demo)",
    logoCode: "GH",
    logoBg: "#0e7490",
    domain: "Digital Marketing",
    location: "Delhi NCR",
    workMode: "Remote",
    isPaid: false,
    stipend: 0,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Email Marketing", "A/B Testing", "Copywriting", "Spreadsheets"],
    postedDate: "2026-12-04",
    deadline: "2027-01-06",
    isDemo: true,
    description:
      "An unpaid portfolio-building demo internship focused on writing onboarding email sequences and interpreting A/B subject-line tests.",
    responsibilities: [
      "Draft welcome and re-engagement email copy for fictional courses.",
      "Track open rates, click rates, and unsubscribe metrics in sheets.",
      "Document takeaways from weekly copy reviews."
    ],
    eligibility: [
      "Freshers or students eager to build digital campaign case studies.",
      "Strong grammar and structured thinking."
    ]
  },

  // 8. UI/UX Design (3)
  {
    id: "int-022",
    title: "UI/UX Product Design Intern",
    company: "GridCraft Design Lab (Demo)",
    logoCode: "GC",
    logoBg: "#0f294a",
    domain: "UI/UX Design",
    location: "Bengaluru",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 20000,
    durationMonths: 4,
    durationLabel: "4 Months",
    skills: ["Figma", "Wireframing", "Prototyping", "Design Systems", "UX Research"],
    postedDate: "2026-12-20",
    deadline: "2027-01-24",
    isDemo: true,
    description:
      "Design intuitive web and mobile workflows, maintain Figma component libraries, and test interactive prototypes with fellow students.",
    responsibilities: [
      "Translate user problems into low- and high-fidelity Figma screens.",
      "Maintain typography, spacing, and color tokens for consistency.",
      "Conduct quick usability walkthroughs and iterate on friction points."
    ],
    eligibility: [
      "Portfolio with 1–2 case studies showing design process and rationale.",
      "Comfort with Figma auto-layout, components, and prototyping."
    ]
  },
  {
    id: "int-023",
    title: "UX Research Intern",
    company: "ClearPath HealthTech (Demo)",
    logoCode: "CP",
    logoBg: "#0369a1",
    domain: "UI/UX Design",
    location: "Remote",
    workMode: "Remote",
    isPaid: true,
    stipend: 15000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["UX Research", "User Interviews", "Affinity Mapping", "Figma"],
    postedDate: "2026-12-14",
    deadline: "2027-01-17",
    isDemo: true,
    description:
      "Plan mock usability studies, synthesize participant feedback into journey maps, and help product teams prioritize accessibility fixes.",
    responsibilities: [
      "Draft unbiased interview scripts and task-based test scenarios.",
      "Cluster observations into prioritized usability themes.",
      "Present findings clearly with actionable wireframe suggestions."
    ],
    eligibility: [
      "Students in Design, HCI, Psychology, or Computer Science.",
      "Empathy for users and clear synthesis/presentation skills."
    ]
  },
  {
    id: "int-024",
    title: "Visual & Accessibility Design Intern",
    company: "CalmPixel Studio (Demo)",
    logoCode: "CX",
    logoBg: "#1e40af",
    domain: "UI/UX Design",
    location: "Kochi",
    workMode: "On-site",
    isPaid: false,
    stipend: 0,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Figma", "Typography", "WCAG Accessibility", "UI Design"],
    postedDate: "2026-12-03",
    deadline: "2027-01-05",
    isDemo: true,
    description:
      "Unpaid guided internship focused on clean editorial layouts, color contrast verification, and accessible web design standards.",
    responsibilities: [
      "Audit sample interfaces for WCAG AA contrast and focus states.",
      "Design clean icon sets and responsive card templates.",
      "Document visual hierarchy guidelines for developer handoff."
    ],
    eligibility: [
      "Beginners interested in UI fundamentals and inclusive design.",
      "Familiarity with Figma or equivalent design software."
    ]
  },

  // 9. Electrical Engineering (3)
  {
    id: "int-025",
    title: "Electrical Systems Design Intern",
    company: "VoltGrid Energy Systems (Demo)",
    logoCode: "VG",
    logoBg: "#0f294a",
    domain: "Electrical Engineering",
    location: "Pune",
    workMode: "On-site",
    isPaid: true,
    stipend: 16000,
    durationMonths: 4,
    durationLabel: "4 Months",
    skills: ["AutoCAD Electrical", "Circuit Analysis", "MATLAB", "Power Systems"],
    postedDate: "2026-12-17",
    deadline: "2027-01-20",
    isDemo: true,
    description:
      "Support schematic drafting, load-flow calculations, and test documentation for simulated solar microgrid and control panel layouts.",
    responsibilities: [
      "Review and update single-line diagrams in AutoCAD Electrical.",
      "Assist in voltage-drop, load, and breaker sizing worksheets.",
      "Document component datasheets and safety compliance checklists."
    ],
    eligibility: [
      "Pursuing B.E/B.Tech in Electrical or Electrical & Electronics Engineering.",
      "Strong fundamentals in circuit theory, machines, and power systems."
    ]
  },
  {
    id: "int-026",
    title: "Power Electronics Simulation Intern",
    company: "CurrentWave Labs (Demo)",
    logoCode: "CW",
    logoBg: "#1e3a8a",
    domain: "Electrical Engineering",
    location: "Chennai",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 18500,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["MATLAB", "Simulink", "LTspice", "DC-DC Converters"],
    postedDate: "2026-12-12",
    deadline: "2027-01-18",
    isDemo: true,
    description:
      "Simulate DC-DC converter topologies, analyze efficiency curves, and compare thermal losses using MATLAB/Simulink and LTspice.",
    responsibilities: [
      "Build buck/boost converter simulation models with mentor review.",
      "Sweep load conditions and plot ripple and efficiency results.",
      "Summarize BOM trade-offs between candidate inductor/MOSFET parts."
    ],
    eligibility: [
      "3rd or 4th-year EEE students with power electronics coursework.",
      "Basic hands-on practice with Simulink or LTspice."
    ]
  },
  {
    id: "int-027",
    title: "EV Charging & Controls Trainee",
    company: "AmperePath Mobility (Demo)",
    logoCode: "AP",
    logoBg: "#0f766e",
    domain: "Electrical Engineering",
    location: "Ahmedabad",
    workMode: "On-site",
    isPaid: false,
    stipend: 0,
    durationMonths: 2,
    durationLabel: "2 Months",
    skills: ["Battery Basics", "Schematic Reading", "Multimeter Testing", "Safety"],
    postedDate: "2026-12-06",
    deadline: "2027-01-09",
    isDemo: true,
    description:
      "Unpaid training-track demo internship introducing AC/DC EV charger architecture, protection relays, and structured lab test logs.",
    responsibilities: [
      "Map signal and power paths from sample charging station schematics.",
      "Maintain structured bench-test spreadsheets and safety checklists.",
      "Prepare a short technical summary comparing Level 2 and DC fast charging."
    ],
    eligibility: [
      "Diploma or B.Tech Electrical/EEE students.",
      "Awareness of basic electrical safety standards and lab instruments."
    ]
  },

  // 10. Embedded Systems (3)
  {
    id: "int-028",
    title: "Embedded Firmware Intern",
    company: "SiliconNest Devices (Demo)",
    logoCode: "SN",
    logoBg: "#0f294a",
    domain: "Embedded Systems",
    location: "Bengaluru",
    workMode: "On-site",
    isPaid: true,
    stipend: 23000,
    durationMonths: 6,
    durationLabel: "6 Months",
    skills: ["Embedded C", "STM32", "UART", "SPI", "I2C"],
    postedDate: "2026-12-20",
    deadline: "2027-01-25",
    isDemo: true,
    description:
      "Write bare-metal and RTOS demo firmware drivers for ARM Cortex-M microcontrollers interfacing with temperature and motion sensors.",
    responsibilities: [
      "Implement reliable I2C/SPI sensor reading routines in Embedded C.",
      "Debug serial UART logs using logic analyzers and oscilloscopes.",
      "Document register configurations and power-saving sleep states."
    ],
    eligibility: [
      "B.Tech/M.Tech in ECE, EEE, Instrumentation, or CS.",
      "Strong C programming fundamentals (pointers, bit manipulation, structs)."
    ]
  },
  {
    id: "int-029",
    title: "IoT Hardware & Prototyping Intern",
    company: "SenseLink Automation (Demo)",
    logoCode: "SA",
    logoBg: "#1d4ed8",
    domain: "Embedded Systems",
    location: "Hyderabad",
    workMode: "Hybrid",
    isPaid: true,
    stipend: 15000,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["ESP32", "Arduino", "MQTT", "KiCad", "Sensors"],
    postedDate: "2026-12-15",
    deadline: "2027-01-16",
    isDemo: true,
    description:
      "Prototype smart energy monitoring nodes using ESP32 boards, MQTT telemetry, and simple two-layer PCB schematics in KiCad.",
    responsibilities: [
      "Build sensor breadboard prototypes and validate reading stability.",
      "Stream simulated telemetry payloads over MQTT to a local broker.",
      "Draft schematic footprints and ERC-checked layouts in KiCad."
    ],
    eligibility: [
      "College students who have built at least one microcontroller project.",
      "Basic understanding of C/C++, pull-up resistors, and Wi-Fi/MQTT."
    ]
  },
  {
    id: "int-030",
    title: "PCB & Embedded Testing Intern",
    company: "CircuitBridge Labs (Demo)",
    logoCode: "CB",
    logoBg: "#334155",
    domain: "Embedded Systems",
    location: "Kochi",
    workMode: "On-site",
    isPaid: true,
    stipend: 9500,
    durationMonths: 3,
    durationLabel: "3 Months",
    skills: ["KiCad", "Debugging", "C Basics", "Oscilloscope"],
    postedDate: "2026-12-09",
    deadline: "2027-01-12",
    isDemo: true,
    description:
      "Assist embedded mentors with board bring-up checklists, continuity tests, firmware flashing, and structured QA test reports.",
    responsibilities: [
      "Execute power-rail and pin-continuity checks on demo PCB assemblies.",
      "Flash test firmware builds and capture serial output verification logs.",
      "Track discovered hardware/software bugs with reproduction steps."
    ],
    eligibility: [
      "Students in ECE, EEE, or Electronics Diploma programs.",
      "Methodical testing habits and basic C programming knowledge."
    ]
  }
];

if (typeof window !== "undefined") {
  window.INTERNTRACK_DOMAINS = INTERNTRACK_DOMAINS;
  window.DEMO_INTERNSHIPS = DEMO_INTERNSHIPS;
}

