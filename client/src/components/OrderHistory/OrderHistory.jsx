import React from 'react'

export default function OrderHistory({ orders, ordersLoading }) {
  return (
    <div className="orders-section">
      <h2>📦 Order History</h2>
      {ordersLoading ? (
        <p>Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <p className="order-id">
                <strong>Order ID:</strong> {order.id}
              </p>
              <p>
                <strong>Product:</strong> {order.product?.name || order.productId}
              </p>
              <p>
                <strong>Quantity:</strong> {order.quantity}
              </p>
              <p>
                <strong>Total:</strong> KSh {order.total}
              </p>
              <p className="order-status">
                <strong>Status:</strong> {order.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
