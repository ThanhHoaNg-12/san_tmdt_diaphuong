export interface IAppFile {
  id?: number;
  name?: string;
  type?: string;
  locationType?: string;
  storageId?: string;
  size?: string;
}

export const defaultValue: Readonly<IAppFile> = {};
