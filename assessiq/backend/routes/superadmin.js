const router = require('express').Router();
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { User, University, PlatformSettings, ActivityLog } = require('../models');
const { auth, wrap } = require('../middleware/auth');
const { sendSetupEmail } = require('../utils/mailer');

router.use(auth('superadmin'));

router.get('/overview', wrap(async (req, res) => {
  const [totalUniversities, activeUniversities, totalAdmins, totalTeachers, totalStudents, recentLogs] = await Promise.all([
    University.countDocuments(),
    University.countDocuments({ status: 'Active' }),
    User.countDocuments({ role: 'admin' }),
    User.countDocuments({ role: 'teacher' }),
    User.countDocuments({ role: 'student' }),
    ActivityLog.find().sort('-createdAt').limit(8),
  ]);
  res.json({ totalUniversities, activeUniversities, totalAdmins, totalTeachers, totalStudents, recentLogs });
}));

router.get('/universities', wrap(async (req, res) => {
  const unis = await University.find().sort('-createdAt').lean();
  const withCounts = await Promise.all(unis.map(async (u) => ({
    ...u,
    teachers: await User.countDocuments({ role: 'teacher', university: u._id }),
    students: await User.countDocuments({ role: 'student', university: u._id }),
  })));
  res.json(withCounts);
}));

router.post('/universities', wrap(async (req, res) => {
  const { name, email, status } = req.body;
  if (!name) return res.status(400).json({ error: 'University Name is required' });
  const institutionId = `EDV-UNI-${Math.floor(1000 + Math.random() * 9000)}`;
  const u = await University.create({ institutionId, name: name.trim(), email: email?.trim() || '', status: status || 'Active' });
  await ActivityLog.create({ actor: 'Super Admin', role: 'superadmin', action: `Created university: ${u.name} (${u.institutionId})` });
  res.json({ ...u.toObject(), teachers: 0, students: 0 });
}));

router.put('/universities/:id', wrap(async (req, res) => {
  const u = await University.findByIdAndUpdate(req.params.id, req.body, { new: true });
  await ActivityLog.create({ actor: 'Super Admin', role: 'superadmin', action: `Updated university ${u?.name} (${u?.status})` });
  res.json(u);
}));

router.delete('/universities/:id', wrap(async (req, res) => {
  await University.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}));

router.get('/admins', wrap(async (req, res) => {
  res.json(await User.find({ role: 'admin' }).select('-password').populate('university', 'name'));
}));

router.post('/admins', wrap(async (req, res) => {
  const { name, uid, university } = req.body;
  if (!name || !uid || !university) return res.status(400).json({ error: 'Full Name, Email, and University are required' });
  const adminEmail = uid.trim();
  if (await User.findOne({ uid: adminEmail })) return res.status(409).json({ error: 'Admin email already exists' });
  const assignedUniversity = await University.findById(university);
  if (!assignedUniversity) return res.status(404).json({ error: 'Selected university was not found' });

  const setupToken = crypto.randomBytes(20).toString('hex');
  const a = await User.create({
    name: name.trim(),
    uid: adminEmail,
    role: 'admin',
    university: assignedUniversity._id,
    status: 'Pending',
    active: false,
    setupToken,
  });
  const frontendUrl = process.env.FRONTEND_URL?.replace(/\/+$/, '');
  if (!frontendUrl) {
    await User.deleteOne({ _id: a._id });
    return res.status(500).json({ error: 'FRONTEND_URL is not configured; invitation was not sent and the admin account was not created.' });
  }

  try {
    await sendSetupEmail(adminEmail, name.trim(), `${frontendUrl}/admin/set-password?token=${setupToken}`);
  } catch (error) {
    await User.deleteOne({ _id: a._id });
    console.error('Admin invitation email failed:', error.message);
    return res.status(502).json({ error: 'Invitation email could not be sent. Check the email settings; the admin account was not created.' });
  }

  await ActivityLog.create({ actor: 'Super Admin', role: 'superadmin', action: `Created & linked Admin ${adminEmail} (invitation email sent)` });
  const populated = await User.findById(a._id).select('-password').populate('university', 'name institutionId');
  res.json({ ...populated.toObject(), emailSent: true });
}));

router.put('/admins/:id', wrap(async (req, res) => {
  const update = { ...req.body };
  if (update.password) update.password = await bcrypt.hash(update.password, 10);
  if (update.status) update.active = update.status === 'Active';
  const a = await User.findOneAndUpdate({ _id: req.params.id, role: 'admin' }, update, { new: true })
    .select('-password')
    .populate('university', 'name');
  await ActivityLog.create({ actor: 'Super Admin', role: 'superadmin', action: `Updated Institution Admin: ${a?.uid}` });
  res.json(a);
}));

router.get('/settings', wrap(async (req, res) => {
  res.json((await PlatformSettings.findOne()) || (await PlatformSettings.create({})));
}));

router.put('/settings', wrap(async (req, res) => {
  const s = await PlatformSettings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
  await ActivityLog.create({ actor: 'Super Admin', role: 'superadmin', action: 'Updated Platform Settings' });
  res.json(s);
}));

router.get('/logs', wrap(async (req, res) => {
  res.json(await ActivityLog.find().sort('-createdAt').limit(50));
}));

module.exports = router;
