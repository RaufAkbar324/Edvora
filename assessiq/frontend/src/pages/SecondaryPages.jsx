import React, { useState, useEffect } from 'react';
import {
  PRODUCT_PAGES,
  SOLUTIONS_PAGES,
  PORTAL_FAQS,
  ARCHITECTURE_CARDS,
  TOOL_LOGOS,
  PROJECT_CREDITS,
  EDUCATOR_ADMIN_ITEMS,
  STUDENT_FLOW_ITEMS,
  SYSTEM_METRICS,
} from '../data/siteData.js';
import { CloverBadge, ToggleCheck, Ic } from '../components/Icons.jsx';
import { BlueCalloutBanner } from './HomePage.jsx';

/* ==========================================================================
   AI MODULE / PRODUCT PAGES (/product/*)
   ========================================================================== */
export function ProductPage({ route, navigate }) {
  const data = PRODUCT_PAGES[route] || PRODUCT_PAGES['/product/ai-grading'];

  return (
    <>
      <section className="container">
        <div className="subpage-split-hero">
          <div>
            <div className="eyebrow-label">{data.eyebrow}</div>
            <h1 className="subpage-h1">{data.title}</h1>
            <p className="section-sub" style={{ maxWidth: '50ch', marginBottom: 28 }}>
              {data.subtitle}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn-pill md black" onClick={() => navigate('/demo')}>
                Explore 6-Step Flow
              </button>
              <button className="btn-pill md sky" onClick={() => navigate('/login?role=teacher')}>
                Open Teacher Portal
              </button>
            </div>
          </div>

          <div className="subpage-purple-orb">
            <div style={{ textAlign: 'center', color: '#000000' }}>
              <div
                style={{
                  background: '#000000',
                  color: '#ffffff',
                  borderRadius: 16,
                  padding: '28px 36px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                {'AI()'}
              </div>
              <div style={{ marginTop: 14, fontWeight: 600, fontSize: 15 }}>Python AI Service</div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-marquee-section" style={{ paddingTop: 12 }}>
        <div className="marquee-track-wrap">
          <div className="marquee-track">
            {[...TOOL_LOGOS, ...TOOL_LOGOS].map((tool, i) => (
              <div className="marquee-logo-item" key={`${tool}-${i}`}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#9747ff' }} />
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 72 }}>
        <div className="eyebrow-divider">
          <div className="eyebrow-label dark">Module Methods &amp; Behavior</div>
          <div className="eyebrow-rule" />
        </div>
        <div className="grid-3">
          {data.highlights.map((h, i) => (
            <div className="gray-feature-card" key={h.title}>
              <div style={{ marginBottom: 18 }}>
                <CloverBadge color={i === 0 ? 'purple' : i === 1 ? 'cyan' : 'black'} size={50} />
              </div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 40 }}>
        <div
          style={{
            background: '#000000',
            color: '#ffffff',
            borderRadius: 'var(--radius-panel)',
            padding: 'clamp(28px, 4vw, 52px)',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 32,
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ color: '#00ece5', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', marginBottom: 10 }}>
              {data.caseStudy.org}
            </div>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 600, lineHeight: 1.25, marginBottom: 18 }}>
              “{data.caseStudy.quote}”
            </h2>
            <button className="btn-pill md sky" onClick={() => navigate('/resources/architecture')}>
              View System Architecture
            </button>
          </div>
          <div className="purple-stat-pill" style={{ padding: '44px 28px' }}>
            <div className="purple-stat-num">{data.caseStudy.metric}</div>
            <div className="purple-stat-label">Python AI Processing Engine</div>
          </div>
        </div>
      </section>

      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}

/* ==========================================================================
   ROLE WORKFLOW PAGES (/solutions/*)
   ========================================================================== */
export function SolutionsPage({ route, navigate }) {
  const data = SOLUTIONS_PAGES[route] || SOLUTIONS_PAGES['/solutions/student-flow'];
  const roleTarget = route.includes('teacher')
    ? 'teacher'
    : route.includes('admin')
      ? 'admin'
      : 'student';

  return (
    <>
      <section className="container">
        <div className="subpage-split-hero">
          <div>
            <div className="eyebrow-label">{data.eyebrow}</div>
            <h1 className="subpage-h1" style={{ fontSize: 'clamp(34px, 3.8vw, 52px)' }}>
              {data.title}
            </h1>
            <p className="section-sub" style={{ maxWidth: '50ch', marginBottom: 28 }}>
              {data.subtitle}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn-pill md black" onClick={() => navigate(`/login?role=${roleTarget}`)}>
                Launch {roleTarget.charAt(0).toUpperCase() + roleTarget.slice(1)} Portal
              </button>
              <button className="btn-pill md sky" onClick={() => navigate('/demo')}>
                Explore 6-Step Flow
              </button>
            </div>
          </div>

          <div className="subpage-purple-orb">
            <CloverBadge color="black" size={140} />
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 72 }}>
        <div className="eyebrow-divider">
          <div className="eyebrow-label">Role Actions &amp; UML Methods</div>
          <div className="eyebrow-rule" />
        </div>
        <div className="grid-3">
          {data.challenges.map((c, i) => (
            <div className="gray-feature-card" key={c.title}>
              <div style={{ marginBottom: 16 }}>
                <CloverBadge color={i === 0 ? 'cyan' : i === 1 ? 'mid' : 'purple'} size={48} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="trusted-section">
        <div className="container">
          <div className="trusted-title">
            Edvora <span className="cyan-pill-inline">Project Team</span> &amp; Supervision
          </div>
          <div className="trusted-logos-row">
            {PROJECT_CREDITS.map((credit) => (
              <span className="trusted-uni" key={credit}>{credit}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="edu-student-section">
        <div className="container">
          <div className="edu-student-grid">
            <div>
              <div className="col-heading">Teachers &amp; Admins</div>
              <div className="col-stack">
                {EDUCATOR_ADMIN_ITEMS.map((text) => (
                  <div className="edu-card" key={text}>
                    <ToggleCheck variant="purple" />
                    <div className="edu-card-text">{text}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="col-heading">Students</div>
              <div className="col-stack">
                {STUDENT_FLOW_ITEMS.map((text) => (
                  <div className="student-card" key={text}>
                    <ToggleCheck variant="white" />
                    <div className="student-card-text">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="container">
          <div className="purple-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {SYSTEM_METRICS.map((st) => (
              <div className="purple-stat-pill" key={st.num}>
                <div className="purple-stat-num">{st.num}</div>
                <div className="purple-stat-label">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}

/* ==========================================================================
   DARK MODE SYSTEM CAPABILITIES PAGE (/features)
   ========================================================================== */
export function FeaturesDarkPage({ navigate }) {
  return (
    <>
      <section className="home-hero" style={{ paddingTop: 64 }}>
        <div className="container">
          <h1 className="home-hero-title" style={{ color: '#ffffff' }}>
            <span className="purple-braces">{'{'}</span> Hybrid Assessment <span className="purple-braces">{'}'}</span> &amp; Integrity Engine.
          </h1>
          <p className="home-hero-sub" style={{ color: '#b3b3b3' }}>
            Complete 4-layer architecture uniting React.js portals, Node.js + Express REST
            controllers, MongoDB storage, and a Python AI engine with ML model fine-tuning.
          </p>
          <div className="hero-cta-row">
            <button className="btn-pill md white-cta" onClick={() => navigate('/demo')}>
              Explore 6-Step Flow
            </button>
            <button className="btn-pill md sky" onClick={() => navigate('/login')}>
              Open Live Portals
            </button>
          </div>
        </div>
      </section>

      <section className="dark-section">
        <div className="container">
          <div className="eyebrow-divider">
            <div className="eyebrow-label">Python AI &amp; Backend {'{Modules}'}</div>
            <div className="eyebrow-rule" />
          </div>

          <div className="grid-3">
            {[
              { title: 'OCR Engine (PaddleOCR)', desc: 'Extracts handwritten text from uploaded images & PDFs with word-level confidence flags.' },
              { title: 'Semantic Grader (SBERT)', desc: 'Evaluates concept meaning against the teacher’s referenceAnswer and RubricCriteria.' },
              { title: 'Rubric Generator', desc: 'Drafts weighted criteria from task prompt and totalMarks before publishing.' },
              { title: 'AI-Content Detector', desc: 'Estimates AI-written probability to flag suspicious submissions for human review.' },
              { title: 'Integrity & AST Clones', desc: 'Detects TF-IDF text similarity, code clones via AST, and shared rare spelling errors.' },
              { title: 'Express + MongoDB API', desc: 'JWT + bcrypt Auth & Role Middleware serving Auth, Task, Submission, Review & Analytics controllers.' },
            ].map((f, idx) => (
              <div className="dark-card" key={f.title}>
                <div style={{ marginBottom: 16 }}>
                  <CloverBadge color={idx % 2 === 0 ? 'purple' : 'cyan'} size={46} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="eyebrow-divider">
            <div className="eyebrow-label">Frontend {'{Portals}'}</div>
            <div className="eyebrow-rule" />
          </div>
          <div className="grid-3">
            {[
              { title: 'Student Portal', route: '/solutions/student-flow', desc: 'Tasks, Submit (Type / Code / Scan), Results breakdown, and Progress analytics.' },
              { title: 'Teacher Portal', route: '/solutions/teacher-flow', desc: 'Create Task, OCR Review & Override, Integrity Matrix, and Class Analytics.' },
              { title: 'Admin Portal', route: '/solutions/admin-flow', desc: 'Manage Student/Teacher/Admin accounts and Course enrollments.' },
            ].map((item) => (
              <div className="dark-card" key={item.title} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <button className="btn-pill sm sky" style={{ alignSelf: 'flex-start' }} onClick={() => navigate(item.route)}>
                  Explore Workflow
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}

/* ==========================================================================
   PORTALS HUB PAGE (/portals — Direct Nav Tab replacing Pricing)
   ========================================================================== */
export function PortalsHubPage({ navigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="pricing-hero">
        <div className="container">
          <h1>Choose your Edvora workspace portal.</h1>
          <p className="section-sub" style={{ maxWidth: 640, margin: '0 auto 28px' }}>
            Every user role in the Component &amp; UML diagrams has a dedicated workspace backed by
            JWT Role-Based Access Control and live demo data.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn-pill md sky" onClick={() => navigate('/demo')}>
              Walk Through 6-Step Flow
            </button>
            <button className="btn-pill md black" onClick={() => navigate('/login')}>
              Open Login / Register
            </button>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 48 }}>
        <div className="grid-3">
          {[
            {
              tier: 'Student Portal · 23-Arid-571',
              title: 'Student',
              sub: 'Submit & Track Progress',
              bg: 'var(--color-light-gray)',
              fg: 'var(--color-black)',
              role: 'student',
              items: [
                'viewAssignedTasks() — Quiz, Lab & Assignments',
                'submitWork() — Typed, Code & Handwritten Scans',
                'viewResults() & viewProgress() — Tips & Weak Topics',
              ],
            },
            {
              tier: 'Teacher Portal · T-001',
              title: 'Teacher',
              sub: 'Human-in-the-Loop Control',
              bg: '#000000',
              fg: '#ffffff',
              role: 'teacher',
              items: [
                'createTask() & generateRubric() — 4-Step Wizard',
                'reviewSubmission() — Scan vs OCR & Approve/Override',
                'reviewIntegrityFlag() & viewAnalytics() + CSV/PDF',
              ],
            },
            {
              tier: 'Admin Portal · A-001',
              title: 'Admin',
              sub: 'Users & Courses Governance',
              bg: 'var(--color-primary)',
              fg: '#000000',
              role: 'admin',
              items: [
                'manageUsers() — Activate, Role-Assign & Create',
                'manageCourses() — Courses, Faculty & Cohorts',
                'Role-Based Access Control & System Overview',
              ],
            },
          ].map((plan) => (
            <div
              key={plan.title}
              style={{
                background: plan.bg,
                color: plan.fg,
                borderRadius: 'var(--radius-panel)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, opacity: 0.8, marginBottom: 8 }}>{plan.tier}</div>
                <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.03em', marginBottom: 6 }}>{plan.title}</div>
                <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 22 }}>{plan.sub}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {plan.items.map((it) => (
                    <div key={it} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <Ic n="check" size={15} />
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                className={`btn-pill md ${plan.bg === '#000000' ? 'sky' : 'black'}`}
                onClick={() => navigate(`/login?role=${plan.role}`)}
              >
                Launch {plan.title} Portal
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="container">
        <div className="faq-split">
          <div>
            <h2 className="section-h2 black" style={{ marginBottom: 14 }}>System FAQs</h2>
            <p className="section-sub" style={{ marginBottom: 24 }}>
              How the 6-step pipeline, Python AI modules, and 4 frontend portals connect.
            </p>
            <button className="btn-pill md black" onClick={() => navigate('/resources/architecture')}>
              Inspect Architecture
            </button>
          </div>

          <div>
            {PORTAL_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={item.q}>
                  <button className="faq-trigger" onClick={() => setOpenFaq(isOpen ? -1 : idx)}>
                    <span>{item.q}</span>
                    <span className="faq-plus">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}

/* ==========================================================================
   ARCHITECTURE, UML & TEAM PAGES (/resources/*)
   ========================================================================== */
export function ResourcesPage({ route, navigate }) {
  const initialFilter =
    route === '/resources/architecture'
      ? 'Component Diagram'
      : route === '/resources/data-model'
        ? 'UML Class Diagram'
        : route === '/resources/ml-pipeline'
          ? 'ML Pipeline'
          : route === '/resources/team'
            ? 'Team & Supervision'
            : 'All';

  const [filter, setFilter] = useState(initialFilter);
  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const categories = ['All', 'Component Diagram', 'UML Class Diagram', 'ML Pipeline', 'Team & Supervision'];
  const list = filter === 'All' ? ARCHITECTURE_CARDS : ARCHITECTURE_CARDS.filter((item) => item.cat === filter);

  return (
    <>
      <section className="pricing-hero" style={{ paddingBottom: 36 }}>
        <div className="container">
          <h1>{filter === 'All' ? 'System Architecture & Documentation' : filter}</h1>
          <p className="section-sub" style={{ maxWidth: 640, margin: '0 auto 28px' }}>
            Explore the exact Component Architecture, UML Domain Model, ML Training Pipeline, and
            project contributors powering Edvora.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn-pill sm ${filter === cat ? 'purple' : 'gray'}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed UML / Component / ML / Team Panels */}
      <section className="container" style={{ paddingBottom: 44 }}>
        {filter === 'UML Class Diagram' && (
          <div className="applied-ai-panel" style={{ marginBottom: 28 }}>
            <div>
              <h3>User Hierarchy &amp; Courses</h3>
              <p>
                <strong>User</strong> (userId, name, uid, passwordHash, role, active) &rarr;{' '}
                <strong>Student</strong>, <strong>Teacher</strong>, <strong>Admin</strong>. Admin
                manages Courses; Student enrolls in Courses; Course has Tasks.
              </p>
            </div>
            <div>
              <h3>Task &rarr; Submission &rarr; Results</h3>
              <p>
                <strong>Task</strong> has 1..* <strong>RubricCriterion</strong>.{' '}
                <strong>Submission</strong> (mode, text, files, lowConfidenceWords, status) links to{' '}
                <strong>AIResult</strong>, <strong>IntegrityResult</strong>, and teacher-released{' '}
                <strong>FinalResult</strong>.
              </p>
            </div>
          </div>
        )}

        {filter === 'ML Pipeline' && (
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: 28 }}>
            {[
              ['01', 'Dataset Collection', 'Curate labeled quizzes, labs, code solutions, and handwritten scripts.'],
              ['02', 'Model Selection & Fine-Tuning', 'Fine-tune SBERT semantic matchers and PaddleOCR recognition pipelines.'],
              ['03', 'Model Evaluation (vs Teacher Marks)', 'Benchmark AI rubric predictions directly against human teacher grading.'],
              ['04', 'Model Deployment', 'Serve evaluated models inside the Python AI Processing Engine HTTP/JSON API.'],
            ].map(([n, t, d]) => (
              <div className="gray-feature-card" key={n}>
                <div style={{ color: '#9747ff', fontWeight: 700, marginBottom: 8 }}>STAGE {n}</div>
                <h3 style={{ fontSize: 19 }}>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        )}

        {filter === 'Team & Supervision' && (
          <div className="grid-2" style={{ marginBottom: 28 }}>
            <div className="gray-feature-card">
              <h3>Project Members</h3>
              <p style={{ marginTop: 10 }}>
                <strong>Muhammad Umar</strong> — <code>23-Arid-571</code>
                <br />
                <strong>Muhammad Rauf Akbar</strong> — <code>23-Arid-561</code>
                <br />
                <strong>Muhammad Jawad</strong> — <code>23-Arid-558</code>
              </p>
            </div>
            <div className="gray-feature-card" style={{ background: '#000000', color: '#ffffff' }}>
              <h3 style={{ color: '#00ece5' }}>Supervised By</h3>
              <p style={{ color: '#e5e5e5', marginTop: 10, fontSize: 18, fontWeight: 600 }}>
                Ms. Nergis Gulzar Abbasi
              </p>
              <p style={{ color: '#a3a3a3', marginTop: 8 }}>
                AI-Assisted Hybrid Assessment &amp; Integrity Platform
              </p>
            </div>
          </div>
        )}

        <div className="grid-3">
          {list.map((item) => (
            <div className="resource-card" key={item.title}>
              <div className={`resource-thumb ${item.color}`}>
                <span className="resource-tag">{item.tag}</span>
                <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.85 }}>{item.cat}</div>
              </div>
              <div className="resource-body">
                <div className="resource-title">{item.title}</div>
                <div className="resource-excerpt">{item.excerpt}</div>
                <button
                  className="btn-pill sm outline"
                  style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                  onClick={() => navigate('/demo')}
                >
                  Open Live Flow
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}

/* ==========================================================================
   6-STEP INTERACTIVE SYSTEM FLOW PAGE (/demo)
   ========================================================================== */
const SIX_STEPS = [
  {
    num: '01',
    actor: 'Teacher Portal',
    title: 'Teacher Creates Task',
    subtitle: 'AI helps write the marking guide',
    detail:
      'Teacher enters Task Title, Question, Reference Answer, and Total Marks. Clicking "Generate with AI" invokes AIService.generateRubric(question, marks) to create editable RubricCriterion weights.',
    actionLabel: 'Open Create Task Wizard',
    role: 'teacher',
  },
  {
    num: '02',
    actor: 'Student Portal',
    title: 'Student Submits Work',
    subtitle: 'Typed, code, or handwritten answers',
    detail:
      'Student opens an enrolled Course task and submits via Type Answer, Code Editor, or Handwritten Scan upload (JPG, PNG, PDF). Students can save drafts or resubmit() before deadline.',
    actionLabel: 'Open Student Submission',
    role: 'student',
  },
  {
    num: '03',
    actor: 'Python AI Engine',
    title: 'AI Marks Answers',
    subtitle: 'Understands meaning, not just exact words',
    detail:
      'PaddleOCR extracts text from scans (logging lowConfidenceWords), and SBERT / Transformers run gradeBySemanticMatch(text, task) against the reference answer to draft an AIResult.',
    actionLabel: 'Inspect OCR & Grading',
    role: 'teacher',
  },
  {
    num: '04',
    actor: 'Integrity Guard',
    title: 'Cheating Check',
    subtitle: 'Finds AI-written or copied answers',
    detail:
      'IntegrityChecker runs detectAIContent(text) and TF-IDF similarity against prior submissions, computing aiContentProbability and text similarity scores for faculty inspection.',
    actionLabel: 'View Integrity Signals',
    role: 'teacher',
  },
  {
    num: '05',
    actor: 'Integrity Guard',
    title: 'Student Copy Check',
    subtitle: 'Spots identical mistakes between students',
    detail:
      'detectSharedErrors() catches matching rare misspellings (e.g., “pussh”) while detectCodeClones() runs AST structural checks across pairs, building a similarity matrix.',
    actionLabel: 'Compare Student Pairs',
    role: 'teacher',
  },
  {
    num: '06',
    actor: 'Teacher & Student',
    title: 'Results & Feedback',
    subtitle: 'Marks, tips, and weak topics for class',
    detail:
      'Teacher reviews the Grading Screen, approves or overrides criterion scores (8/10), and releases FinalResult. Students receive tips & weak topics while teachers see Class Analytics.',
    actionLabel: 'View Student Results',
    role: 'student',
  },
];

export function DemoPage({ navigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const step = SIX_STEPS[activeStep];

  return (
    <section className="container">
      <div className="demo-split">
        <div>
          <div className="eyebrow-label">Block Diagram · End-to-End Flow</div>
          <h1 className="subpage-h1" style={{ fontSize: 'clamp(34px, 4vw, 52px)' }}>
            Interactive 6-Step Edvora Pipeline
          </h1>
          <p className="section-sub" style={{ marginBottom: 24, maxWidth: '48ch' }}>
            Click through all six steps from our system block diagram—from Teacher Task Creation and
            Student Submission to PaddleOCR, SBERT Grading, Copy Checks, and Approved Results.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SIX_STEPS.map((s, idx) => (
              <button
                key={s.num}
                onClick={() => setActiveStep(idx)}
                style={{
                  textAlign: 'left',
                  padding: '14px 18px',
                  borderRadius: 16,
                  background: activeStep === idx ? '#000000' : 'var(--color-light-gray)',
                  color: activeStep === idx ? '#ffffff' : '#000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  transition: 'var(--transition)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: activeStep === idx ? '#9747ff' : '#ffffff',
                      color: activeStep === idx ? '#ffffff' : '#000000',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {s.num}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15.5 }}>{s.title}</div>
                    <div style={{ fontSize: 13, opacity: 0.72 }}>{s.subtitle}</div>
                  </div>
                </div>
                <Ic n="arrowRight" size={15} />
              </button>
            ))}
          </div>
        </div>

        <div className="demo-form-card" style={{ position: 'sticky', top: 120 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="solution-step-badge">STEP {step.num} · {step.actor}</span>
            <span style={{ fontSize: 13, color: 'var(--color-interact-gray)', fontWeight: 600 }}>
              {activeStep + 1} / {SIX_STEPS.length}
            </span>
          </div>

          <h2 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>{step.title}</h2>
          <p style={{ fontSize: 15, color: 'var(--color-mid-gray)', lineHeight: 1.65, marginBottom: 24 }}>
            {step.detail}
          </p>

          <div
            style={{
              background: '#000000',
              color: '#ffffff',
              borderRadius: 16,
              padding: 20,
              marginBottom: 22,
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              lineHeight: 1.65,
            }}
          >
            <div style={{ color: '#00ece5', marginBottom: 6 }}>// System Execution Trace</div>
            {activeStep === 0 && <div>POST /api/tasks &rarr; AIService.generateRubric(question, 10)</div>}
            {activeStep === 1 && <div>POST /api/submissions &rarr; mode: "type" | "code" | "scan"</div>}
            {activeStep === 2 && <div>Python AI &rarr; PaddleOCR.extractText() + SBERT.gradeBySemanticMatch()</div>}
            {activeStep === 3 && <div>IntegrityChecker &rarr; detectAIContent() &bull; TF-IDF similarity</div>}
            {activeStep === 4 && <div>IntegrityChecker &rarr; detectSharedErrors("pussh") + AST Clones</div>}
            {activeStep === 5 && <div>PUT /api/submissions/:id/review &rarr; FinalResult.released = true</div>}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
            <button className="btn-pill md sky" onClick={() => navigate(`/login?role=${step.role}`)}>
              {step.actionLabel}
            </button>
            <button
              className="btn-pill md outline"
              onClick={() => setActiveStep((i) => (i + 1) % SIX_STEPS.length)}
            >
              Next Step &rarr;
            </button>
          </div>

          <div style={{ borderTop: '1px solid #d4d4d4', paddingTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn-pill sm gray" onClick={() => navigate('/login?role=student')}>
              Student Demo
            </button>
            <button className="btn-pill sm gray" onClick={() => navigate('/login?role=teacher')}>
              Teacher Demo
            </button>
            <button className="btn-pill sm gray" onClick={() => navigate('/login?role=admin')}>
              Admin Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
