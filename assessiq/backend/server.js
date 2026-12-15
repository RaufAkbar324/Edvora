require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const { User } = require('./models');
const authRoutes = require('./routes/auth');
const superAdminRoutes = require('./routes/superadmin');
const coreRoutes = require('./routes/core');

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.use('/api/auth', authRoutes);
app.use('/api/superadmin', superAdminRoutes);
app.use('/api', coreRoutes);

async function seed() {
  await User.deleteMany();
  const h = await bcrypt.hash('password', 10);
  await User.create([
    { name: 'Muhammad Umar', uid: '23-Arid-571', password: h },
    { name: 'Ms. Nergis Abbasi', uid: 'T-001', password: h, role: 'teacher' },
    { name: 'Admin', uid: 'A-001', password: h, role: 'admin' },
  ]);
  console.log('Seeded 23-Arid-571 (student), T-001 (teacher), A-001 (admin); password: password');
}

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/assessiq')
  .then(async () => {
    if (process.argv.includes('--seed')) {
      await seed();
      process.exit();
    }
    const saExists = await User.findOne({ uid: 'RaufAkbar324', role: 'superadmin' });
    if (!saExists) {
      await User.findOneAndUpdate(
        { uid: 'RaufAkbar324' },
        { name: 'Super Admin', uid: 'RaufAkbar324', password: await bcrypt.hash('1234!@#$Rauf', 10), role: 'superadmin', active: true },
        { upsert: true }
      );
    }
    app.listen(process.env.PORT || 5000, () => console.log('Edvora API on :' + (process.env.PORT || 5000)));
  })
  .catch((e) => console.error('MongoDB error:', e.message));
