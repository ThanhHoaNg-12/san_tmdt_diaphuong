import { IStore } from 'app/shared/model/store.model';

export interface IStoreNews {
  id?: number;
  content?: string | null;
  isActive?: boolean | null;
  store?: IStore | null;
}

export const defaultValue: Readonly<IStoreNews> = {
  isActive: false,
};
