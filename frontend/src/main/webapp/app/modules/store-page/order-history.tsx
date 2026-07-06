import React, { useEffect, useState } from 'react';

import { Link, useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import {
  Box,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getOrderHistory } from './public.reducer';

export type OrderHistoryProps = {};

const OrderHistory = (props: OrderHistoryProps) => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getOrderHistory());
  }, []);

  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  const orderHistory = useAppSelector(state => state.publicState.orderHistory);

  const handleExpandClick = (orderId: number) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <Box sx={{ width: '100%', marginTop: '50px', marginBottom: '150px' }}>
      <div className="col text-center">
        <div className="section_title new_arrivals_title">
          <h2>Order History!</h2>
        </div>
      </div>

      <Box sx={{ width: '100%', textAlign: 'center', marginTop: '30px' }}>
        <Box sx={{ maxWidth: 800, margin: '0 auto', p: 2 }}>
          <List disablePadding>
            {orderHistory.map(order => (
              <React.Fragment key={order.id}>
                <ListItem alignItems="center">
                  <ListItemText
                    primary={`Order Number: ${order.orderNumber || 'N/A'}`}
                    secondary={`Total Price: $${order.totalPrice !== null ? order.totalPrice.toFixed(2) : 'N/A'} - Status: ${order.orderStatus || 'N/A'}`}
                  />
                  <ListItemSecondaryAction>
                    <IconButton edge="end" aria-label="details" onClick={() => handleExpandClick(order.id!)}>
                      <VisibilityIcon />
                      {expandedOrderId === order.id ? <ExpandLess /> : <ExpandMore />}
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
                <Collapse in={expandedOrderId === order.id} timeout="auto" unmountOnExit>
                  <Paper sx={{ mt: 1, p: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Order Details
                    </Typography>
                    <Typography variant="body2">Order Number: {order.orderNumber || 'N/A'}</Typography>
                    <Typography variant="body2">Total Price: ${order.totalPrice !== null ? order.totalPrice.toFixed(2) : 'N/A'}</Typography>
                    <Typography variant="body2">Delivery Address: {order.deliveryAddress || 'N/A'}</Typography>
                    <Typography variant="body2">Order Status: {order.orderStatus || 'N/A'}</Typography>

                    {order.store && (
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="subtitle2">Store Information:</Typography>
                        <Typography variant="body2">Store Name: {order.store.storeName || 'N/A'}</Typography>
                        <Typography variant="body2">Store Address: {order.store.storeAddress || 'N/A'}</Typography>
                      </Box>
                    )}
                    {/* You can add more detailed information here if available */}
                  </Paper>
                </Collapse>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Box>
      </Box>
    </Box>
  );
};

export default OrderHistory;
