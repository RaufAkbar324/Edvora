/* ==========================================================================
   Edvora — Content, Architecture & Flow Aligned 100% to System Diagrams
   ========================================================================== */

export const NAV_MENUS = {
  platform: [
    {
      route: '/product/ai-grading',
      title: 'Semantic Grading (SBERT)',
      desc: 'Understands meaning against the teacher’s reference answer and rubric—beyond exact keyword matching.',
    },
    {
      route: '/product/handwritten-ocr',
      title: 'OCR Engine (PaddleOCR)',
      desc: 'Converts handwritten exam scans and PDFs into digital text with word-level confidence highlights.',
    },
    {
      route: '/product/integrity',
      title: 'Integrity & Collusion Guard',
      desc: 'Detects AI-generated text, cross-student similarity, and shared rare spelling errors.',
    },
    {
      route: '/product/code-assessment',
      title: 'Code & AST Clone Analysis',
      desc: 'Evaluates code logic against rubric criteria and flags structural AST clones across submissions.',
    },
    {
      route: '/product/rubric-studio',
      title: 'AI Rubric Generator',
      desc: 'Generates weighted marking criteria from task questions and model answers before publishing.',
    },
  ],
  workflow: [
    {
      route: '/demo',
      title: '6-Step System Pipeline',
      desc: 'Interactive walkthrough: Create Task → Submit → AI Grade → Cheating Check → Copy Check → Release.',
    },
    {
      route: '/solutions/student-flow',
      title: 'Student Portal Flow',
      desc: 'View assigned tasks, submit typed/code/handwritten work, resubmit, and review feedback.',
    },
    {
      route: '/solutions/teacher-flow',
      title: 'Teacher Portal Flow',
      desc: 'Create tasks with AI rubrics, inspect OCR heatmaps, review integrity flags, and approve marks.',
    },
    {
      route: '/solutions/admin-flow',
      title: 'Admin Portal Flow',
      desc: 'Manage Student/Teacher user accounts, role access, and course enrollments.',
    },
    {
      route: '/features',
      title: 'Full System Capabilities',
      desc: 'Explore Frontend, Express API, Python AI Engine, ML Pipeline, and MongoDB layers.',
    },
  ],
  architecture: [
    {
      route: '/resources/architecture',
      title: 'Component Architecture',
      desc: 'React.js UI ↔ Node.js + Express REST API (JWT) ↔ Python AI Service ↔ MongoDB.',
    },
    {
      route: '/resources/data-model',
      title: 'Domain & UML Data Flow',
      desc: 'User, Course, Task, RubricCriterion, Submission, AIResult, IntegrityResult & FinalResult.',
    },
    {
      route: '/resources/ml-pipeline',
      title: 'Machine Learning Pipeline',
      desc: 'Dataset collection, fine-tuning, evaluation vs. teacher marks, and model deployment.',
    },
    {
      route: '/resources/team',
      title: 'Project Overview & Team',
      desc: 'Problem statement, objectives, tech stack, project members, and supervision.',
    },
  ],
};

export const HERO_PILLS = [
  { route: '/solutions/student-flow', title: '1. Students Submit', variant: 'purple', icon: 'scanClover' },
  { route: '/product/ai-grading', title: '2. AI + OCR Pipeline', variant: 'black', icon: 'clover' },
  { route: '/product/integrity', title: '3. Integrity Guard', variant: 'cyan', icon: 'shieldClover' },
  { route: '/solutions/teacher-flow', title: '4. Teachers Approve', variant: 'mid', icon: 'codeClover' },
];

export const TOOL_LOGOS = [
  'React.js',
  'Node.js + Express',
  'MongoDB (Mongoose)',
  'Python AI Service',
  'PyTorch',
  'Hugging Face',
  'PaddleOCR',
  'SBERT Transformers',
  'JWT + bcrypt',
  'Google Vision / Gemini',
];

export const PROBLEM_STATS = [
  {
    pct: 'MCQ',
    width: '54%',
    text: 'Existing tools handle only simple MCQs and cannot evaluate handwritten answers or source code.',
    source: '*Problem Statement — Hybrid Assessment Gap',
  },
  {
    pct: 'OCR',
    width: '66%',
    text: 'Grading mixed handwritten scans and digital submissions manually is slow and delays student feedback.',
    source: '*Problem Statement — Turnaround Bottleneck',
  },
  {
    pct: 'AST',
    width: '82%',
    text: 'Conventional checkers fail to detect AI-generated content, code clones, or cross-student shared spelling errors.',
    source: '*Problem Statement — Academic Integrity',
  },
];

