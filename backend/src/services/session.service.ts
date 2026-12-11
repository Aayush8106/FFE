import { createHash, randomBytes } from 'node:crypto';
import db from '../config/database.js';

const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

type StoredSession = {
  user_id: string;
  expires_at: number;
};

const hashSessionToken = (token: string): string => {
  return createHash('sha256').update(token).digest('hex');
};

export const createSession = (userId: string) => {
  const token = randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(token);
  const currentTime = Math.floor(Date.now() / 1000);
  const expiresAt = currentTime + SESSION_DURATION_SECONDS;

  db.prepare(`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (?, ?, ?)
  `).run(tokenHash, userId, expiresAt);

  return {
    token,
    expiresAt
  };
};

export const getSessionUserId = (token: string): string | null => {
  const tokenHash = hashSessionToken(token);

  const session = db.prepare(`
    SELECT user_id, expires_at
    FROM sessions
    WHERE token_hash = ?
  `).get(tokenHash) as StoredSession | undefined;

  if (!session) {
    return null;
  }

  const currentTime = Math.floor(Date.now() / 1000);

  if (session.expires_at <= currentTime) {
    deleteSession(token);
    return null;
  }

  return session.user_id;
};

export const deleteSession = (token: string): void => {
  const tokenHash = hashSessionToken(token);

  db.prepare(`
    DELETE FROM sessions
    WHERE token_hash = ?
  `).run(tokenHash);
};

export const deleteExpiredSessions = (): void => {
  const currentTime = Math.floor(Date.now() / 1000);

  db.prepare(`
    DELETE FROM sessions
    WHERE expires_at <= ?
  `).run(currentTime);
};