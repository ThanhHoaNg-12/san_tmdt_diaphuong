import { IAppFile } from 'app/model/app-file.model';
import { IStore } from 'app/shared/model/store.model';

export interface IProduct {
  id?: number;
  productName?: string | null;
  productCode?: string | null;
  productPrice?: number | null;
  productDesc?: string | null;
  isActive?: boolean | null;
  store?: IStore | null;

  mainImage?: IAppFile | null;
  productImage1?: IAppFile | null;
  productImage2?: IAppFile | null;
  productImage3?: IAppFile | null;
}

export const defaultValue: Readonly<IProduct> = {
  isActive: false,
};