export const OBJECTIVE_CARDS = [
  {
    title: 'Understand meaning, not exact words',
    desc: 'Automatically grade typed, code, and handwritten work using PaddleOCR and SBERT semantic matching against the teacher’s reference answer.',
    badgeColor: 'cyan',
  },
  {
    title: 'Detect AI, clones & shared mistakes',
    desc: 'Catch AI-written answers, structural AST code clones, and student collusion such as identical rare spelling errors.',
    badgeColor: 'mid',
  },
  {
    title: 'Actionable feedback & re-teaching',
    desc: 'Deliver criterion marks, learning tips, and weak topics to students while showing teachers which topics need re-teaching.',
    badgeColor: 'white',
  },
];

/* Maps Image 4's 3-Stage Pipeline & 6-Step Block Diagram into the Carousel */
export const FLOW_SLIDES = [
  {
    step: 'STAGE 01 · STEPS 1–2',
    title: 'Teacher Creates Task & Student Submits Work',
    summary:
      'Step 1: Teacher defines the question, reference answer, and AI-assisted rubric. Step 2: Students submit typed answers, code files, or handwritten scans.',
    leftGroups: [
      { label: 'Step 1 · Teacher Creates Task', chips: ['Question & Marks', 'Reference Answer', 'AI Rubric Generator'] },
      { label: 'Task Storage (MongoDB)', chips: ['Task & RubricCriterion', 'Course Link', 'Deadline Status'] },
    ],
    rightGroups: [
      { label: 'Step 2 · Student Submits Work', chips: ['Typed Answer', 'Code Submission', 'Handwritten Scans'] },
      { label: 'Submission Actions', chips: ['Upload JPG / PNG / PDF', 'Save Draft', 'Resubmit Before Due'] },
    ],
  },
  {
    step: 'STAGE 02 · STEPS 3–5',
    title: 'AI-Driven Processing, Cheating & Copy Check',
    summary:
      'Step 3: PaddleOCR extracts text and SBERT assigns semantic marks. Step 4: AI-Content Detector flags AI text. Step 5: Integrity Engine spots shared errors & AST clones.',
    leftGroups: [
      { label: 'Step 3 · AI Marks Answers', chips: ['PaddleOCR + Confidence', 'SBERT Semantic Match', 'Tentative AIResult'] },
      { label: 'Step 4 · Cheating Check', chips: ['AI-Content Probability', 'Plagiarism Signals', 'Optional Gemini/Vision'] },
    ],
    rightGroups: [
      { label: 'Step 5 · Student Copy Check', chips: ['TF-IDF Text Similarity', 'AST Code Clones', 'Shared Error Patterns'] },
      { label: 'ML Pipeline Support', chips: ['Fine-Tuned Models', 'Evaluated vs Teacher Marks', 'Similarity Index'] },
    ],
  },
  {
    step: 'STAGE 03 · STEP 6',
    title: 'Teacher Review, Approval & Diagnostic Analytics',
    summary:
      'Step 6: Teachers inspect handwritten scans beside OCR highlights, adjust criterion marks, resolve integrity flags, approve/override scores, and release results.',
    leftGroups: [
      { label: 'Teacher Grading Screen', chips: ['Photo/ID & Scan Viewer', 'OCR Confidence Flags', 'Approve / Override'] },
      { label: 'Integrity Decision', chips: ['Pairwise Comparison', 'Dismiss Flag', 'Escalate with Audit Note'] },
    ],
    rightGroups: [
      { label: 'Student FinalResult', chips: ['Released Marks (8/10)', 'Diagnostic Feedback', 'Tips & Weak Topics'] },
      { label: 'Class Analytics', chips: ['Score Distribution', 'Topic Heatmap', 'CSV / PDF Export'] },
    ],
  },
];

export const EDUCATOR_ADMIN_ITEMS = [
  'Create tasks with AI-generated weighted rubrics & reference answers',
  'Inspect handwritten scans with OCR confidence flags & approve or override marks',
  'Review pairwise integrity evidence & manage users/courses via Admin Portal',
];

