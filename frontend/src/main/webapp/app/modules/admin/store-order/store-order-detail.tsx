import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { acceptOrder, getEntity, refuseOrder } from './store-order.reducer';
import { Box, Stack } from '@mui/material';
import { IStoreOrder } from 'app/shared/model/store-order.model';
import ProductItem from './product-item';
import { toast } from 'react-toastify';

export const StoreOrderDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const storeOrderEntity: IStoreOrder = useAppSelector(state => state.storeOrder.entity);

  const acceptOrderClick = () => {
    dispatch(acceptOrder(storeOrderEntity));
    toast.success('Accept order, please delivery');
  };

  const refuseOrderClick = () => {
    dispatch(refuseOrder(storeOrderEntity));
    toast.success('Refuse order!');
  };

  return (
    <Stack direction="row">
      <Box width="30%">
        <h2 data-cy="storeOrderDetailsHeading">Store Order</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{storeOrderEntity.id}</dd>
          <dt>
            <span id="orderNumber">Order Number</span>
          </dt>
          <dd>{storeOrderEntity.orderNumber}</dd>
          <dt>
            <span id="totalPrice">Total Price</span>
          </dt>
          <dd>{storeOrderEntity.totalPrice}</dd>
          <dt>
            <span id="deliveryAddress">Delivery Address</span>
          </dt>
          <dd>{storeOrderEntity.deliveryAddress}</dd>
          <dt>
            <span id="orderStatus">Order Status</span>
          </dt>
          <dd>{storeOrderEntity.orderStatus}</dd>
        </dl>
        <Button tag={Link} to="/shop-admin/order" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        {storeOrderEntity.orderStatus === 'ORDER_PLACED' && (
          <>
            <Button onClick={() => acceptOrderClick()} color="primary" data-cy="entityEditButton">
              <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Accept</span>
            </Button>

            <Button onClick={() => refuseOrderClick()} color="danger" data-cy="entityDeleteButton">
              <FontAwesomeIcon icon="trash" /> <span className="d-none d-md-inline">Decline</span>
            </Button>
          </>
        )}
      </Box>

      <Box width="70%">{storeOrderEntity.details && storeOrderEntity.details.map(m => <ProductItem item={m} key={m.id} />)}</Box>
    </Stack>
  );
};

export default StoreOrderDetail;
