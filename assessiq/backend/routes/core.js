const router = require('express').Router();
const { User, Task, Submission } = require('../models');
const { auth, wrap } = require('../middleware/auth');
const { remote, aiGrade, integrityCheck } = require('../utils/ai');

router.get('/tasks', auth(), wrap(async (req, res) => res.json(await Task.find().sort('-createdAt'))));
router.post('/tasks', auth('teacher'), wrap(async (req, res) => res.json(await Task.create({ ...req.body, teacher: req.user.id }))));

router.post('/rubric/generate', auth('teacher'), wrap(async (req, res) => {
  const r = await remote('/rubric', req.body);
  const m = +req.body.marks || 10, a = Math.round(m * 0.4), b = Math.round(m * 0.3);
  res.json(r || [{ name: 'Concept accuracy', max: a }, { name: 'Terminology', max: b }, { name: 'Completeness', max: m - a - b }]);
}));

router.post('/submissions', auth('student'), wrap(async (req, res) => {
  const task = await Task.findById(req.body.task);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.deadline && new Date() > task.deadline) return res.status(400).json({ error: 'The deadline has passed' });
  const sub = (await Submission.findOne({ task: task._id, student: req.user.id })) || new Submission({ task: task._id, student: req.user.id });
  let text = req.body.text || '', ocrWords = [];
  if (req.body.mode === 'scan') {
    const o = await remote('/ocr', { files: req.body.files });
    if (o) { text = o.text; ocrWords = o.words; }
  }
  Object.assign(sub, { mode: req.body.mode, text, files: req.body.files || [], ocrWords });
  await sub.save();
  sub.ai = await aiGrade(task, text);
  sub.integrity = await integrityCheck(task, sub);
  sub.status = sub.integrity.similarity > 70 || sub.integrity.sharedErrors.length ? 'flagged' : 'ai-graded';
  await sub.save();
  res.json({ ok: true, id: sub._id });
}));

router.get('/submissions/mine', auth('student'), wrap(async (req, res) => {
  const subs = await Submission.find({ student: req.user.id }).populate('task', 'title course marks');
  res.json(subs.map((s) => ({ _id: s._id, task: s.task, status: s.status, result: s.final && s.final.released ? s.final : null })));
}));

router.get('/tasks/:id/submissions', auth('teacher'), wrap(async (req, res) => {
  res.json(await Submission.find({ task: req.params.id }).populate('student', 'name uid'));
}));

router.put('/submissions/:id/review', auth('teacher'), wrap(async (req, res) => {
  const { criteria, comment, tips, topics, action } = req.body;
  const s = await Submission.findById(req.params.id);
  const c = criteria || s.ai.criteria;
  s.final = { criteria: c, total: c.reduce((t, x) => t + x.got, 0), comment, tips, topics, released: true };
  s.status = 'reviewed';
  s.decision = action === 'override' ? 'overridden' : 'approved';
  await s.save();
  res.json(s);
}));

router.put('/submissions/:id/integrity', auth('teacher'), wrap(async (req, res) => {
  res.json(await Submission.findByIdAndUpdate(
    req.params.id,
    { decision: req.body.decision, status: req.body.decision === 'dismissed' ? 'ai-graded' : 'flagged' },
    { new: true }
  ));
}));

router.get('/analytics', auth('teacher'), wrap(async (req, res) => {
  const subs = await Submission.find({ 'final.released': true });
  const dist = [0, 0, 0, 0, 0];
  subs.forEach((s) => dist[Math.min(4, Math.floor(s.final.total / 2))]++);
  const t = {};
  subs.forEach((s) => (s.final.topics || []).forEach((x) => { t[x] = (t[x] || 0) + 1; }));
  res.json({
    pending: await Submission.countDocuments({ status: 'ai-graded' }),
    flagged: await Submission.countDocuments({ status: 'flagged' }),
    distribution: dist,
    weakTopics: Object.entries(t).sort((a, b) => b[1] - a[1]).map(([topic, count]) => ({ topic, count })),
  });
}));

router.get('/users', auth('admin'), wrap(async (req, res) => res.json(await User.find().select('-password'))));
router.put('/users/:id', auth('admin'), wrap(async (req, res) => res.json(await User.findByIdAndUpdate(req.params.id, { active: req.body.active }, { new: true }))));

module.exports = router;