export const STUDENT_FLOW_ITEMS = [
  'View enrolled course tasks and submit typed, code, or scanned handwritten work',
  'Receive transparent criterion scores, teacher comments, and learning tips',
  'Track score trends, topic mastery, and weak areas across the semester',
];

export const AI_ENGINE_ITEMS = [
  {
    title: 'OCR Engine (PaddleOCR)',
    desc: 'Extracts text from handwritten photos and PDFs while flagging low- and medium-confidence words for teacher inspection.',
    badgeColor: 'purple',
  },
  {
    title: 'Semantic Grader (SBERT / Transformers)',
    desc: 'Grades answers by conceptual meaning against the teacher’s reference answer and rubric criteria.',
    badgeColor: 'black',
  },
  {
    title: 'AI-Content & Plagiarism Guard',
    desc: 'Computes AI-content probability and cross-submission text similarity as supporting evidence—never blind auto-penalties.',
    badgeColor: 'mid',
  },
  {
    title: 'Collusion & AST Clone Engine',
    desc: 'Detects structural code clones via AST analysis and flags identical rare spelling errors shared between students.',
    badgeColor: 'cyan',
  },
];

export const SYSTEM_METRICS = [
  { num: '6 Steps', label: 'End-to-end flow from task creation to released feedback' },
  { num: '4 Portals', label: 'Authentication, Student, Teacher, and Admin workspaces' },
  { num: '3 Modes', label: 'Typed answers, source code, and handwritten page scans' },
  { num: '100%', label: 'Human-in-the-loop teacher approval before marks release' },
];

export const PROJECT_CREDITS = [
  'Muhammad Umar (23-Arid-571)',
  'Muhammad Rauf Akbar (23-Arid-561)',
  'Muhammad Jawad (23-Arid-558)',
  'Supervised By: Ms. Nergis Gulzar Abbasi',
];

export const PORTAL_SLIDES = [
  {
    tag: 'Frontend Component 01',
    title: 'Authentication & Role-Based Access',
    quote:
      'Unified Login & Registration backed by JWT + bcrypt middleware, routing Students, Teachers, and Admins directly to their dedicated portals.',
    author: 'Auth / User Controller',
    role: 'register(), login(), logout(), updateProfile()',
    initials: 'AU',
    route: '/login',
  },
  {
    tag: 'Frontend Component 02',
    title: 'Student Portal (Tasks, Submit, Results, Progress)',
    quote:
      'Students view open course tasks, submit typed responses, code, or handwritten scans, resubmit before deadlines, and inspect released feedback.',
    author: 'Student Workflow',
    role: 'viewAssignedTasks(), submitWork(), viewResults(), viewProgress()',
    initials: 'ST',
    route: '/login?role=student',
  },
  {
    tag: 'Frontend Component 03',
    title: 'Teacher Portal (Create, Review, Integrity, Analytics)',
    quote:
      'Teachers generate AI rubrics, inspect OCR confidence heatmaps beside original scans, resolve similarity/collusion flags, and export class reports.',
    author: 'Teacher Workflow',
    role: 'createTask(), generateRubric(), reviewSubmission(), exportReport()',
    initials: 'TR',
    route: '/login?role=teacher',
  },
  {
    tag: 'Frontend Component 04',
    title: 'Admin Portal (Users & Courses Management)',
    quote:
      'Administrators manage user accounts across roles, toggle active statuses, organize courses, and monitor platform-wide enrollment.',
    author: 'Admin Workflow',
    role: 'manageUsers(), manageCourses()',
    initials: 'AD',
    route: '/login?role=admin',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'AI & Grading Modules',
    links: [
      { label: 'Semantic Grading (SBERT)', route: '/product/ai-grading' },
      { label: 'OCR Engine (PaddleOCR)', route: '/product/handwritten-ocr' },
      { label: 'Integrity & Collusion Guard', route: '/product/integrity' },
      { label: 'Code & AST Clones', route: '/product/code-assessment' },
      { label: 'AI Rubric Generator', route: '/product/rubric-studio' },
    ],
  },
  {
    heading: 'System Workflows',
    links: [
      { label: '6-Step Grading Pipeline', route: '/demo' },
      { label: 'Student Portal Flow', route: '/solutions/student-flow' },
      { label: 'Teacher Portal Flow', route: '/solutions/teacher-flow' },
      { label: 'Admin Portal Flow', route: '/solutions/admin-flow' },
      { label: 'All Features (Dark)', route: '/features' },
    ],
  },
  {
    heading: 'Architecture & Docs',
    links: [
      { label: 'Component Diagram', route: '/resources/architecture' },
      { label: 'UML Class & Data Model', route: '/resources/data-model' },
      { label: 'ML Training Pipeline', route: '/resources/ml-pipeline' },
      { label: 'Project Team & Supervisor', route: '/resources/team' },
    ],
  },
  {
    heading: 'Live Portals',
    links: [
      { label: 'Portal Hub', route: '/portals' },
      { label: 'Student Login (23-Arid-571)', route: '/login?role=student' },
      { label: 'Teacher Login (T-001)', route: '/login?role=teacher' },
      { label: 'Admin Login (A-001)', route: '/login?role=admin' },
    ],
  },
];

