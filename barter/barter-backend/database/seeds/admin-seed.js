import bcrypt from 'bcryptjs';
import pool from '../../config/dbConfig.js';

const name = process.env.SEED_ADMIN_NAME || 'Platform Admin';
const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const mobile = process.env.SEED_ADMIN_MOBILE || null;
const password = process.env.SEED_ADMIN_PASSWORD;

if (!email || !password) {
  console.error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD are required.');
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 12);
const connection = await pool.getConnection();

try {
  await connection.beginTransaction();
  await connection.execute(
    `INSERT INTO admins (name, email, mobile, password_hash, status)
     VALUES (?, ?, ?, ?, 'active')
     ON DUPLICATE KEY UPDATE name = VALUES(name), mobile = COALESCE(VALUES(mobile), mobile),
                               password_hash = VALUES(password_hash), status = 'active'`,
    [name, email, mobile, passwordHash],
  );

  const [adminRows] = await connection.execute(
    'SELECT id FROM admins WHERE email = ? LIMIT 1',
    [email],
  );
  const adminId = adminRows[0].id;

  await connection.execute(
    `INSERT IGNORE INTO roles (name) VALUES ('super_admin'), ('admin'), ('moderator'), ('support')`,
  );
  await connection.execute(
    `INSERT IGNORE INTO permissions (perm_key) VALUES
      ('users.read'),
      ('users.suspend'),
      ('listings.approve'),
      ('categories.manage'),
      ('orders.read'),
      ('disputes.resolve'),
      ('content.manage'),
      ('settings.manage'),
      ('admins.manage')`,
  );

  await connection.execute(
    `INSERT IGNORE INTO admin_roles (admin_id, role_id)
     SELECT ?, r.id FROM roles r WHERE r.name = 'super_admin'`,
    [adminId],
  );
  await connection.execute(
    `INSERT IGNORE INTO role_permissions (role_id, permission_id)
     SELECT r.id, p.id FROM roles r JOIN permissions p
     WHERE r.name = 'super_admin'`,
  );

  await connection.commit();
  console.log(`Seeded admin ${email}`);
} catch (error) {
  await connection.rollback();
  console.error(error.message);
  process.exitCode = 1;
} finally {
  connection.release();
  await pool.end();
}
