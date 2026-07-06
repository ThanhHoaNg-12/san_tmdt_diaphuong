import React, { useEffect, useState } from 'react';

import { Modal } from 'react-bootstrap';
import './side-cart.css';
import { IProduct } from 'app/model/product.model';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { useNavigate } from 'react-router';
import { clearOrder, showCart } from './public.reducer';
import { buildImageUrl } from 'app/shared/util/file-utils';

export type SideCartProps = {};

const SideCart = () => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);
  const cart = useAppSelector(state => state.publicState.cart);
  const displayCart = useAppSelector(state => state.publicState.displayCart);

  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (cart) {
      const total = cart.reduce((sum, obj: IProduct) => {
        const value = Number(obj.productPrice);
        return sum + (isNaN(value) ? 0 : value);
      }, 0);

      setTotal(total);
    }
  }, [cart]);

  return (
    <Modal show={displayCart} onHide={() => dispatch(showCart(!displayCart))} className="right">
      <Modal.Header closeButton>
        <Modal.Title>Your Cart</Modal.Title>
        {cart !== undefined && cart !== null ? (
          <span
            className="checkout--btn"
            onClick={() => {
              dispatch(showCart(!displayCart));
              dispatch(clearOrder());
              nav('/cart');
            }}
          >
            checkout{' '}
          </span>
        ) : null}
      </Modal.Header>
      <Modal.Body className="modal-body-content">
        {!isAuthenticated && (
          <div className="empty--basket">
            <h4>Please login to view cart</h4>
            <img src="content/images/emptyCart.png" className="img-fluid" />
          </div>
        )}

        {cart !== undefined &&
          cart !== null &&
          Object.keys(cart).map(id => {
            return (
              <div key={id} className="basket--item">
                <div className="basket--item--img">
                  <img src={buildImageUrl(cart[id].product.mainImage?.storageId)} alt="" />
                </div>
                <div className="basket--item--details">
                  <div className="basket--item--title">{cart[id].product.productName}</div>
                  <div className="basket--item--quantity">
                    Quantity: <span>{cart[id].quantity}</span>
                  </div>
                  <div className="basket--item--price">
                    {' '}
                    Price: <span>₹{cart[id].product.productPrice}</span>
                  </div>
                </div>
              </div>
            );
          })}
        {cart !== undefined && cart !== null && (
          <div className="total--price-container">
            <h3 style={{ textAlign: 'center' }}>
              Total: <span style={{ color: '#FE4C50' }}>₹{total}</span>{' '}
            </h3>
            <button
              className="btn btn-wide log-btn checkout--btn"
              style={{ marginTop: 20 }}
              onClick={() => {
                dispatch(showCart(!displayCart));
                dispatch(clearOrder());
                nav('/cart');
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default SideCart;