export const PRODUCT_PAGES = {
  '/product/ai-grading': {
    eyebrow: 'AI Service / Semantic Grader',
    title: 'Semantic grading that understands meaning, not just exact words.',
    subtitle:
      'Powered by SBERT / Transformers in the Python AI Service, Edvora compares student explanations against the teacher’s reference answer and weighted rubric criteria.',
    highlights: [
      {
        title: 'gradeBySemanticMatch(text, task)',
        desc: 'Evaluates concept accuracy, terminology, and completeness rather than brittle keyword matching.',
      },
      {
        title: 'Tentative AIResult output',
        desc: 'Produces criterion-by-criterion suggested marks and diagnostic AI notes for teacher review.',
      },
      {
        title: 'Human-in-the-loop release',
        desc: 'No score reaches students until a teacher approves or overrides it into FinalResult.',
      },
    ],
    caseStudy: {
      org: 'Step 3 of Block Diagram',
      metric: 'SBERT NLP',
      quote: 'AI marks typed, code, and transcribed handwritten answers by meaning before handing control to the teacher.',
    },
  },
  '/product/handwritten-ocr': {
    eyebrow: 'AI Service / OCR Engine',
    title: 'Convert handwritten exam scans into searchable, gradable text.',
    subtitle:
      'PaddleOCR (with optional Google Vision / Gemini support) extracts digital text from uploaded JPG, PNG, and PDF pages while tracking lowConfidenceWords.',
    highlights: [
      {
        title: 'extractText(files)',
        desc: 'Processes student-uploaded handwritten scans into structured Submission text.',
      },
      {
        title: 'Word confidence highlighting',
        desc: 'Flags uncertain transcriptions (e.g., “pussh”) with red/amber highlights on the teacher grading screen.',
      },
      {
        title: 'Side-by-side verification',
        desc: 'Teachers view the original scan image right next to the extracted text before approving marks.',
      },
    ],
    caseStudy: {
      org: 'Stage 2 · OCR Extraction',
      metric: 'PaddleOCR',
      quote: 'Bridges paper exams and automated semantic grading inside one unified web portal.',
    },
  },
  '/product/integrity': {
    eyebrow: 'AI Service / IntegrityChecker',
    title: 'Detect AI-written answers, plagiarism, and shared-mistake collusion.',
    subtitle:
      'Steps 4 and 5 of the Edvora pipeline run AI-Content Detection alongside cross-student similarity and shared rare-error pattern matching.',
    highlights: [
      {
        title: 'detectAIContent(text)',
        desc: 'Computes aiContentProbability as a transparent signal for the instructor—never an automated verdict.',
      },
      {
        title: 'detectSharedErrors(submission)',
        desc: 'Spots identical rare misspellings (e.g., “pussh”) and matching phrase structures across student pairs.',
      },
      {
        title: 'Pairwise matrix & audit log',
        desc: 'Teachers compare Student A vs Student B side-by-side and dismiss or escalate flags.',
      },
    ],
    caseStudy: {
      org: 'Steps 4–5 · Cheating & Copy Check',
      metric: '3 Signals',
      quote: 'Combines AI probability, text similarity, and shared-error collusion checks in one report.',
    },
  },
  '/product/code-assessment': {
    eyebrow: 'AI Service / Code & AST Analysis',
    title: 'Evaluate code logic and detect structural AST clones.',
    subtitle:
      'Students submit code directly in the portal; the Integrity Engine runs Abstract Syntax Tree (AST) clone detection while SBERT + rubric criteria score code explanations.',
    highlights: [
      {
        title: 'Dedicated code mode',
        desc: 'Monospace submission editor supporting Python, C++, Java, and Data Structures lab tasks.',
      },
      {
        title: 'detectCodeClones(submission)',
        desc: 'AST analysis catches copied code structure even when variable names or whitespace are altered.',
      },
      {
        title: 'Unified lab grading',
        desc: 'Code submissions flow through the same AIResult → Teacher Review → FinalResult workflow.',
      },
    ],
    caseStudy: {
      org: 'Lab & Coding Tasks',
      metric: 'AST Clones',
      quote: 'Identifies structural code duplication across lab submissions automatically.',
    },
  },
  '/product/rubric-studio': {
    eyebrow: 'AI Service / Rubric Generator',
    title: 'Draft weighted marking guides in one click.',
    subtitle:
      'During Task Creation (Step 1), generateRubric(question, marks) drafts structured RubricCriterion items summing to totalMarks for teacher editing.',
    highlights: [
      {
        title: '4-step task creation wizard',
        desc: 'Task Details → Question & Reference Answer → AI Rubric → Preview & Publish.',
      },
      {
        title: 'Exact mark validation',
        desc: 'Verifies that every RubricCriterion weight adds up cleanly to Task.totalMarks.',
      },
      {
        title: 'Optional Gemini / Vision boost',
        desc: 'Supports local transformer rubric drafting or optional external AI API integration.',
      },
    ],
    caseStudy: {
      org: 'Step 1 · Teacher Creates Task',
      metric: '4 Steps',
      quote: 'AI helps write the marking guide while the teacher edits and locks every criterion.',
    },
  },
};

