import { IStoreOrder } from 'app/shared/model/store-order.model';

export interface IOrderDetail {
  id?: number;
  orderNumber?: string | null;
  totalPrice?: number | null;
  deliveryAddress?: string | null;
  orderStatus?: string | null;
  isSuccess?: boolean | null;
  order?: IStoreOrder | null;
}

export const defaultValue: Readonly<IOrderDetail> = {
  isSuccess: false,
};
