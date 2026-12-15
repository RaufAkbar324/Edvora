import React, { useEffect, useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function LandingPage({ onNavigatePage, onNavigateAuth }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [featuresVisible, setFeaturesVisible] = useState(false);
  const featuresRef = useRef(null);

  useEffect(() => {
    const el = featuresRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFeaturesVisible(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const faqs = [
    { q: 'Is the AI grade final?', a: 'No. Edvora only suggests marks and feedback. The teacher always reviews, edits if needed, and approves the final grade.' },
    { q: 'Do we need an LMS like Moodle or Canvas?', a: 'No. Teachers simply upload their student list (name and email), and Edvora handles class access automatically.' },
    { q: 'Can students submit handwritten answers?', a: 'Yes. Students can upload clear photos or PDFs of handwritten pages. Our OCR extracts the text with a confidence heatmap.' },
    { q: 'Is AI-content detection treated as proof?', a: 'No. AI-content probability and shared-error checks are shown strictly as signals for the teacher to review.' },
  ];

  return (
    <div style={{ background: 'var(--white)', minHeight: '100vh' }}>
      <SiteHeader currentPage="home" onNavigatePage={onNavigatePage} onNavigateAuth={onNavigateAuth} />

      {/* Deep Navy Split Hero (matching EssayGrader.ai) */}
      <section style={{ background: 'var(--navy)', color: 'var(--white)', padding: '4.5rem 1.5rem 5rem' }}>
        <div className="hero-grid animate-fade-up" style={{ maxWidth: '1200px', margin: '0 auto', gap: '3.5rem' }}>
          {/* Left Column */}
          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'var(--white)',
                marginBottom: '1rem',
              }}
            >
              BULK UPLOAD: GRADE AN ENTIRE CLASS AT ONCE
            </span>
            <h1 style={{ fontSize: '3.15rem', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.02em', marginBottom: '1.15rem', color: '#FFFFFF' }}>
              Less time grading, more time guiding
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', maxWidth: '470px', marginBottom: '2rem', lineHeight: 1.6 }}>
              Stay engaged with real-time grading progress updates while we handle the rest.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn btn-blue"
                style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem', borderRadius: '8px' }}
                onClick={() => onNavigateAuth('register', 'Teacher')}
              >
                Grade 100 submissions free
              </button>
              <button
                className="btn"
                style={{ padding: '0.85rem 1.4rem', fontSize: '0.95rem', borderRadius: '8px', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.28)' }}
                onClick={() => onNavigateAuth('login', 'Student')}
              >
                Log in
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image (Image1.jpg) */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/Image1.jpg"
              alt="Edvora Platform"
              className="animate-float"
              style={{
                width: '100%',
                maxWidth: '520px',
                borderRadius: '14px',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>
      </section>

      {/* Deep Navy Stats Bar */}
      <section style={{ background: 'var(--navy)', color: 'var(--white)', padding: '2.25rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', textAlign: 'center' }}>
          {[
            { num: '10x', label: 'Faster Rubric Grading' },
            { num: '3 Modes', label: 'Typed, Code & Handwritten' },
            { num: '100%', label: 'Teacher Final Control' },
            { num: '1-Click', label: 'Excel Mark Sheet Export' },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: '1.85rem', fontWeight: 800 }}>{s.num}</div>
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section ref={featuresRef} style={{ background: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--slate)' }}>Everything you need to grade &amp; protect integrity</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem' }}>Click any feature to explore how Edvora works.</p>
          </div>
          <div className="grid-3">
            {[
              { id: 'feat-essay', title: 'AI Essay Grading', desc: 'Mark long-form essays against your rubric with clear feedback.' },
              { id: 'feat-written', title: 'Written Answer Grading', desc: 'Semantic NLP grading that understands meaning, not just exact words.' },
              { id: 'feat-code', title: 'Programming Assignment Grading', desc: 'Evaluate code logic and detect AST code clones.' },
              { id: 'feat-exam', title: 'Exam Management', desc: 'Built-in class rosters, deadlines, and one-click Excel export.' },
              { id: 'feat-handwritten', title: 'Handwritten Answer Grading', desc: 'OCR extraction with confidence heatmaps for scanned pages.' },
              { id: 'feat-analytics', title: 'Analytics & Reports', desc: 'Spot weak topics, score distributions, and class misconceptions.' },
            ].map((f, idx) => (
              <div
                key={f.id}
                className="card feature-card-anim"
                style={{
                  cursor: 'pointer',
                  opacity: featuresVisible ? 1 : 0,
                  transform: featuresVisible ? 'translateY(0)' : 'translateY(28px)',
                  transition: `opacity 0.6s ease ${idx * 100}ms, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms, box-shadow 0.28s ease, border-color 0.28s ease`,
                }}
                onClick={() => onNavigatePage(f.id)}
              >
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.4rem' }}>{f.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{f.desc}</p>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--blue)' }}>
                  Learn more <span className="learn-more-arrow">→</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Strip (Electric Blue) */}
      <section style={{ background: 'var(--blue)', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--white)' }}>Built for every role in education</h2>
          </div>
          <div className="marquee-wrap">
            <div className="marquee-track">
              {[
                { id: 'sol-schools', icon: '❖', title: 'For Schools', desc: 'Fast setup with zero LMS required. Teachers upload their student list and start grading in minutes.' },
                { id: 'sol-universities', icon: '◫', title: 'For Universities', desc: 'Dedicated private space for departments with unified Excel mark sheet exports.' },
                { id: 'sol-teachers', icon: '⊞', title: 'For Teachers', desc: 'AI suggests marks and feedback against your rubric; you always decide the final mark.' },
                { id: 'sol-students', icon: '◎', title: 'For Students', desc: 'Submit typed, code, or handwritten work and get clear feedback and weak-topic tracking.' },
                { id: 'sol-schools', icon: '❖', title: 'For Schools', desc: 'Fast setup with zero LMS required. Teachers upload their student list and start grading in minutes.' },
                { id: 'sol-universities', icon: '◫', title: 'For Universities', desc: 'Dedicated private space for departments with unified Excel mark sheet exports.' },
                { id: 'sol-teachers', icon: '⊞', title: 'For Teachers', desc: 'AI suggests marks and feedback against your rubric; you always decide the final mark.' },
                { id: 'sol-students', icon: '◎', title: 'For Students', desc: 'Submit typed, code, or handwritten work and get clear feedback and weak-topic tracking.' },
              ].map((s, idx) => (
                <div
                  key={`${s.id}-${idx}`}
                  className="card card-hover"
                  style={{
                    width: '295px',
                    flexShrink: 0,
                    cursor: 'pointer',
                    background: 'var(--white)',
                    borderRadius: '16px',
                    padding: '1.65rem',
                    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.1)',
                    border: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                  onClick={() => onNavigatePage(s.id)}
                >
                  <div>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #2563EB, #172554)',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '1.15rem',
                        marginBottom: '1rem',
                      }}
                    >
                      {s.icon && '❖'}
                    </div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '0.45rem' }}>{s.title}</h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '1rem' }}>{s.desc}</p>
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--blue)' }}>Explore →</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section style={{ background: 'var(--bg-light)', borderTop: '1px solid var(--border)' }}>
        <div className="landing-section" style={{ maxWidth: '820px' }}>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--slate)', textAlign: 'center', marginBottom: '2rem' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((item, i) => (
              <div
                key={i}
                className="card"
                style={{ cursor: 'pointer', background: 'var(--border)', padding: 0, overflow: 'hidden' }}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, color: 'var(--navy)', padding: '1.1rem 1.35rem' }}>
                  <span>{item.q}</span>
                  <span>{openFaq === i ? '−' : '+'}</span>
                </div>
                <div className={`faq-answer-wrap ${openFaq === i ? 'open' : ''}`}>
                  <div className="faq-answer-box">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA (Deep Navy #172554) */}
      <section style={{ background: 'var(--navy)', color: 'var(--white)', padding: '3.5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--white)' }}>Ready to grade smarter?</h2>
          <p style={{ color: '#CBD5E1', marginBottom: '1.5rem' }}>
            Create your class roster, upload your first rubric, and experience human-in-the-loop grading.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-blue" style={{ borderRadius: '999px', padding: '0.75rem 1.6rem' }} onClick={() => onNavigateAuth('register', 'Teacher')}>
              Sign up for free
            </button>
            <button className="btn btn-outline" style={{ borderRadius: '999px', padding: '0.75rem 1.5rem' }} onClick={() => onNavigatePage('about-contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <SiteFooter onNavigatePage={onNavigatePage} onNavigateAuth={onNavigateAuth} />
    </div>
  );
}
