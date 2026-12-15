import React, { useState, useRef, useEffect } from 'react';
import { PORTAL_DEMO_DATA as D } from '../data/siteData.js';
import { BrandWordmark, Ic } from '../components/Icons.jsx';

/* ============================================================
   API HELPER (falls back to demo data when backend is offline)
   ============================================================ */
const API = import.meta.env.VITE_API || 'http://localhost:5000/api';
const call = async (path, method = 'GET', body) => {
  try {
    const r = await fetch(API + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + (localStorage.getItem('aiq_token') || ''),
      },
      body: body && JSON.stringify(body),
    });
    const d = await r.json();
    return r.ok ? d : { error: d.error || 'Something went wrong' };
  } catch {
    return null;
  }
};

/* ============================================================
   SMALL REUSABLE PORTAL COMPONENTS
   ============================================================ */
function Badge({ children, variant = 'blue', dot = false }) {
  return <span className={`badge ${variant}${dot ? ' dot' : ''}`}>{children}</span>;
}

function TaskTypeBadge({ type }) {
  const map = { Quiz: 'purple', Lab: 'cyan', Assignment: 'blue' };
  return <Badge variant={map[type] || 'gray'}>{type}</Badge>;
}

function StatusBadge({ status }) {
  const map = {
    'ai-graded': ['AI-Graded', 'warn'],
    flagged: ['Flagged', 'bad'],
    reviewed: ['Reviewed', 'ok'],
    open: ['Open', 'blue'],
    graded: ['Graded', 'ok'],
    pending: ['Pending', 'gray'],
  };
  const [label, variant] = map[status] || [status, 'gray'];
  return <Badge variant={variant} dot>{label}</Badge>;
}

function DueBadge({ days }) {
  if (days < 0) return <Badge variant="gray">Closed</Badge>;
  if (days === 0) return <Badge variant="bad" dot>Due today</Badge>;
  if (days <= 2) return <Badge variant="warn" dot>Due in {days}d</Badge>;
  return <Badge variant="blue">Due in {days} days</Badge>;
}

function ProgressBar({ value, max = 100, variant }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const cls = variant || (pct < 50 ? 'bad' : pct < 70 ? 'warn' : 'green');
  return (
    <div className="progress-track">
      <div className={`progress-fill ${cls}`} style={{ width: pct + '%' }} />
    </div>
  );
}

function ProgressRow({ label, value, max = 100 }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const variant = pct < 50 ? 'bad' : pct < 70 ? 'warn' : 'green';
  return (
    <div style={{ marginBottom: 14 }}>
      <div className="progress-label-row">
        <span className="progress-label">{label}</span>
        <span className="progress-value">
          {value}
          {typeof max === 'number' && max !== 100 ? ` / ${max}` : '%'}
        </span>
      </div>
      <ProgressBar value={value} max={max} variant={variant} />
    </div>
  );
}

/* ============================================================
   SVG CHARTS
   ============================================================ */
function BarChart({ data, labels }) {
  const max = Math.max(...data, 1);
  const W = 320;
  const H = 160;
  const barW = 40;
  const gap = (W - 20 - data.length * barW) / (data.length - 1 || 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: 'visible' }}>
      {data.map((v, i) => {
        const x = 10 + i * (barW + gap);
        const barH = Math.max(4, (v / max) * 110);
        const y = 125 - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx={10} fill={i % 2 === 0 ? '#9747ff' : '#2baeff'} />
            <text x={x + barW / 2} y={148} textAnchor="middle" fontSize="10" fill="#7a7a7a">
              {labels[i]}
            </text>
            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#000000">
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LineChart({ data, labels }) {
  const max = Math.max(...data);
  const minVal = Math.min(...data) - 5;
  const range = max - minVal || 1;
  const W = 340;
  const H = 140;
  const padL = 30;
  const padR = 10;
  const padT = 15;
  const padB = 30;
  const iW = W - padL - padR;
  const iH = H - padT - padB;
  const pts = data.map((v, i) => [
    padL + (i / (data.length - 1)) * iW,
    padT + (1 - (v - minVal) / range) * iH,
  ]);
  const pathD = pts.map((p, i) => (i === 0 ? 'M' : 'L') + `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaD = pathD + ` L${pts.at(-1)[0].toFixed(1)},${padT + iH} L${padL},${padT + iH} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="codioLineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9747ff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#9747ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
        <line
          key={i}
          x1={padL}
          x2={W - padR}
          y1={padT + t * iH}
          y2={padT + t * iH}
          stroke="#d9d9d9"
          strokeWidth="1"
          strokeDasharray={i === 0 ? '0' : '4 3'}
        />
      ))}
      <path d={areaD} fill="url(#codioLineGrad)" />
      <path d={pathD} fill="none" stroke="#9747ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="4.5" fill="#fff" stroke="#000000" strokeWidth="2.5" />
          {labels && (
            <text x={p[0]} y={H - 6} textAnchor="middle" fontSize="9.5" fill="#7a7a7a">
              {labels[i]}
            </text>
          )}
          <title>{data[i]}%</title>
        </g>
      ))}
    </svg>
  );
}

