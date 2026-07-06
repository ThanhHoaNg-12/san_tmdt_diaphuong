import { IOrderProduct } from 'app/shared/model/store-order.model';
import { buildImageUrl } from 'app/shared/util/file-utils';
import React from 'react';

export type ProductItemProps = {
  item: IOrderProduct;
};

export default function ProductItem(props: ProductItemProps) {
  const { item } = props;

  return (
    <div className="row shopping--cart--item" data-aos="fade-up">
      <div className="col-sm-2">
        <div>
          <img src={buildImageUrl(item.product.mainImage?.storageId)} alt="" className="img-fluid" />
        </div>
      </div>
      <div className="col-sm-5">
        <div className="basket--item--title" style={{ marginTop: 10, marginBottom: 10 }}>
          {item.product.productName}
        </div>
        <div className="basket--item--quantity" style={{ marginTop: 10, marginBottom: 10 }}>
          Quantity: <span>{item.quantity}</span>
        </div>
        <div className="basket--item--price" style={{ marginTop: 10, marginBottom: 10 }}>
          {' '}
          Price: <span>₹{item.product.productPrice}</span>
        </div>
      </div>
    </div>
  );
}
