// Upsert platform admin users into app_users without printing passwords.
import crypto from 'node:crypto';
import fs from 'node:fs';
import pg from 'pg';

const [envPath, usersPath] = process.argv.slice(2);
if (!envPath || !usersPath) {
  console.log('usage: node upsert-admin-users.mjs <env-file> <users-json>');
  process.exit(1);
}

const raw = fs.readFileSync(envPath, 'utf8');
const match = raw.match(/^ALMAS_DATABASE_URL="?([^"\n]*)"?$/m);
if (!match) {
  console.log('ALMAS_DATABASE_URL not found.');
  process.exit(1);
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
const { deactivateLegacyAdmin, ...accounts } = users;
const client = new pg.Client({
  connectionString: match[1],
  ssl: { rejectUnauthorized: false },
});
await client.connect();

for (const [username, data] of Object.entries(accounts)) {
  const passwordHash = hashPassword(String(data.password));
  await client.query(
    `insert into app_users (email, name, role, password_hash, username, active)
     values ($1, $2, $3, $4, $5, true)
     on conflict (lower(username)) do update set
       role = excluded.role,
       password_hash = excluded.password_hash,
       active = true,
       name = excluded.name`,
    [data.email, data.name, data.role, passwordHash, username]
  );
  console.log(`${username}: ${data.role} ready.`);
}

if (deactivateLegacyAdmin) {
  await client.query(`update app_users set active = false where username = 'admin'`);
  console.log('Legacy generic admin account deactivated.');
}

const { rows } = await client.query(
  'select username, role, active from app_users where active = true order by created_at'
);
console.log('Active accounts:', rows.map((r) => `${r.username}(${r.role})`).join(', '));
await client.end();
