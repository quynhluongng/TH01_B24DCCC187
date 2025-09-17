import React from 'react';

const ProductItem = (props) => {
  const { product, onAddToCart } = props;
  return (
    <div className="product-item">
      <span>{product.name} - {product.price}₫</span>
      <button onClick={() => onAddToCart(product)}>Thêm vào giỏ</button>
    </div>
  );
};

export default ProductItem;