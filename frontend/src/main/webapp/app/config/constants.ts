export const AUTHORITIES = {
  ADMIN: 'ROLE_ADMIN',
  USER: 'ROLE_USER',
  SHOP: 'ROLE_SHOP',
};

export const messages = {
  DATA_ERROR_ALERT: 'Internal Error',
};

export const APP_DATE_FORMAT = 'DD/MM/YY HH:mm';
export const APP_TIMESTAMP_FORMAT = 'DD/MM/YY HH:mm:ss';
export const APP_LOCAL_DATE_FORMAT = 'DD/MM/YYYY';
export const APP_LOCAL_DATETIME_FORMAT = 'YYYY-MM-DDTHH:mm';
export const APP_WHOLE_NUMBER_FORMAT = '0,0';
export const APP_TWO_DIGITS_AFTER_POINT_NUMBER_FORMAT = '0,0.[00]';

export const DEFAULT_ITEMS_PER_PAGE = 100;
export const DEFAULT_SORT = 'id,asc';
export const DEFAULT_PAGGING_MODEL = {
  page: 0,
  size: DEFAULT_ITEMS_PER_PAGE,
  sort: DEFAULT_SORT,
};

export const HOST = 'http://localhost:8080/';
