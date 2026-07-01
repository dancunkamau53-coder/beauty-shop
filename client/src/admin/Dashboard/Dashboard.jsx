import React from 'react'

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="admin-grid">
        <div className="admin-card">
          <h3>Today's Revenue</h3>
          <p>$0.00</p>
        </div>
        <div className="admin-card">
          <h3>Orders</h3>
          <p>0</p>
        </div>
        <div className="admin-card">
          <h3>Bookings</h3>
          <p>0</p>
        </div>
        <div className="admin-card">
          <h3>Employees</h3>
          <p>0</p>
        </div>
        <div className="admin-card">
          <h3>Customers</h3>
          <p>0</p>
        </div>
        <div className="admin-card">
          <h3>Products</h3>
          <p>0</p>
        </div>
      </div>
    </div>
  )
}
