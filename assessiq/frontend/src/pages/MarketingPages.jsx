import React, { useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { PROJECT_INFO } from '../data/mockData';

const PAGE_DATA = {
  'about-company': {
    badge: 'About Us',
    title: 'Our Company',
    subtitle: 'Building fast, fair, and transparent assessment tools with teachers always in control.',
    cards: [
      { title: 'Who We Are', body: `Edvora started as a Final Year Project at ${PROJECT_INFO.university} by ${PROJECT_INFO.members.map((m) => m.name).join(', ')}, supervised by ${PROJECT_INFO.supervisor}.` },
      { title: 'Human-in-the-Loop', body: 'AI suggests marks, extracts handwriting, and flags integrity signals—but the teacher always reviews and gives the final grade.' },
      { title: 'Zero LMS Lock-In', body: 'Universities and schools get their own private space with built-in class rosters—no complex LMS integration required.' },
    ],
  },
  'about-mission': {
    badge: 'About Us',
    title: 'Our Mission & Vision',
    subtitle: 'Give educators their evenings back while giving students faster, clearer feedback.',
    cards: [
      { title: 'Our Mission', body: 'Reduce grading turnaround from weeks to minutes across typed essays, code labs, and handwritten exams.' },
      { title: 'Our Vision', body: 'A world where every student receives actionable, rubric-aligned feedback and every institution upholds academic integrity.' },
      { title: 'Core Values', body: 'Transparency, teacher autonomy, student privacy, and explainable AI signals.' },
    ],
  },
  'about-contact': {
    badge: 'About Us',
    title: 'Contact Us',
    subtitle: 'Have questions about setting up your university space or class roster? Reach out to our team.',
    isContact: true,
  },
  'feat-essay': {
    badge: 'Features',
    title: 'AI Essay Grading',
    subtitle: 'Grade long-form essays against your custom rubric in seconds—by meaning, not just exact keywords.',
    cards: [
      { title: 'Rubric-Aligned Scoring', body: 'Break down marks by thesis, evidence, structure, and terminology with editable weights.' },
      { title: 'Actionable Feedback', body: 'Generate clear, constructive comments and learning tips for every student.' },
      { title: 'Teacher Override', body: 'Adjust any criterion score or comment before releasing marks to students.' },
    ],
  },
  'feat-written': {
    badge: 'Features',
    title: 'Written Answer Grading',
    subtitle: 'Evaluate short-answer quizzes and structured responses with semantic NLP matching.',
    cards: [
      { title: 'Semantic Understanding', body: 'Recognizes correct concepts even when students phrase answers in their own words.' },
      { title: 'Reference Answer Comparison', body: 'Compare student responses side-by-side with your reference answer.' },
      { title: 'Misconception Detection', body: 'Automatically group common class mistakes so you know what to re-teach.' },
    ],
  },
  'feat-code': {
    badge: 'Features',
    title: 'Programming Assignment Grading',
    subtitle: 'Grade C++, Python, and Java lab tasks with logic checks and AST code-clone detection.',
    cards: [
      { title: 'Logic & Edge-Case Review', body: 'Assess algorithm correctness, time complexity, and code structure.' },
      { title: 'AST Code-Clone Detection', body: 'Detect structural code similarity even when variable names are changed.' },
      { title: 'Inline Code Feedback', body: 'Leave targeted comments on student implementations before approving marks.' },
    ],
  },
  'feat-exam': {
    badge: 'Features',
    title: 'Exam Management',
    subtitle: 'Create quizzes, assignments, and lab tasks with deadlines, rubrics, and one-click Excel export.',
    cards: [
      { title: 'Task & Rubric Builder', body: 'Draft rubrics with AI in seconds and reuse them across semesters.' },
      { title: 'Built-in Class Roster', body: 'Upload student names and emails—only approved students can enter and submit.' },
      { title: 'One-Click Excel Export', body: 'Download all marks for a course or the entire university in one CSV/Excel file.' },
    ],
  },
  'feat-handwritten': {
    badge: 'Features',
    title: 'Handwritten Answer Grading',
    subtitle: 'Students upload photos or PDFs of handwritten pages; OCR extracts text with a confidence heatmap.',
    cards: [
      { title: 'Multi-Page Scan Upload', body: 'Drag-and-drop JPG, PNG, or PDF scans with instant preview and resubmission.' },
      { title: 'OCR Confidence Heatmap', body: 'Low-confidence words are underlined so teachers can verify them at a glance.' },
      { title: 'Shared-Error Detection', body: 'Spot identical rare misspellings across student papers as an integrity signal.' },
    ],
  },
  'feat-analytics': {
    badge: 'Features',
    title: 'Analytics & Reports',
    subtitle: 'Visualize score distributions, topic mastery, and class-wide misconceptions.',
    cards: [
      { title: 'Score Distribution', body: 'See how the class performed across grade bands at a glance.' },
      { title: 'Weakest Topics', body: 'Identify which concepts need re-teaching before the next exam.' },
      { title: 'Exportable Reports', body: 'Export class analytics and mark sheets to CSV or PDF.' },
    ],
  },
  'sol-schools': {
    badge: 'Solutions',
    title: 'For Schools',
    subtitle: 'Streamline homework, essays, and handwritten class tests without complex IT setup.',
    cards: [
      { title: 'Fast Setup', body: 'Teachers create a class and upload their student list in under 2 minutes.' },
      { title: 'Consistent Rubrics', body: 'Standardize grading across sections and subjects.' },
      { title: 'Parent-Ready Reports', body: 'Clear criterion breakdowns and learning tips for every student.' },
    ],
  },
  'sol-universities': {
    badge: 'Solutions',
    title: 'For Universities',
    subtitle: 'A dedicated private space for your institution with role-based access and centralized mark exports.',
    cards: [
      { title: 'Private University Space', body: 'Manage departments, teachers, students, and courses in one secure portal.' },
      { title: 'Academic Integrity Guard', body: 'AI-content probability signals, plagiarism checks, and code-clone detection.' },
      { title: 'Unified Mark Sheets', body: 'Download all university marks in one Excel/CSV file.' },
    ],
  },
  'sol-teachers': {
    badge: 'Solutions',
    title: 'For Teachers',
    subtitle: 'Save hours every week while keeping 100% control over every final mark.',
    cards: [
      { title: 'AI Grading Assistant', body: 'Get instant draft scores and feedback aligned to your rubric.' },
      { title: 'Side-by-Side Review', body: 'View original scans, OCR text, and marks on one screen.' },
      { title: 'Approve or Override', body: 'Release marks only after you review and approve them.' },
    ],
  },
  'sol-students': {
    badge: 'Solutions',
    title: 'For Students',
    subtitle: 'Submit typed, code, or handwritten work and get clear feedback to improve.',
    cards: [
      { title: 'Flexible Submissions', body: 'Type answers, paste code, or upload photos/PDFs of handwritten pages.' },
      { title: 'Transparent Breakdown', body: 'See exactly how you scored on each rubric criterion.' },
      { title: 'Progress & Weak Topics', body: 'Track your scores over time and see which topics to revise.' },
    ],
  },
  'res-blog': {
    badge: 'Resources',
    title: 'Blog',
    subtitle: 'Insights on AI-assisted grading, academic integrity, and modern assessment.',
    cards: [
      { title: 'Why Human-in-the-Loop Grading Matters', body: 'How teachers use AI suggestions to grade faster without sacrificing fairness.' },
      { title: 'Catching Shared-Error Collusion in Handwritten Exams', body: 'Using OCR and rare-error matching to surface integrity signals.' },
      { title: 'Designing Rubrics That Help Students Learn', body: 'Best practices for criterion-level feedback.' },
    ],
  },
  'res-help': {
    badge: 'Resources',
    title: 'Help Center',
    subtitle: 'Step-by-step guides for students, teachers, and university administrators.',
    cards: [
      { title: 'Getting Started: Students', body: 'Log in with your university email, verify your class roster status, and submit work.' },
      { title: 'Getting Started: Teachers', body: 'Create a class, upload your student list, build a rubric, and review submissions.' },
      { title: 'Getting Started: Admins', body: 'Manage users, courses, and export university-wide mark sheets.' },
    ],
  },
  'res-faqs': {
    badge: 'Resources',
    title: 'Frequently Asked Questions',
    subtitle: 'Quick answers about Edvora.',
    cards: [
      { title: 'Is the AI grade final?', body: 'No. The teacher reviews and approves or overrides every mark before it is released.' },
      { title: 'Is AI-content detection proof?', body: 'No. It is shown as a probability signal only; the teacher makes the final decision.' },
      { title: 'Do we need an LMS like Moodle or Canvas?', body: 'No. Teachers upload their student list directly, and Edvora handles class access.' },
    ],
  },
  'res-docs': {
    badge: 'Resources',
    title: 'Documentation',
    subtitle: 'Technical overview of the Edvora platform architecture and API.',
    cards: [
      { title: 'Frontend (React + Vite)', body: 'Role-based portals for Student, Teacher, and University Admin.' },
      { title: 'Backend (Node.js + Express + MongoDB)', body: 'JWT authentication, roster verification, task/submission APIs, and Excel export.' },
      { title: 'AI Service (Python)', body: 'OCR extraction, semantic grading, rubric generation, and integrity checks.' },
    ],
  },
};

export default function MarketingPages({ pageId, onNavigatePage, onNavigateAuth }) {
  const [sent, setSent] = useState(false);
  const data = PAGE_DATA[pageId] || PAGE_DATA['about-company'];

  return (
    <div style={{ background: 'var(--bg-light)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteHeader currentPage={pageId} onNavigatePage={onNavigatePage} onNavigateAuth={onNavigateAuth} />

      <main style={{ flex: 1 }}>
        <section style={{ background: 'var(--navy)', color: 'var(--white)', padding: '4rem 1.5rem', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }} className="animate-fade-up">
            <span className="badge badge-blue" style={{ marginBottom: '0.85rem' }}>{data.badge}</span>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>{data.title}</h1>
            <p style={{ fontSize: '1.05rem', color: '#CBD5E1' }}>{data.subtitle}</p>
          </div>
        </section>

        <section className="landing-section animate-fade-up">
          {data.isContact ? (
            <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto', alignItems: 'start' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>Get in touch</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  We&apos;d love to help you set up Edvora for your school or university.
                </p>
                <p style={{ fontSize: '0.88rem', marginBottom: '0.35rem' }}><strong>Email:</strong> {PROJECT_INFO.email}</p>
                <p style={{ fontSize: '0.88rem' }}><strong>Location:</strong> {PROJECT_INFO.university}</p>
              </div>
              <form
                className="card"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <input placeholder="Your name" required />
                <input type="email" placeholder="University email" required />
                <textarea rows={4} placeholder="How can we help?" required />
                <button type="submit" className="btn btn-primary">
                  {sent ? 'Message sent ✓' : 'Send message'}
                </button>
              </form>
            </div>
          ) : (
            <div className="grid-3">
              {data.cards.map((c, i) => (
                <div key={i} className="card card-hover">
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.5rem' }}>{c.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{c.body}</p>
                </div>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button className="btn btn-primary" onClick={() => onNavigateAuth('register', 'Teacher')}>
              Try Edvora Free
            </button>
          </div>
        </section>
      </main>

      <SiteFooter onNavigatePage={onNavigatePage} onNavigateAuth={onNavigateAuth} />
    </div>
  );
}
