import { IAppFile } from './app-file.model';

export interface IProduct {
  id?: number;
  productName?: string | null;
  productCode?: string | null;
  productPrice?: number | null;
  productDesc?: string | null;
  isActive?: boolean | null;

  productImage1: IAppFile;
  productImage2: IAppFile;
  productImage3: IAppFile;
  mainImage: IAppFile;
}
