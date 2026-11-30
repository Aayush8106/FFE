import Database from 'better-sqlite3';
import fs from 'fs';

const dbPath = 'F:/FFC/database/ffc.db';

fs.mkdirSync('F:/FFC/database', { recursive: true });

const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export default db;