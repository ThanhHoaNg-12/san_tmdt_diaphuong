import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities as getStores } from 'app/entities/store/store.reducer';
import { createEntity, getEntity, reset, updateEntity } from './store-order.reducer';

export const StoreOrderUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const stores = useAppSelector(state => state.store.entities);
  const storeOrderEntity = useAppSelector(state => state.storeOrder.entity);
  const loading = useAppSelector(state => state.storeOrder.loading);
  const updating = useAppSelector(state => state.storeOrder.updating);
  const updateSuccess = useAppSelector(state => state.storeOrder.updateSuccess);

  const handleClose = () => {
    navigate('/store-order');
  };

  useEffect(() => {
    if (isNew) {
      dispatch(reset());
    } else {
      dispatch(getEntity(id));
    }

    dispatch(getStores({}));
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
      ...storeOrderEntity,
      ...values,
      store: stores.find(it => it.id.toString() === values.store?.toString()),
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
          ...storeOrderEntity,
          store: storeOrderEntity?.store?.id,
        };

  return (
    <div>
      <Row className="justify-content-center">
        <Col md="8">
          <h2 id="p2PorderApp.storeOrder.home.createOrEditLabel" data-cy="StoreOrderCreateUpdateHeading">
            Create or edit a Store Order
          </h2>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md="8">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              {!isNew ? <ValidatedField name="id" required readOnly id="store-order-id" label="ID" validate={{ required: true }} /> : null}
              <ValidatedField label="Order Number" id="store-order-orderNumber" name="orderNumber" data-cy="orderNumber" type="text" />
              <ValidatedField label="Total Price" id="store-order-totalPrice" name="totalPrice" data-cy="totalPrice" type="text" />
              <ValidatedField
                label="Delivery Address"
                id="store-order-deliveryAddress"
                name="deliveryAddress"
                data-cy="deliveryAddress"
                type="text"
              />
              <ValidatedField label="Order Status" id="store-order-orderStatus" name="orderStatus" data-cy="orderStatus" type="text" />
              <ValidatedField label="Is Success" id="store-order-isSuccess" name="isSuccess" data-cy="isSuccess" check type="checkbox" />
              <ValidatedField id="store-order-store" name="store" data-cy="store" label="Store" type="select">
                <option value="" key="0" />
                {stores
                  ? stores.map(otherEntity => (
                      <option value={otherEntity.id} key={otherEntity.id}>
                        {otherEntity.id}
                      </option>
                    ))
                  : null}
              </ValidatedField>
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/store-order" replace color="info">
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

export default StoreOrderUpdate;
