import React from 'react';
import { Route } from 'react-router';

import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';

import StoreOrder from './store-order';
import StoreOrderDetail from './store-order-detail';
import StoreOrderUpdate from './store-order-update';
import StoreOrderDeleteDialog from './store-order-delete-dialog';

const StoreOrderRoutes = () => (
  <ErrorBoundaryRoutes>
    <Route index element={<StoreOrder />} />
    <Route path="new" element={<StoreOrderUpdate />} />
    <Route path=":id">
      <Route index element={<StoreOrderDetail />} />
      <Route path="edit" element={<StoreOrderUpdate />} />
      <Route path="delete" element={<StoreOrderDeleteDialog />} />
    </Route>
  </ErrorBoundaryRoutes>
);

export default StoreOrderRoutes;
