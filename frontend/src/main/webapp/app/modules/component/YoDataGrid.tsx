import React from 'react';

import { DataGrid, DataGridProps } from '@mui/x-data-grid';

export type YoDataGridProps = {} & DataGridProps;

export function YoDataGrid(props: YoDataGridProps) {
  return <DataGrid editMode="row" checkboxSelection disableRowSelectionOnClick {...props} />;
}

export default YoDataGrid;
