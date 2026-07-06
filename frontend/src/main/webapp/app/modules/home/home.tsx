import './home.scss';

import React from 'react';
import { useAppSelector } from 'app/config/store';
import { Box } from '@mui/material';
import HomeSlider from './home-slider';
import CategoryBanner from './category-banner';
import Benefit from './benefit';

export const Home = () => {
  const account = useAppSelector(state => state.authentication.account);

  return (
    <Box>
      <HomeSlider />
      <CategoryBanner />
      <Benefit />
    </Box>
  );
};

export default Home;
