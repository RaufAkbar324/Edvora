import React, { useState } from 'react';
import { INITIAL_COURSES, INITIAL_TASKS, STUDENT_RESULT } from '../data/mockData';

const STUDENT_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'classes', label: 'My Classes', icon: '◈' },
  { id: 'assignments', label: 'Assignments', icon: '▤' },
  { id: 'exams', label: 'Exams & Quizzes', icon: '◷' },
  { id: 'submissions', label: 'Submissions', icon: '⇪' },
  { id: 'grades', label: 'Grades & Feedback', icon: '✓' },
];

export default function StudentPortal({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [selectedTask, setSelectedTask] = useState(INITIAL_TASKS[0]);
  const [submitMode, setSubmitMode] = useState('scan'); // 'typed' | 'code' | 'scan'
  const [typedAnswer, setTypedAnswer] = useState('');
  const [codeAnswer, setCodeAnswer] = useState('// Write or paste your code here\n');
  const [uploadedFiles, setUploadedFiles] = useState(['page1.jpg', 'page2.jpg']);
  const [submitMessage, setSubmitMessage] = useState('');
  const [approvalRequested, setApprovalRequested] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  if (user.rosterStatus && user.rosterStatus !== 'Approved') {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <div className="card animate-fade-up" style={{ maxWidth: '500px', textAlign: 'center', padding: '2.25rem' }}>
          <span className="badge badge-blue" style={{ marginBottom: '0.85rem' }}>Class Roster Check</span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '0.5rem' }}>
            {user.rosterStatus === 'Pending Approval' ? 'Awaiting Teacher Approval' : 'Not on Class List'}
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            Your ID (<strong>{user.uid}</strong>) is not yet approved on the class roster. Once approved, you can enter your classes and submit work.
          </p>
          {approvalRequested ? (
            <div className="badge badge-blue" style={{ padding: '0.55rem 0.9rem' }}>Approval request sent ✓</div>
          ) : (
            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center' }}>
              <button className="btn btn-blue" onClick={() => setApprovalRequested(true)}>Request Approval</button>
              <button className="btn btn-outline" onClick={onLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const handleFileChange = (e) => {
    const names = Array.from(e.target.files || []).map((f) => f.name);
    if (names.length > 0) setUploadedFiles((prev) => [...prev, ...names]);
  };

  return (
    <div className="sa-shell">
      {/* ElevenLabs-style Animated Sidebar */}
      <aside className={`sa-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: '0.25rem 0.4rem 1.25rem', gap: '0.35rem' }}>
            {!collapsed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden' }}>
                <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) invert(1)' }} />
                <span style={{ fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>Edvora</span>
              </div>
            )}
            {collapsed && (
              <img
                src="/Edvora.png"
                alt="Edvora"
                onClick={() => setCollapsed(false)}
                title="Expand sidebar"
                style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, cursor: 'pointer', filter: 'brightness(0) invert(1)' }}
              />
            )}
            {!collapsed && (
              <button
                onClick={() => setCollapsed(true)}
                title="Collapse sidebar"
                style={{ color: '#CBD5E1', fontSize: '1rem', padding: '0.25rem 0.45rem', borderRadius: '6px', background: 'rgba(255,255,255,0.08)' }}
              >
                ‹
              </button>
            )}
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {STUDENT_NAV.map((item) => (
              <button
                key={item.id}
                className={`sa-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                title={item.label}
                onClick={() => {
                  setActiveTab(item.id);
                  setSubmitMessage('');
                }}
              >
                <span style={{ fontSize: '1rem', width: '20px', textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.35rem 0.4rem' }}>
            <label
              title="Click to upload profile picture"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.14)',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: '0.82rem',
                flexShrink: 0,
                cursor: 'pointer',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.28)',
              }}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="DP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                'S'
              )}
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setAvatarUrl(URL.createObjectURL(file));
                }}
              />
            </label>
            {!collapsed && (
              <div style={{ fontSize: '0.8rem', overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, color: '#fff' }}>{user.name}</div>
                <div style={{ color: '#94A3B8', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.uid}</div>
              </div>
            )}
          </div>
          <button
            className="btn"
            style={{
              width: '100%',
              background: 'var(--white)',
              color: 'var(--slate)',
              fontWeight: 700,
              fontSize: '0.88rem',
              padding: '0.55rem 0.75rem',
              borderRadius: '8px',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
            onClick={onLogout}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="portal-main" style={{ flex: 1 }}>
        <header className="portal-topbar">
          <div style={{ fontSize: '0.88rem', color: 'var(--slate)' }}>
            Edvora &nbsp;/&nbsp; <strong style={{ color: 'var(--navy)' }}>Student Portal</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.85rem', color: 'var(--navy)', fontWeight: 600 }}>
            <span>{user.name}</span>
            <span style={{ color: '#94A3B8' }}>|</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{user.uid}</span>
          </div>
        </header>

        <main key={activeTab} className="portal-content animate-fade-up">
          {/* Visually Appealing Section Header Banner */}
          <div
            style={{
              background: 'var(--navy)',
              color: 'var(--white)',
              borderRadius: '14px',
              padding: '1.5rem 1.75rem',
              marginBottom: '1.35rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: '#FFFFFF', textTransform: 'uppercase' }}>
                {STUDENT_NAV.find((n) => n.id === activeTab)?.label}
              </span>
              <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem', color: '#FFFFFF' }}>
                {activeTab === 'dashboard' && `Welcome back, ${user.name}`}
                {activeTab === 'classes' && 'My Enrolled Classes'}
                {activeTab === 'assignments' && 'Assignments'}
                {activeTab === 'exams' && 'Exams & Quizzes'}
                {activeTab === 'submissions' && 'Submit Your Work'}
                {activeTab === 'grades' && 'Grades & Feedback'}
              </h1>
            </div>
          </div>

          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="grid-3">
                <div className="card card-hover">
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Upcoming Assignments</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--navy)', marginTop: '0.25rem' }}>2</div>
                </div>
                <div className="card card-hover">
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Submitted</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--navy)', marginTop: '0.25rem' }}>1</div>
                </div>
                <div className="card card-hover">
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Latest Approved Grade</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--blue)', marginTop: '0.25rem' }}>
                    {STUDENT_RESULT.total} / {STUDENT_RESULT.maxTotal}
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy)' }}>Upcoming Deadlines &amp; Exams</h2>
                <table className="data-table">
                  <thead><tr><th>Title</th><th>Course</th><th>Type</th><th>Deadline</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {INITIAL_TASKS.map((t) => (
                      <tr key={t.id}>
                        <td style={{ fontWeight: 600 }}>{t.title}</td>
                        <td>{t.course}</td>
                        <td><span className="badge badge-gray">{t.type}</span></td>
                        <td>{t.deadline}</td>
                        <td><span className="badge badge-blue">{t.status}</span></td>
                        <td>
                          <button
                            className="btn btn-blue btn-sm"
                            onClick={() => {
                              setSelectedTask(t);
                              setActiveTab(t.status === 'Graded' ? 'grades' : 'submissions');
                            }}
                          >
                            {t.status === 'Graded' ? 'View Grade' : 'Open'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. MY CLASSES */}
          {activeTab === 'classes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="grid-3">
                {INITIAL_COURSES.map((c) => (
                  <div key={c.id} className="card card-hover">
                    <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>{c.code}</span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{c.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.35rem 0 0.85rem' }}>
                      Teacher: Ms. Nergis Abbasi • {c.semester}
                    </p>
                    <button className="btn btn-outline btn-sm" onClick={() => setActiveTab('assignments')}>View Assignments</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. ASSIGNMENTS & 4. EXAMS & QUIZZES */}
          {(activeTab === 'assignments' || activeTab === 'exams') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="grid-3">
                {INITIAL_TASKS.filter((t) => (activeTab === 'exams' ? t.type === 'Quiz' || t.type === 'Exam' : true)).map((t) => (
                  <div key={t.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span className="badge badge-blue">{t.course}</span>
                        <span className="badge badge-gray">{t.deadline}</span>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>{t.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{t.question}</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.totalMarks} marks</span>
                      <button className="btn btn-blue btn-sm" onClick={() => { setSelectedTask(t); setActiveTab('submissions'); }}>
                        Submit Work
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. SUBMISSIONS */}
          {activeTab === 'submissions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 600 }}>{selectedTask.course} &gt; {selectedTask.title}</div>
                <span className="badge badge-blue">{selectedTask.deadline}</span>
              </div>

              <div className="card">
                <strong style={{ display: 'block', marginBottom: '0.3rem' }}>Instructions</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{selectedTask.question}</p>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem' }}>
                {[
                  { id: 'typed', label: 'Type Answer' },
                  { id: 'code', label: 'Code File' },
                  { id: 'scan', label: 'Upload PDF / DOCX / Images' },
                ].map((m) => (
                  <button key={m.id} className={`btn btn-sm ${submitMode === m.id ? 'btn-blue' : 'btn-outline'}`} onClick={() => setSubmitMode(m.id)}>
                    {m.label}
                  </button>
                ))}
              </div>

              {submitMode === 'typed' && (
                <div className="card">
                  <textarea rows={7} placeholder="Type your answer here..." value={typedAnswer} onChange={(e) => setTypedAnswer(e.target.value)} style={{ width: '100%' }} />
                </div>
              )}

              {submitMode === 'code' && (
                <div className="card">
                  <textarea rows={8} className="mono" value={codeAnswer} onChange={(e) => setCodeAnswer(e.target.value)} style={{ width: '100%', background: '#0F172A', color: '#E2E8F0' }} />
                </div>
              )}

              {submitMode === 'scan' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="dropzone">
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Drag and drop PDF, DOCX, or handwritten photos</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>JPG, PNG, PDF, DOCX up to 10 MB each</p>
                    <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                      Browse files
                      <input type="file" multiple accept=".jpg,.jpeg,.png,.pdf,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
                    </label>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {uploadedFiles.map((f, i) => (
                      <div key={i} className="card" style={{ padding: '0.75rem 1rem' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{f}</div>
                        <span className="badge badge-blue">Uploaded</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {submitMessage && <div className="badge badge-blue" style={{ padding: '0.6rem 0.9rem', alignSelf: 'flex-start' }}>{submitMessage}</div>}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button className="btn btn-outline" onClick={() => setSubmitMessage('Draft saved.')}>Save Draft</button>
                <button className="btn btn-blue" onClick={() => setSubmitMessage('Submitted! AI grading & teacher review queued.')}>Submit</button>
              </div>
            </div>
          )}

          {/* 6. GRADES & FEEDBACK */}
          {activeTab === 'grades' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 600 }}>{STUDENT_RESULT.course} &gt; {STUDENT_RESULT.taskTitle}</div>
                <span className="badge badge-blue">{STUDENT_RESULT.approvedBy}</span>
              </div>

              <div className="grid-2" style={{ gridTemplateColumns: '0.9fr 1.6fr' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Final Approved Score</span>
                  <div style={{ fontSize: '2.75rem', fontWeight: 800, color: 'var(--blue)', margin: '0.25rem 0' }}>
                    {STUDENT_RESULT.total} / {STUDENT_RESULT.maxTotal}
                  </div>
                </div>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <strong>Breakdown by Criterion</strong>
                  {STUDENT_RESULT.breakdown.map((b, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                        <span>{b.name}</span><strong>{b.got} / {b.max}</strong>
                      </div>
                      <div className="progress-track"><div className="progress-fill" style={{ width: `${(b.got / b.max) * 100}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid-2">
                <div className="card">
                  <strong style={{ display: 'block', marginBottom: '0.4rem' }}>Teacher Comment</strong>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{STUDENT_RESULT.teacherComment}</p>
                </div>
                <div className="card">
                  <strong style={{ display: 'block', marginBottom: '0.4rem' }}>Areas Needing Improvement</strong>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {STUDENT_RESULT.topicsToRevise.map((t, i) => <span key={i} className="badge badge-blue">{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
