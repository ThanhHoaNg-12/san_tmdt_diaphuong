import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './order-detail.reducer';

export const OrderDetailDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const orderDetailEntity = useAppSelector(state => state.orderDetail.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="orderDetailDetailsHeading">Order Detail</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{orderDetailEntity.id}</dd>
          <dt>
            <span id="orderNumber">Order Number</span>
          </dt>
          <dd>{orderDetailEntity.orderNumber}</dd>
          <dt>
            <span id="totalPrice">Total Price</span>
          </dt>
          <dd>{orderDetailEntity.totalPrice}</dd>
          <dt>
            <span id="deliveryAddress">Delivery Address</span>
          </dt>
          <dd>{orderDetailEntity.deliveryAddress}</dd>
          <dt>
            <span id="orderStatus">Order Status</span>
          </dt>
          <dd>{orderDetailEntity.orderStatus}</dd>
          <dt>
            <span id="isSuccess">Is Success</span>
          </dt>
          <dd>{orderDetailEntity.isSuccess ? 'true' : 'false'}</dd>
          <dt>Order</dt>
          <dd>{orderDetailEntity.order ? orderDetailEntity.order.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/order-detail" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/order-detail/${orderDetailEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default OrderDetailDetail;