export const SOLUTIONS_PAGES = {
  '/solutions/student-flow': {
    eyebrow: 'UML Workflow / Student Portal',
    title: 'Submit typed, code, or handwritten work—and track every mark.',
    subtitle:
      'Implements Student methods from the UML design: viewAssignedTasks(), submitWork(), resubmit(), viewResults(), and viewProgress().',
    challenges: [
      {
        title: '1. viewAssignedTasks()',
        desc: 'Browse open Quizzes, Labs, and Assignments across enrolled Courses with live due-date badges.',
      },
      {
        title: '2. submitWork() & resubmit()',
        desc: 'Choose Type Answer, Upload Code, or Handwritten Scan (JPG/PNG/PDF) and update anytime before deadline.',
      },
      {
        title: '3. viewResults() & viewProgress()',
        desc: 'Inspect teacher-approved FinalResult scores, criterion breakdowns, improvement tips, and weak topics.',
      },
    ],
  },
  '/solutions/teacher-flow': {
    eyebrow: 'UML Workflow / Teacher Portal',
    title: 'Stay in full control of rubrics, OCR reviews, and integrity flags.',
    subtitle:
      'Implements Teacher methods: createTask(), generateRubric(), reviewSubmission(), reviewIntegrityFlag(), viewAnalytics(), and exportReport().',
    challenges: [
      {
        title: '1. createTask() & generateRubric()',
        desc: 'Author tasks with reference answers and AI-drafted RubricCriteria validated to totalMarks.',
      },
      {
        title: '2. reviewSubmission() & Integrity',
        desc: 'Compare handwritten scans vs OCR highlights, adjust CriterionScores, and resolve pair-similarity flags.',
      },
      {
        title: '3. viewAnalytics() & exportReport()',
        desc: 'Spot class misconceptions, inspect topic heatmaps, and export CSV or PDF reports.',
      },
    ],
  },
  '/solutions/admin-flow': {
    eyebrow: 'UML Workflow / Admin Portal',
    title: 'Manage campus users, roles, and course enrollments cleanly.',
    subtitle:
      'Implements the Admin Portal from the Component & UML diagrams: manageUsers() and manageCourses() with Role-Based Access Control.',
    challenges: [
      {
        title: '1. manageUsers()',
        desc: 'Create, inspect, activate, or deactivate Student, Teacher, and Admin user records.',
      },
      {
        title: '2. manageCourses()',
        desc: 'Organize academic courses, link faculty instructors, and track student enrollments and tasks.',
      },
      {
        title: '3. Role-Based Access Control',
        desc: 'Backed by Node.js + Express Auth & Role Middleware using JWT tokens and bcrypt password hashes.',
      },
    ],
  },
};

