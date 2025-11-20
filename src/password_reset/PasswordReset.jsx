import React from 'react';
import './PasswordReset.css';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';

function PasswordReset() {
  const { t } = useTranslation();

  return (
    <div className="container">

      <div className="left">
        <div className="box">

          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('forgot_password.title')}</h2>
          <p className="subtitle">{t('forgot_password.subtitle')}</p>

          <input
            type="email"
            className="input"
            placeholder={t('login.email')}
          />

          <button className="action-btn">{t('newPassword.submit')}</button>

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

      <div className="right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default PasswordReset;