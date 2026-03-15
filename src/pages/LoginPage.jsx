import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { loginUser, selectIsLoggedIn, selectUserLoading, selectUserError, clearError } from '../store/userSlice';
import './LoginPage.css';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isLoading = useSelector(selectUserLoading);
  const error = useSelector(selectUserError);
  const redirect = searchParams.get('redirect') || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isLoggedIn) navigate(redirect, { replace: true });
    return () => dispatch(clearError());
  }, [isLoggedIn]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form.email, form.password));
  };

  const handleDemoLogin = () => {
    dispatch(loginUser('demo@shop.com', 'demo123'));
  };

  return (
    <div className="login-page">
      <div className="login-page__card">
        <div className="login-page__header">
          <Link to="/" className="login-page__logo">LUXE<span>SHOP</span></Link>
          <h1>Welcome back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        <button className="login-page__demo-btn" onClick={handleDemoLogin} type="button">
          <span>⚡</span>
          Try Demo Account
        </button>

        <div className="login-page__divider"><span>or sign in manually</span></div>

        <form onSubmit={handleSubmit} className="login-page__form">
          {error && <div className="login-page__error">{error}</div>}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="login-page__password-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-page__show-pw"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-page__submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="login-page__hint">
          Demo credentials: <strong>demo@shop.com</strong> / <strong>demo123</strong>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
