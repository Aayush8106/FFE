import db from "../config/database.js";

type CreateUserInput = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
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

export const deleteUserById = (id: string): void => {
  db.prepare(`DELETE FROM users WHERE id = ?`).run(id);
};