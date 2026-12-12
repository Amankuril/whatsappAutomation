/**
 * Creates (or resets) a platform super-admin account in the database from .env:
 *   npm --prefix backend run seed-admin -- <email> <password> [name]
 * An existing account with that email keeps its data; its password is reset and it becomes an active, verified admin.
 */
import '../loadEnv.js';
import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../db/connect.js';
import { User } from '../modules/auth/user.model.js';
import { hashPassword } from '../modules/auth/auth.service.js';

const [rawEmail, password, name = 'Admin'] = process.argv.slice(2);
const email = rawEmail?.trim().toLowerCase();
if (!email || !password) {
  console.error('Usage: npm --prefix backend run seed-admin -- <email> <password> [name]');
  process.exit(1);
}

await connectDatabase(env.MONGODB_URI);
const existing = await User.exists({ email });
await User.updateOne(
  { email },
  {
    $set: { passwordHash: await hashPassword(password), isPlatformAdmin: true, status: 'active' },
    $setOnInsert: { name, email, emailVerifiedAt: new Date() },
  },
  { upsert: true },
);
console.log(`${email} ${existing ? 'updated' : 'created'} as platform admin.`);
await disconnectDatabase();
process.exit(0);
