const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { User } = require('../models');
const { sign, wrap } = require('../middleware/auth');

router.post('/register', wrap(async (req, res) => {
  const { name, uid, password, role } = req.body;
  if (!name || !uid || !password) return res.status(400).json({ error: 'Name, ID and password are required' });
  const accountRole = String(role || 'student').toLowerCase();
  if (!['student', 'teacher'].includes(accountRole)) {
    return res.status(403).json({ error: 'Admin accounts must be created by a university administrator' });
  }
  if (await User.findOne({ uid })) return res.status(409).json({ error: 'This ID is already registered' });
  const u = await User.create({
    name,
    uid,
    password: await bcrypt.hash(password, 10),
    role: accountRole,
  });
  res.json({ token: sign(u), user: { id: u._id, name, uid, role: u.role } });
}));

router.post('/login', wrap(async (req, res) => {
  const { uid, password, role } = req.body;
  const u = await User.findOne({ uid });
  if (!u || !u.active || !(await bcrypt.compare(password || '', u.password))) {
    return res.status(401).json({ error: 'Invalid credentials or inactive account' });
  }
  if (role && u.role !== String(role).toLowerCase()) {
    return res.status(403).json({ error: `Unauthorized: this account is registered as ${u.role}` });
  }
  res.json({ token: sign(u), user: { id: u._id, name: u.name, uid: u.uid, role: u.role } });
}));

router.post('/set-password', wrap(async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password) return res.status(400).json({ error: 'Token and new password are required' });
  const u = await User.findOne({ setupToken: token, role: 'admin' });
  if (!u) return res.status(400).json({ error: 'Invalid or expired setup link' });
  u.password = await bcrypt.hash(password, 10);
  u.active = true;
  u.status = 'Active';
  u.setupToken = undefined;
  await u.save();
  res.json({ ok: true, message: 'Password set! Your account is now active.' });
}));

module.exports = router;
