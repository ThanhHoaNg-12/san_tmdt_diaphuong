import React, { useEffect } from 'react';

import { Avatar, Box, Card, CardContent, CardHeader, Grid, Stack, TextField, Typography } from '@mui/material';
import { IStore } from 'app/model/store.model';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { getAllShop } from './public.reducer';
import { DEFAULT_PAGGING_MODEL } from 'app/config/constants';
import { LocationOn, Store, Description } from '@mui/icons-material';
import { buildImageUrl } from 'app/shared/util/file-utils';
import { Link } from 'react-router';

const StoreList = () => {
  const dispatch = useAppDispatch();

  const productList = useAppSelector(state => state.publicState.shopList);

  useEffect(() => {
    dispatch(getAllShop(DEFAULT_PAGGING_MODEL));
  }, []);

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Our Shops
      </Typography>
      <Grid
        container
        spacing={4}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {productList.map(shop => (
          <Link key={shop.id} to={`/shop/${shop.id}`}>
            <Card
              elevation={3}
              sx={{
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              <CardHeader
                avatar={
                  <Avatar
                    src={shop.avatar && buildImageUrl(shop.avatar.storageId)}
                    alt={shop.storeName}
                    sx={{ width: 60, height: 60, marginRight: 2 }}
                  >
                    <Store />
                  </Avatar>
                }
                title={
                  <Typography variant="h6" component="h2" className="store-name">
                    {shop.storeName}
                  </Typography>
                }
              />
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                  <LocationOn sx={{ color: 'text.secondary', marginRight: 0.5 }} />
                  <Typography variant="body2" color="text.secondary" className="store-address">
                    {shop.storeAddress}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'start' }}>
                  <Description sx={{ color: 'text.secondary', marginRight: 0.5, marginTop: 0.2 }} />
                  <Typography variant="body1" color="text.primary" className="store-description">
                    {shop.storeDesc}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Grid>
    </Box>
  );
};

export default StoreList;
