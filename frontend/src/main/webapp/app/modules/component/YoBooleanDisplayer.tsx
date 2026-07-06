import React from 'react';
import { Chip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export type YoBooleanDisplayerProps = {
  value?: boolean;
  trueLabel?: string;
  falseLabel?: string;
  reverse?: boolean;
};

export function YoBooleanDisplayer(props: YoBooleanDisplayerProps) {
  const { value = false, reverse = false, trueLabel = 'Active', falseLabel = 'Deleted' } = props;

  const trueValue = reverse ? !value : value;
  const color = trueValue ? 'success' : 'error';
  return (
    <Chip
      icon={trueValue ? <CheckIcon color={color} /> : <CloseIcon color={color} />}
      label={trueValue ? trueLabel : falseLabel}
      color={color}
    />
  );
}

export default YoBooleanDisplayer;
