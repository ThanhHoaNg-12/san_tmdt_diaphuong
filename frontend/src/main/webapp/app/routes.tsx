import React from 'react';
import { Route } from 'react-router';

import Loadable from 'react-loadable';

import Login from 'app/modules/login/login';
import Register from 'app/modules/account/register/register';
import Activate from 'app/modules/account/activate/activate';
import PasswordResetInit from 'app/modules/account/password-reset/init/password-reset-init';
import PasswordResetFinish from 'app/modules/account/password-reset/finish/password-reset-finish';
import Logout from 'app/modules/login/logout';
import Home from 'app/modules/home/home';
import EntitiesRoutes from 'app/entities/routes';
import PrivateRoute from 'app/shared/auth/private-route';
import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';
import PageNotFound from 'app/shared/error/page-not-found';
import { AUTHORITIES } from 'app/config/constants';
import RegisterAsShopPage from './modules/account/register/register-as-store';
import StoreList from './modules/store-page/store-list';
import StorePage from './modules/store-page/store-page';
import CartPage from './modules/store-page/cart';
import CheckOutPage from './modules/store-page/check-out';
import CompletePage from './modules/store-page/complete';
import OrderHistory from './modules/store-page/order-history';

const loading = <div>loading ...</div>;

const Account = Loadable({
  loader: () => import(/* webpackChunkName: "account" */ 'app/modules/account'),
  loading: () => loading,
});

const Admin = Loadable({
  loader: () => import(/* webpackChunkName: "administration" */ 'app/modules/admin/admin-layout'),
  loading: () => loading,
});

const Shop = Loadable({
  loader: () => import(/* webpackChunkName: "administration" */ 'app/modules/admin/admin-layout'),
  loading: () => loading,
});

const AppRoutes = () => {
  return (
    <div className="view-routes">
      <ErrorBoundaryRoutes>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="logout" element={<Logout />} />
        <Route path="account">
          <Route
            path="*"
            element={
              <PrivateRoute hasAnyAuthorities={[AUTHORITIES.ADMIN, AUTHORITIES.USER]}>
                <Account />
              </PrivateRoute>
            }
          />
          <Route path="register" element={<Register />} />
          <Route path="register-shop" element={<RegisterAsShopPage />} />
          <Route path="activate" element={<Activate />} />
          <Route path="reset">
            <Route path="request" element={<PasswordResetInit />} />
            <Route path="finish" element={<PasswordResetFinish />} />
          </Route>
        </Route>

        <Route path="shop" element={<StoreList />} />
        <Route path="shop/:id" element={<StorePage />} />

        <Route path="cart" element={<CartPage />} />
        <Route path="checkout/:id" element={<CheckOutPage />} />
        <Route path="checkout-complete" element={<CompletePage />} />

        <Route path="order-history" element={<OrderHistory />} />

        <Route
          path="shop-admin/*"
          element={
            <PrivateRoute hasAnyAuthorities={[AUTHORITIES.ADMIN, AUTHORITIES.SHOP]}>
              <Shop />
            </PrivateRoute>
          }
        />

        <Route
          path="admin/*"
          element={
            <PrivateRoute hasAnyAuthorities={[AUTHORITIES.ADMIN, AUTHORITIES.SHOP]}>
              <Admin />
            </PrivateRoute>
          }
        />

        <Route
          path="entities/*"
          element={
            <PrivateRoute hasAnyAuthorities={[AUTHORITIES.USER]}>
              <EntitiesRoutes />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<PageNotFound />} />
      </ErrorBoundaryRoutes>
    </div>
  );
};

export default AppRoutes;
