const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const Crit = [{ name: String, got: Number, max: Number }];

const User = model('User', new Schema({
  name: String,
  uid: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['student', 'teacher', 'admin', 'superadmin'], default: 'student' },
  university: { type: Schema.Types.ObjectId, ref: 'University' },
  status: { type: String, enum: ['Pending', 'Active', 'Inactive', 'Suspended'], default: 'Active' },
  active: { type: Boolean, default: true },
  setupToken: String,
}));

const University = model('University', new Schema({
  institutionId: { type: String, unique: true },
  name: { type: String, required: true },
  email: String,
  status: { type: String, enum: ['Pending', 'Active', 'Inactive', 'Suspended', 'Rejected'], default: 'Active' },
}, { timestamps: true }));

const PlatformSettings = model('PlatformSettings', new Schema({
  platformName: { type: String, default: 'Edvora' },
  require2FA: { type: Boolean, default: false },
  aiProvider: { type: String, default: 'ChatGPT API' },
  globalNotice: { type: String, default: '' },
}, { timestamps: true }));

const ActivityLog = model('ActivityLog', new Schema({
  actor: String,
  role: String,
  action: String,
  level: { type: String, default: 'info' },
}, { timestamps: true }));

const Task = model('Task', new Schema({
  title: String,
  type: String,
  course: String,
  deadline: Date,
  marks: Number,
  question: String,
  reference: String,
  rubric: [{ name: String, max: Number }],
  teacher: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true }));

const Submission = model('Submission', new Schema({
  task: { type: Schema.Types.ObjectId, ref: 'Task' },
  student: { type: Schema.Types.ObjectId, ref: 'User' },
  mode: String,
  text: String,
  files: [String],
  ocrWords: [{ w: String, conf: Number }],
  ai: { criteria: Crit, total: Number, note: String },
  integrity: { aiContent: Number, similarity: Number, sharedErrors: [String], matches: [{ with: String, score: Number }] },
  status: { type: String, default: 'ai-graded' },
  final: { total: Number, criteria: Crit, comment: String, tips: [String], topics: [String], released: Boolean },
  decision: String,
}, { timestamps: true }));

module.exports = { User, University, PlatformSettings, ActivityLog, Task, Submission };
