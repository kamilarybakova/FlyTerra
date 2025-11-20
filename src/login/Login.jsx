// ============================================
// STEP 5: Update Login component
// ============================================
// Login.js
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Login.css';
import { Link } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';

function Login() {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-box">
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('login.title')}</h2>
          <p className="subtitle">{t('login.subtitle')}</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              className="input"
              placeholder={t('login.email')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('login.password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? t('common.hidePassword') : t('common.showPassword')}
              >
                <img 
                  src={showPassword ? invisibleIcon : visibleIcon} 
                  alt={showPassword ? t('common.hidePassword') : t('common.showPassword')}
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <div className="row-between">
              <label className="remember">
                <input type="checkbox" /> {t('login.rememberMe')}
              </label>
              <Link to="/reset/password" className="text-btn">
                {t('login.forgotPassword')}
              </Link>
            </div>

            <button type="submit" className="login-btn">{t('login.loginButton')}</button>
          </form>

          <p className="signup-text">
            {t('login.noAccount')} <Link to="/signup">{t('login.signUp')}</Link>
          </p>

          <div className="divider">{t('login.orLoginWith')}</div>

          <div className="social-row">
            <button className="social-btn">
              <img src={facebookImage} alt="facebook" />
            </button>
            <button className="social-btn">
              <img src={googleImage} alt="google" />
            </button>
            <button className="social-btn">
              <img src={appleImage} alt="apple" />
            </button>
          </div>
        </div>
      </div>

      <div className="login-right">
        <img src={loginImage} alt="Flyterra" />
      </div>
    </div>
  );
}

export default Login;
