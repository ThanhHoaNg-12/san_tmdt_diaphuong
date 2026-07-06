import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities as getStores } from 'app/entities/store/store.reducer';
import { createEntity, getEntity, reset, updateEntity } from './store-news.reducer';

export const StoreNewsUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const stores = useAppSelector(state => state.store.entities);
  const storeNewsEntity = useAppSelector(state => state.storeNews.entity);
  const loading = useAppSelector(state => state.storeNews.loading);
  const updating = useAppSelector(state => state.storeNews.updating);
  const updateSuccess = useAppSelector(state => state.storeNews.updateSuccess);

  const handleClose = () => {
    navigate('/store-news');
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

    const entity = {
      ...storeNewsEntity,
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
          ...storeNewsEntity,
          store: storeNewsEntity?.store?.id,
        };

  return (
    <div>
      <Row className="justify-content-center">
        <Col md="8">
          <h2 id="p2PorderApp.storeNews.home.createOrEditLabel" data-cy="StoreNewsCreateUpdateHeading">
            Create or edit a Store News
          </h2>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md="8">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              {!isNew ? <ValidatedField name="id" required readOnly id="store-news-id" label="ID" validate={{ required: true }} /> : null}
              <ValidatedField label="Content" id="store-news-content" name="content" data-cy="content" type="text" />
              <ValidatedField label="Is Active" id="store-news-isActive" name="isActive" data-cy="isActive" check type="checkbox" />
              <ValidatedField id="store-news-store" name="store" data-cy="store" label="Store" type="select">
                <option value="" key="0" />
                {stores
                  ? stores.map(otherEntity => (
                      <option value={otherEntity.id} key={otherEntity.id}>
                        {otherEntity.id}
                      </option>
                    ))
                  : null}
              </ValidatedField>
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/store-news" replace color="info">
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

export default StoreNewsUpdate;
