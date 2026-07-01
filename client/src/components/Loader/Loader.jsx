import React from 'react'

export default function Loader({ size = 'medium', message = 'Loading...' }) {
  return (
    <div className={`loader loader-${size}`}>
      <div className="spinner"></div>
      {message && <p>{message}</p>}
    </div>
  )
}
