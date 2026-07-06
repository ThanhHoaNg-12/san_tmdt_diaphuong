import axios from 'axios';
import { createAsyncThunk, createSlice, isFulfilled, isPending } from '@reduxjs/toolkit';
import { IQueryParams, createEntitySlice, serializeAxiosError } from 'app/shared/reducers/reducer.utils';
import { IProduct } from 'app/model/product.model';
import { IStore } from 'app/model/store.model';
import { IStoreOrder } from 'app/shared/model/store-order.model';
import { IRootState } from 'app/config/store';

const initialState: PublicState = {
  loading: false,
  errorMessage: null,
  shopList: [],
  shop: null,
  productList: [],
  totalShop: 0,
  totalProduct: 0,
  choosedStore: null,
  cart: [],
  cartCount: 0,
  displayCart: false,
  currentOrder: {},
  orderHistory: [],
};

export type CartProduct = {
  product: IProduct;
  quantity: number;
  totalPrice: number;
};

export type PublicState = {
  loading: boolean;
  errorMessage: string;
  shopList: Array<IStore>;
  shop: IStore;
  productList: Array<IProduct>;
  totalShop: number;
  totalProduct: number;
  choosedStore: IStore;
  cart: Array<CartProduct>;
  cartCount: number;
  displayCart: boolean;
  currentOrder: IStoreOrder;
  orderHistory: Array<IStoreOrder>;
};

const apiUrl = '/api/public';

