import { mkdirSync , rmSync } from 'node:fs';
import { join } from 'node:path';

const USERS_STORAGE_PATH = 'F:/FFC/users';

const sanitizeFolderName = (username: string): string => {
  return username.trim().replace(/[<>:"/\\|?*]/g, '_');
};

export const createUserStorage = (userId : string , username : string) : string =>{
    const safeUsername = sanitizeFolderName(username);
    const folderName = `(${safeUsername}) ${userId}`;
    const userFolderPath = join(USERS_STORAGE_PATH, folderName);

    mkdirSync(join(userFolderPath, 'images'), { recursive: true });
    mkdirSync(join(userFolderPath, 'videos'), { recursive: true });

    return userFolderPath;
}

export const deleteUserStorage = (userId : string , username : string) : void =>{  

    const safeUsername = sanitizeFolderName(username);
    const folderName = `(${safeUsername}) ${userId}`;
    const userFolderPath = join(USERS_STORAGE_PATH, folderName);

    rmSync(userFolderPath , {recursive : true , force : true});
}