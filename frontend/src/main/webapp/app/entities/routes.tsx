import React from 'react';
import { Route } from 'react-router';

import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';

import Product from './product';
import StoreOrder from './store-order';
import OrderDetail from './order-detail';
import Store from './store';
import StoreNews from './store-news';
import Review from './review';
import Chat from './chat';
import Notification from './notification';

export default () => {
  return (
    <div>
      <ErrorBoundaryRoutes>
        <Route path="product/*" element={<Product />} />
        <Route path="store-order/*" element={<StoreOrder />} />
        <Route path="order-detail/*" element={<OrderDetail />} />
        <Route path="store/*" element={<Store />} />
        <Route path="store-news/*" element={<StoreNews />} />
        <Route path="review/*" element={<Review />} />
        <Route path="chat/*" element={<Chat />} />
        <Route path="notification/*" element={<Notification />} />
      </ErrorBoundaryRoutes>
    </div>
  );
};