export const getAllShop = createAsyncThunk(
  'public/fetch_shop',
  async ({ page, size, sort }: IQueryParams) => {
    const requestUrl = `${apiUrl}/shop?${sort ? `page=${page}&size=${size}&sort=${sort}&` : ''}cacheBuster=${new Date().getTime()}`;
    return axios.get<IStore[]>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const getShop = createAsyncThunk(
  'public/fetch_shop_detail',
  async (id: string) => {
    const requestUrl = `${apiUrl}/shop/${id}`;
    return axios.get<IStore>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const getStoreProduct = createAsyncThunk(
  'public/fetch_shop_product',
  async ({ page, size, sort, id }: IQueryParams & { id: string }) => {
    const requestUrl = `${apiUrl}/shop/${id}/products?${sort ? `page=${page}&size=${size}&sort=${sort}&` : ''}cacheBuster=${new Date().getTime()}`;
    return axios.get<IProduct[]>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const order = createAsyncThunk(
  'public/order_cart',
  async (arg: string, { getState }) => {
    const currentState = getState() as IRootState;
    const publicState: PublicState = currentState.publicState;
    const requestUrl = `/api/order`;

    const postPayload = {
      storeId: publicState.choosedStore.id,
      deliveryAddress: arg,
      carts: publicState.cart.map(m => {
        return {
          productId: m.product.id,
          quantity: m.quantity,
          totalPrice: m.totalPrice,
        };
      }),
    };

    return axios.post<IStoreOrder>(requestUrl, postPayload);
  },
  { serializeError: serializeAxiosError },
);

export const getOrderStatus = createAsyncThunk(
  'public/fetch_order_detail',
  async (id: string) => {
    const requestUrl = `/api/order/${id}`;
    return axios.get<IStoreOrder>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const completeOrder = createAsyncThunk(
  'public/complete_order',
  async (id: string) => {
    const requestUrl = `/api/order/${id}`;
    return axios.patch<IStoreOrder>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const getOrderHistory = createAsyncThunk(
  'public/fetch_order_history',
  async () => {
    const requestUrl = `/api/order/customer`;
    return axios.get<IStoreOrder[]>(requestUrl);
  },
  { serializeError: serializeAxiosError },
);

export const PublicSlice = createSlice({
  name: 'public',
  initialState,
  reducers: {
    reset() {
      return initialState;
    },
    addCard: (state, action) => {
      if (!state.choosedStore || action.payload.store.id != state.choosedStore.id) {
        return {
          ...state,
          choosedStore: action.payload.store,
          cart: [
            {
              product: action.payload.cart,
              quantity: 1,
              totalPrice: action.payload.cart.productPrice,
            },
          ],
          cartCount: 1,
        };
      } else {
        const existed = state.cart.find(f => f.product.id === action.payload.cart.id);

        if (existed) {
          const newCart = state.cart.map(m => {
            if (m.product.id === action.payload.cart.id) {
              return { ...m, quantity: m.quantity + 1, totalPrice: m.totalPrice + action.payload.cart.productPrice };
            }
            return m;
          });

          return {
            ...state,
            choosedStore: action.payload.store,
            cart: newCart,
            cartCount: newCart.length,
          };
        } else {
          const newCart = [
            ...state.cart,
            {
              product: action.payload.cart,
              quantity: 1,
              totalPrice: action.payload.cart.productPrice,
            },
          ];
          return {
            ...state,
            choosedStore: action.payload.store,
            cart: newCart,
            cartCount: newCart.length,
          };
        }
      }
    },
    addQuantity: (state, action) => {
      const existed = state.cart.find(f => f.product.id === action.payload);

      const newExisted = {
        ...existed,
        quantity: existed.quantity + 1,
        totalPrice: existed.product.productPrice * (existed.quantity + 1),
      };
      const nextCarts = state.cart.map((c, i) => {
        if (c.product.id === newExisted.product.id) {
          return newExisted;
        } else {
          return c;
        }
      });

      return {
        ...state,
        cart: nextCarts,
      };
    },
    minusQuantity(state, action) {
      const existed = state.cart.find(f => f.product.id === action.payload);

      if (existed.quantity > 1) {
        const newExisted = {
          ...existed,
          quantity: existed.quantity - 1,
          totalPrice: existed.product.productPrice * (existed.quantity - 1),
        };
        const nextCarts = state.cart.map((c, i) => {
          if (c.product.id === newExisted.product.id) {
            return newExisted;
          } else {
            return c;
          }
        });
        return {
          ...state,
          cart: nextCarts,
        };
      } else {
        const newCart = state.cart.filter(a => a.product.id !== action.payload);
        return {
          ...state,
          cart: newCart,
          cartCount: state.cartCount - 1,
        };
      }
    },
    clearCart(state, action) {
      return {
        ...state,
        choosedStore: null,
        cart: [],
        cartCount: 0,
      };
    },
    showCart(state, action) {
      return {
        ...state,
        displayCart: action.payload,
      };
    },
    clearOrder(state) {
      return {
        ...state,
        currentOrder: null,
      };
    },
  },
  extraReducers(builder) {
    builder
      .addMatcher(isFulfilled(getAllShop), (state, action) => {
        const { data, headers } = action.payload;

        return {
          ...state,
          loading: false,
          shopList: data,
          totalShop: parseInt(headers['x-total-count'], 10),
        };
      })
      .addMatcher(isFulfilled(getShop), (state, action) => {
        const { data, headers } = action.payload;

        return {
          ...state,
          loading: false,
          shop: data,
          totalShop: parseInt(headers['x-total-count'], 10),
        };
      })
      .addMatcher(isFulfilled(getStoreProduct), (state, action) => {
        const { data, headers } = action.payload;

        return {
          ...state,
          loading: false,
          productList: data,
          totalProduct: parseInt(headers['x-total-count'], 10),
        };
      })
      .addMatcher(isFulfilled(getOrderHistory), (state, action) => {
        return {
          ...state,
          loading: false,
          orderHistory: action.payload.data,
        };
      })
      .addMatcher(isFulfilled(order), (state, action) => {
        return {
          ...state,
          loading: false,
          currentOrder: action.payload.data,
        };
      })
      .addMatcher(isFulfilled(getOrderStatus), (state, action) => {
        return {
          ...state,
          loading: false,
          currentOrder: action.payload.data,
        };
      })
      .addMatcher(isFulfilled(completeOrder), (state, action) => {
        return {
          ...state,
          loading: false,
          currentOrder: null,
        };
      })
      .addMatcher(isPending(getOrderHistory, getAllShop, getStoreProduct, getShop, order, getOrderStatus, completeOrder), state => {
        state.errorMessage = null;
        state.loading = true;
      });
  },
});

export const { reset, addCard, clearCart, showCart, addQuantity, minusQuantity, clearOrder } = PublicSlice.actions;
export default PublicSlice.reducer;
