import { IProduct } from './product.model';
import { IAppFile } from './app-file.model';

export interface IStore {
  id?: number;
  storeName?: string | null;
  storeAddress?: string | null;
  storeDesc?: string | null;
  isActive?: boolean | null;

  storeAvatar?: IAppFile;
  storeProduct?: IProduct[];
}
