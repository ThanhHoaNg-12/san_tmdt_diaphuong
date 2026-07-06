import React from 'react';
import { Route } from 'react-router';

import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';

import StoreNews from './store-news';
import StoreNewsDetail from './store-news-detail';
import StoreNewsUpdate from './store-news-update';
import StoreNewsDeleteDialog from './store-news-delete-dialog';

const StoreNewsRoutes = () => (
  <ErrorBoundaryRoutes>
    <Route index element={<StoreNews />} />
    <Route path="new" element={<StoreNewsUpdate />} />
    <Route path=":id">
      <Route index element={<StoreNewsDetail />} />
      <Route path="edit" element={<StoreNewsUpdate />} />
      <Route path="delete" element={<StoreNewsDeleteDialog />} />
    </Route>
  </ErrorBoundaryRoutes>
);

export default StoreNewsRoutes;
