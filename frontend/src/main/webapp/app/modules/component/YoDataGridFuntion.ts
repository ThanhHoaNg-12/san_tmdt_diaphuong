import { GridEventListener, GridRowEditStopReasons } from '@mui/x-data-grid';
import { toast } from 'react-toastify';

export const YoHandleDataGridUpdateError = (error: Error) => {
  toast.error(`Error when update ${error}`);
};

export const YoHandleRowEditStop: GridEventListener<'rowEditStop'> = (params, event) => {
  if (params.reason === GridRowEditStopReasons.rowFocusOut) {
    event.defaultMuiPrevented = true;
  }
};
