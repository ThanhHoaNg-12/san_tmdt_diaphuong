import React from 'react';
import MenuItem from 'app/shared/layout/menus/menu-item';

import { NavDropdown } from './menu-components';

const accountMenuItemsAuthenticated = () => (
  <>
    <MenuItem icon="wrench" to="/admin" data-cy="settings">
      Admin
    </MenuItem>
    <MenuItem icon="wrench" to="/account/settings" data-cy="settings">
      Settings
    </MenuItem>
    <MenuItem icon="lock" to="/account/password" data-cy="passwordItem">
      Password
    </MenuItem>
    <MenuItem icon="sign-out-alt" to="/logout" data-cy="logout">
      Sign out
    </MenuItem>
  </>
);

const accountMenuItems = () => (
  <>
    <MenuItem id="login-item" icon="sign-in-alt" to="/login" data-cy="login">
      Sign in
    </MenuItem>
    <MenuItem icon="user-plus" to="/account/register" data-cy="register">
      Register
    </MenuItem>
    <MenuItem icon="user-plus" to="/account/register-shop" data-cy="register">
      Register as Shop
    </MenuItem>
  </>
);

export const AccountMenu = ({ isAuthenticated = false, isAdmin = false, isShop = false }) => (
  <NavDropdown icon="user" id="account-menu" data-cy="accountMenu">
    {isAuthenticated && (
      <>
        {(isShop || isAdmin) && (
          <MenuItem icon="wrench" to="/shop-admin" data-cy="settings">
            Admin
          </MenuItem>
        )}
        <MenuItem icon="wrench" to="/order-history" data-cy="settings">
          Order History
        </MenuItem>
        <MenuItem icon="wrench" to="/account/settings" data-cy="settings">
          Settings
        </MenuItem>
        <MenuItem icon="lock" to="/account/password" data-cy="passwordItem">
          Password
        </MenuItem>
        <MenuItem icon="sign-out-alt" to="/logout" data-cy="logout">
          Sign out
        </MenuItem>
      </>
    )}
    {!isAuthenticated && accountMenuItems()}
  </NavDropdown>
);

export default AccountMenu;
