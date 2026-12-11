import type { Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdirSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import db from '../config/database.js';
import { createFolder, findFolderById, listFolders } from '../models/folder.model.js';
import { findUserById } from '../models/user.model.js';
import { getUserMediaPath } from '../services/storage.service.js';

export const createFolderController = (req: Request, res: Response) => {
  const userId = res.locals.userId;
  const { name, parentFolderId = null } = req.body ?? {};
  const folderName = typeof name === 'string' ? name.trim() : '';

  const invalidName =
    !folderName ||
    folderName === '.' ||
    folderName === '..' ||
    folderName.includes('/') ||
    folderName.includes('\\') ||
    folderName.includes('\0') ||
    Buffer.byteLength(folderName, 'utf8') > 255;

  if (invalidName) {
    return res.status(400).json({ message: 'Enter a valid folder name' });
  }

  if (parentFolderId !== null && (typeof parentFolderId !== 'string' || !parentFolderId.trim())) {
    return res.status(400).json({ message: 'Invalid parent folder ID' });
  }

  const user = findUserById(userId);

  if (!user) {
    return res.status(401).json({ message: 'User not found' });
  }

  const parentNames: string[] = [];
  let currentParentId: string | null = parentFolderId;

  while (currentParentId !== null) {
    const parent = findFolderById(currentParentId, userId);

    if (!parent) {
      return res.status(404).json({ message: 'Parent folder not found' });
    }

    parentNames.unshift(parent.name);
    currentParentId = parent.parentFolderId;
  }

  const mediaPath = getUserMediaPath(user.id, user.name);
  const folderPath = join(mediaPath, ...parentNames, folderName);
  const folder = { id: randomUUID(), userId, parentFolderId, name: folderName };
  let createdOnDisk = false;

  try {
    db.transaction(() => {
      createFolder(folder);
      mkdirSync(folderPath);
      createdOnDisk = true;
    })();

    return res.status(201).json({
      folder: { id: folder.id, name: folder.name, parentFolderId: folder.parentFolderId },
    });
  } catch (error) {
    if (createdOnDisk) {
      try {
        rmdirSync(folderPath);
      } catch (cleanupError) {
        console.error('Folder cleanup failed', cleanupError);
      }
    }

    const code = (error as NodeJS.ErrnoException).code;

    if (code === 'SQLITE_CONSTRAINT_UNIQUE' || code === 'EEXIST') {
      return res.status(409).json({ message: 'Folder already exists here' });
    }

    console.error('Folder creation failed', error);
    return res.status(500).json({ message: 'Could not create folder' });
  }
};

export const listFoldersController = (req: Request, res: Response) => {
  const userId = res.locals.userId;
  const parentFolderId = req.query.parentFolderId ?? null;

  if (parentFolderId !== null && (typeof parentFolderId !== 'string' || !parentFolderId.trim())) {
    return res.status(400).json({ message: 'Invalid parent folder ID' });
  }

  if (parentFolderId !== null && !findFolderById(parentFolderId, userId)) {
    return res.status(404).json({ message: 'Parent folder not found' });
  }

  return res.json({ folders: listFolders(userId, parentFolderId) });
};