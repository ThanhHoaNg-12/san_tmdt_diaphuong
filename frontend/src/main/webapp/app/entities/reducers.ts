import product from 'app/entities/product/product.reducer';
import storeOrder from 'app/entities/store-order/store-order.reducer';
import orderDetail from 'app/entities/order-detail/order-detail.reducer';
import store from 'app/entities/store/store.reducer';
import storeNews from 'app/entities/store-news/store-news.reducer';
import review from 'app/entities/review/review.reducer';
import chat from 'app/entities/chat/chat.reducer';
import notification from 'app/entities/notification/notification.reducer';
/* jhipster-needle-add-reducer-import - JHipster will add reducer here */

const entitiesReducers = {
  product,
  storeOrder,
  orderDetail,
  store,
  storeNews,
  review,
  chat,
  notification,
  /* jhipster-needle-add-reducer-combine - JHipster will add reducer here */
};

export default entitiesReducers;
