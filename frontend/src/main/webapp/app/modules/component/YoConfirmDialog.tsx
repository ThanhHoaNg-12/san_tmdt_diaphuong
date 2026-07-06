import React, { useRef } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogProps, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export type YoConfirmDialogProps = {
  handleConfirm?: (value: boolean) => void;
  confirmModel: ConfirmModel;
  displayPedigree?: boolean;
} & DialogProps;

export type ConfirmModel = {
  type?: 'delete' | 'update' | 'submit' | 'close';
  title?: string;
  content?: string;
  open: boolean;
  id?: string | number;
  param?: any;
};

export const DEFAULT_CONFIRM_MODEL: ConfirmModel = {
  type: 'delete',
  open: false,
};

const DEFAULT_TITLE = 'Confirm delete?';

function YoConfirmDialog(props: YoConfirmDialogProps) {
  const { handleConfirm, displayPedigree = false, confirmModel, ...other } = props;
  const { title = DEFAULT_TITLE } = confirmModel;

  const noRef = useRef(null);

  const handleEntered = () => {
    if (noRef && noRef.current) {
      noRef.current.focus();
    }
  };

  const handleClose = (value?: boolean) => {
    handleConfirm(!!value);
  };

  return (
    <Dialog maxWidth="md" fullWidth TransitionProps={{ onEntered: handleEntered }} {...other} onClose={() => handleClose()}>
      <DialogTitle color={confirmModel.type === 'delete' && 'error'}>{title}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={() => handleClose()}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          color: theme => theme.palette.grey[500],
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers>
        <Typography color={confirmModel.type === 'delete' && 'error'}>
          {confirmModel.content ? confirmModel.content : `Do you really want to delete record No: ${confirmModel.id}`}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Stack direction="row" spacing={3} sx={{ mr: 2 }}>
          <Button variant="outlined" ref={noRef} onClick={() => handleClose()}>
            Cancel
          </Button>
          <Button variant="contained" color={confirmModel.type === 'submit' ? 'success' : 'error'} onClick={() => handleClose(true)}>
            Confirm
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}

export default YoConfirmDialog;