export const PORTAL_FAQS = [
  {
    q: 'How does the 6-step Edvora assessment flow work?',
    a: '1) Teacher creates task & AI drafts rubric. 2) Student submits typed, code, or handwritten work. 3) Python AI Service runs PaddleOCR + SBERT semantic grading. 4) Cheating check estimates AI-content probability. 5) Copy check finds text similarity, AST clones, and shared spelling errors. 6) Teacher approves/overrides marks and releases FinalResult + analytics.',
  },
  {
    q: 'What are the four portals shown in the Component Diagram?',
    a: 'The React.js frontend contains Authentication Pages (Login/Register), Student Portal (Tasks, Submit, Results, Progress), Teacher Portal (Create Task, Review, Integrity, Analytics), and Admin Portal (Users, Courses).',
  },
  {
    q: 'How do the Node.js Backend and Python AI Service communicate?',
    a: 'The React.js API Client calls the Node.js + Express REST API over HTTPS/JSON with JWT auth. Express controllers store records in MongoDB via Mongoose and invoke the Python AI Service API over HTTP/JSON for OCR, rubric generation, semantic grading, and integrity checks.',
  },
  {
    q: 'Are teachers always required to approve AI-graded marks?',
    a: 'Yes. The AI Service produces a tentative AIResult only. Students see marks, comments, learning tips, and weak topics only after the teacher saves and releases FinalResult.',
  },
  {
    q: 'How can I test all three user roles right now?',
    a: 'Open the Login page and click "Try Demo" for Student (23-Arid-571), Teacher (T-001), or Admin (A-001).',
  },
];

export const ARCHITECTURE_CARDS = [
  {
    cat: 'Component Diagram',
    tag: 'Frontend + Express + Python',
    color: 'purple',
    title: '4-Portal React.js Client → Express REST API → Python AI Service',
    excerpt:
      'Authentication, Student, Teacher, and Admin portals communicate over JWT-authenticated REST endpoints to Node.js controllers, Mongoose/MongoDB, and Python AI engines.',
  },
  {
    cat: 'UML Class Diagram',
    tag: 'Domain Model',
    color: 'sky',
    title: 'User Inheritance & Submission → AIResult / IntegrityResult / FinalResult',
    excerpt:
      'Student, Teacher, and Admin inherit from User. Tasks contain RubricCriteria; Submissions link to AIResult, IntegrityResult, and teacher-released FinalResult.',
  },
  {
    cat: 'ML Pipeline',
    tag: 'Training & Eval',
    color: 'cyan',
    title: 'Dataset Collection → Fine-Tuning → Evaluation vs Teacher Marks → Deploy',
    excerpt:
      'Trained SBERT and transformer models are benchmarked directly against historical teacher-approved marks before deployment into the Python AI Processing Engine.',
  },
  {
    cat: 'Poster & Pipeline',
    tag: '3-Stage Overview',
    color: 'dark',
    title: 'Students Submit → AI-Driven Processing → Teachers Review & Approve',
    excerpt:
      'Unifies handwritten scans, code files, and typed answers through PaddleOCR, Integrity Guard, and Semantic Grading with human sign-off.',
  },
  {
    cat: 'Team & Supervision',
    tag: 'Arid / UIIT',
    color: 'purple',
    title: 'Built by Muhammad Umar, Muhammad Rauf Akbar & Muhammad Jawad',
    excerpt:
      'Supervised by Ms. Nergis Gulzar Abbasi — an academic showcase of human-AI collaboration in hybrid assessment.',
  },
  {
    cat: 'Live Flow',
    tag: 'Interactive Tour',
    color: 'sky',
    title: 'Step-by-Step Interactive 6-Stage System Walkthrough',
    excerpt:
      'Test task creation, multi-mode submission, OCR confidence flags, integrity matrix, and analytics live.',
  },
];

/* ==========================================================================
   AUTHENTICATED PORTAL DEMO DATA (Aligned to UML & Poster IDs)
   ========================================================================== */

