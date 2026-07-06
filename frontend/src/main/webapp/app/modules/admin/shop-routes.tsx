import React from 'react';

import { Route } from 'react-router';
import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';
import DashBoard from '../dashboard/dashboard';
import ProductRoutes from './product';
import OrderRoutes from './store-order';

const ShopRoutes = () => (
  <div>
    <ErrorBoundaryRoutes>
      <Route path="product/*" element={<ProductRoutes />} />
      <Route path="order/*" element={<OrderRoutes />} />
      <Route path="*" element={<DashBoard />} />
    </ErrorBoundaryRoutes>
  </div>
);

export default ShopRoutes;
