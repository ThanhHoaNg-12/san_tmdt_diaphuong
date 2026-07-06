export interface IChat {
  id?: number;
  chat?: string | null;
}

export const defaultValue: Readonly<IChat> = {};
