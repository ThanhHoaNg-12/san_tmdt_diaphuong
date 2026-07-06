import React, { useCallback, useEffect } from 'react';

import { useNavigate, useParams } from 'react-router';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { Box, Stepper, Step, StepLabel, LinearProgress, Stack, CircularProgress, Card, CardContent, Grid, Typography } from '@mui/material';
import { completeOrder, getOrderStatus, order } from './public.reducer';
import { Button } from 'react-bootstrap';

const steps = ['Order', 'Wait for confirm', 'Delivery', 'Done'];
const orderStatus = new Map<string, number>([
  ['ORDER_PLACED', 1],
  ['ORDER_IN_PROGRESS', 2],
  ['ORDER_SUCCESS', 3],
  ['ORDER_DECLINE', 5],
]);

export type CheckOutPageProps = {};

const CheckOutPage = (props: CheckOutPageProps) => {
  const { id } = useParams<'id'>();

  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const currentOrder = useAppSelector(state => state.publicState.currentOrder);
  const loading = useAppSelector(state => state.publicState.loading);

  useEffect(() => {
    dispatch(getOrderStatus(id));
  }, []);

  useEffect(() => {
    if (!loading && !currentOrder) {
      nav('/home');
    }
  }, [loading]);

  const fetchOrderStatus = useCallback(async () => {
    if (id) {
      dispatch(getOrderStatus(id));
    }
  }, [id]);

  useEffect(() => {
    const intervalId = setInterval(fetchOrderStatus, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const handleDone = () => {
    dispatch(completeOrder(id));
    nav('/checkout-complete');
  };

  return (
    <Box sx={{ width: '100%', marginTop: '50px', marginBottom: '50px' }}>
      <div className="row ">
        <div className="col text-center">
          <div className="section_title new_arrivals_title">
            <h2>Your Order is being processed</h2>
          </div>
        </div>
      </div>
      <Stepper sx={{ marginTop: '50px' }} activeStep={orderStatus.get(currentOrder.orderStatus)} alternativeLabel>
        {steps.map(label => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Stack direction="row" justifyContent="center">
        {!currentOrder.isSuccess && <CircularProgress />}
      </Stack>

      <Stack direction="row" justifyContent="center" marginTop="50px">
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Order Details
            </Typography>
            <Grid container spacing={2}>
              <Stack direction="row">
                <Typography variant="subtitle2">Order Number:</Typography>
                <Typography>{currentOrder.orderNumber || 'N/A'}</Typography>
              </Stack>
              <Stack direction="row">
                <Typography variant="subtitle2">Delivery Address:</Typography>
                <Typography>{currentOrder.deliveryAddress || 'N/A'}</Typography>
              </Stack>
              <Stack direction="row">
                <Typography variant="subtitle2">Order Status:</Typography>
                <Typography>{currentOrder.orderStatus || 'N/A'}</Typography>
              </Stack>
            </Grid>
          </CardContent>
        </Card>
      </Stack>

      <Stack marginTop="30px" marginBottom="59px" direction="row" justifyContent="center">
        <Button
          disabled={currentOrder && currentOrder.orderStatus != 'ORDER_IN_PROGRESS'}
          onClick={handleDone}
          variant="danger"
          size="sm"
          style={{ marginTop: 30 }}
        >
          Confirm Delivery
        </Button>
      </Stack>
    </Box>
  );
};

export default CheckOutPage;
