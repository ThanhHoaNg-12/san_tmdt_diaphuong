import React from 'react';

import { Avatar, Stack, Typography } from '@mui/material';
import { IProduct } from 'app/model/product.model';
import { formatPrice } from 'app/shared/util/format-currency';
import { useNavigate } from 'react-router';
import { buildImageUrl } from 'app/shared/util/file-utils';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { IStore } from 'app/model/store.model';
import { addCard } from './public.reducer';
import { toast } from 'react-toastify';

export type MiniProductProps = {
  product: IProduct;
};

const MiniProduct = (props: MiniProductProps) => {
  const nav = useNavigate();
  const { product } = props;
  const dispatch = useAppDispatch();

  const shop = useAppSelector(state => state.publicState.shop);
  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);

  const addToCart = (product: IProduct) => {
    if (!isAuthenticated) {
      toast.error('Need login to add cart');
    } else {
      dispatch(
        addCard({
          store: shop,
          cart: product,
        }),
      );
    }
  };

  return (
    <div className="product-item men">
      <div className="product discount product_filter" onClick={() => nav(`product/${product.id}`)}>
        <div className="product_image">
          <img src={buildImageUrl(product.mainImage?.storageId)} alt="" className="img-fluid" />
        </div>
        <div className="favorite favorite_left">
          <i className="far fa-heart"></i>
        </div>
        <div className="product_bubble product_bubble_right product_bubble_red d-flex flex-column align-items-center">
          <span>{formatPrice(-30000)}</span>
        </div>
        <div className="product_info">
          <h6 className="product_name">
            <div>{product.productName}</div>
          </h6>
          <div className="product_price">
            ₹ {product.productPrice}
            <span> ₹ {(product.productPrice + 30000).toFixed(2)}</span>
          </div>
        </div>
      </div>
      <div className="red_button add_to_cart_button" onClick={() => addToCart(product)}>
        <div style={{ color: '#ffffff' }}>add to cart</div>
      </div>
    </div>
  );
};

export default MiniProduct;
