import React, { useState } from 'react';
import {
  HERO_PILLS,
  TOOL_LOGOS,
  PROBLEM_STATS,
  OBJECTIVE_CARDS,
  FLOW_SLIDES,
  EDUCATOR_ADMIN_ITEMS,
  STUDENT_FLOW_ITEMS,
  AI_ENGINE_ITEMS,
  SYSTEM_METRICS,
  PROJECT_CREDITS,
  PORTAL_SLIDES,
} from '../data/siteData.js';
import { CloverBadge, ToggleCheck, Ic } from '../components/Icons.jsx';

export function BlueCalloutBanner({ navigate }) {
  return (
    <section className="callout-section">
      <div className="container">
        <div className="callout-banner">
          <h2>Experience the full hybrid assessment &amp; integrity flow.</h2>
          <div className="callout-cta-row">
            <button className="btn-pill md black" onClick={() => navigate('/demo')}>
              Explore 6-Step Flow
            </button>
            <button className="btn-pill md black" onClick={() => navigate('/login')}>
              Open Live Portals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ navigate }) {
  const [flowIdx, setFlowIdx] = useState(0);
  const [portalIdx, setPortalIdx] = useState(0);

  const slide = FLOW_SLIDES[flowIdx];
  const activePortal = PORTAL_SLIDES[portalIdx];

  const prevSlide = () => setFlowIdx((i) => (i - 1 + FLOW_SLIDES.length) % FLOW_SLIDES.length);
  const nextSlide = () => setFlowIdx((i) => (i + 1) % FLOW_SLIDES.length);

  const prevPortal = () => setPortalIdx((i) => (i - 1 + PORTAL_SLIDES.length) % PORTAL_SLIDES.length);
  const nextPortal = () => setPortalIdx((i) => (i + 1) % PORTAL_SLIDES.length);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="home-hero">
        <div className="container">
          <h1 className="home-hero-title">AI-Assisted Hybrid Assessment. Teacher Always in Control.</h1>
          <p className="home-hero-sub">
            An AI-driven platform that unifies grading of quizzes, assignments, and lab tasks in
            digital and handwritten form—generating rubrics, grading semantically, giving detailed
            feedback, and safeguarding academic integrity with a teacher always in the loop.
          </p>
          <div className="hero-cta-row">
            <button className="btn-pill md black" onClick={() => navigate('/demo')}>
              Explore 6-Step Flow
            </button>
            <button className="btn-pill md sky" onClick={() => navigate('/login')}>
              <span>Open Live Portals</span>
              <Ic n="arrowRight" size={14} />
            </button>
          </div>
        </div>

        {/* 4-Stage Pipeline Pill Carousel */}
        <div className="hero-pill-strip" aria-label="Assessment Pipeline Stages">
          {HERO_PILLS.map((pill) => (
            <button
              key={pill.title}
              className="hero-category-pill"
              onClick={() => navigate(pill.route)}
            >
              <span className="hero-category-pill-title">{pill.title}</span>
              <CloverBadge color={pill.variant} icon={pill.icon} size={58} />
            </button>
          ))}
        </div>
      </section>

      {/* 2. TOOLS & TECHNOLOGIES MARQUEE */}
      <section className="logo-marquee-section">
        <div className="logo-marquee-caption">
          Built with the modern <span className="cyan-pill-inline">stack</span> powering React.js, Express, MongoDB &amp; Python AI.
        </div>
        <div className="marquee-track-wrap">
          <div className="marquee-track">
            {[...TOOL_LOGOS, ...TOOL_LOGOS].map((tool, i) => (
              <div className="marquee-logo-item" key={`${tool}-${i}`}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: i % 2 === 0 ? '#9747ff' : '#2baeff',
                  }}
                />
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT (From Project Poster) */}
      <section className="why-now-section">
        <div className="container">
          <div className="eyebrow-divider">
            <div className="eyebrow-label">Problem Statement</div>
            <div className="eyebrow-rule" />
          </div>

          <div className="split-2col">
            <div>
              <h2 className="section-h2">Grading mixed handwritten and digital work is slow and delays feedback.</h2>
              <p className="section-sub" style={{ marginTop: 22, maxWidth: '46ch' }}>
                Existing tools handle only simple MCQs and cannot grade handwriting or code, detect
                AI-generated content or code clones, or catch cross-student collusion such as shared
                spelling errors.
              </p>
            </div>

            <div className="why-stat-stack">
              {PROBLEM_STATS.map((st) => (
                <div className="why-stat-capsule" key={st.pct}>
                  <div className="why-stat-fill" style={{ width: st.width }}>
                    <span className="why-stat-num">{st.pct}</span>
                  </div>
                  <div className="why-stat-copy">
                    <p>{st.text}</p>
                    <div className="why-stat-source">{st.source}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE OBJECTIVES (Sticky Split + 3 #efefef Cards) */}
      <section className="problem-section">
        <div className="container">
          <div className="eyebrow-divider">
            <div className="eyebrow-label dark">Project Objectives</div>
            <div className="eyebrow-rule" />
          </div>

          <div className="split-2col">
            <div className="split-sticky">
              <h2 className="section-h2">Three objectives unify grading, integrity, and feedback.</h2>
              <p className="section-sub" style={{ marginTop: 22, maxWidth: '46ch' }}>
                Every assessment task moves through computer vision, semantic NLP, AST clone checks,
                and teacher-approved release.
              </p>
            </div>

            <div className="problem-cards-stack">
              {OBJECTIVE_CARDS.map((card) => (
                <div className="problem-card" key={card.title}>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <CloverBadge color={card.badgeColor} size={62} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-STAGE & 6-STEP SYSTEM FLOW CAROUSEL */}
      <section className="solution-section">
        <div className="container">
          <div className="eyebrow-divider">
            <div className="eyebrow-label">Block Diagram &amp; System Flow</div>
            <div className="eyebrow-rule" />
          </div>

          <div className="centered-intro">
            <h2 className="section-h2 black">
              From Student Submission to Teacher-Approved Feedback in 6 Steps.
            </h2>
            <p className="section-sub">
              1. Teacher Creates Task &rarr; 2. Student Submits Work &rarr; 3. AI Marks Answers &rarr;
              4. Cheating Check &rarr; 5. Student Copy Check &rarr; 6. Results &amp; Feedback.
            </p>
          </div>

          <div className="solution-carousel-shell">
            <div className="solution-slide-diagram">
              <div style={{ marginBottom: 24, textAlign: 'center' }}>
                <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>{slide.title}</h3>
                <p style={{ fontSize: 14.5, color: 'var(--color-interact-gray)' }}>{slide.summary}</p>
              </div>

              <div className="arch-hub-grid">
                <div className="arch-cluster">
                  {slide.leftGroups.map((g) => (
                    <div className="arch-node" key={g.label}>
                      <div className="arch-node-label">{g.label}</div>
                      <div className="arch-node-chips">
                        {g.chips.map((c) => (
                          <span className="arch-chip" key={c}>{c}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="arch-center-hub">
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em' }}>Edvora</div>
                  <div className="arch-center-hub-sub">{slide.step}</div>
                </div>

                <div className="arch-cluster">
                  {slide.rightGroups.map((g) => (
                    <div className="arch-node" key={g.label}>
                      <div className="arch-node-label">{g.label}</div>
                      <div className="arch-node-chips">
                        {g.chips.map((c) => (
                          <span className="arch-chip" key={c}>{c}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="carousel-controls-row">
              <div className="solution-step-caption">
                <span className="solution-step-badge">{slide.step}</span>
                <span>{slide.title}</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="carousel-circle-btn" onClick={prevSlide} aria-label="Previous stage">
                  <Ic n="arrowLeft" size={16} />
                </button>
                <button className="carousel-circle-btn" onClick={nextSlide} aria-label="Next stage">
                  <Ic n="arrowRight" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ROLE WORKFLOW SPLIT: TEACHERS & ADMIN VS STUDENTS (From UML Diagram) */}
      <section className="edu-student-section">
        <div className="container">
          <div className="centered-intro">
            <h2 className="section-h2 black">
              Dedicated workflows for Teachers, Admins, and Students.
            </h2>
          </div>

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

      {/* 7. AI PROCESSING ENGINE & TEACHER GRADING SCREEN PREVIEW */}
      <section className="showcase-section">
        <div className="container">
          <div className="centered-intro">
            <h2 className="section-h2 black">Stage 2 &amp; 3: AI Processing + Teacher Grading Screen.</h2>
          </div>

          <div className="applied-ai-panel">
            {AI_ENGINE_ITEMS.map((item) => (
              <div className="applied-ai-item" key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <CloverBadge color={item.badgeColor} size={56} />
              </div>
            ))}
          </div>

          <div className="workspace-preview-frame">
            <div className="workspace-preview-chrome">
              <div className="chrome-dots">
                <span className="chrome-dot" />
                <span className="chrome-dot" />
                <span className="chrome-dot" />
              </div>
              <span>Grading Screen · Student 23-Arid-571 — OCR &amp; Integrity Review</span>
              <span style={{ color: '#00ece5', fontWeight: 600 }}>8 / 10 · Approve / Override</span>
            </div>
            <div className="workspace-preview-body">
              <div className="workspace-pane">
                <div style={{ fontSize: 12, color: '#a3a3a3', marginBottom: 10 }}>
                  OCR EXTRACTION + SHARED ERROR HIGHLIGHTS
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.85, color: '#e5e5e5' }}>
                  A stack is a linear data structure that follows the{' '}
                  <span style={{ background: 'rgba(245,158,11,0.22)', borderBottom: '2px wavy #f59e0b', padding: '0 4px' }}>
                    LIFO
                  </span>{' '}
                  principle. Elements are added using{' '}
                  <span style={{ background: 'rgba(239,68,68,0.24)', borderBottom: '2px wavy #ef4444', padding: '0 4px' }}>
                    pussh
                  </span>{' '}
                  and removed using pop.
                </p>
                <div style={{ marginTop: 14, display: 'flex', gap: 12, fontSize: 12, color: '#a3a3a3', flexWrap: 'wrap' }}>
                  <span>● Red wavy: Low OCR confidence / shared spelling error</span>
                  <span>● Amber: Key concept match</span>
                </div>
              </div>

              <div className="workspace-pane">
                <div style={{ fontSize: 12, color: '#a3a3a3', marginBottom: 10 }}>
                  SBERT SEMANTIC RUBRIC SCORING
                </div>
                {[
                  ['Concept accuracy', '3 / 4'],
                  ['Terminology', '3 / 3'],
                  ['Completeness', '2 / 3'],
                ].map(([label, score]) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderBottom: '1px solid #262626',
                      fontSize: 14,
                    }}
                  >
                    <span>{label}</span>
                    <strong style={{ color: '#00ece5' }}>{score}</strong>
                  </div>
                ))}
                <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn-pill sm purple" onClick={() => navigate('/login?role=teacher')}>
                    Approve 8 / 10
                  </button>
                  <button className="btn-pill sm sky" onClick={() => navigate('/login?role=teacher')}>
                    Open Teacher Portal
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="workspace-caption">
            <strong>Teacher Review Screen</strong> · Handwritten scan OCR, unique spelling/code error flags, and diagnostic analytics in one place.
          </div>
        </div>
      </section>

      {/* 8. FOUR-TIER COMPONENT ARCHITECTURE SHOWCASE (From Diagrams 1 & 3) */}
      <section className="showcase-section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="centered-intro">
            <h2 className="section-h2 black">Modular 4-Layer System Architecture.</h2>
          </div>

          <div className="two-feature-row">
            <div className="gray-feature-card">
              <h3>React.js UI &rarr; Node.js + Express API</h3>
              <p>
                Authentication, Student, Teacher, and Admin portals talk to REST Controllers via
                JWT + bcrypt Auth &amp; Role Middleware, persisting Users, Tasks, and Submissions in MongoDB.
              </p>
            </div>
            <div className="gray-feature-card">
              <h3>Python AI Engine &amp; ML Pipeline</h3>
              <p>
                PaddleOCR, SBERT Semantic Grader, Rubric Generator, AI-Content Detector, and AST
                Integrity Engine powered by models fine-tuned and evaluated against teacher marks.
              </p>
            </div>
          </div>

          <div className="workspace-preview-frame">
            <div className="workspace-preview-chrome">
              <div className="chrome-dots">
                <span className="chrome-dot" />
                <span className="chrome-dot" />
                <span className="chrome-dot" />
              </div>
              <span>System Component Flow: Frontend &harr; Express REST API &harr; Python AI &harr; MongoDB</span>
              <span style={{ color: '#9747ff', fontWeight: 600 }}>HTTPS / JSON + HTTP / JSON</span>
            </div>
            <div className="workspace-preview-body" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              {[
                {
                  title: '1. User Interface (React.js)',
                  color: '#2baeff',
                  items: ['Login & Registration', 'Student Portal (Tasks, Submit, Results)', 'Teacher Portal (Create, Review, Integrity)', 'Admin Portal (Users, Courses)'],
                },
                {
                  title: '2. Backend API (Node + Express)',
                  color: '#9747ff',
                  items: ['Auth & Role Middleware (JWT)', 'Task & Rubric Controller', 'Submission & Review Controllers', 'Analytics Controller + Mongoose'],
                },
                {
                  title: '3. AI Engine (Python)',
                  color: '#00ece5',
                  items: ['PaddleOCR + Confidence', 'SBERT Semantic Grader', 'AI-Content & AST Clones', 'Shared-Error Collusion Engine'],
                },
              ].map((layer) => (
                <div className="workspace-pane" key={layer.title}>
                  <div style={{ fontSize: 12, color: layer.color, fontWeight: 600, marginBottom: 10 }}>
                    {layer.title}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#d4d4d4' }}>
                    {layer.items.map((it) => (
                      <div key={it} style={{ padding: '6px 10px', background: '#171717', borderRadius: 8 }}>
                        {it}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. SYSTEM CAPABILITY CAPSULES (2x2 Purple Pills) */}
      <section className="impact-section">
        <div className="container">
          <div className="split-2col" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="section-h2 black">Hybrid assessment designed for real academic scale.</h2>
              <p className="section-sub" style={{ marginTop: 18, maxWidth: '42ch' }}>
                From UML domain entities to ML model evaluation against teacher marks, every layer
                keeps grading fast, transparent, and auditable.
              </p>
            </div>

            <div className="purple-stats-grid">
              {SYSTEM_METRICS.map((st) => (
                <div className="purple-stat-pill" key={st.num + st.label}>
                  <div className="purple-stat-num">{st.num}</div>
                  <div className="purple-stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. PROJECT MEMBERS & SUPERVISION STRIP */}
      <section className="trusted-section">
        <div className="container">
          <div className="trusted-title">
            Built by <span className="cyan-pill-inline">Edvora</span> Project Team
          </div>
          <div className="trusted-logos-row">
            {PROJECT_CREDITS.map((credit) => (
              <span className="trusted-uni" key={credit}>{credit}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FRONTEND PORTALS WALKTHROUGH CAROUSEL (#efefef + Giant #000 Pill Slide) */}
      <section className="testimonials-band">
        <div className="container">
          <div className="centered-intro" style={{ marginBottom: 40 }}>
            <h2 className="section-h2 black">Four integrated frontend portals in one system</h2>
            <p className="section-sub">
              Cycle through Authentication, Student, Teacher, and Admin flows from the Component &amp; UML diagrams.
            </p>
          </div>

          <div className="testimonial-pill-slide">
            <div>
              <div className="testimonial-org">{activePortal.tag} · {activePortal.title}</div>
              <div className="testimonial-quote">{activePortal.quote}</div>
              <div className="testimonial-author">{activePortal.author}</div>
              <div className="testimonial-role" style={{ fontFamily: 'var(--font-mono)', marginBottom: 16 }}>
                {activePortal.role}
              </div>
              <button className="btn-pill sm sky" onClick={() => navigate(activePortal.route)}>
                Launch {activePortal.author.split(' ')[0]} Portal &rarr;
              </button>
            </div>
            <div className="testimonial-avatar-orb" aria-hidden="true">
              {activePortal.initials}
            </div>
          </div>

          <div className="testimonial-controls">
            <button className="carousel-circle-btn" onClick={prevPortal} aria-label="Previous portal">
              <Ic n="arrowLeft" size={16} />
            </button>
            <span className="testimonial-counter">
              {portalIdx + 1} / {PORTAL_SLIDES.length}
            </span>
            <button className="carousel-circle-btn" onClick={nextPortal} aria-label="Next portal">
              <Ic n="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 12. BOTTOM SKY-BLUE CALLOUT BANNER */}
      <BlueCalloutBanner navigate={navigate} />
    </>
  );
}
