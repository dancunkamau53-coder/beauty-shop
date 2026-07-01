import React from 'react'

export default function ProductGrid({
  products,
  categories,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  addToCart,
}) {
  return (
    <div className="products-section">
      <div className="filters">
        <input
          type="search"
          placeholder="Search products"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-select"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} className="product-image" />

            <h3>{p.name}</h3>
            <p className="category">Category: {p.category}</p>
            <p className="price">KSh {p.price}</p>

            <button
              onClick={() => addToCart(p)}
              className="btn-add-cart"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
