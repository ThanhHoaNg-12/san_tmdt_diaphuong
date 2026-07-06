import { Box, Stack, Link as MuiLink } from '@mui/material';
import React from 'react';

import { Link } from 'react-router';
import ShopRoutes from './shop-routes';

const drawerWidth = 200;

const AdminLayout = () => {
  return (
    <Box>
      <Stack direction="row" alignItems="stretch">
        <Box width={drawerWidth} bgcolor="#ebebeb" paddingLeft="20px" paddingTop="20px" paddingBottom="50px">
          <Stack direction="column" spacing={2}>
            <Box>
              <MuiLink sx={{ color: 'black', fontFamily: 'system-ui' }} component={Link} to="/shop-admin/product">
                Product
              </MuiLink>
            </Box>
            <Box>
              <MuiLink sx={{ color: 'black', fontFamily: 'system-ui' }} component={Link} to="/shop-admin/store">
                Store setting
              </MuiLink>
            </Box>
            <Box>
              <MuiLink sx={{ color: 'black', fontFamily: 'system-ui' }} component={Link} to="/shop-admin/order">
                Order
              </MuiLink>
            </Box>
          </Stack>
        </Box>
        <Box sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }} paddingTop="50px" paddingBottom="50px">
          <ShopRoutes />
        </Box>
      </Stack>
    </Box>
  );
};

export default AdminLayout;
