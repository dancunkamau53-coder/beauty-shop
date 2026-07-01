import React from 'react'

export default function SecondaryButton({ children, onClick, disabled, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="btn btn-secondary"
    >
      {children}
    </button>
  )
}
