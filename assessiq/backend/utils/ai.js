const { Submission } = require('../models');

const tok = (s) => (s || '').toLowerCase().match(/[a-z0-9]+/g) || [];
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const i = [...A].filter((x) => B.has(x)).length;
  return i / ((A.size + B.size - i) || 1);
};

async function remote(path, body) {
  if (!process.env.AI_URL) return null;
  try {
    const r = await fetch(process.env.AI_URL + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return r.ok ? r.json() : null;
  } catch {
    return null;
  }
}

async function aiGrade(task, text) {
  const r = await remote('/grade', { text, reference: task.reference, rubric: task.rubric });
  if (r) return r;
  const sim = Math.min(1, jaccard(tok(text), tok(task.reference)) * 2.2);
  const criteria = (task.rubric || []).map((c) => ({
    name: c.name,
    max: c.max,
    got: Math.round(c.max * Math.min(1, sim + 0.1)),
  }));
  return {
    criteria,
    total: criteria.reduce((s, c) => s + c.got, 0),
    note: 'Meaning match with reference: ' + Math.round(sim * 100) + '%',
  };
}

async function integrityCheck(task, sub) {
  const peers = await Submission.find({ task: task._id, _id: { $ne: sub._id } }).populate('student', 'uid');
  const mine = tok(sub.text);
  const matches = [];
  for (const p of peers) {
    const s = jaccard(mine, tok(p.text));
    if (s > 0.5) matches.push({ with: p.student.uid, score: +s.toFixed(2) });
  }
  const vocab = new Set(tok(task.reference + ' ' + task.question));
  const shared = mine.filter((w) => !vocab.has(w) && w.length > 4 && peers.some((p) => tok(p.text).includes(w)));
  const r = await remote('/ai-detect', { text: sub.text });
  return {
    aiContent: r ? r.probability : Math.min(60, Math.round((new Set(mine).size / (mine.length || 1)) * 30)),
    similarity: Math.round(Math.max(0, ...matches.map((m) => m.score)) * 100),
    sharedErrors: [...new Set(shared)].slice(0, 5),
    matches,
  };
}

module.exports = { remote, aiGrade, integrityCheck };
