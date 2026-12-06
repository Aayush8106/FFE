import { hash } from 'bcryptjs';

export const hashPassword = async (password: string): Promise<string> => {
  return hash(password, 12);
};