export interface IStore {
  id?: number;
  storeName?: string | null;
  storeAddress?: string | null;
  storeDesc?: string | null;
  isActive?: boolean | null;
}

export const defaultValue: Readonly<IStore> = {
  isActive: false,
};
