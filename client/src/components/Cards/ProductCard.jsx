import React from 'react'

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      {product.image && <img src={product.image} alt={product.name} />}
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>
      <p className="stock">In Stock: {product.stock}</p>
      <button className="btn-add-to-cart">Add to Cart</button>
    </div>
  )
}
