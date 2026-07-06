import React, { useEffect } from 'react';

import { Avatar, Box, Card, CardContent, CardHeader, Grid, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from 'app/config/store';
import { getShop, getStoreProduct } from './public.reducer';
import { DEFAULT_PAGGING_MODEL } from 'app/config/constants';
import { LocationOn, Store, Description } from '@mui/icons-material';
import { buildImageUrl } from 'app/shared/util/file-utils';
import { useParams } from 'react-router';
import MiniProduct from './mini-product';

const StorePage = () => {
  const { id } = useParams<'id'>();
  const dispatch = useAppDispatch();

  const shop = useAppSelector(state => state.publicState.shop);
  const productList = useAppSelector(state => state.publicState.productList);

  useEffect(() => {
    dispatch(getShop(id));
    dispatch(
      getStoreProduct({
        id: id,
        ...DEFAULT_PAGGING_MODEL,
      }),
    );
  }, []);

  return (
    <Box sx={{ padding: 4 }}>
      {shop && (
        <Card elevation={3}>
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
      )}

      <Grid
        container
        spacing={4}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '50px',
          marginBottom: '50px',
        }}
      >
        {productList.map(m => (
          <MiniProduct key={m.id} product={m} />
        ))}
      </Grid>
    </Box>
  );
};

export default StorePage;
