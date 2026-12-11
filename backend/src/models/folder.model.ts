import db from '../config/database.js';

type CreateFolderInput = {
  id: string;
  userId: string;
  parentFolderId: string | null;
  name: string;
};

type FolderRecord = {
  id: string;
  parentFolderId: string | null;
  name: string;
};

export const createFolder = (folder: CreateFolderInput): void => {
  db.prepare(`
    INSERT INTO folders (id, user_id, parent_folder_id, name)
    VALUES (?, ?, ?, ?)
  `).run(folder.id, folder.userId, folder.parentFolderId, folder.name);
};

export const findFolderById = (folderId: string, userId: string): FolderRecord | undefined => {
  return db.prepare(`
    SELECT id, parent_folder_id AS parentFolderId, name
    FROM folders
    WHERE id = ? AND user_id = ?
  `).get(folderId, userId) as FolderRecord | undefined;
};

export const listFolders = (userId: string, parentFolderId: string | null): FolderRecord[] => {
  return db.prepare(`
    SELECT id, parent_folder_id AS parentFolderId, name
    FROM folders
    WHERE user_id = ? AND parent_folder_id IS ?
    ORDER BY name COLLATE NOCASE, id
  `).all(userId, parentFolderId) as FolderRecord[];
};