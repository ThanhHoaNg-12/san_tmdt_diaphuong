import React from 'react';

import MenuItem from 'app/shared/layout/menus/menu-item';

const EntitiesMenu = () => {
  return (
    <>
      {/* prettier-ignore */}
      <MenuItem icon="asterisk" to="/product">
        Product
      </MenuItem>
      <MenuItem icon="asterisk" to="/store-order">
        Store Order
      </MenuItem>
      <MenuItem icon="asterisk" to="/order-detail">
        Order Detail
      </MenuItem>
      <MenuItem icon="asterisk" to="/store">
        Store
      </MenuItem>
      <MenuItem icon="asterisk" to="/store-news">
        Store News
      </MenuItem>
      <MenuItem icon="asterisk" to="/review">
        Review
      </MenuItem>
      <MenuItem icon="asterisk" to="/chat">
        Chat
      </MenuItem>
      <MenuItem icon="asterisk" to="/notification">
        Notification
      </MenuItem>
    </>
  );
};

export default EntitiesMenu;
