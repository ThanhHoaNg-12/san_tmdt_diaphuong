import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import {} from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntity } from './store-news.reducer';

export const StoreNewsDetail = () => {
  const dispatch = useAppDispatch();

  const { id } = useParams<'id'>();

  useEffect(() => {
    dispatch(getEntity(id));
  }, []);

  const storeNewsEntity = useAppSelector(state => state.storeNews.entity);
  return (
    <Row>
      <Col md="8">
        <h2 data-cy="storeNewsDetailsHeading">Store News</h2>
        <dl className="jh-entity-details">
          <dt>
            <span id="id">ID</span>
          </dt>
          <dd>{storeNewsEntity.id}</dd>
          <dt>
            <span id="content">Content</span>
          </dt>
          <dd>{storeNewsEntity.content}</dd>
          <dt>
            <span id="isActive">Is Active</span>
          </dt>
          <dd>{storeNewsEntity.isActive ? 'true' : 'false'}</dd>
          <dt>Store</dt>
          <dd>{storeNewsEntity.store ? storeNewsEntity.store.id : ''}</dd>
        </dl>
        <Button tag={Link} to="/store-news" replace color="info" data-cy="entityDetailsBackButton">
          <FontAwesomeIcon icon="arrow-left" /> <span className="d-none d-md-inline">Back</span>
        </Button>
        &nbsp;
        <Button tag={Link} to={`/store-news/${storeNewsEntity.id}/edit`} replace color="primary">
          <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
        </Button>
      </Col>
    </Row>
  );
};

export default StoreNewsDetail;
