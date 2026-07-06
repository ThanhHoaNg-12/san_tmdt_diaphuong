import React from 'react';

import { GridRenderEditCellParams, useGridApiContext } from '@mui/x-data-grid';
import { Checkbox } from '@mui/material';

export type YoDataGridCheckBoxProps = {
  reversed?: boolean;
} & GridRenderEditCellParams;

function YoDataGridCheckBox(props: YoDataGridCheckBoxProps) {
  const { reversed = false, id, value, field, hasFocus } = props;
  const apiRef = useGridApiContext();
  const ref = React.useRef<HTMLButtonElement>();

  React.useLayoutEffect(() => {
    if (hasFocus) {
      if (ref && ref.current) {
        ref.current.focus();
      }
    }
  }, [hasFocus]);

  const handleValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = reversed ? !event.target.checked : event.target.checked;
    apiRef.current.setEditCellValue({ id, field, value: newValue });
  };

  return <Checkbox ref={ref} checked={reversed ? !value : value} onChange={handleValueChange} />;
}

export default YoDataGridCheckBox;