export const PORTAL_DEMO_DATA = {
  tasks: [
    { id: 1, title: 'Quiz 4: Queues', type: 'Quiz', course: 'Data Structures', due: 2, marks: 10, status: 'open' },
    { id: 2, title: 'Lab 5: Binary Trees', type: 'Lab', course: 'Data Structures', due: 5, marks: 20, status: 'open' },
    { id: 3, title: 'Assignment 3: Sorting', type: 'Assignment', course: 'Algorithms', due: 9, marks: 15, status: 'open' },
    { id: 4, title: 'Quiz 3: Stacks', type: 'Quiz', course: 'Data Structures', due: -3, marks: 10, status: 'graded' },
  ],
  results: [
    {
      task: 'Quiz 3: Stacks',
      total: 8,
      max: 10,
      criteria: [
        ['Concept accuracy', 3, 4],
        ['Terminology', 3, 3],
        ['Completeness', 2, 3],
      ],
      comment: 'Good explanation of LIFO. Mention time complexity of push and pop next time.',
      tips: [
        'Revise Big-O notation for stack operations.',
        'Practise writing key terms such as push and pop carefully.',
      ],
      topics: ['Big-O notation', 'Linked list implementation'],
    },
  ],
  trend: [58, 64, 61, 72, 70, 78, 80],
  trendLabels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6', 'Wk 7'],
  topics: [
    ['Stacks', 82],
    ['Queues', 71],
    ['Linked lists', 55],
    ['Big-O notation', 48],
    ['Recursion', 44],
  ],
  subs: [
    {
      id: 1,
      uid: '23-Arid-571',
      name: 'Muhammad Umar',
      status: 'ai-graded',
      text: 'A stack is a linear data structure that follows the LIFO principle. Elements are added using pussh and removed using pop. A stack can be implemented with an array or a linked list.',
      low: ['pussh'],
      med: ['LIFO', 'linked list'],
      crit: [
        ['Concept accuracy', 3, 4],
        ['Terminology', 3, 3],
        ['Completeness', 2, 3],
      ],
      ai: 18,
      flag: 1,
    },
    {
      id: 2,
      uid: '23-Arid-558',
      name: 'Muhammad Jawad',
      status: 'flagged',
      text: 'A stack follows pussh and pop. It is used in undo operations.',
      low: ['pussh'],
      med: ['undo operations'],
      crit: [
        ['Concept accuracy', 2, 4],
        ['Terminology', 2, 3],
        ['Completeness', 1, 3],
      ],
      ai: 34,
      flag: 2,
    },
    {
      id: 3,
      uid: '23-Arid-561',
      name: 'Muhammad Rauf Akbar',
      status: 'reviewed',
      text: 'Stack is LIFO. Push adds, pop removes the top element.',
      low: [],
      med: [],
      crit: [
        ['Concept accuracy', 4, 4],
        ['Terminology', 3, 3],
        ['Completeness', 2, 3],
      ],
      ai: 6,
      flag: 0,
    },
  ],
  dist: [2, 5, 11, 8, 4],
  misc: [
    'Many students confuse stack LIFO order with queue FIFO order.',
    'Time complexity of push and pop is often omitted.',
  ],
  adminUsers: [
    { userId: 'u-1', uid: '23-Arid-571', name: 'Muhammad Umar', role: 'student', active: true },
    { userId: 'u-2', uid: '23-Arid-561', name: 'Muhammad Rauf Akbar', role: 'student', active: true },
    { userId: 'u-3', uid: '23-Arid-558', name: 'Muhammad Jawad', role: 'student', active: true },
    { userId: 'u-4', uid: 'T-001', name: 'Ms. Nergis Gulzar Abbasi', role: 'teacher', active: true },
    { userId: 'u-5', uid: 'A-001', name: 'System Administrator', role: 'admin', active: true },
  ],
  adminCourses: [
    { courseId: 'CS-201', name: 'Data Structures', instructor: 'Ms. Nergis Gulzar Abbasi', enrolled: 45, tasks: 4 },
    { courseId: 'CS-302', name: 'Algorithms', instructor: 'Ms. Nergis Gulzar Abbasi', enrolled: 38, tasks: 2 },
    { courseId: 'CS-101', name: 'Programming Fundamentals', instructor: 'Department Faculty', enrolled: 60, tasks: 5 },
  ],
};
