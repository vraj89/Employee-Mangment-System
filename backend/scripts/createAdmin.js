require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/user');

// Creates the first administrator without exposing admin registration in the public UI.
async function createAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD in backend/.env');
  }
  if (ADMIN_PASSWORD.length < 6) throw new Error('ADMIN_PASSWORD must be at least 6 characters');

  await connectDB();
  const email = ADMIN_EMAIL.toLowerCase().trim();
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error('An account already exists with this email');

  await User.create({ name: ADMIN_NAME.trim(), email, password: await bcrypt.hash(ADMIN_PASSWORD, 10), role: 'admin' });
  console.log(`Administrator created for ${email}`);
}

createAdmin().then(() => process.exit(0)).catch((error) => { console.error(error.message); process.exit(1); });
