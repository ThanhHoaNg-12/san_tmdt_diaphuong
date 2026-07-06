import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities as getStoreOrders } from 'app/entities/store-order/store-order.reducer';
import { createEntity, getEntity, reset, updateEntity } from './order-detail.reducer';

export const OrderDetailUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const storeOrders = useAppSelector(state => state.storeOrder.entities);
  const orderDetailEntity = useAppSelector(state => state.orderDetail.entity);
  const loading = useAppSelector(state => state.orderDetail.loading);
  const updating = useAppSelector(state => state.orderDetail.updating);
  const updateSuccess = useAppSelector(state => state.orderDetail.updateSuccess);

  const handleClose = () => {
    navigate('/order-detail');
  };

  useEffect(() => {
    if (isNew) {
      dispatch(reset());
    } else {
      dispatch(getEntity(id));
    }

    dispatch(getStoreOrders({}));
  }, []);

  useEffect(() => {
    if (updateSuccess) {
      handleClose();
    }
  }, [updateSuccess]);

  const saveEntity = values => {
    if (values.id !== undefined && typeof values.id !== 'number') {
      values.id = Number(values.id);
    }
    if (values.totalPrice !== undefined && typeof values.totalPrice !== 'number') {
      values.totalPrice = Number(values.totalPrice);
    }

    const entity = {
      ...orderDetailEntity,
      ...values,
      order: storeOrders.find(it => it.id.toString() === values.order?.toString()),
    };

    if (isNew) {
      dispatch(createEntity(entity));
    } else {
      dispatch(updateEntity(entity));
    }
  };

  const defaultValues = () =>
    isNew
      ? {}
      : {
          ...orderDetailEntity,
          order: orderDetailEntity?.order?.id,
        };

  return (
    <div>
      <Row className="justify-content-center">
        <Col md="8">
          <h2 id="p2PorderApp.orderDetail.home.createOrEditLabel" data-cy="OrderDetailCreateUpdateHeading">
            Create or edit a Order Detail
          </h2>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md="8">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              {!isNew ? <ValidatedField name="id" required readOnly id="order-detail-id" label="ID" validate={{ required: true }} /> : null}
              <ValidatedField label="Order Number" id="order-detail-orderNumber" name="orderNumber" data-cy="orderNumber" type="text" />
              <ValidatedField label="Total Price" id="order-detail-totalPrice" name="totalPrice" data-cy="totalPrice" type="text" />
              <ValidatedField
                label="Delivery Address"
                id="order-detail-deliveryAddress"
                name="deliveryAddress"
                data-cy="deliveryAddress"
                type="text"
              />
              <ValidatedField label="Order Status" id="order-detail-orderStatus" name="orderStatus" data-cy="orderStatus" type="text" />
              <ValidatedField label="Is Success" id="order-detail-isSuccess" name="isSuccess" data-cy="isSuccess" check type="checkbox" />
              <ValidatedField id="order-detail-order" name="order" data-cy="order" label="Order" type="select">
                <option value="" key="0" />
                {storeOrders
                  ? storeOrders.map(otherEntity => (
                      <option value={otherEntity.id} key={otherEntity.id}>
                        {otherEntity.id}
                      </option>
                    ))
                  : null}
              </ValidatedField>
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/order-detail" replace color="info">
                <FontAwesomeIcon icon="arrow-left" />
                &nbsp;
                <span className="d-none d-md-inline">Back</span>
              </Button>
              &nbsp;
              <Button color="primary" id="save-entity" data-cy="entityCreateSaveButton" type="submit" disabled={updating}>
                <FontAwesomeIcon icon="save" />
                &nbsp; Save
              </Button>
            </ValidatedForm>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default OrderDetailUpdate;
