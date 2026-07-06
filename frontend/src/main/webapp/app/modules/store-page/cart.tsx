import React, { useEffect, useState } from 'react';

import { IProduct } from 'app/model/product.model';
import { useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import CartItem from './cart-item';
import { Button, Stack } from 'react-bootstrap';
import { TextField } from '@mui/material';
import { order } from './public.reducer';
import { toast } from 'react-toastify';

export type CartPageProps = {};

const CartPage = (props: CartPageProps) => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const cart = useAppSelector(state => state.publicState.cart);
  const currentOrder = useAppSelector(state => state.publicState.currentOrder);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [totalPrice, setTotalPrices] = useState<number>(0);

  useEffect(() => {
    if (cart) {
      const total = cart.reduce((sum, p) => sum + p.totalPrice, 0);
      setTotalPrices(total);
    }
  }, [cart]);

  const handleCheckout = () => {
    if (!deliveryAddress) {
      toast.error('Must fill delivery address');
      return;
    }

    dispatch(order(deliveryAddress));
    toast.success('Order success');
  };

  useEffect(() => {
    if (currentOrder && currentOrder.id) {
      nav(`/checkout/${currentOrder.id}`);
    }
  }, [currentOrder]);

  return (
    <div className="shopping--cart" data-aos="fade-up">
      <div className="container">
        <div className="shopping--cart--container">
          <div className="row ">
            <div className="col text-center">
              <div className="section_title new_arrivals_title">
                <h2>Your Shopping Cart</h2>
              </div>
            </div>
          </div>
          <div style={{ height: 30 }}></div>
          <CartItem items={cart || {}} />

          <div style={{ height: 30 }}></div>
          <Stack>
            <TextField
              multiline
              required
              variant="outlined"
              placeholder="Delivery address"
              rows={3}
              value={deliveryAddress}
              onChange={e => setDeliveryAddress(e.target.value)}
            />
          </Stack>

          {cart !== undefined && cart !== null ? (
            <div className="d-flex flex-column justify-content-end align-items-end" style={{ paddingRight: 50 }}>
              <p>{/* SubTotal : <span style={{ color: '#FE4C50' }}>₹{totalPrice}</span> */}</p>
              <p>
                Shipping : <span style={{ color: '#FE4C50' }}>Free</span>
              </p>

              <h3 style={{ textAlign: 'center' }}>
                Total: <span style={{ color: '#FE4C50' }}>₹ {totalPrice}</span>
              </h3>
              <hr />

              <Button onClick={handleCheckout} variant="danger" size="sm" style={{ marginTop: 30 }}>
                Confirm Checkout
              </Button>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <img src="content/images/emptyCart.png" alt="" style={{ maxHeight: 400, maxWidth: 400 }} className="img-fluid" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
