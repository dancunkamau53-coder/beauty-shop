import React from 'react'

export default function Header({
  user,
  authMode,
  setAuthMode,
  authForm,
  handleAuthInput,
  handleAuthSubmit,
  handleLogout,
  authError,
}) {
  return (
    <div className="app-header">
      <div className="header-content">
        <div className="header-title">
          <h1>💄 Elyon Beauty Shop</h1>
          <p>
            {user ? `Welcome back, ${user.name}` : 'Please log in or register to continue.'}
          </p>
        </div>

        {user ? (
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        ) : (
          <div className="auth-panel">
            <div className="auth-tabs">
              <button
                onClick={() => setAuthMode('login')}
                className={`tab ${authMode === 'login' ? 'active' : ''}`}
              >
                Login
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`tab ${authMode === 'register' ? 'active' : ''}`}
              >
                Register
              </button>
            </div>

            <div className="auth-form">
              {authMode === 'register' && (
                <input
                  type="text"
                  value={authForm.name}
                  onChange={(e) => handleAuthInput('name', e.target.value)}
                  placeholder="Name"
                  className="input"
                />
              )}
              <input
                type="tel"
                value={authForm.phone}
                onChange={(e) => handleAuthInput('phone', e.target.value)}
                placeholder="Phone number"
                className="input"
              />
              <input
                type="password"
                value={authForm.password}
                onChange={(e) => handleAuthInput('password', e.target.value)}
                placeholder="Password"
                className="input"
              />
              {authError && <p className="error">{authError}</p>}
              <button onClick={handleAuthSubmit} className="btn-auth">
                {authMode === 'login' ? 'Login' : 'Create account'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
