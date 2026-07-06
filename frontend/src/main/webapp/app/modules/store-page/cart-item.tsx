import React from 'react';

import { buildImageUrl } from 'app/shared/util/file-utils';
import { addQuantity, CartProduct, minusQuantity } from './public.reducer';
import { useAppDispatch } from 'app/config/store';

export type CartItemProps = {
  items: CartProduct;
};

const CartItem = (props: CartItemProps) => {
  const { items } = props;
  const dispatch = useAppDispatch();

  const handleAdd = (id: number) => {
    dispatch(addQuantity(id));
  };

  const handleMinus = (id: number) => {
    dispatch(minusQuantity(id));
  };

  return (
    <div style={{ marginTop: 30 }}>
      {items !== undefined &&
        items !== null &&
        Object.keys(items).map(id => (
          <div className="row shopping--cart--item" key={id} data-aos="fade-up">
            <div className="col-sm-2">
              <div className="cart--item--img">
                <img src={buildImageUrl(items[id].product.mainImage?.storageId)} alt="" className="img-fluid" />
              </div>
            </div>
            <div className="col-sm-5">
              <div className="basket--item--title" style={{ marginTop: 10, marginBottom: 10 }}>
                {items[id].product.productName}
              </div>
              <div className="basket--item--quantity" style={{ marginTop: 10, marginBottom: 10 }}>
                Quantity: <span>{items[id].quantity}</span>
              </div>
              <div className="basket--item--price" style={{ marginTop: 10, marginBottom: 10 }}>
                {' '}
                Price: <span>₹{items[id].product.productPrice}</span>
              </div>
            </div>
            <div className="col-sm-5">
              <div className="quantity d-flex flex-column flex-sm-row align-items-sm-center">
                <span>Quantity:</span>
                <div className="quantity_selector">
                  <span className="minus" onClick={() => handleMinus(items[id].product.id)}>
                    <i className="fa fa-minus" aria-hidden="true"></i>
                  </span>
                  <span id="quantity_value"> {items[id].quantity}</span>
                  <span className="plus" onClick={() => handleAdd(items[id].product.id)}>
                    <i className="fa fa-plus" aria-hidden="true"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default CartItem;
