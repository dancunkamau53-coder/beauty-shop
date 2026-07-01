import React from 'react'

export default function Cart({ cart, removeItem, checkout, orderError, orderSuccess }) {
  return (
    <div className="cart-section">
      <h2>🛒 Your Cart</h2>

      {orderError && <p className="error-message">{orderError}</p>}
      {orderSuccess && <p className="success-message">{orderSuccess}</p>}

      {cart.length === 0 ? (
        <p className="empty-cart">Cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <span className="item-details">
                  {item.name} - KSh {item.price}
                </span>

                <button
                  onClick={() => removeItem(index)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h3 className="cart-total">
            Total: KSh {cart.reduce((sum, item) => sum + item.price, 0)}
          </h3>

          <button onClick={checkout} className="btn-checkout">
            Checkout on WhatsApp 💬
          </button>
        </>
      )}
    </div>
  )
}
