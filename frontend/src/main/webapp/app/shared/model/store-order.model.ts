import { IStore } from 'app/shared/model/store.model';
import { IProduct } from './product.model';

export interface IStoreOrder {
  id?: number;
  orderNumber?: string | null;
  totalPrice?: number | null;
  deliveryAddress?: string | null;
  orderStatus?: string | null;
  isSuccess?: boolean | null;
  store?: IStore | null;
  details?: IOrderProduct[];
}

export interface IOrderProduct {
  id?: number;
  product?: IProduct;
  quantity?: number;
  totalPrice?: number;
}

export const defaultValue: Readonly<IStoreOrder> = {
  isSuccess: false,
};
