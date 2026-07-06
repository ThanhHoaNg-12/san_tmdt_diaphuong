import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'reactstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities } from './product.reducer';
import { GridColDef, GridRowParams, GridActionsCellItem, GridRowId, GridPaginationModel, GridSortModel } from '@mui/x-data-grid';
import { Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import PublishIcon from '@mui/icons-material/Publish';
import { DEFAULT_PAGGING_MODEL } from 'app/config/constants';
import YoBooleanDisplayer from 'app/modules/component/YoBooleanDisplayer';
import { ConfirmModel } from 'app/modules/component/YoConfirmDialog';
import YoDataGrid from 'app/modules/component/YoDataGrid';
import YoDataGridCheckBox from 'app/modules/component/YoDataGridCheckBox';
import { YoHandleDataGridUpdateError } from 'app/modules/component/YoDataGridFuntion';

export const Product = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const productList = useAppSelector(state => state.product.entities);
  const loading = useAppSelector(state => state.product.loading);
  const totalItems = useAppSelector(state => state.product.totalItems);

  const [paggingState, setPaggingState] = React.useState(DEFAULT_PAGGING_MODEL);

  useEffect(() => {
    dispatch(getEntities(paggingState));
  }, [paggingState.page, paggingState.size, paggingState.sort]);

  const handleSyncList = () => {
    dispatch(getEntities(DEFAULT_PAGGING_MODEL));
  };

  const handlePaginationModelChange = (model: GridPaginationModel) => {
    setPaggingState({ ...paggingState, page: model.page, size: model.pageSize });
  };
  const handleSortModelChange = (sortModel: GridSortModel) => {
    if (sortModel && sortModel.length > 0) {
      setPaggingState({ ...paggingState, sort: `${sortModel[0].field},${sortModel[0].sort}` });
    }
  };

  const handleEditClick = (id: GridRowId) => {
    navigate(`/admin/product/${id}/edit`);
  };

  const [confirmSubmit, setConfirmSubmit] = useState<ConfirmModel>({
    type: 'submit',
    title: 'Submit pedigree',
    content: 'Do you want to submit this pedigree?',
    open: false,
  });
  const handleSubmitClick = (param: GridRowParams) => {
    setConfirmSubmit({
      ...confirmSubmit,
      open: true,
      id: param.id,
      param: param.row,
    });
  };

  const [confirmDelete, setConfirmDelete] = useState<ConfirmModel>({
    open: false,
  });
  const handleDeleteClick = (param: GridRowParams) => {
    setConfirmDelete({
      ...confirmDelete,
      open: true,
      id: param.id,
      param: param.row,
    });
  };

  const columnsDefinition = useMemo<GridColDef[]>(
    () => [
      { field: 'id', headerName: 'ID', width: 70 },
      {
        field: 'productName',
        headerName: 'Product Name',
        editable: true,
        flex: 1,
      },
      {
        field: 'productCode',
        headerName: 'Product Code',
        editable: true,
        flex: 1,
      },

      {
        field: 'isActive',
        headerName: 'Active',
        type: 'boolean',
        description: 'Active display in web.',
        editable: true,
        renderCell: params => {
          return <YoBooleanDisplayer value={params.value} />;
        },
        renderEditCell: params => {
          return <YoDataGridCheckBox {...params} />;
        },
        flex: 1,
      },
      {
        field: 'actions',
        type: 'actions',
        headerName: 'Actions',
        width: 130,
        cellClassName: 'actions',
        getActions: (params: GridRowParams) => {
          return [
            <GridActionsCellItem
              icon={
                <Tooltip title="Submit Pedigree">
                  <PublishIcon color="success" />
                </Tooltip>
              }
              label="Submit"
              className="textSuccess"
              onClick={() => handleSubmitClick(params)}
            />,
            <GridActionsCellItem
              icon={
                <Tooltip title="Edit Pedigree Draft">
                  <EditIcon color="info" />
                </Tooltip>
              }
              label="Edit"
              className="textPrimary"
              onClick={() => handleEditClick(params.id)}
            />,
            <GridActionsCellItem
              icon={
                <Tooltip title="Delete Pedigree Draft">
                  <DeleteIcon color="error" />
                </Tooltip>
              }
              label="Delete"
              onClick={() => handleDeleteClick(params)}
            />,
          ];
        },
      },
    ],
    [handleEditClick, handleDeleteClick, handleSubmitClick],
  );

  return (
    <div>
      <h2 id="product-heading" data-cy="ProductHeading">
        Products
        <div className="d-flex justify-content-end">
          <Button className="me-2" color="info" onClick={handleSyncList} disabled={loading}>
            <FontAwesomeIcon icon="sync" spin={loading} /> Refresh list
          </Button>
          <Link to="/admin/product/new" className="btn btn-primary jh-create-entity" id="jh-create-entity" data-cy="entityCreateButton">
            <FontAwesomeIcon icon="plus" />
            &nbsp; Create New
          </Link>
        </div>
      </h2>
      <div className="table-responsive">
        {productList && productList.length > 0 ? (
          <YoDataGrid
            rows={productList}
            columns={columnsDefinition}
            onProcessRowUpdateError={YoHandleDataGridUpdateError}
            loading={loading}
            paginationMode="server"
            rowCount={totalItems}
            onPaginationModelChange={handlePaginationModelChange}
            sortingMode="server"
            onSortModelChange={handleSortModelChange}
          />
        ) : (
          !loading && <div className="alert alert-warning">No Products found</div>
        )}
      </div>
    </div>
  );
};

export default Product;
