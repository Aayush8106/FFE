import db from "../config/database.js";

type CreateUserInput = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

type LoginUser = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
};

type DashboardUser = {
  id: string;
  name: string;
  email: string;
  created_at: string;
};

export const userExistsByEmail = (email: string): boolean => {
  const user = db
    .prepare(`SELECT 1 FROM users WHERE email = ? LIMIT 1`)
    .get(email);

  return Boolean(user);
};

export const createUser = (user: CreateUserInput): void => {
  db.prepare(`
    INSERT INTO users (id, name, email, password_hash)
    VALUES (?, ?, ?, ?)
  `).run(
    user.id,
    user.name,
    user.email,
    user.passwordHash
  );
};

export const findUserByEmail = (email: string): LoginUser | undefined => {
  return db.prepare(`
    SELECT id, name, email, password_hash, created_at
    FROM users
    WHERE email = ? COLLATE NOCASE
    LIMIT 1
  `).get(email) as LoginUser | undefined;
};

export const findUserById = (id: string): DashboardUser | undefined => {
  return db.prepare(`
    SELECT id, name, email, created_at
    FROM users
    WHERE id = ?
    LIMIT 1
  `).get(id) as DashboardUser | undefined;
};

export const deleteUserById = (id: string): void => {
  db.prepare(`DELETE FROM users WHERE id = ?`).run(id);
};