function RingChart({ value, max, label }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const pct = value / max;
  return (
    <div style={{ textAlign: 'center' }}>
      <svg viewBox="0 0 140 140" width="150" style={{ overflow: 'visible' }}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="#ffffff" strokeWidth="12" />
        <circle
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke="#9747ff"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`}
          transform="rotate(-90 70 70)"
        />
        <text x="70" y="66" textAnchor="middle" fontSize="26" fontWeight="700" fill="#000000">
          {value}
        </text>
        <text x="70" y="82" textAnchor="middle" fontSize="11" fill="#7a7a7a">
          of {max}
        </text>
      </svg>
      {label && <div className="ring-label">{label}</div>}
    </div>
  );
}

/* ============================================================
   AUTH PAGE (Supports Student, Teacher & Admin Roles per UML)
   ============================================================ */
export function AuthPage({ initialRole = 'student', onAuth, onBackHome }) {
  const [role, setRole] = useState(initialRole);
  useEffect(() => {
    setRole(initialRole);
  }, [initialRole]);

  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', uid: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const tryDemo = () => {
    const demoUser =
      role === 'teacher'
        ? { name: 'Ms. Nergis Gulzar Abbasi', uid: 'T-001', role: 'teacher' }
        : role === 'admin'
          ? { name: 'System Administrator', uid: 'A-001', role: 'admin' }
          : { name: 'Muhammad Umar', uid: '23-Arid-571', role: 'student' };
    onAuth(demoUser);
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    const r = await call(isRegister ? '/auth/register' : '/auth/login', 'POST', { ...form, role });
    setLoading(false);
    if (!r) return setErr('Server is offline. Use "Try Demo" to explore with sample data.');
    if (r.error) return setErr(r.error);
    localStorage.setItem('aiq_token', r.token);
    onAuth(r.user);
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
            <button onClick={onBackHome} aria-label="Back to Edvora Home">
              <BrandWordmark dark size="lg" />
            </button>
            <button className="btn-pill sm gray" onClick={onBackHome}>
              <Ic n="arrowLeft" size={14} /> Home
            </button>
          </div>

          <h1>
            AI-Assisted Hybrid Assessment.
            <br />
            <span style={{ color: '#9747ff' }}>Teacher Always in Control.</span>
          </h1>
          <p className="sub">
            Unified Student, Teacher, and Admin portals backed by PaddleOCR, SBERT semantic grading,
            AST clone detection, and shared-error integrity analysis.
          </p>

          <div className="auth-features">
            {[
              { icon: 'student', title: 'Student Portal', desc: 'Tasks, Typed/Code/Handwritten submission, Results & Progress.' },
              { icon: 'teacher', title: 'Teacher Portal', desc: 'Create Task + AI Rubric, OCR Review, Integrity & Analytics.' },
              { icon: 'users', title: 'Admin Portal', desc: 'Manage Users (Student/Teacher/Admin) and Courses.' },
              { icon: 'shield', title: 'Integrity Engine', desc: 'AI-Content probability, TF-IDF, AST clones & shared errors.' },
            ].map((f) => (
              <div className="auth-feature" key={f.title}>
                <div className="auth-feature-icon">
                  <Ic n={f.icon} size={17} />
                </div>
                <div className="auth-feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 13, color: '#7a7a7a', marginTop: 28 }}>
          Muhammad Umar (23-Arid-571) · Muhammad Rauf Akbar (23-Arid-561) · Muhammad Jawad (23-Arid-558)
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <BrandWordmark />
            <button className="btn-pill sm gray" onClick={onBackHome}>
              Back
            </button>
          </div>

          <div className="auth-card-header">
            <h2>{isRegister ? 'Create account' : 'Sign in to Edvora'}</h2>
            <p>{isRegister ? 'Register a new user account.' : 'Select your role (Student, Teacher, or Admin).'}</p>
          </div>

          <div className="role-selector" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {['student', 'teacher', 'admin'].map((r) => (
              <label className="role-option" key={r}>
                <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
                <span className="role-label">
                  <Ic n={r === 'student' ? 'student' : r === 'teacher' ? 'teacher' : 'users'} size={15} />
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </span>
              </label>
            ))}
          </div>

          <form onSubmit={submit}>
            {isRegister && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="pill-input" type="text" placeholder="Muhammad Umar" value={form.name} onChange={set('name')} required />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">University ID or Email</label>
              <input
                className="pill-input"
                type="text"
                placeholder={role === 'teacher' ? 'T-001' : role === 'admin' ? 'A-001' : '23-Arid-571'}
                value={form.uid}
                onChange={set('uid')}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="pill-input" type="password" placeholder="••••••••" value={form.password} onChange={set('password')} required />
            </div>

            {err && (
              <div className="error-msg">
                <Ic n="warn" size={15} />
                {err}
              </div>
            )}

            <button type="submit" className="btn-pill lg black" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Signing in…' : isRegister ? 'Create account' : 'Sign in'}
            </button>

            <div className="auth-divider">or</div>

            <button type="button" className="btn-pill lg sky" style={{ width: '100%' }} onClick={tryDemo}>
              Try the demo as {role}
            </button>
          </form>

          <div className="auth-switch">
            {isRegister ? 'Already have an account?' : 'New to Edvora?'}{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsRegister(!isRegister);
              }}
            >
              {isRegister ? 'Sign in' : 'Create account'}
            </a>
          </div>

          <div style={{ marginTop: 18, padding: 14, background: '#ffffff', borderRadius: 14, fontSize: 13, color: '#434343' }}>
            <strong style={{ color: '#9747ff' }}>Demo credentials</strong>
            <br />
            Student: <code>23-Arid-571</code> · Teacher: <code>T-001</code> · Admin: <code>A-001</code>
            <br />
            Password: <code>password</code>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   AUTHENTICATED PORTAL SHELL (Student, Teacher & Admin)
   ============================================================ */
export const NAV_ITEMS = {
  student: [
    ['dash', 'Dashboard', 'home'],
    ['tasks', 'My Tasks', 'list'],
    ['submit', 'Submit Work', 'upload'],
    ['results', 'Results', 'star'],
    ['progress', 'Progress', 'chart'],
  ],
  teacher: [
    ['dash', 'Dashboard', 'home'],
    ['create', 'Create Task', 'plus'],
    ['review', 'Submissions', 'inbox'],
    ['integrity', 'Integrity', 'shield'],
    ['analytics', 'Analytics', 'chart'],
  ],
  admin: [
    ['dash', 'Overview', 'home'],
    ['users', 'Manage Users', 'users'],
    ['courses', 'Manage Courses', 'list'],
  ],
};

const PAGE_TITLES = {
  dash: 'Dashboard',
  tasks: 'My Tasks',
  submit: 'Submit Work',
  results: 'Results',
  progress: 'Progress',
  create: 'Create Task',
  review: 'Submissions',
  integrity: 'Integrity Check',
  analytics: 'Analytics',
  users: 'Manage Users',
  courses: 'Manage Courses',
};

export function PortalShell({ user, children, page, setPage, onLogout, onVisitSite }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const nav = NAV_ITEMS[user.role];
  const initials = user.name ? user.name.split(' ').map((w) => w[0]).slice(0, 2).join('') : '?';

  return (
    <div className="shell">
      {sidebarOpen && <div className="sidebar-overlay active" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar${sidebarOpen ? ' open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-logo">
          <BrandWordmark dark />
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">{user.role} Portal</div>
          {nav.map(([k, label, icon]) => (
            <button
              key={k}
              className={`nav-item${page === k ? ' active' : ''}`}
              onClick={() => {
                setPage(k);
                setSidebarOpen(false);
              }}
              aria-current={page === k ? 'page' : undefined}
            >
              <Ic n={icon} size={17} />
              {label}
            </button>
          ))}

          <div className="nav-section-label">System</div>
          <button className="nav-item" onClick={onVisitSite}>
            <Ic n="eye" size={17} />
            Public Website
          </button>
          <button className="nav-item" onClick={onLogout}>
            <Ic n="logout" size={17} />
            Log out
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{initials}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name}</div>
              <div className="sidebar-user-role">
                {user.uid} · {user.role}
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="main-content">
        <header className="main-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="hamburger" onClick={() => setSidebarOpen((o) => !o)} aria-label="Open menu">
              <Ic n={sidebarOpen ? 'close' : 'menu'} size={18} />
            </button>
            <span className="topbar-title">{PAGE_TITLES[page]}</span>
          </div>
          <div className="topbar-actions">
            <button className="btn sm" onClick={onVisitSite}>
              Site Home
            </button>
            <button className="topbar-notification" aria-label="Notifications">
              <Ic n="bell" size={16} />
              <span className="notif-dot" />
            </button>
            <div className="sidebar-avatar">{initials}</div>
          </div>
        </header>

        <main className="main-body">{children}</main>
      </div>
    </div>
  );
}

/* ============================================================
   STUDENT PORTAL PAGES (viewAssignedTasks, submitWork, viewResults, viewProgress)
   ============================================================ */
export function StudentDash({ go, user }) {
  const open = D.tasks.filter((t) => t.status === 'open');
  return (
    <>
      <div className="welcome-hero">
        <div className="welcome-eyebrow">Student Portal · {user.uid}</div>
        <h1>Welcome back, {user.name.split(' ')[0]}</h1>
        <p>
          You have <strong>{open.length} open tasks</strong> across your enrolled courses. Submit
          typed answers, code files, or handwritten page scans before the deadline.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn-pill md sky" onClick={() => go('submit')}>
            <Ic n="upload" size={15} /> Submit Work
          </button>
          <button className="btn-pill md purple" onClick={() => go('tasks')}>
            View Assigned Tasks
          </button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'list', label: 'Open Tasks', value: open.length, variant: 'sky' },
          { icon: 'star', label: 'Average Score', value: '80%', variant: 'purple' },
          { icon: 'check', label: 'Submitted', value: '12', variant: 'cyan' },
          { icon: 'clock', label: 'Next Deadline', value: '2 days', variant: 'black' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid g21" style={{ marginBottom: 18 }}>
        <div className="card">
          <h2>Upcoming Deadlines</h2>
          {open.map((t) => (
            <div className="list-row" key={t.id}>
              <div>
                <div style={{ fontWeight: 600 }}>{t.title}</div>
                <div style={{ fontSize: 13, color: '#7a7a7a' }}>
                  {t.course} · {t.marks} marks
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <DueBadge days={t.due} />
                <button className="btn sm pri" onClick={() => go('submit')}>
                  Submit
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h2 style={{ alignSelf: 'flex-start' }}>Latest FinalResult</h2>
          <RingChart value={8} max={10} label="Quiz 3: Stacks" />
          <div style={{ marginTop: 8 }}>
            <Badge variant="ok">Approved by teacher</Badge>
          </div>
          <button className="btn sm ghost-blue" style={{ marginTop: 14 }} onClick={() => go('results')}>
            View full feedback
          </button>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Performance Over Time</h2>
          <LineChart data={D.trend} labels={D.trendLabels} />
        </div>
        <div className="card">
          <h2>Topics to Revise</h2>
          {D.topics.slice(2).map(([t, v]) => (
            <ProgressRow key={t} label={t} value={v} />
          ))}
        </div>
      </div>
    </>
  );
}

export function StudentTasks({ go }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Quiz', 'Assignment', 'Lab'];
  const list = D.tasks.filter((t) => filter === 'All' || t.type === filter);

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Assigned Tasks</h1>
          <div style={{ color: '#7a7a7a', fontSize: 14 }}>
            {D.tasks.length} tasks · {D.tasks.filter((t) => t.status === 'open').length} open
          </div>
        </div>
      </div>

      <div className="tab-bar">
        {filters.map((f) => (
          <button key={f} className={`tab-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="grid g3">
        {list.map((t) => (
          <div className="task-card" key={t.id}>
            <div className="task-card-header">
              <TaskTypeBadge type={t.type} />
              <DueBadge days={t.due} />
            </div>
            <div>
              <div className="task-title">{t.title}</div>
              <div className="task-meta" style={{ marginTop: 6 }}>
                <Ic n="list" size={13} /> {t.course} · <Ic n="star" size={13} /> {t.marks} marks
              </div>
            </div>
            <div className="task-card-footer">
              <StatusBadge status={t.status} />
              {t.status === 'open' ? (
                <button className="btn sm pri" onClick={() => go('submit')}>
                  Submit <Ic n="upload" size={13} />
                </button>
              ) : (
                <button className="btn sm ghost-blue" onClick={() => go('results')}>
                  View Result
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function StudentSubmit({ toast }) {
  const [mode, setMode] = useState('type');
  const [text, setText] = useState('');
  const [files, setFiles] = useState([]);
  const [over, setOver] = useState(false);
  const fileRef = useRef();

  const addFiles = (fl) =>
    setFiles((x) => [
      ...x,
      ...[...fl]
        .filter((f) => f.size < 10e6)
        .map((f) => ({
          name: f.name,
          preview: f.type.startsWith('image') ? URL.createObjectURL(f) : null,
        })),
    ]);

  const send = async () => {
    const r = await call('/submissions', 'POST', { task: 1, mode, text, files: files.map((f) => f.name) });
    toast(
      r && r.error
        ? r.error
        : 'Submitted to AI Processing Pipeline (OCR + SBERT + Integrity)! You can resubmit until deadline.',
      'success'
    );
  };

  const modes = [
    { key: 'type', label: 'Type Answer', icon: 'type' },
    { key: 'code', label: 'Upload Code', icon: 'code' },
    { key: 'scan', label: 'Handwritten Scan', icon: 'scan' },
  ];

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Data Structures &rsaquo; Quiz 4</div>
          <h1>Submit Your Work</h1>
        </div>
        <DueBadge days={2} />
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Ic n="info" size={18} />
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Instructions</h3>
            <p style={{ color: '#434343', fontSize: 14 }}>
              Explain how a queue works and give one use case. Submit typed text, source code, or
              handwritten scans (PaddleOCR will extract your text for semantic grading). You may
              resubmit anytime before the deadline.
            </p>
          </div>
        </div>
      </div>

      <div className="grid g21">
        <div>
          <div className="submit-mode-selector">
            {modes.map((m) => (
              <button key={m.key} className={`submit-mode-btn${mode === m.key ? ' active' : ''}`} onClick={() => setMode(m.key)}>
                <div className="mode-icon">
                  <Ic n={m.icon} size={18} />
                </div>
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          {mode === 'type' && (
            <textarea rows={10} placeholder="Write your answer here…" value={text} onChange={(e) => setText(e.target.value)} />
          )}

          {mode === 'code' && (
            <textarea rows={10} className="code-area" placeholder="# Paste your code here…" value={text} onChange={(e) => setText(e.target.value)} />
          )}

          {mode === 'scan' && (
            <div>
              <div
                className={`dropzone${over ? ' over' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(true);
                }}
                onDragLeave={() => setOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setOver(false);
                  addFiles(e.dataTransfer.files);
                }}
                onClick={() => fileRef.current?.click()}
              >
                <div className="drop-icon">
                  <Ic n="scan" size={24} />
                </div>
                <h3>Drag &amp; drop handwritten scans here</h3>
                <p style={{ color: '#7a7a7a', fontSize: 14 }}>JPG, PNG or PDF, up to 10 MB each</p>
                <button className="btn sm pri" style={{ marginTop: 14 }} type="button">
                  Browse files
                </button>
                <input ref={fileRef} type="file" multiple hidden accept="image/*,.pdf" onChange={(e) => addFiles(e.target.files)} />
              </div>

              {files.length > 0 && (
                <div className="file-thumbs">
                  {files.map((f, i) => (
                    <div className="file-thumb" key={i}>
                      {f.preview ? (
                        <img src={f.preview} alt={f.name} />
                      ) : (
                        <div style={{ height: 74, display: 'grid', placeItems: 'center' }}>
                          <Ic n="scan" size={24} />
                        </div>
                      )}
                      <div className="file-thumb-info">
                        <div className="file-thumb-name">{f.name}</div>
                        <Badge variant="ok">Ready</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 14 }}>
            <button className="btn" onClick={() => toast('Draft saved', 'default')}>
              Save Draft
            </button>
            <button className="btn pri" onClick={send}>
              <Ic n="upload" size={15} /> Submit &amp; Run AI Pipeline
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Rubric Criteria</h2>
          <p style={{ fontSize: 13.5, color: '#7a7a7a', marginBottom: 14 }}>
            SBERT Semantic Grader evaluates your answer against these weighted criteria.
          </p>
          {[
            ['Concept accuracy', 4],
            ['Terminology', 3],
            ['Completeness', 3],
          ].map(([name, max]) => (
            <div key={name} className="list-row">
              <span style={{ fontSize: 14, fontWeight: 500 }}>{name}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#9747ff' }}>{max} pts</span>
            </div>
          ))}
          <div className="ai-note">
            <Ic n="ai" size={16} />
            AI pre-grades your submission and runs integrity checks. Your teacher approves every final mark before release.
          </div>
        </div>
      </div>
    </>
  );
}

export function StudentResults() {
  const r = D.results[0];
  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Data Structures &rsaquo; Quiz 3</div>
          <h1>FinalResult &amp; Diagnostic Feedback</h1>
        </div>
        <Badge variant="ok" dot>Released by teacher</Badge>
      </div>

      <div className="grid g21" style={{ marginBottom: 18 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <RingChart value={r.total} max={r.max} label="Total marks received" />
          <div style={{ marginTop: 6, fontSize: 14, color: '#7a7a7a' }}>
            Score: <strong style={{ color: '#000' }}>{Math.round((r.total / r.max) * 100)}%</strong>
          </div>
        </div>

        <div className="card">
          <h2>CriterionScore Breakdown</h2>
          <div className="criteria-breakdown">
            {r.criteria.map(([name, got, max]) => (
              <div key={name}>
                <div className="criterion-label-row">
                  <span>{name}</span>
                  <strong>{got} / {max}</strong>
                </div>
                <ProgressBar value={got} max={max} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid g2" style={{ marginBottom: 18 }}>
        <div className="card">
          <h2>Teacher Comment</h2>
          <p style={{ fontSize: 14.5, lineHeight: 1.65, background: '#ffffff', padding: 16, borderRadius: 12, borderLeft: '3px solid #9747ff' }}>
            {r.comment}
          </p>
        </div>
        <div className="card">
          <h2>Improvement Tips</h2>
          <div className="tip-list">
            {r.tips.map((t, i) => (
              <div className="tip-item" key={i}>
                <div className="tip-bullet">
                  <Ic n="check" size={11} />
                </div>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Weak Topics to Revise</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {r.topics.map((t) => (
            <Badge key={t} variant="warn">{t}</Badge>
          ))}
        </div>
      </div>
    </>
  );
}

export function StudentProgress() {
  const best = D.topics.filter(([, v]) => v >= 70);
  const weak = D.topics.filter(([, v]) => v < 60);

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>My Progress</h1>
          <div style={{ color: '#7a7a7a', fontSize: 14 }}>Across all courses and tasks this semester</div>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'star', label: 'Average Score', value: '80%', variant: 'purple' },
          { icon: 'check', label: 'Tasks Completed', value: '12', variant: 'sky' },
          { icon: 'chart', label: 'Topics Covered', value: '5', variant: 'cyan' },
          { icon: 'tip', label: 'Weak Areas', value: weak.length, variant: 'black' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid g2" style={{ marginBottom: 18 }}>
        <div className="card">
          <h2>Score Trend</h2>
          <LineChart data={D.trend} labels={D.trendLabels} />
        </div>
        <div className="card">
          <h2>Topic Mastery</h2>
          {D.topics.map(([t, v]) => (
            <ProgressRow key={t} label={t} value={v} />
          ))}
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Strong Areas</h2>
          {best.map(([t, v]) => (
            <div key={t} className="list-row">
              <span style={{ fontWeight: 500 }}>{t}</span>
              <strong style={{ color: '#007a51' }}>{v}%</strong>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>Achievements</h2>
          <div className="achievements">
            {[
              { label: 'First Submission', earned: true },
              { label: 'Zero Integrity Flags', earned: true },
              { label: 'Early Bird', earned: true },
              { label: 'Perfect Score', earned: false },
            ].map((a) => (
              <div key={a.label} className={`achievement ${a.earned ? 'earned' : 'locked'}`}>
                <Ic n={a.earned ? 'star' : 'clock'} size={15} />
                {a.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   TEACHER PORTAL PAGES (createTask, reviewSubmission, integrity, analytics)
   ============================================================ */
export function TeacherDash({ go }) {
  return (
    <>
      <div className="welcome-hero">
        <div className="welcome-eyebrow">Teacher Portal · Ms. Nergis Gulzar Abbasi</div>
        <h1>Class Overview &amp; Review Queue</h1>
        <p>
          <strong>18 submissions</strong> have completed AI processing (PaddleOCR + SBERT) and{' '}
          <strong>3 integrity alerts</strong> await your human-in-the-loop decision.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn-pill md sky" onClick={() => go('review')}>
            <Ic n="inbox" size={15} /> Review Submissions
          </button>
          <button className="btn-pill md purple" onClick={() => go('create')}>
            Create New Task
          </button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'inbox', label: 'Pending Reviews', value: '18', variant: 'sky' },
          { icon: 'shield', label: 'Integrity Alerts', value: '3', variant: 'red' },
          { icon: 'list', label: 'Active Tasks', value: '6', variant: 'purple' },
          { icon: 'chart', label: 'Class Average', value: '72%', variant: 'cyan' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid g21" style={{ marginBottom: 18 }}>
        <div className="card">
          <h2>Recent Tasks</h2>
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Quiz 3: Stacks', '28 / 30', 'warn', '12 to review'],
                  ['Lab 4: Linked Lists', '30 / 30', 'bad', '2 flagged'],
                  ['Assignment 2: Arrays', '25 / 30', 'ok', 'Reviewed'],
                ].map(([title, sub, v, status]) => (
                  <tr key={title}>
                    <td>{title}</td>
                    <td style={{ color: '#7a7a7a' }}>{sub}</td>
                    <td><Badge variant={v}>{status}</Badge></td>
                    <td>
                      <button className="btn sm pri" onClick={() => go('review')}>
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2>Integrity Alerts</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { text: '23-Arid-571 & 23-Arid-558 share identical rare spelling error (“pussh”)', level: 'High', variant: 'bad' },
              { text: 'Quiz 3: AI-content estimate above threshold (34%)', level: 'Check', variant: 'warn' },
              { text: 'Lab 4: AST code clone pair detected across submissions', level: 'AST', variant: 'purple' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 12, background: '#ffffff', borderRadius: 12 }}>
                <Ic n="flag" size={15} />
                <div style={{ flex: 1, fontSize: 13.5 }}>{a.text}</div>
                <Badge variant={a.variant}>{a.level}</Badge>
              </div>
            ))}
          </div>
          <button className="btn sm pri full" style={{ marginTop: 14 }} onClick={() => go('integrity')}>
            View All Integrity Flags
          </button>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Score Distribution</h2>
          <BarChart data={D.dist} labels={['0–2', '3–4', '5–6', '7–8', '9–10']} />
        </div>
        <div className="card">
          <h2>Topics Needing Re-Teaching</h2>
          {D.topics.slice(2).map(([t, v]) => (
            <ProgressRow key={t} label={t} value={v} />
          ))}
        </div>
      </div>
    </>
  );
}

export function TeacherCreate({ toast }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: 'Quiz 4: Queues',
    type: 'Quiz',
    course: 'Data Structures',
    deadline: '2026-12-25',
    marks: 10,
    question: 'Explain how a queue works and give one use case.',
    reference: 'FIFO structure; enqueue at rear, dequeue at front.',
  });
  const [rubric, setRubric] = useState([
    ['Concept accuracy', 4],
    ['Terminology', 3],
    ['Completeness', 3],
  ]);
  const [genLoading, setGenLoading] = useState(false);

  const totalW = rubric.reduce((s, r) => s + +r[1], 0);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const generateRubric = async () => {
    setGenLoading(true);
    const r = await call('/rubric/generate', 'POST', { ...form });
    setGenLoading(false);
    setRubric(
      r && !r.error
        ? r.map((c) => [c.name, c.max])
        : [
            ['Concept accuracy', 4],
            ['Definition of FIFO', 2],
            ['Use case example', 2],
            ['Terminology', 2],
          ]
    );
    toast('AIService.generateRubric() drafted criteria — adjust before publishing.', 'default');
  };

  const publish = async () => {
    if (totalW !== +form.marks) {
      return toast(`Rubric totals ${totalW} marks, but task has ${form.marks}. Adjust before publishing.`, 'error');
    }
    const r = await call('/tasks', 'POST', {
      ...form,
      rubric: rubric.map(([name, max]) => ({ name, max: +max })),
    });
    toast(r && r.error ? r.error : 'Task published to Course and Student Portal!', 'success');
  };

  const steps = ['Task Details', 'Question & Reference', 'AI Rubric', 'Preview & Publish'];

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Create Task (Step 1 of Flow)</h1>
          <div style={{ color: '#7a7a7a', fontSize: 14 }}>Define Task, Reference Answer, and AI-assisted RubricCriteria</div>
        </div>
      </div>

      <div className="wizard-steps">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div
              className={`wizard-step ${i < step ? 'done' : i === step ? 'active' : 'pending'}`}
              style={{ cursor: i <= step ? 'pointer' : 'default' }}
              onClick={() => i <= step && setStep(i)}
            >
              <div className="wizard-step-num">{i < step ? <Ic n="check" size={14} /> : i + 1}</div>
              <span className="wizard-step-label">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`wizard-connector${i < step ? ' done' : ''}`} />}
          </React.Fragment>
        ))}
      </div>

      {step === 0 && (
        <div className="card">
          <h2>Task Details</h2>
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input type="text" value={form.title} onChange={set('title')} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select value={form.type} onChange={set('type')}>
                <option>Quiz</option>
                <option>Assignment</option>
                <option>Lab</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Course</label>
              <input type="text" value={form.course} onChange={set('course')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Deadline</label>
              <input type="date" value={form.deadline} onChange={set('deadline')} />
            </div>
            <div className="form-group">
              <label className="form-label">Total Marks</label>
              <input type="number" value={form.marks} onChange={set('marks')} min={1} max={100} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn pri" onClick={() => setStep(1)}>
              Next: Question
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="card">
          <h2>Question &amp; Reference Answer</h2>
          <div className="form-group">
            <label className="form-label">Question</label>
            <textarea rows={4} value={form.question} onChange={set('question')} />
          </div>
          <div className="form-group">
            <label className="form-label">Reference / Model Answer (used by SBERT Semantic Grader)</label>
            <textarea rows={4} value={form.reference} onChange={set('reference')} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn" onClick={() => setStep(0)}>Back</button>
            <button className="btn pri" onClick={() => setStep(2)}>Next: Rubric</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2>Grading Rubric</h2>
            <button className="btn purple" onClick={generateRubric} disabled={genLoading}>
              <Ic n="ai" size={15} /> {genLoading ? 'Generating…' : 'Generate with AI'}
            </button>
          </div>

          {rubric.map((r, i) => (
            <div className="rubric-row" key={i}>
              <input
                className="rubric-name-input"
                value={r[0]}
                onChange={(e) => setRubric(rubric.map((x, j) => (j === i ? [e.target.value, x[1]] : x)))}
              />
              <input
                type="number"
                style={{ width: 75 }}
                value={r[1]}
                min={0}
                onChange={(e) => setRubric(rubric.map((x, j) => (j === i ? [x[0], e.target.value] : x)))}
              />
              <span style={{ fontSize: 13, color: '#7a7a7a' }}>pts</span>
              <button className="btn sm danger" onClick={() => setRubric(rubric.filter((_, j) => j !== i))}>
                <Ic n="trash" size={13} />
              </button>
            </div>
          ))}

          <button className="btn sm" style={{ marginTop: 12 }} onClick={() => setRubric([...rubric, ['New criterion', 0]])}>
            <Ic n="plus" size={14} /> Add criterion
          </button>

          <div
            style={{
              marginTop: 14,
              padding: 12,
              background: '#ffffff',
              borderRadius: 12,
              fontWeight: 600,
              color: totalW === +form.marks ? '#007a51' : '#b91c1c',
            }}
          >
            Rubric total: {totalW} / {form.marks} marks
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 14 }}>
            <button className="btn" onClick={() => setStep(1)}>Back</button>
            <button className="btn pri" onClick={() => setStep(3)}>Preview</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <h2>Preview &amp; Publish</h2>
          <p style={{ marginBottom: 14 }}>
            <strong>{form.title}</strong> · {form.course} · {form.marks} marks · Due {form.deadline}
          </p>
          <div style={{ background: '#ffffff', padding: 14, borderRadius: 12, marginBottom: 14 }}>{form.question}</div>
          {rubric.map(([n, m]) => (
            <div key={n} className="list-row">
              <span>{n}</span>
              <strong>{m} pts</strong>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
            <button className="btn" onClick={() => setStep(2)}>Back</button>
            <button className="btn success" onClick={publish}>
              <Ic n="approve" size={15} /> Publish Task
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function TeacherReview({ toast }) {
  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState('');
  const [subs, setSubs] = useState(D.subs);
  const [crit, setCrit] = useState(null);

  const openSub = (idx) => {
    setSelected(idx);
    setCrit(subs[idx].crit.map((x) => [...x]));
    setComment('');
  };

  const total = crit ? crit.reduce((t, x) => t + +x[1], 0) : 0;

  const mark = (word, sub) => {
    const clean = word.replace(/[.,!?]/g, '');
    if (sub.low.includes(clean)) return 'hl-low';
    if (sub.med.some((p) => p.split(' ').includes(clean))) return 'hl-med';
    return null;
  };

  const finalize = (action) => {
    const s = subs[selected];
    call(`/submissions/${s.id}/review`, 'PUT', {
      action,
      comment,
      criteria: crit.map(([name, got, max]) => ({ name, got: +got, max })),
    });
    setSubs(subs.map((x, k) => (k === selected ? { ...x, status: 'reviewed' } : x)));
    toast(action === 'approve' ? `Approved ${total}/10 FinalResult and released to ${s.uid}` : 'Override saved and released', 'success');
    setSelected(null);
  };

  if (selected === null) {
    return (
      <>
        <div className="page-header">
          <div className="page-header-left">
            <div className="breadcrumb">Data Structures &rsaquo; Quiz 3</div>
            <h1>Submissions Queue</h1>
          </div>
          <Badge variant="warn" dot>{subs.filter((s) => s.status !== 'reviewed').length} pending review</Badge>
        </div>

        <div className="card">
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Status</th>
                  <th>AIResult</th>
                  <th>IntegrityResult</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s, k) => (
                  <tr key={s.id}>
                    <td>
                      <div>{s.uid}</div>
                      <div style={{ fontSize: 12.5, color: '#7a7a7a', fontWeight: 400 }}>{s.name}</div>
                    </td>
                    <td><StatusBadge status={s.status} /></td>
                    <td><strong>{s.crit.reduce((t, y) => t + y[1], 0)} / 10</strong></td>
                    <td>
                      {s.flag > 0 ? (
                        <Badge variant="bad"><Ic n="flag" size={11} /> {s.flag} flag</Badge>
                      ) : (
                        <Badge variant="ok"><Ic n="check" size={11} /> Clear</Badge>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn sm pri" onClick={() => openSub(k)}>
                        <Ic n="eye" size={13} /> Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  const s = subs[selected];
  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Grading Screen &rsaquo; {s.uid} ({s.name})</div>
          <h1>Review &amp; Approve: {s.uid}</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn sm" onClick={() => setSelected(null)}>&larr; Back to list</button>
          <StatusBadge status={s.status} />
        </div>
      </div>

      <div className="grid g13">
        <div className="card">
          <h2>Original Handwritten Scan</h2>
          <div className="scan-viewer">
            <div style={{ textAlign: 'center' }}>
              <Ic n="scan" size={32} />
              <div style={{ marginTop: 8, fontSize: 13.5 }}>[Scanned answer sheet · {s.uid}]</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h2>PaddleOCR Extracted Text (Confidence &amp; Shared Errors)</h2>
            <p style={{ lineHeight: 2, fontSize: 14.5 }}>
              {s.text.split(' ').map((w, k) => {
                const cls = mark(w, s);
                return cls ? <span key={k} className={cls}>{w} </span> : <span key={k}>{w} </span>;
              })}
            </p>
          </div>

          <div className="card">
            <h2>AIResult Criterion Scores</h2>
            {crit.map((x, k) => (
              <div className="grading-slider" key={x[0]}>
                <span className="grading-slider-name">{x[0]}</span>
                <input
                  className="grading-slider-input"
                  type="number"
                  min={0}
                  max={x[2]}
                  value={x[1]}
                  onChange={(e) => setCrit(crit.map((y, j) => (j === k ? [y[0], e.target.value, y[2]] : y)))}
                />
                <span className="grading-slider-max">/ {x[2]}</span>
              </div>
            ))}

            <div className="form-group" style={{ marginTop: 12 }}>
              <label className="form-label">Comment to student (saved in FinalResult)</label>
              <input type="text" placeholder="Add feedback comment…" value={comment} onChange={(e) => setComment(e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn success" onClick={() => finalize('approve')}>
                <Ic n="approve" size={15} /> Approve {total} / 10
              </button>
              <button className="btn" onClick={() => finalize('override')}>
                Override &amp; Release
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function TeacherIntegrity({ toast }) {
  const matrix = [
    ['23-Arid-571', '—', '0.91', '0.22'],
    ['23-Arid-558', '0.91', '—', '0.19'],
    ['23-Arid-561', '0.22', '0.19', '—'],
  ];

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Steps 4–5 &rsaquo; IntegrityChecker Report</div>
          <h1>Cheating &amp; Student Copy Check</h1>
        </div>
        <Badge variant="bad" dot>Shared-error collusion detected</Badge>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'shield', label: 'AI-Content Probability', value: '18%', variant: 'orange' },
          { icon: 'list', label: 'Text Similarity', value: '12%', variant: 'sky' },
          { icon: 'users', label: 'AST Code Clones', value: '2', variant: 'purple' },
          { icon: 'inbox', label: 'Shared-Error Flags', value: '1', variant: 'red' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2>Pair Comparison: 23-Arid-571 &amp; 23-Arid-558</h2>
          <Badge variant="bad">Identical Rare Error (“pussh”)</Badge>
        </div>

        <div className="pair-compare">
          <div className="compare-panel">
            <h4>Muhammad Umar (23-Arid-571)</h4>
            <p>
              A stack follows <span className="hl-low">pussh</span> and pop. It is used in{' '}
              <span className="hl-med">undo operations</span>.
            </p>
          </div>
          <div className="compare-panel">
            <h4>Muhammad Jawad (23-Arid-558)</h4>
            <p>
              The stack uses <span className="hl-low">pussh</span> and pop. Common in{' '}
              <span className="hl-med">undo operations</span>.
            </p>
          </div>
        </div>
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Similarity Matrix</h2>
          <div className="table-wrap">
            <table className="tbl sim-matrix">
              <thead>
                <tr><th></th><th>571</th><th>558</th><th>561</th></tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row[0]}>
                    <td><strong>{row[0]}</strong></td>
                    {row.slice(1).map((v, j) => (
                      <td key={j}>
                        {v === '—' ? '—' : +v > 0.8 ? <Badge variant="bad">{v}</Badge> : <strong>{v}</strong>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2>Teacher Integrity Decision</h2>
          <div className="form-group">
            <label className="form-label">Decision Notes</label>
            <textarea rows={3} placeholder="Add your reasoning here…" />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={() => toast('Flag dismissed and logged in audit trail', 'default')}>
              Dismiss Flag
            </button>
            <button className="btn danger" onClick={() => toast('Flag confirmed and escalated', 'default')}>
              <Ic n="flag" size={14} /> Escalate
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function TeacherAnalytics({ toast }) {
  const exportCSV = () => {
    const rows = ['range,students', ...['0-2', '3-4', '5-6', '7-8', '9-10'].map((l, i) => `${l},${D.dist[i]}`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'quiz3-analytics.csv';
    a.click();
    toast('CSV exported via exportReport()', 'success');
  };

  const heatColors = (v) => {
    if (v >= 75) return { bg: 'rgba(0,184,124,0.16)', color: '#007a51' };
    if (v >= 60) return { bg: 'rgba(245,158,11,0.16)', color: '#92400e' };
    return { bg: 'rgba(239,68,68,0.14)', color: '#b91c1c' };
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Data Structures &rsaquo; Quiz 3</div>
          <h1>Class Analytics</h1>
        </div>
        <div className="page-header-right">
          <button className="btn" onClick={exportCSV}>
            <Ic n="export" size={15} /> Export CSV
          </button>
          <button className="btn" onClick={() => window.print()}>
            <Ic n="scan" size={15} /> Print / PDF
          </button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'users', label: 'Total Students', value: '30', variant: 'sky' },
          { icon: 'chart', label: 'Class Average', value: '72%', variant: 'purple' },
          { icon: 'star', label: 'Top Score', value: '10/10', variant: 'cyan' },
          { icon: 'warn', label: 'Below Pass', value: '7', variant: 'red' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid g2" style={{ marginBottom: 18 }}>
        <div className="card">
          <h2>Score Distribution</h2>
          <BarChart data={D.dist} labels={['0–2', '3–4', '5–6', '7–8', '9–10']} />
        </div>
        <div className="card">
          <h2>Performance by Topic</h2>
          <div className="heatmap">
            {D.topics.map(([t, v]) => {
              const { bg, color } = heatColors(v);
              return (
                <div className="heatmap-row" key={t}>
                  <span className="heatmap-label">{t}</span>
                  <div className="heatmap-cell" style={{ background: bg, color }}>
                    {v}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Common Misconceptions (Re-Teaching Indicators)</h2>
        {D.misc.map((m, i) => (
          <div className="misc-item" key={i}>
            <div className="misc-icon">
              <Ic n="warn" size={15} />
            </div>
            <span>{m}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============================================================
   ADMIN PORTAL PAGES (From Component Diagram & UML: manageUsers, manageCourses)
   ============================================================ */
export function AdminDash({ go }) {
  return (
    <>
      <div className="welcome-hero">
        <div className="welcome-eyebrow">Admin Portal · Governance</div>
        <h1>Users &amp; Courses Control Center</h1>
        <p>
          Manage Student, Teacher, and Admin accounts, assign instructors to courses, and oversee
          Edvora’s role-based access across departments.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn-pill md sky" onClick={() => go('users')}>
            <Ic n="users" size={15} /> Manage Users
          </button>
          <button className="btn-pill md purple" onClick={() => go('courses')}>
            Manage Courses
          </button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        {[
          { icon: 'users', label: 'Registered Users', value: D.adminUsers.length, variant: 'purple' },
          { icon: 'list', label: 'Active Courses', value: D.adminCourses.length, variant: 'sky' },
          { icon: 'ai', label: 'Python AI Service', value: 'Online', variant: 'cyan' },
          { icon: 'shield', label: 'RBAC Enforcement', value: 'JWT', variant: 'black' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.variant}`}>
              <Ic n={s.icon} size={20} />
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid g2">
        <div className="card">
          <h2>Recent Users</h2>
          {D.adminUsers.slice(0, 4).map((u) => (
            <div className="list-row" key={u.userId}>
              <div>
                <div style={{ fontWeight: 600 }}>{u.name}</div>
                <div style={{ fontSize: 13, color: '#7a7a7a' }}>{u.uid}</div>
              </div>
              <Badge variant={u.role === 'teacher' ? 'purple' : u.role === 'admin' ? 'cyan' : 'blue'}>
                {u.role}
              </Badge>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Active Courses</h2>
          {D.adminCourses.map((c) => (
            <div className="list-row" key={c.courseId}>
              <div>
                <div style={{ fontWeight: 600 }}>{c.courseId}: {c.name}</div>
                <div style={{ fontSize: 13, color: '#7a7a7a' }}>{c.instructor}</div>
              </div>
              <Badge variant="ok">{c.enrolled} students</Badge>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function AdminUsers({ toast }) {
  const [users, setUsers] = useState(D.adminUsers);
  const [newUser, setNewUser] = useState({ name: '', uid: '', role: 'student' });

  const toggleActive = (id) => {
    setUsers((prev) => prev.map((u) => (u.userId === id ? { ...u, active: !u.active } : u)));
    toast('User active status updated via manageUsers()', 'success');
  };

  const addUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.uid) return;
    setUsers((prev) => [
      { userId: 'u-' + (prev.length + 1), ...newUser, active: true },
      ...prev,
    ]);
    setNewUser({ name: '', uid: '', role: 'student' });
    toast('User account created!', 'success');
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Admin Portal &rsaquo; manageUsers()</div>
          <h1>Manage Users</h1>
        </div>
        <Badge variant="purple">{users.length} accounts</Badge>
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <h2>Add User Account</h2>
        <form onSubmit={addUser} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px auto', gap: 10 }}>
          <input type="text" placeholder="Full Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} required />
          <input type="text" placeholder="University ID (e.g. 23-Arid-580)" value={newUser.uid} onChange={(e) => setNewUser({ ...newUser, uid: e.target.value })} required />
          <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
            <option value="student">student</option>
            <option value="teacher">teacher</option>
            <option value="admin">admin</option>
          </select>
          <button type="submit" className="btn pri">
            <Ic n="plus" size={14} /> Add
          </button>
        </form>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.userId}>
                  <td>{u.uid}</td>
                  <td>{u.name}</td>
                  <td><Badge variant={u.role === 'teacher' ? 'purple' : u.role === 'admin' ? 'cyan' : 'blue'}>{u.role}</Badge></td>
                  <td><Badge variant={u.active ? 'ok' : 'bad'} dot>{u.active ? 'Active' : 'Inactive'}</Badge></td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn sm" onClick={() => toggleActive(u.userId)}>
                      {u.active ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function AdminCourses({ toast }) {
  const [courses, setCourses] = useState(D.adminCourses);
  const [form, setForm] = useState({ courseId: '', name: '', instructor: 'Ms. Nergis Gulzar Abbasi' });

  const addCourse = (e) => {
    e.preventDefault();
    if (!form.courseId || !form.name) return;
    setCourses((prev) => [{ ...form, enrolled: 0, tasks: 0 }, ...prev]);
    setForm({ courseId: '', name: '', instructor: 'Ms. Nergis Gulzar Abbasi' });
    toast('Course added via manageCourses()', 'success');
  };

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <div className="breadcrumb">Admin Portal &rsaquo; manageCourses()</div>
          <h1>Manage Courses</h1>
        </div>
        <Badge variant="cyan">{courses.length} courses</Badge>
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <h2>Create New Course</h2>
        <form onSubmit={addCourse} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 1fr auto', gap: 10 }}>
          <input type="text" placeholder="Code (CS-401)" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} required />
          <input type="text" placeholder="Course Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="text" placeholder="Instructor" value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} required />
          <button type="submit" className="btn pri">
            <Ic n="plus" size={14} /> Create
          </button>
        </form>
      </div>

      <div className="grid g3">
        {courses.map((c) => (
          <div className="task-card" key={c.courseId}>
            <div className="task-card-header">
              <Badge variant="purple">{c.courseId}</Badge>
              <Badge variant="ok">{c.enrolled} enrolled</Badge>
            </div>
            <div>
              <div className="task-title">{c.name}</div>
              <div className="task-meta" style={{ marginTop: 6 }}>
                Instructor: {c.instructor}
              </div>
            </div>
            <div className="task-card-footer">
              <span style={{ fontSize: 13, color: '#7a7a7a' }}>{c.tasks} active tasks</span>
              <button className="btn sm" onClick={() => toast(`Course ${c.courseId} roster opened`, 'default')}>
                Inspect
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
