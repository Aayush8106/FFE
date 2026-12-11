import { hash , compare } from 'bcryptjs';

export const hashPassword = async (password: string): Promise<string> => {
  return hash(password, 12);
};

export const comparePassword = async (password: string, passwordHash: string): Promise<boolean> => {
  return compare(password, passwordHash);
};