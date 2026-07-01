import React from 'react'

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome Duncan</h1>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-value">0</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-value">0</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-value">0</p>
        </div>
        <div className="stat-card">
          <h3>Cancelled</h3>
          <p className="stat-value">0</p>
        </div>
      </div>

      <section className="recent-orders">
        <h2>Recent Orders</h2>
        {/* Orders will be displayed here */}
      </section>

      <section className="upcoming-appointments">
        <h2>Upcoming Appointments</h2>
        {/* Appointments will be displayed here */}
      </section>
    </div>
  )
}
