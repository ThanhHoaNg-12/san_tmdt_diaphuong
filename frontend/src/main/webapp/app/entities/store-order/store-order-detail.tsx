import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './store-order.reducer';

export const StoreOrderDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const storeOrderEntity = useAppSelector(state => state.storeOrder.entity);
  return (
    <Row>
      <Col md="8">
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
          <dt>
            <span id="isSuccess">Is Success</span>
          </dt>
          <dd>{storeOrderEntity.isSuccess ? 'true' : 'false'}</dd>
          <dt>Store</dt>
          <dd>{storeOrderEntity.store ? storeOrderEntity.store.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/store-order" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/store-order/${storeOrderEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default StoreOrderDetail;
