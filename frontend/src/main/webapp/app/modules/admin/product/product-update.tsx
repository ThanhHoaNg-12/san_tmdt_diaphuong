import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { createEntity, getEntity, reset, updateEntity } from './product.reducer';
import { Box, Stack } from '@mui/material';
import { IAppFile } from 'app/model/app-file.model';
import YoImageUpload from 'app/modules/component/YoImageUpload';

export const ProductUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const [mainImage, setMainImage] = useState<IAppFile>(null);
  const [productImage1, setProductImage1] = useState<IAppFile>(null);
  const [productImage2, setProductImage2] = useState<IAppFile>(null);
  const [productImage3, setProductImage3] = useState<IAppFile>(null);

  const productEntity = useAppSelector(state => state.product.entity);
  const loading = useAppSelector(state => state.product.loading);
  const updating = useAppSelector(state => state.product.updating);
  const updateSuccess = useAppSelector(state => state.product.updateSuccess);

  const handleClose = () => {
    navigate(`/admin/product${location.search}`);
  };

  useEffect(() => {
    if (isNew) {
      dispatch(reset());
      setMainImage(null);
      setProductImage1(null);
      setProductImage2(null);
      setProductImage3(null);
    } else {
      dispatch(getEntity(id));
    }
  }, []);

  useEffect(() => {
    if (productEntity.mainImage) {
      setMainImage(productEntity.mainImage);
    }
    if (productEntity.productImage1) {
      setProductImage1(productEntity.productImage1);
    }
    if (productEntity.setProductImage2) {
      setProductImage2(productEntity.setProductImage2);
    }
    if (productEntity.setProductImage3) {
      setProductImage3(productEntity.setProductImage3);
    }
  }, [productEntity]);

  useEffect(() => {
    if (updateSuccess) {
      handleClose();
    }
  }, [updateSuccess]);

  const saveEntity = values => {
    if (values.id !== undefined && typeof values.id !== 'number') {
      values.id = Number(values.id);
    }
    if (values.productPrice !== undefined && typeof values.productPrice !== 'number') {
      values.productPrice = Number(values.productPrice);
    }

    const entity = {
      ...productEntity,
      ...values,
      mainImage: mainImage,
      productImage1: productImage1,
      productImage2: productImage2,
      productImage3: productImage3,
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
          ...productEntity,
        };

  return (
    <div>
      <Row>
        <Box>
          <h2 id="p2PorderApp.product.home.createOrEditLabel" data-cy="ProductCreateUpdateHeading">
            Create or edit a Product
          </h2>
        </Box>
      </Row>
      <Row>
        <Box>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              <Stack pt="20px" alignItems="center" spacing={3}>
                <YoImageUpload
                  label="Product main image"
                  value={mainImage}
                  onFileUploaded={uploaded => {
                    setMainImage(uploaded);
                  }}
                />

                <Stack direction="row" mt="20px">
                  <YoImageUpload
                    label="Product image"
                    value={productImage1}
                    onFileUploaded={uploaded => {
                      setProductImage1(uploaded);
                    }}
                  />
                  <YoImageUpload
                    label="Product image"
                    value={productImage2}
                    onFileUploaded={uploaded => {
                      setProductImage2(uploaded);
                    }}
                  />
                  <YoImageUpload
                    label="Product image"
                    value={productImage3}
                    onFileUploaded={uploaded => {
                      setProductImage3(uploaded);
                    }}
                  />
                </Stack>
              </Stack>
              {!isNew ? <ValidatedField name="id" required readOnly id="product-id" label="ID" validate={{ required: true }} /> : null}
              <ValidatedField label="Product Name" id="product-productName" name="productName" data-cy="productName" type="text" />
              <ValidatedField label="Product Code" id="product-productCode" name="productCode" data-cy="productCode" type="text" />
              <ValidatedField label="Product Price" id="product-productPrice" name="productPrice" data-cy="productPrice" type="text" />
              <ValidatedField label="Product Desc" id="product-productDesc" name="productDesc" data-cy="productDesc" type="textarea" />
              <ValidatedField
                defaultChecked
                label="Is Active"
                id="product-isActive"
                name="isActive"
                data-cy="isActive"
                check
                type="checkbox"
              />
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/admin/product" replace color="info">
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
        </Box>
      </Row>
    </div>
  );
};

export default ProductUpdate;
