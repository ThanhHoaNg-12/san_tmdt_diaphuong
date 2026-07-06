import React from 'react';

import { Link, useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { Box } from '@mui/material';

const steps = ['Order', 'Wait for confirm', 'Delivery', 'Done'];

export type CompletePageProps = {};

const CompletePage = (props: CompletePageProps) => {
  const nav = useNavigate();
  const dispatch = useAppDispatch();

  const cart = useAppSelector(state => state.publicState.cart);

  return (
    <Box sx={{ width: '100%', marginTop: '50px', marginBottom: '150px' }}>
      <div className="col text-center">
        <div className="section_title new_arrivals_title">
          <h2>Congrat, you order is complete!</h2>
        </div>
      </div>

      <Box sx={{ width: '100%', textAlign: 'center', marginTop: '30px' }}>
        <Link className="text-center" to={'/'}>
          Back to home
        </Link>
      </Box>
    </Box>
  );
};

export default CompletePage;
