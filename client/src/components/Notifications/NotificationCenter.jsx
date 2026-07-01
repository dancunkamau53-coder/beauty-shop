import React from 'react'

export default function NotificationCenter({ notifications = [] }) {
  return (
    <div className="notification-center">
      <div className="notification-header">
        <h3>Notifications</h3>
      </div>
      
      {notifications.length === 0 ? (
        <div className="no-notifications">
          <p>No notifications</p>
        </div>
      ) : (
        <div className="notification-list">
          {notifications.map((notification) => (
            <div key={notification.id} className="notification-item">
              <div className="notification-content">
                <h4>{notification.title}</h4>
                <p>{notification.message}</p>
                <small>{new Date(notification.createdAt).toLocaleString()}</small>
              </div>
              {!notification.read && (
                <div className="notification-badge">New</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
