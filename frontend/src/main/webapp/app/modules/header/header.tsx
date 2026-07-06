import React, { useState } from 'react';

import LoadingBar from 'react-redux-loading-bar';

import { Link } from 'react-router';
import { AccountMenu } from 'app/shared/layout/menus';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { showCart } from '../store-page/public.reducer';
import SideCart from '../store-page/side-cart';

export interface IHeaderProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  isShop: boolean;
  ribbonEnv: string;
  isInProduction: boolean;
  isOpenAPIEnabled: boolean;
}

const Header = (props: IHeaderProps) => {
  const dispatch = useAppDispatch();

  const displayCart = useAppSelector(state => state.publicState.displayCart);
  const cartCount = useAppSelector(state => state.publicState.cartCount);

  const showCartModal = () => {
    dispatch(showCart(!displayCart));
  };

  return (
    <div id="app-header">
      <LoadingBar className="loading-bar" />
      <div className="main_nav_container">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-right">
              <div className="logo_container">
                <Link to="/">
                  Shop<span>Cube</span>
                </Link>
              </div>
              <nav className="navbar">
                <ul className="navbar_menu">
                  <li>
                    <Link to="/">home</Link>
                  </li>
                  <li className="mega-drop-down">
                    <Link to="/shop">Shop</Link>
                  </li>
                  <li>
                    <AccountMenu isShop={props.isShop} isAdmin={props.isAdmin} isAuthenticated={props.isAuthenticated} />
                  </li>
                </ul>
                <ul className="navbar_user">
                  <li className="checkout">
                    <a onClick={showCartModal}>
                      <i className="fas fa-shopping-bag"></i>
                      {cartCount !== undefined && (
                        <span id="checkout_items" className="checkout_items">
                          {cartCount}
                        </span>
                      )}
                    </a>
                  </li>
                </ul>
                <SideCart />
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
