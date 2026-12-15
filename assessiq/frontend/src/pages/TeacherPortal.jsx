import React, { useState } from 'react';
import { CLASS_ROSTER, INITIAL_COURSES, INITIAL_TASKS, TEACHER_SUBMISSIONS } from '../data/mockData';

const TEACHER_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'classes', label: 'My Classes', icon: '◈' },
  { id: 'assignments', label: 'Assignments & Exams', icon: '▤' },
  { id: 'submissions', label: 'Submissions', icon: '⇪' },
  { id: 'ai-grading', label: 'AI Grading', icon: '✦' },
  { id: 'grades', label: 'Grades & Feedback', icon: '✓' },
  { id: 'analytics', label: 'Analytics & Settings', icon: '◩' },
];

export default function TeacherPortal({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [submissions, setSubmissions] = useState(TEACHER_SUBMISSIONS);
  const [selectedSub, setSelectedSub] = useState(TEACHER_SUBMISSIONS[0]);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSaved, setReviewSaved] = useState('');
  const [roster, setRoster] = useState(CLASS_ROSTER);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');

  // Create Assignment/Exam & Rubric state
  const [taskTitle, setTaskTitle] = useState('Quiz 4: Queues');
  const [taskType, setTaskType] = useState('Quiz');
  const [taskCourse, setTaskCourse] = useState('Data Structures');
  const [taskDeadline, setTaskDeadline] = useState('25 Nov 2026');
  const [taskMarks, setTaskMarks] = useState(10);
  const [taskQuestion, setTaskQuestion] = useState('Explain how a queue works and give one use case.');
  const [rubric, setRubric] = useState([
    { name: 'Concept accuracy', marks: 4 },
    { name: 'Terminology', marks: 3 },
    { name: 'Completeness', marks: 3 },
  ]);
  const [taskPublished, setTaskPublished] = useState('');

  const handleApproveSubmission = (subId, override = false) => {
    setSubmissions((prev) => prev.map((s) => (s.id === subId ? { ...s, status: 'Reviewed' } : s)));
    setReviewSaved(override ? 'Override saved & marks published.' : 'Approved & marks published to student.');
  };

  return (
    <div className="sa-shell">
      {/* ElevenLabs-style Animated Sidebar */}
      <aside className={`sa-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: '0.25rem 0.4rem 1.25rem', gap: '0.35rem' }}>
            {!collapsed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden' }}>
                <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) invert(1)' }} />
                <span style={{ fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>Edvora</span>
              </div>
            ) : (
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
            {TEACHER_NAV.map((item) => (
              <button
                key={item.id}
                className={`sa-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                title={item.label}
                onClick={() => {
                  setActiveTab(item.id);
                  setReviewSaved('');
                  setTaskPublished('');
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
            <label title="Click to upload profile picture" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.82rem', flexShrink: 0, cursor: 'pointer', overflow: 'hidden' }}>
              {avatarUrl ? <img src={avatarUrl} alt="DP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'T'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) setAvatarUrl(URL.createObjectURL(f)); }} />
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
            style={{ width: '100%', background: 'var(--white)', color: 'var(--slate)', fontWeight: 700, fontSize: '0.88rem', padding: '0.55rem 0.75rem', borderRadius: '8px', justifyContent: collapsed ? 'center' : 'flex-start' }}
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
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Edvora &nbsp;/&nbsp; <strong style={{ color: 'var(--navy)' }}>Teacher Portal</strong>
          </div>
          <button className="btn btn-blue btn-sm" onClick={() => setActiveTab('classes')}>
            Assigned Classes Only
          </button>
        </header>

        <main key={activeTab} className="portal-content animate-fade-up">
          <div style={{ background: 'var(--navy)', color: 'var(--white)', borderRadius: '14px', padding: '1.5rem 1.75rem', marginBottom: '1.35rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: '#FFFFFF', textTransform: 'uppercase' }}>
              {TEACHER_NAV.find((n) => n.id === activeTab)?.label}
            </span>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem', color: '#FFFFFF' }}>
              {activeTab === 'dashboard' ? `Welcome back, ${user.name}` : TEACHER_NAV.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>Welcome back, {user.name}</h1>
              <div className="grid-4">
                {[
                  { label: 'Assigned Classes', val: INITIAL_COURSES.length },
                  { label: 'Pending Reviews', val: '18' },
                  { label: 'Integrity Alerts', val: '3' },
                  { label: 'Class Average', val: '72%' },
                ].map((kpi, i) => (
                  <div key={i} className="card card-hover">
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{kpi.label}</div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy)', marginTop: '0.2rem' }}>{kpi.val}</div>
                  </div>
                ))}
              </div>

              <div className="card">
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy)' }}>Recent Assignments &amp; Exams</h2>
                <table className="data-table">
                  <thead><tr><th>Task</th><th>Course</th><th>Submitted</th><th>Status</th></tr></thead>
                  <tbody>
                    {INITIAL_TASKS.map((t) => (
                      <tr key={t.id} style={{ cursor: 'pointer' }} onClick={() => setActiveTab('submissions')}>
                        <td style={{ fontWeight: 600 }}>{t.title}</td>
                        <td>{t.course}</td>
                        <td>{t.submittedCount}/{t.totalStudents}</td>
                        <td><span className="badge badge-blue">{t.reviewStatus}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. MY CLASSES (Assigned by Institution Admin) */}
          {activeTab === 'classes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>My Assigned Classes</h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Classes are created and assigned by your Institution Admin.</p>
              </div>
              <div className="grid-3">
                {INITIAL_COURSES.map((c) => (
                  <div key={c.id} className="card card-hover">
                    <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>{c.code}</span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{c.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.35rem 0 0.85rem' }}>
                      {c.studentsCount} students • {c.semester}
                    </p>
                    <button className="btn btn-blue btn-sm" onClick={() => setActiveTab('assignments')}>Create Assignment</button>
                  </div>
                ))}
              </div>

              <div className="card">
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--navy)' }}>Class Student Roster</h2>
                <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  <input placeholder="Student Name" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} style={{ flex: 1, minWidth: '180px' }} />
                  <input placeholder="University Email" value={newStudentEmail} onChange={(e) => setNewStudentEmail(e.target.value)} style={{ flex: 1, minWidth: '220px' }} />
                  <button
                    className="btn btn-blue btn-sm"
                    onClick={() => {
                      if (!newStudentName || !newStudentEmail) return;
                      setRoster((prev) => [...prev, { id: `r${prev.length + 1}`, name: newStudentName, email: newStudentEmail, uid: newStudentEmail.split('@')[0], course: 'Data Structures', status: 'Approved' }]);
                      setNewStudentName(''); setNewStudentEmail('');
                    }}
                  >
                    + Add Student
                  </button>
                </div>
                <table className="data-table">
                  <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {roster.map((r) => (
                      <tr key={r.id}>
                        <td style={{ fontWeight: 600 }}>{r.name}</td>
                        <td>{r.email}</td>
                        <td><span className={`badge ${r.status === 'Approved' ? 'badge-blue' : 'badge-gray'}`}>{r.status}</span></td>
                        <td>
                          {r.status !== 'Approved' && (
                            <button className="btn btn-blue btn-sm" onClick={() => setRoster((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x)))}>
                              Approve
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. ASSIGNMENTS & EXAMS */}
          {activeTab === 'assignments' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>Assignments &amp; Exams</h1>
              <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Create Task</h2>
                  <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Title" />
                  <div className="grid-2">
                    <select value={taskType} onChange={(e) => setTaskType(e.target.value)}>
                      <option>Quiz</option><option>Exam</option><option>Assignment</option><option>Lab</option>
                    </select>
                    <select value={taskCourse} onChange={(e) => setTaskCourse(e.target.value)}>
                      {INITIAL_COURSES.map((c) => <option key={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="grid-2">
                    <input value={taskDeadline} onChange={(e) => setTaskDeadline(e.target.value)} placeholder="Deadline" />
                    <input type="number" value={taskMarks} onChange={(e) => setTaskMarks(e.target.value)} placeholder="Total Marks" />
                  </div>
                  <textarea rows={3} value={taskQuestion} onChange={(e) => setTaskQuestion(e.target.value)} />
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Rubric</h2>
                    <button className="btn btn-outline btn-sm" onClick={() => setRubric([...rubric, { name: 'New criterion', marks: 2 }])}>+ Criterion</button>
                  </div>
                  {rubric.map((r, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: '0.5rem' }}>
                      <input value={r.name} onChange={(e) => { const c = [...rubric]; c[i].name = e.target.value; setRubric(c); }} />
                      <input type="number" value={r.marks} onChange={(e) => { const c = [...rubric]; c[i].marks = Number(e.target.value); setRubric(c); }} />
                    </div>
                  ))}
                  {taskPublished && <div className="badge badge-blue">{taskPublished}</div>}
                  <button className="btn btn-blue" onClick={() => setTaskPublished(`"${taskTitle}" published to ${taskCourse}!`)}>
                    Publish to {taskCourse}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4. SUBMISSIONS */}
          {activeTab === 'submissions' && (
            <div className="card">
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '0.85rem' }}>Student Submissions</h1>
              <table className="data-table">
                <thead><tr><th>Student ID</th><th>Name</th><th>Task</th><th>Mode</th><th>AI Score</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {submissions.map((s) => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 600 }}>{s.studentId}</td>
                      <td>{s.studentName}</td>
                      <td>{s.taskTitle}</td>
                      <td>{s.mode}</td>
                      <td>{s.aiScore}/{s.maxScore}</td>
                      <td><span className="badge badge-blue">{s.status}</span></td>
                      <td>
                        <button className="btn btn-blue btn-sm" onClick={() => { setSelectedSub(s); setActiveTab('ai-grading'); }}>
                          Grade with AI
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 5. AI GRADING & 6. GRADES & FEEDBACK */}
          {(activeTab === 'ai-grading' || activeTab === 'grades') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{selectedSub.taskTitle} &gt; {selectedSub.studentName}</div>
                  <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)' }}>
                    {activeTab === 'ai-grading' ? 'AI Grading & OCR Review' : 'Grades & Feedback'}: {selectedSub.studentId}
                  </h1>
                </div>
                <span className="badge badge-blue">{selectedSub.status}</span>
              </div>

              <div className="grid-3">
                <div className="card">
                  <strong style={{ display: 'block', marginBottom: '0.6rem' }}>Original Submission</strong>
                  <div style={{ background: 'var(--bg-light)', borderRadius: '8px', height: '200px', display: 'grid', placeItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    [{selectedSub.mode} preview]
                  </div>
                </div>
                <div className="card">
                  <strong style={{ display: 'block', marginBottom: '0.6rem' }}>Extracted Text (OCR)</strong>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {selectedSub.extractedSegments.map((seg, i) => (
                      <span key={i} className={seg.conf === 'med' ? 'ocr-med' : seg.conf === 'low' ? 'ocr-low' : ''}>{seg.text}</span>
                    ))}
                  </p>
                </div>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <strong>Marks &amp; Feedback</strong>
                  {selectedSub.criteria.map((c, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                      <span>{c.name}</span><strong>{c.got} / {c.max}</strong>
                    </div>
                  ))}
                  <input placeholder="Add feedback for student..." value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} />
                  {reviewSaved && <div className="badge badge-blue">{reviewSaved}</div>}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-blue btn-sm" style={{ flex: 1 }} onClick={() => handleApproveSubmission(selectedSub.id, false)}>
                      Approve &amp; Publish
                    </button>
                    <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => handleApproveSubmission(selectedSub.id, true)}>
                      Override
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. ANALYTICS & SETTINGS */}
          {activeTab === 'analytics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>Analytics &amp; Settings</h1>
              <div className="grid-2">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <strong>Performance by Topic</strong>
                  {[
                    { topic: 'Stacks', pct: 82 },
                    { topic: 'Big-O notation', pct: 48 },
                    { topic: 'Linked lists', pct: 55 },
                  ].map((t, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                        <span>{t.topic}</span><strong>{t.pct}%</strong>
                      </div>
                      <div className="progress-track"><div className="progress-fill" style={{ width: `${t.pct}%` }} /></div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <strong>Account Settings</strong>
                  <input defaultValue={user.name} placeholder="Full Name" />
                  <input defaultValue={user.uid} placeholder="University Email" />
                  <button className="btn btn-blue btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => alert('Profile updated!')}>
                    Save Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
