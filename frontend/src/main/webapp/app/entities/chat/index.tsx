import React from 'react';
import { Route } from 'react-router';

import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';

import Chat from './chat';
import ChatDetail from './chat-detail';
import ChatUpdate from './chat-update';
import ChatDeleteDialog from './chat-delete-dialog';

const ChatRoutes = () => (
  <ErrorBoundaryRoutes>
    <Route index element={<Chat />} />
    <Route path="new" element={<ChatUpdate />} />
    <Route path=":id">
      <Route index element={<ChatDetail />} />
      <Route path="edit" element={<ChatUpdate />} />
      <Route path="delete" element={<ChatDeleteDialog />} />
    </Route>
  </ErrorBoundaryRoutes>
);

export default ChatRoutes;
